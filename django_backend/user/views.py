from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view

from cnn_ai.models import Image, Project
from .models import User


@api_view(["POST"])
def createUserAccount(request):
  data = request.data
  email = data.get("email")
  id = data.get("id")
  
  user = User.objects.create(userId=id, userEmail=email)
  user.save()
  
  return Response({"message": "User account created successfully."}, status=201)

@api_view(["POST"])
def create_new_project(request):
    data = request.data
    user_id = data.get("userId")
    prediction = data.get("prediction")
    image_file = request.FILES.get("image")

    user = User.objects.get(userId=user_id)

    image = Image.objects.create(image=image_file)
    image.save()

    project = Project.objects.create(prediction=prediction, image=image, user=user)
    project.save()

    return Response({"message": "Project created successfully."}, status=201)

