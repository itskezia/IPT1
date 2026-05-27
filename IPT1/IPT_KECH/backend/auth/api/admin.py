from django.contrib import admin

from .models import Profile

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'phone', 'address', 'date_of_birth')
    search_fields = ('user__email', 'user__username', 'phone', 'address')
    list_filter = ('date_of_birth',)
