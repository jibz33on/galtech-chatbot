from django.urls import path # type: ignore
from .views import chat_api, home

urlpatterns = [
    path('', home, name='home'),
    path('galtech-chatbot/', chat_api),
]