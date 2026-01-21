from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Choice
from .serializers import ChoiceSerializer

class ChoiceListAPIView(APIView):
    def get(self,request):
        choices = Choice.objects.all()
        serializer = ChoiceSerializer(choices, many=True)
        return Response(serializer.data)
    

# Create your views here.
