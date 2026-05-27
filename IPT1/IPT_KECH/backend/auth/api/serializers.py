from djoser.serializers import UserCreateSerializer as BaseUserCreateSerializer
from django.contrib.auth import get_user_model

User = get_user_model()

class CustomUserCreateSerializer(BaseUserCreateSerializer):
    class Meta(BaseUserCreateSerializer.Meta):
        model = User
        # Include first_name and last_name so Django accepts them from the frontend form
        fields = tuple(User.REQUIRED_FIELDS) + (
            User.USERNAME_FIELD,
            'password',
            'first_name',
            'last_name',
        )

    def create(self, validated_data):
        # Automatically copy email to username if username isn't explicitly provided
        if 'username' not in validated_data and 'email' in validated_data:
            validated_data['username'] = validated_data['email']
        return super().create(validated_data)