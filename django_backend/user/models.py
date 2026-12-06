from django.db import models
import uuid

class User(models.Model):
  id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
  userId = models.CharField(unique=True, max_length=255)
  userEmail = models.CharField(max_length=255)
  