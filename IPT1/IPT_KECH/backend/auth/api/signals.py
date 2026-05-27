from django.core.mail import send_mail
from django.conf import settings
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from django.db.models.signals import post_save
from djoser.signals import user_registered

from .models import Profile

User = get_user_model()


@receiver(user_registered)
def send_registration_notification(sender, user, request, **kwargs):
    if not user.email:
        return

    send_mail(
        subject='Welcome to Aphrodite',
        message=(
            f'Hi {user.get_full_name() or user.username},\n\n'
            'Thank you for registering with Aphrodite.\n'
            'Your email address has been registered successfully and you can now log in using your email and password.\n\n'
            'If you did not create this account, please contact support immediately.\n\n'
            'Best regards,\n'
            'The Aphrodite Team'
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        fail_silently=True,
    )


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)
    else:
        Profile.objects.get_or_create(user=instance)