#!/bin/bash
# Amazon Linux 2023 user-data: serve Cursor Lab with nginx on port 80.
# Replace REPO_URL / BRANCH if you fork.
set -euxo pipefail

dnf install -y git nginx nodejs npm
cd /opt
git clone --branch cursor/cursor-lab-poc-0883 --depth 1 \
  https://github.com/csraovaradev/eks-blueprints-workloads.git repo
cd repo/cursor-lab
npm ci
npm run build
rm -rf /usr/share/nginx/html/*
cp -a dist/. /usr/share/nginx/html/
cat >/etc/nginx/conf.d/cursor-lab.conf <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    root /usr/share/nginx/html;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
    location = /healthz { return 200 "ok\n"; }
}
NGINX
rm -f /etc/nginx/conf.d/default.conf || true
systemctl enable --now nginx
