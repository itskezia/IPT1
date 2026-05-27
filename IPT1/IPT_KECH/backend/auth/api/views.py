from datetime import date

from django.core.mail import send_mail
from django.conf import settings
from rest_framework.authentication import TokenAuthentication
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Profile

@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def send_login_notification(request):
    user = request.user
    if not user.email:
        return Response({'detail': 'No email address is set for this account.'}, status=400)

    send_mail(
        subject='Aphrodite login notification',
        message=f'You just logged in with {user.email}. If this was not you, please secure your account.',
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=False,
    )

    return Response({'detail': 'Login notification email has been sent.'})


# 👇 ADD THIS ENDPOINT FOR PROFILE EDIT
@api_view(['GET', 'PATCH'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def manage_profile(request):
    user = request.user
    profile, _ = Profile.objects.get_or_create(user=user)

    if request.method == 'GET':
        return Response({
            'first_name': user.first_name,
            'last_name': user.last_name,
            'email': user.email,
            'username': user.username,
            'bio': profile.bio,
            'phone': profile.phone,
            'address': profile.address,
            'avatar_url': profile.avatar_url,
            'date_of_birth': profile.date_of_birth.isoformat() if profile.date_of_birth else '',
        })

    if request.method == 'PATCH':
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        profile.bio = request.data.get('bio', profile.bio)
        profile.phone = request.data.get('phone', profile.phone)
        profile.address = request.data.get('address', profile.address)
        profile.avatar_url = request.data.get('avatar_url', profile.avatar_url)

        date_value = request.data.get('date_of_birth')
        if date_value == '':
            profile.date_of_birth = None
        elif date_value is not None:
            try:
                profile.date_of_birth = date.fromisoformat(date_value)
            except ValueError:
                pass

        user.save()
        profile.save()

        return Response({
            'message': 'Profile updated successfully!',
            'first_name': user.first_name,
            'last_name': user.last_name,
            'email': user.email,
            'username': user.username,
            'bio': profile.bio,
            'phone': profile.phone,
            'address': profile.address,
            'avatar_url': profile.avatar_url,
            'date_of_birth': profile.date_of_birth.isoformat() if profile.date_of_birth else '',
        })