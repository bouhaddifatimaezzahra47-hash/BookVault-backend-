from django.db import models

# Create your models here.
class Login(models.Model):
    username=models.CharField(max_length=20)
    email=models.EmailField(max_length=50)
    password=models.CharField(max_length=20)
    link=models.ManyToManyField('books.Book',blank=True)