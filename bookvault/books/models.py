from django.db import models
from datetime import datetime
class Book(models.Model):
    category=[
        ("personal_development", "Personal Development"),
        ("science", "Science"),
        ("history", "History"),
        ("technology", "Technology"),
    ]
    title=models.CharField(max_length=50,default= "Untiteld")
    author=models.CharField(max_length=20,null=True,blank=True)
    description=models.TextField(max_length=100,null=True,blank=True)
    link=models.URLField()
    image=models.ImageField(upload_to='photos/%y/%m/%d')
    categories=models.CharField(max_length=50,blank=True,null=False,choices=category)
    activate =models.BooleanField(default=True)
    date=models.DateField(default=datetime.now)
    
    def __str__(self):
        return self.title


