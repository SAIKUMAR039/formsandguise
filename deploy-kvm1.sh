#!/usr/bin/env bash
# ==============================================================================
# Forms & Guise — Hostinger KVM-1 VPS Automated Deployment Script
# Target OS: Ubuntu 22.04 / 24.04 LTS
# ==============================================================================

set -e

echo "=== [1/6] Updating system packages ==="
sudo apt-get update -y
sudo apt-get install -y curl wget git unzip nginx ufw

echo "=== [2/6] Ensuring Node.js 20 LTS is installed ==="
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

echo "Node version: $(node -v)"
echo "NPM version:  $(npm -v)"

echo "=== [3/6] Installing PM2 Process Manager globally ==="
sudo npm install -g pm2

echo "=== [4/6] Creating application directory ==="
sudo mkdir -p /var/www/formsandguise
sudo mkdir -p /var/www/formsandguise/data
sudo mkdir -p /var/www/formsandguise/logs
sudo chown -R $USER:$USER /var/www/formsandguise

echo "=== [5/6] Setting up Nginx Reverse Proxy ==="
if [ -f "formsandguise.nginx.conf" ]; then
    sudo cp formsandguise.nginx.conf /etc/nginx/sites-available/formsandguise.com
    sudo ln -sf /etc/nginx/sites-available/formsandguise.com /etc/nginx/sites-enabled/
    sudo rm -f /etc/nginx/sites-enabled/default
    sudo nginx -t && sudo systemctl restart nginx
fi

echo "=== [6/6] Configuring Firewall ==="
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw --force enable || true

echo "=============================================================================="
echo "Setup complete! Next steps:"
echo "1. Copy your application build files into /var/www/formsandguise"
echo "2. Create /var/www/formsandguise/.env (copy from .env.example)"
echo "3. Run: cd /var/www/formsandguise && pm2 start ecosystem.config.cjs && pm2 save && pm2 startup"
echo "=============================================================================="
