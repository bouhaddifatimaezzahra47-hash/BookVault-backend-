from django.shortcuts import render,redirect
from books.models import Book
from .models import Login
# Create your views here.
def home(request):
    return render(request,'pages/home.html',{'book':Book.objects.all()})
def about(request):
    Count=str(Book.objects.all().count())
    return render(request,'pages/about.html', {'Count': Count,'book':Book.objects.all()})
def login(request):
    if request.method=="POST":
        username_input=request.POST.get('username')
        username_password=request.POST.get('password')
        user_exist=Login.objects.filter(username=username_input,password=username_password).first()
        if user_exist:
            request.session['login_id'] = user_exist.id
            return redirect('my_favorites')
        else:
            return render(
                request,
                "pages/login.html",
                {'error': 'Invalid username or password'}
            )
    return render(request, 'pages/login.html')


            
def sign_up(request):
    if request.method=='POST':
            info_name=request.POST.get('username')
            info_password=request.POST.get('password')
            data=Login(username=info_name,password=info_password)
            data.save()
            return redirect('home')
    return render(request,'pages/sighnup.html')
def my_favorites(request):
    login_id = request.session.get('login_id')

    login_user = Login.objects.get(id=login_id)

    favorites = login_user.link.all()
    books = Book.objects.all()

    return render(request, 'pages/my_favorites.html', {
        'Book': books,
        'favorites': favorites
    })
def add_favorites(request, book_id):
    login_id = request.session.get('login_id')

    login_user = Login.objects.get(id=login_id)

    book = Book.objects.get(id=book_id)

    login_user.link.add(book)

    return redirect('my_favorites')



