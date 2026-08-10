from django.urls import path
from . import views
urlpatterns=[
    path('history',views.history,name="history"),
    path('personal',views.personal,name="personal"),
    path('science',views.science,name="science"),
    path('technology',views.technology,name="technology"),

]