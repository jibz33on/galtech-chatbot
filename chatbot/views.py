from django.shortcuts import render # type: ignore
from rest_framework.decorators import api_view # type: ignore
from rest_framework.response import Response # type: ignore
from .chatbot_api_logic import chatbot_response # type: ignore
from django.shortcuts import render # type: ignore

@api_view(['POST'])
def chat_api(request):
    user_msg = request.data.get("message")
    
    if not user_msg:
        return Response({"response": "Please provide a valid message."})
    
    bot_reply = chatbot_response(user_msg)
    return Response({"response": bot_reply})

def home(request):
    return render(request, 'chatbot/index.html')
