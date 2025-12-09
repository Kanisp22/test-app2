#!/usr/bin/env bash
set -e


DOCKER_HUB_USER=${1:-your-dockerhub-username}
IMAGE_NAME=${2:-${DOCKER_HUB_USER}/test-app:latest}
CONTAINER_NAME="test-app"


echo "Pulling image ${IMAGE_NAME}..."
docker pull "${IMAGE_NAME}"


echo "Stopping old container (if exists)..."
docker rm -f "${CONTAINER_NAME}" 2>/dev/null || true


echo "Running container..."
docker run -d --name "${CONTAINER_NAME}" -p 3000:3000 "${IMAGE_NAME}"


echo "Application should now be available at http://localhost:3000"