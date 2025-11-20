from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_user, name='register'),
    path('registrations/', views.get_registrations, name='registrations'),
    path('reset/', views.reset_users, name='reset_users'),
]
