from django.contrib import admin
from django.urls import path, include, re_path
# 👇 Import manage_profile here
from api.views import send_login_notification, manage_profile

urlpatterns = [
    path('admin/', admin.site.urls),
    path('auth/login-notify/', send_login_notification),
    
    # 👇 ADD THIS LINE FOR YOUR PROFILE COMPONENT TO CALL
    path('auth/profile/', manage_profile),
    
    re_path(r'^auth/', include('djoser.urls')),
    re_path(r'^auth/', include('djoser.urls.authtoken')),
]