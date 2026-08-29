#!/usr/bin/env bash
# Deploy Cursor Lab to S3 + CloudFront in the current AWS account.
# Requires: aws CLI, Node 22+, credentials with CloudFormation/S3/CloudFront.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
STACK="${STACK_NAME:-cursor-lab}"
REGION="${AWS_REGION:-${AWS_DEFAULT_REGION:-us-east-1}}"
PROJECT="${PROJECT_NAME:-cursor-lab}"

if ! command -v aws >/dev/null; then
  echo "aws CLI is not installed. Install it, then retry." >&2
  exit 1
fi

if ! aws sts get-caller-identity >/dev/null; then
  echo "AWS credentials are missing or invalid." >&2
  exit 1
fi

echo "Building site…"
cd "$ROOT"
npm ci
npm run build

echo "Applying CloudFormation stack ${STACK} in ${REGION}…"
aws cloudformation deploy \
  --stack-name "$STACK" \
  --template-file "$ROOT/deploy/aws/s3-cloudfront.yaml" \
  --parameter-overrides "ProjectName=${PROJECT}" \
  --region "$REGION" \
  --no-fail-on-empty-changeset

BUCKET="$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text)"
DIST_ID="$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue" --output text)"
URL="$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='Url'].OutputValue" --output text)"

echo "Uploading dist/ to s3://${BUCKET}…"
aws s3 sync "$ROOT/dist" "s3://${BUCKET}" --delete --region "$REGION"

echo "Invalidating CloudFront…"
aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*" >/dev/null

echo
echo "Cursor Lab URL: ${URL}"
echo "CloudFront can take a few minutes on the first deploy."
