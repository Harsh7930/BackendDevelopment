# Experiment 15: Django To-Do App

## Aim

Build a database-backed to-do application with Django. Users can create tasks, mark them complete or incomplete, and delete them.

## Features

- Create a task with a required title and optional description.
- View tasks ordered with unfinished tasks first.
- Toggle a task's completion status.
- Delete a task using a POST request protected by Django's CSRF token.
- Display a clear empty state when no tasks exist.

## Requirements

- Python 3.10 or later
- Django 5.1 or later

## Run locally

```powershell
cd "Lab/Experiment15_Django_Todo_App"
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open <http://127.0.0.1:8000/> in a browser.

## Project structure

```text
Experiment15_Django_Todo_App/
├── manage.py
├── requirements.txt
├── todo_project/     # Django project configuration
└── todo/             # Task model, routes, templates, and static CSS
```

## Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/` | List all tasks |
| GET, POST | `/tasks/add/` | Display and submit the add-task form |
| POST | `/tasks/<id>/toggle/` | Toggle completion |
| POST | `/tasks/<id>/delete/` | Delete a task |

## Verification

Run `python manage.py test` to execute the model and route tests, and `python manage.py check` to validate the Django configuration.
