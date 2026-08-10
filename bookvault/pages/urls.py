from django.urls import path
from . import views
urlpatterns=[
    path("",views.home,name='home'),
    path("about/",views.about,name="about"),
    path("login/",views.login,name='login'),
    path("sign up/",views.sign_up,name='sign_up'),
    path("my_favorites",views.my_favorites,name='my_favorites'),
    path("add_favorite/<int:book_id>/", views.add_favorites, name='add_favorites')
] 