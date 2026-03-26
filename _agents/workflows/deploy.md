---
description: How to containerize and deploy the Event Registration System
---

# Deployment Workflow

This workflow guides you through local containerization and AWS EC2 deployment.

## Phase 1: Local Containerization (Testing)

1. Ensure your `.env` file has the correct Supabase credentials.
2. Build the Docker image:
   ```bash
   docker compose build
   ```
3. Run the container locally:
   ```bash
   docker compose up -d
   ```
4. Verify by visiting `http://localhost:80` in your browser.

## Phase 2: AWS EC2 Deployment

// turbo
1. Connect to your EC2 instance via SSH:
   ```bash
   ssh -i your-key.pem ubuntu@YOUR_EC2_IP
   ```

2. Clone the repository to the server:
   ```bash
   git clone <your-repo-url> /opt/event-registration-system
   cd /opt/event-registration-system
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your real Supabase credentials
   nano .env
   ```

4. Run the automated deployment script:
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

## Management Commands

- **View Logs**: `docker compose logs -f`
- **Restart**: `docker compose restart`
- **Update Code**: 
  ```bash
  git pull
  docker compose up -d --build
  ```
