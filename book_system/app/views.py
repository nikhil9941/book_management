from django.shortcuts import render
from rest_framework import viewsets
from .serializers import Bookserializer
from .models import Book


class Bookviewset(viewsets.ModelViewSet):
    queryset=Book.objects.all()
    serializer_class=Bookserializer