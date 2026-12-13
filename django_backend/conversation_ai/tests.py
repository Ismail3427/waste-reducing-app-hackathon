from io import BytesIO
from types import SimpleNamespace
from unittest.mock import patch

import jwt
from django.conf import settings
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from PIL import Image as PillowImage
from rest_framework.test import APITestCase

from cnn_ai.models import Image, Project
from django.test import TestCase

from user.models import User

from .models import Conversation, Message


class ConversationMessageOwnershipTests(TestCase):
    def test_messages_are_scoped_to_their_conversation(self):
        user = User.objects.create(userId="user-1", userEmail="user@example.com")
        first_conversation = Conversation.objects.create(user=user)
        second_conversation = Conversation.objects.create(user=user)
        first_message = Message.objects.create(
            conversation=first_conversation, role="user", content="First"
        )
        second_message = Message.objects.create(
            conversation=second_conversation, role="user", content="Second"
        )

        self.assertEqual(
            list(first_conversation.thread.values_list("pk", flat=True)),
            [first_message.pk],
        )
        self.assertEqual(
            list(second_conversation.thread.values_list("pk", flat=True)),
            [second_message.pk],
        )


@override_settings(
    JWT_SECRET="test-secret-for-conversation-jwt",
    STORAGES={
        "default": {"BACKEND": "django.core.files.storage.InMemoryStorage"},
        "staticfiles": {
            "BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"
        },
    },
)
class CreateConversationTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create(
            userId="user-1", userEmail="user@example.com"
        )
        self.token = jwt.encode(
            {"userId": self.user.userId},
            settings.JWT_SECRET,
            algorithm="HS256",
        )

    @patch("conversation_ai.views.predict_image", return_value="glass_containers")
    @patch("conversation_ai.views.ollama.chat")
    def test_creates_conversation_image_and_project_for_jwt_user(
        self, mock_chat, mock_predict_image
    ):
        mock_chat.return_value = SimpleNamespace(
            message=SimpleNamespace(content="Try recycling this item.")
        )
        image_data = BytesIO()
        PillowImage.new("RGB", (1, 1)).save(image_data, format="PNG")

        response = self.client.post(
            "/conversation/create/",
            {
                "content": "How should I dispose of this?",
                "role": "user",
                "image": SimpleUploadedFile(
                    "item.png", image_data.getvalue(), content_type="image/png"
                ),
            },
            format="multipart",
            HTTP_USERJWT=self.token,
        )

        self.assertEqual(response.status_code, 200)
        mock_predict_image.assert_called_once()
        self.assertEqual(Conversation.objects.count(), 1)
        self.assertEqual(Image.objects.count(), 1)
        project = Project.objects.get()
        self.assertEqual(response.data["id"], str(project.id))
        conversation = Conversation.objects.get()
        self.assertEqual(project.user, self.user)
        self.assertEqual(project.conversation, conversation)
        self.assertEqual(project.image_id, Image.objects.get().id)
        self.assertEqual(project.prediction, "glass_containers")
        self.assertTrue(project.image.image.name)
        self.assertEqual(conversation.thread.count(), 2)

    def test_requires_user_jwt_header(self):
        response = self.client.post(
            "/conversation/create/",
            {
                "content": "How should I dispose of this?",
                "role": "user",
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(Conversation.objects.count(), 0)
