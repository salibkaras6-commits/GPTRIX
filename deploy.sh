# Deploy to Google Cloud Run Script

#!/bin/bash

set -e

PROJECT_ID="${1:-}"
REGION="${2:-us-central1}"
SERVICE_NAME="ai-chat"

if [ -z "$PROJECT_ID" ]; then
    echo "Usage: ./deploy.sh PROJECT_ID [REGION]"
    echo "Example: ./deploy.sh my-project us-central1"
    exit 1
fi

echo "🚀 Deploying AI Chat to Google Cloud..."
echo "Project: $PROJECT_ID"
echo "Region: $REGION"
echo ""

# Build Docker image
echo "📦 Building Docker image..."
docker build -t gcr.io/$PROJECT_ID/$SERVICE_NAME:latest .

# Push to Container Registry
echo "📤 Pushing to Google Container Registry..."
docker push gcr.io/$PROJECT_ID/$SERVICE_NAME:latest

# Deploy to Cloud Run
echo "☁️  Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
    --image gcr.io/$PROJECT_ID/$SERVICE_NAME:latest \
    --project $PROJECT_ID \
    --region $REGION \
    --platform managed \
    --memory 2Gi \
    --cpu 2 \
    --timeout 120 \
    --allow-unauthenticated

echo ""
echo "✅ Deployment complete!"
echo "Your app is now running at:"
gcloud run services describe $SERVICE_NAME --region $REGION --project $PROJECT_ID --format='value(status.url)'

# Note about Ollama
echo ""
echo "⚠️  WICHTIG: Ollama läuft NICHT auf Cloud Run!"
echo "Du musst Ollama auf einer separaten Compute Engine VM laufen lassen."
echo "Siehe README.md für Cloud Compute Engine Setup Instructions."
