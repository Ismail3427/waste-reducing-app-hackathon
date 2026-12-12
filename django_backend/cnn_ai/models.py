from django.db import models
from user import models as user_models
from conversation_ai.models import Conversation
import uuid

class Image(models.Model):
  id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
  image = models.ImageField(upload_to="media/")
  created_at = models.DateTimeField(auto_now_add=True)
  
class Project(models.Model):
  id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
  prediction = models.CharField(max_length=255)
  created_at = models.DateTimeField(auto_now_add=True)
  image = models.OneToOneField(Image, on_delete=models.CASCADE, related_name='project')
  user = models.ForeignKey(user_models.User, on_delete=models.CASCADE, related_name='projects')
  conversation = models.OneToOneField(
    Conversation,
    on_delete=models.CASCADE,
    related_name="conversation_project",
    null=True
  )