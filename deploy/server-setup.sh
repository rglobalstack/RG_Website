#!/usr/bin/env bash
# One-time setup for a fresh Ubuntu 22.04/24.04 server. Run as root:
#   curl -fsSL https://raw.githubusercontent.com/rglobalstack/RG_Website/main/deploy/server-setup.sh | bash
# or copy this file to the server and run: sudo bash server-setup.sh
set -euo pipefail

echo "==> Installing Docker"
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

echo "==> Creating the deploy user (GitHub Actions signs in as this user)"
if ! id deploy >/dev/null 2>&1; then
  adduser --disabled-password --gecos "" deploy
fi
usermod -aG docker deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
touch /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys

echo "==> App folder"
install -d -o deploy -g deploy /opt/rglobalstack

echo "==> Firewall: SSH, HTTP and HTTPS only"
if command -v ufw >/dev/null 2>&1; then
  ufw allow OpenSSH
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw allow 443/udp
  ufw --force enable
fi

echo
echo "Done. Next:"
echo "  1. Paste the deploy public key into /home/deploy/.ssh/authorized_keys"
echo "  2. Point the DNS A records for the domain and www at this server's IP:"
curl -fsS https://api.ipify.org || true
echo
