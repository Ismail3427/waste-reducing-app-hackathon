from django.shortcuts import render
from . import models
from rest_framework.decorators import api_view
from . import serializers
from user.models import User
import ollama
from rest_framework.response import Response
from django.conf import settings
import jwt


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
def create_conversation(request):
    data = serializers.CreateConversationSerializer(data=request.data)

    if data.is_valid():
        clean_data = data.validated_data
        user = User.objects.get(userId=clean_data.get("userId"))

        conversation = models.Conversation.objects.create(user=user)
        models.Message.objects.create(
            conversation=conversation,
            role=clean_data.get("role"),
            content=clean_data.get("content"),
        )

        response = ollama.chat(
            model="llama3.2",
            messages=list(conversation.thread.all().values("role", "content")),
        )
        reply = response.message.content
        models.Message.objects.create(
            conversation=conversation, role="system", content=reply
        )
        return Response({"message": reply})


@api_view(["POST"])
def continue_conversation(request):
    user_jwt = request.headers.get("X-Jwt-Id")
    jwt = parse_jwt(user_jwt)
    data = serializers.ContinueConversationSerializer(data=request.data)
    if data.is_valid():
        clean_data = data.validated_data
        user = User.objects.get(userId=jwt.get("userId"))

        conversation = models.Conversation.objects.get(id=jwt.get("conversationId"))
        if user.id != conversation.user.id:
            return Response({"message": "Authentication Failed"})

        models.Message.objects.create(
            conversation=conversation,
            role=clean_data.get("role"),
            content=clean_data.get("content"),
        )

        response = ollama.chat(
            model="llama3.2",
            messages=list(conversation.thread.all().values("role", "content")),
        )

        reply = response.message.content

        models.Message.objects.create(
            conversation=conversation, role="system", content=reply
        )
        return Response({"response": reply})
