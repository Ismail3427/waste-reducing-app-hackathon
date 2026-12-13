from rest_framework import serializers


class CreateConversationSerializer(serializers.Serializer):
    content = serializers.CharField(allow_null=False)
    role = serializers.CharField()
    image = serializers.ImageField()

class ContinueConversationSerializer(serializers.Serializer):
    content = serializers.CharField(allow_null=False)
    role = serializers.CharField()
