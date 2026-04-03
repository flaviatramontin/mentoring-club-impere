from django.urls import path

from .views import create_lead, healthcheck

urlpatterns = [
    path("health/", healthcheck, name="healthcheck"),
    path("leads/", create_lead, name="create_lead"),
]
