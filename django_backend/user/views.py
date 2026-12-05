from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import User


@api_view(["POST"])
def createUserAccount(request):
  data = request.data
  email = data.get("email")
  id = data.get("id")
  
  user = User.objects.create(userId=id, userEmail=email)
  user.save()
  
  return Response({"message": "User account created successfully."}, status=201)

