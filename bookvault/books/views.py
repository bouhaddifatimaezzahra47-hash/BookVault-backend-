from django.shortcuts import render
from .models import Book

# Create your views here.
def history(request):
    books = Book.objects.filter(categories='history')
    return render(request, 'categories/history.html', {'books': books})

def personal(request):
    books = Book.objects.filter(categories='personal_development')
    return render(request, 'categories/personal.html', {'books': books})

def science(request):
    books = Book.objects.filter(categories='science')
    return render(request, 'categories/science.html', {'books': books})

def technology(request):
    books = Book.objects.filter(categories='technology')
    return render(request, 'categories/technology.html', {'books': books})