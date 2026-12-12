from django.urls import path
from . import views

urlpatterns = [
    path('get/', views.get_projects_for_user),
    path("id/", views.get_converstaion_by_id)
]
