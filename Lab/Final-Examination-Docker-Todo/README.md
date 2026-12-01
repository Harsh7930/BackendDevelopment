# Final Examination: Persistent Docker Todo App

## Application description

This is a Todo application built for the Backend Development final examination. It supports creating, viewing, editing, completing, and deleting tasks. Task data is stored in `docker-data/todos.json`; Docker mounts that folder at `/app/data`, so records survive container removal and recreation.

## Technologies

- Node.js 22
- Express 4
- Docker / Docker Desktop
- JSON file persistence

## Project structure

```text
Final-Examination-Docker-Todo/
├── public/                # Browser CSS
├── docker-data/           # Persistent host data; contains todos.json after first run
├── server.js               # Express application and CRUD routes
├── package.json
├── Dockerfile
├── .dockerignore
└── README.md
```

## Local setup

```powershell
npm install
npm start
```

Open <http://localhost:3000>.

## Build the Docker image

Run these commands from this project folder:

```powershell
docker build -t final-todo-app:v1 .
docker images
```

## Run with persistent storage

```powershell
docker run -d `
  --name final-todo-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  final-todo-app:v1
```

Open <http://localhost:8080>. The app listens on `0.0.0.0:3000` inside its container. Port mapping exposes it as port `8080` on the computer.

The volume mapping connects the local `docker-data/` folder to `/app/data` in the container. `todos.json` is created in that folder after the app starts or the first task is saved.

## Prove persistence

1. Open the application and create a clearly named task, for example `Persistence test`.
2. Confirm `docker-data/todos.json` exists and contains the task.
3. Stop and remove the container:

```powershell
docker stop final-todo-app
docker rm final-todo-app
```

4. Recreate it using the same `docker-data` volume command:

```powershell
docker run -d --name final-todo-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" final-todo-app:v1
```

5. Refresh <http://localhost:8080>. The task remains because it is saved outside the container.

## Useful Docker commands

```powershell
docker ps
docker logs final-todo-app
docker exec -it final-todo-app sh
docker exec final-todo-app cat /app/data/todos.json
docker stop final-todo-app
docker rm final-todo-app
```

## Screenshot checklist

Take your own screenshots showing:

1. `docker build` completing successfully.
2. `docker ps` showing `final-todo-app` and `0.0.0.0:8080->3000/tcp`.
3. The Todo application open in the browser with tasks.
4. `docker-data/todos.json` in VS Code/File Explorer.
5. `docker stop` and `docker rm` succeeding.
6. A newly created container running with the same volume.
7. The original task still visible after recreation.
