from django.test import TestCase
from django.urls import reverse
from .models import Task


class TodoTests(TestCase):
    def test_add_toggle_and_delete_task(self):
        response = self.client.post(reverse("todo:add_task"), {"title": "Review Django", "description": "Run tests"})
        self.assertRedirects(response, reverse("todo:task_list"))
        task = Task.objects.get(title="Review Django")
        self.client.post(reverse("todo:toggle_task", args=[task.id]))
        task.refresh_from_db()
        self.assertTrue(task.completed)
        self.client.post(reverse("todo:delete_task", args=[task.id]))
        self.assertFalse(Task.objects.exists())
