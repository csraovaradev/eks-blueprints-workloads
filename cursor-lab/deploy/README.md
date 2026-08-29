# Deploy Cursor Lab on AWS

This Cloud Agent VM has no AWS credentials, so the live account deploy has to run where you are logged in (`aws sts get-caller-identity` succeeds).

## Option A — S3 + CloudFront (recommended)

Static site, HTTPS URL, no servers to manage.

```bash
cd cursor-lab
export AWS_REGION=us-east-1          # or your region
chmod +x deploy/aws/deploy-s3.sh
./deploy/aws/deploy-s3.sh
```

The script prints a `https://….cloudfront.net` URL. First CloudFront deploy can take a few minutes.

## Option B — EC2 “cloud server”

1. Launch Amazon Linux 2023, open inbound **80** (and **22** if you need SSH).
2. Paste `deploy/aws/ec2-user-data.sh` as instance user-data (or run it over SSH).
3. Open `http://<public-ipv4>/`.

The script clones this repo, builds the Vite app, and serves it with nginx.

## Option C — EKS (this GitOps repo)

Build and push the image, then install the chart:

```bash
cd cursor-lab
aws ecr create-repository --repository-name cursor-lab --region "$AWS_REGION"
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
aws ecr get-login-password --region "$AWS_REGION" \
  | docker login --username AWS --password-stdin "$ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com"
docker build -t "$ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/cursor-lab:latest" .
docker push "$ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/cursor-lab:latest"

helm upgrade --install cursor-lab deploy/helm \
  --set image.repository="$ACCOUNT.dkr.ecr.$AWS_REGION.amazonaws.com/cursor-lab" \
  --set image.tag=latest
```

The Service type is `LoadBalancer` (typically an AWS NLB/ELB). Point Argo CD at `cursor-lab/deploy/helm` if you want it in the existing app-of-apps flow.
