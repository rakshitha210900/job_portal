from django.urls import path
from .views import ChoiceListAPIView

urlpatterns = [
    path('choices/',ChoiceListAPIView.as_view(),name='choice-list'),
    
]