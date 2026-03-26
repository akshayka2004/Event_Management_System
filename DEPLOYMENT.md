# Deployment Guide: AWS EC2 with Docker

This guide deploys the Event Registration System on an AWS EC2 Ubuntu instance using Docker (multi-stage build with Nginx).

## Prerequisites
- AWS EC2 Instance (Ubuntu 22.04 LTS recommended, `t2.micro` or larger)
- Security Group with ports **22 (SSH)** and **80 (HTTP)** open
- SSH access to the instance

---

## Quick Deploy (Automated)

```bash
# 1. SSH into your EC2 instance
ssh -i your-key.pem ubuntu@YOUR_EC2_IP

# 2. Clone the project
git clone <your-repo-url> /opt/event-registration-system
cd /opt/event-registration-system

# 3. Configure environment
cp .env.example .env
nano .env    # Add your Supabase URL and Anon Key

# 4. Run the deployment script
chmod +x deploy.sh
bash deploy.sh
```

Your app will be available at `http://YOUR_EC2_IP`.

---

## Manual Deploy (Step by Step)

### 1. Prepare the EC2 Instance

```bash
sudo apt update -y && sudo apt upgrade -y
```

### 2. Install Docker

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
# Log out and back in for group changes to take effect
```

### 3. Install Docker Compose

```bash
sudo apt install -y docker-compose-plugin
```

### 4. Clone and Configure

```bash
git clone <your-repo-url> /opt/event-registration-system
cd /opt/event-registration-system
cp .env.example .env
nano .env   # Set your real Supabase credentials
```

### 5. Build and Run

```bash
# Build the production Docker image
sudo docker compose build

# Start the container in detached mode
sudo docker compose up -d
```

### 6. Verify

```bash
# Check container status
sudo docker compose ps

# View logs
sudo docker compose logs -f

# Test the app
curl http://localhost
```

---

## Management Commands

| Action | Command |
|--------|---------|
| View logs | `sudo docker compose logs -f` |
| Restart | `sudo docker compose restart` |
| Stop | `sudo docker compose down` |
| Rebuild & deploy | `sudo docker compose up -d --build` |
| Check health | `sudo docker compose ps` |

---

## Security Group Configuration

| Port | Protocol | Source | Purpose |
|------|----------|--------|---------|
| 22 | TCP | Your IP | SSH access |
| 80 | TCP | 0.0.0.0/0 | HTTP traffic |
| 443 | TCP | 0.0.0.0/0 | HTTPS (optional) |

---

## Optional: HTTPS with Certbot

To add SSL/TLS:

```bash
sudo apt install -y certbot
sudo certbot certonly --standalone -d yourdomain.com
```

Then update the Docker nginx config to include the SSL certificate paths.

---

## Performance Notes

The Docker image includes these optimizations:
- **Multi-stage build**: Final image is ~25MB (Nginx Alpine)
- **Gzip compression**: All text assets compressed at level 6
- **Aggressive caching**: Vite-hashed assets cached for 1 year with `immutable` directive
- **Cache-busted index.html**: Ensures new deployments are picked up immediately
- **Security headers**: X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy
- **Health checks**: Docker health checks ensure container restarts on failure
