# Docker Express Practical

This standalone practical packages an Express API in Docker. It exposes a root route and a `/students` route.

```powershell
docker build -t docker-express-practical .
docker run --rm -p 3000:3000 docker-express-practical
```
