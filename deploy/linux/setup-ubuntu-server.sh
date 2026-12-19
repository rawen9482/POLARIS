#!/usr/bin/env bash
set -euo pipefail

# POLARIS Ubuntu Server Setup Script
# Run as your normal sudo-capable Linux user from inside the cloned POLARIS repo:
#   chmod +x deploy/linux/setup-ubuntu-server.sh
#   ./deploy/linux/setup-ubuntu-server.sh

APP_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
DATA_DIR="/var/lib/polaris"
RUN_USER="$(whoami)"

echo "=== POLARIS Ubuntu Server Setup ==="
echo "App dir:  ${APP_DIR}"
echo "Data dir: ${DATA_DIR}"
echo "User:     ${RUN_USER}"

echo "[1/6] Updating system packages..."
sudo apt-get update -y
sudo apt-get install -y curl ca-certificates gnupg ufw

echo "[2/6] Checking Node.js (requires Node 22.5+ / 24+ with built-in node:sqlite)..."
if ! command -v node >/dev/null 2>&1 || ! node -e "require('node:sqlite')" >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
node -v

echo "[3/6] Configuring laptop lid-close to keep server awake with screen off..."
sudo mkdir -p /etc/systemd/logind.conf.d
sudo tee /etc/systemd/logind.conf.d/99-polaris-lid.conf >/dev/null <<'EOF'
[Login]
HandleLidSwitch=ignore
HandleLidSwitchExternalPower=ignore
HandleLidSwitchDocked=ignore
EOF
sudo systemctl restart systemd-logind || true

echo "[4/6] Creating protected data directory (${DATA_DIR})..."
sudo mkdir -p "${DATA_DIR}"
sudo chown "${RUN_USER}:${RUN_USER}" "${DATA_DIR}"
chmod 700 "${DATA_DIR}"

echo "[5/6] Installing and starting polaris-web.service..."
RUN_UID="$(id -u)"
sed -e "s|__POLARIS_USER__|${RUN_USER}|g" \
    -e "s|__POLARIS_UID__|${RUN_UID}|g" \
    -e "s|__POLARIS_APP_DIR__|${APP_DIR}|g" \
    "${APP_DIR}/deploy/linux/polaris-web.service" | sudo tee /etc/systemd/system/polaris-web.service >/dev/null

sudo systemctl daemon-reload
sudo systemctl enable --now polaris-web.service
sleep 2
sudo systemctl status polaris-web.service --no-pager -l

echo "[6/6] Installing Tailscale (private encrypted VPN + automatic HTTPS)..."
if ! command -v tailscale >/dev/null 2>&1; then
  curl -fsSL https://tailscale.com/install.sh | sh
fi

echo ""
echo "=== NEXT MANUAL STEPS ==="
echo "1. Sign into Tailscale on this server:"
echo "     sudo tailscale up --hostname=polaris-server"
echo "2. Expose POLARIS privately over Tailscale HTTPS (zero public router ports):"
echo "     sudo tailscale serve --bg http://127.0.0.1:4310"
echo "3. View your server access token (use it to pair your iPhone, Home PC & School Laptop):"
echo "     node ${APP_DIR}/scripts/manage-remote.mjs show-token --data-dir=${DATA_DIR}"
echo "4. Optional firewall (allows SSH + Tailscale only):"
echo "     sudo ufw allow in on tailscale0 && sudo ufw allow OpenSSH && sudo ufw enable"
