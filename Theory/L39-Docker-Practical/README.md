# Lecture 39: Docker Practical

This module provides Dockerfiles for a FastAPI API and an Express API.

## FastAPI

```powershell
docker build -t lecture39-fastapi ./fastapi-app
docker run --rm -p 8000:8000 lecture39-fastapi
```

## Express

```powershell
docker build -t lecture39-express ./express-app
docker run --rm -p 3000:3000 lecture39-express
```
