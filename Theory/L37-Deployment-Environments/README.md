# Lecture 37: Deployment Environments

This Express health-check application reads its environment from `NODE_ENV` and `PORT`. It can run locally, in staging, or in production with the same source code.

```powershell
npm install
$env:NODE_ENV='staging'; $env:PORT='3001'; npm start
```

Use `/` for the environment response and `/health` for a health check.
