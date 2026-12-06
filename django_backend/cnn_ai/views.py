from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Image, Project
from user.models import User
from django.core import serializers

import base64
import jwt
from django.conf import settings


def parse_jwt(token: str):
    secret_bytes = settings.JWT_SECRET.encode("utf-8")

    try:
        payload = jwt.decode(
            token,
            secret_bytes,
            algorithms=["HS256"],
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise ValueError("Token has expired")
    except jwt.InvalidTokenError as e:
        raise ValueError(f"Invalid token: {e}")


@api_view(["POST"])
def get_projects_for_user(request):
    token = request.headers.get("UserJWT")

    if not token:
        return Response({"error": "Missing UserJWT header"}, status=400)

    parsed_token = parse_jwt(token)
    user_id = parsed_token.get("userId")

    user = User.objects.get(userId=user_id)

    projects = Project.objects.filter(user=user)

    filtered_projects = []

    for project in projects:
        filtered_projects.append(
            {
                "prediction": project.prediction,
                "image": project.image.image.url,
                "user": project.user.userId,
                "id": project.id
            }
        )

    return Response({"projects": filtered_projects}, status=200)
