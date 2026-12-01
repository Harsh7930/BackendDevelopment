from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render
from django.views.decorators.http import require_POST
from .forms import TaskForm
from .models import Task


def task_list(request):
    return render(request, "todo/task_list.html", {"tasks": Task.objects.all()})


def add_task(request):
    form = TaskForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Task added.")
        return redirect("todo:task_list")
    return render(request, "todo/add_task.html", {"form": form})


@require_POST
def toggle_task(request, task_id):
    task = get_object_or_404(Task, pk=task_id)
    task.completed = not task.completed
    task.save(update_fields=["completed"])
    return redirect("todo:task_list")


@require_POST
def delete_task(request, task_id):
    get_object_or_404(Task, pk=task_id).delete()
    messages.success(request, "Task deleted.")
    return redirect("todo:task_list")
