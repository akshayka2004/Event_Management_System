#!/bin/bash
# ============================================
# Event Registration System — EC2 Deploy Script
# ============================================
# Run this on a fresh Ubuntu 22.04 EC2 instance.
# Usage: bash deploy.sh

set -euo pipefail

echo "🚀 Event Registration System — Deployment Script"
echo "================================================="

# ------ 1. System Update ------
echo "📦 Updating system packages..."
sudo apt update -y && sudo apt upgrade -y

# ------ 2. Install Docker ------
echo "🐳 Installing Docker..."
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com | sudo sh
    sudo usermod -aG docker $USER
    echo "✅ Docker installed. You may need to log out and back in for group changes."
else
    echo "✅ Docker already installed."
fi

# ------ 3. Install Docker Compose ------
echo "🐳 Installing Docker Compose..."
if ! command -v docker compose &> /dev/null; then
    sudo apt install -y docker-compose-plugin
    echo "✅ Docker Compose installed."
else
    echo "✅ Docker Compose already installed."
fi

# ------ 4. Project Setup ------
echo "📂 Setting up project..."
PROJECT_DIR="/opt/event-registration-system"

if [ ! -d "$PROJECT_DIR" ]; then
    echo "⚠️  Project directory not found at $PROJECT_DIR"
    echo "   Please clone your repository first:"
    echo "   git clone <your-repo-url> $PROJECT_DIR"
    exit 1
fi

cd "$PROJECT_DIR"

# ------ 5. Environment Variables ------
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "   ⚠️  IMPORTANT: Edit .env with your Supabase credentials before building!"
    echo "   Run: nano .env"
    exit 1
fi

# ------ 6. Build and Deploy ------
echo "🏗️  Building Docker image..."
sudo docker compose build --no-cache

echo "🚀 Starting the application..."
sudo docker compose up -d

echo ""
echo "✅ Deployment complete!"
echo "   Your app is running at: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 2>/dev/null || echo 'YOUR_EC2_IP'):80"
echo ""
echo "📊 Check status:  sudo docker compose ps"
echo "📋 View logs:     sudo docker compose logs -f"
echo "🔄 Restart:       sudo docker compose restart"
echo "🛑 Stop:          sudo docker compose down"
