from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.db.models import Count
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from .models import Entry, Category, Tag, EntryHistory, Post
from .forms import EntryForm, CategoryForm, TagForm, LoginForm, UserRegistrationForm, PostForm

# 首页 - 显示所有词条列表
def entry_list(request):
    entries_list = Entry.objects.all()
    categories = Category.objects.all()
    
    # 添加分页
    paginator = Paginator(entries_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        entries = paginator.page(page)
    except PageNotAnInteger:
        entries = paginator.page(1)
    except EmptyPage:
        entries = paginator.page(paginator.num_pages)
    
    context = {
        'entries': entries,
        'categories': categories,
        'paginator': paginator,
        'page_obj': entries
    }
    return render(request, 'encyclopedia/entry_list.html', context)

# 词条详情页
def entry_detail(request, entry_id):
    entry = get_object_or_404(Entry, id=entry_id)
    # 增加浏览次数
    entry.view_count += 1
    entry.save()
    return render(request, 'encyclopedia/entry_detail.html', {'entry': entry})

# 创建新词条
def entry_create(request):
    if request.method == 'POST':
        form = EntryForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, '词条创建成功！')
            return redirect('entry_list')
    else:
        form = EntryForm()
    return render(request, 'encyclopedia/entry_form.html', {'form': form, 'title': '创建词条'})

# 更新词条
def entry_update(request, entry_id):
    entry = get_object_or_404(Entry, id=entry_id)
    if request.method == 'POST':
        form = EntryForm(request.POST, instance=entry)
        if form.is_valid():
            form.save()
            messages.success(request, '词条更新成功！')
            return redirect('entry_detail', entry_id=entry.id)
    else:
        form = EntryForm(instance=entry)
    return render(request, 'encyclopedia/entry_form.html', {'form': form, 'title': '更新词条'})

# 删除词条
def entry_delete(request, entry_id):
    entry = get_object_or_404(Entry, id=entry_id)
    if request.method == 'POST':
        entry.delete()
        messages.success(request, '词条删除成功！')
        return redirect('entry_list')
    return render(request, 'encyclopedia/entry_confirm_delete.html', {'entry': entry})

# 分类列表页
def category_list(request):
    categories = Category.objects.prefetch_related('entries').annotate(entry_count=Count('entries'))
    return render(request, 'encyclopedia/category_list.html', {'categories': categories})

# 按分类查看词条
def category_entries(request, category_id):
    category = get_object_or_404(Category, id=category_id)
    entries_list = category.entries.all()
    categories = Category.objects.all()
    
    # 添加分页
    paginator = Paginator(entries_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        entries = paginator.page(page)
    except PageNotAnInteger:
        entries = paginator.page(1)
    except EmptyPage:
        entries = paginator.page(paginator.num_pages)
    
    context = {
        'category': category,
        'entries': entries,
        'categories': categories,
        'paginator': paginator,
        'page_obj': entries
    }
    return render(request, 'encyclopedia/category_entries.html', context)

# 分类创建
def category_create(request):
    if request.method == 'POST':
        form = CategoryForm(request.POST)
        if form.is_valid():
            category = form.save(commit=False)
            # 自动生成slug
            if not category.slug:
                category.slug = category.name.lower().replace(' ', '-')
            category.save()
            messages.success(request, '分类创建成功！')
            return redirect('category_list')
    else:
        form = CategoryForm()
    return render(request, 'encyclopedia/category_form.html', {'form': form, 'title': '创建分类'})

# 更新分类
def category_update(request, category_id):
    category = get_object_or_404(Category, id=category_id)
    if request.method == 'POST':
        form = CategoryForm(request.POST, instance=category)
        if form.is_valid():
            category = form.save(commit=False)
            # 更新slug
            category.slug = category.name.lower().replace(' ', '-')
            category.save()
            messages.success(request, '分类更新成功！')
            return redirect('category_list')
    else:
        form = CategoryForm(instance=category)
    return render(request, 'encyclopedia/category_form.html', {'form': form, 'title': '更新分类', 'category': category})

# 删除分类
def category_delete(request, category_id):
    category = get_object_or_404(Category, id=category_id)
    if request.method == 'POST':
        category.delete()
        messages.success(request, '分类删除成功！')
        return redirect('category_list')
    return render(request, 'encyclopedia/category_confirm_delete.html', {'category': category})

# 标签列表页
def tag_list(request):
    tags = Tag.objects.prefetch_related('entries').annotate(entry_count=Count('entries'))
    return render(request, 'encyclopedia/tag_list.html', {'tags': tags})

# 按标签查看词条
def tag_entries(request, tag_id):
    tag = get_object_or_404(Tag, id=tag_id)
    entries_list = tag.entries.all()
    categories = Category.objects.all()
    
    # 添加分页
    paginator = Paginator(entries_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        entries = paginator.page(page)
    except PageNotAnInteger:
        entries = paginator.page(1)
    except EmptyPage:
        entries = paginator.page(paginator.num_pages)
    
    context = {
        'tag': tag,
        'entries': entries,
        'categories': categories,
        'paginator': paginator,
        'page_obj': entries
    }
    return render(request, 'encyclopedia/tag_entries.html', context)

# 热门词条
def popular_entries(request):
    entries = Entry.objects.order_by('-view_count')[:10]  # 取浏览量最高的10个词条
    categories = Category.objects.all()
    context = {
        'entries': entries,
        'categories': categories,
        'title': '热门词条'
    }
    return render(request, 'encyclopedia/entry_list.html', context)

# 最近更新
def recent_updates(request):
    entries = Entry.objects.order_by('-updated_at')[:10]  # 取最近更新的10个词条
    categories = Category.objects.all()
    context = {
        'entries': entries,
        'categories': categories,
        'title': '最近更新'
    }
    return render(request, 'encyclopedia/entry_list.html', context)

# 搜索功能
def entry_search(request):
    query = request.GET.get('q', '')
    category_id = request.GET.get('category', '')
    
    entries_list = Entry.objects.all()
    
    if query:
        entries_list = entries_list.filter(title__icontains=query) | entries_list.filter(content__icontains=query)
    
    if category_id:
        entries_list = entries_list.filter(category_id=category_id)
    
    # 添加分页
    paginator = Paginator(entries_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        entries = paginator.page(page)
    except PageNotAnInteger:
        entries = paginator.page(1)
    except EmptyPage:
        entries = paginator.page(paginator.num_pages)
    
    categories = Category.objects.all()
    context = {
        'entries': entries,
        'query': query,
        'selected_category': category_id,
        'categories': categories,
        'paginator': paginator,
        'page_obj': entries
    }
    return render(request, 'encyclopedia/entry_search.html', context)

# 高级筛选
def advanced_filter(request):
    # 获取所有可能的筛选参数
    category_id = request.GET.get('category', '')
    tag_id = request.GET.get('tag', '')
    status = request.GET.get('status', 'published')  # 默认只显示已发布的
    
    entries_list = Entry.objects.all()
    
    # 应用筛选条件
    if category_id:
        entries_list = entries_list.filter(category_id=category_id)
    
    if tag_id:
        entries_list = entries_list.filter(tags=tag_id)
    
    if status:
        entries_list = entries_list.filter(status=status)
    
    # 添加分页
    paginator = Paginator(entries_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        entries = paginator.page(page)
    except PageNotAnInteger:
        entries = paginator.page(1)
    except EmptyPage:
        entries = paginator.page(paginator.num_pages)
    
    # 获取所有分类和标签用于筛选表单
    categories = Category.objects.all()
    tags = Tag.objects.all()
    
    context = {
        'entries': entries,
        'categories': categories,
        'tags': tags,
        'selected_category': category_id,
        'selected_tag': tag_id,
        'selected_status': status,
        'paginator': paginator,
        'page_obj': entries
    }
    return render(request, 'encyclopedia/advanced_filter.html', context)

# 创建标签
def tag_create(request):
    if request.method == 'POST':
        form = TagForm(request.POST)
        if form.is_valid():
            tag = form.save(commit=False)
            # 自动生成slug
            if not tag.slug:
                tag.slug = tag.name.lower().replace(' ', '-')
            tag.save()
            messages.success(request, '标签创建成功！')
            return redirect('tag_list')
    else:
        form = TagForm()
    return render(request, 'encyclopedia/tag_form.html', {'form': form, 'title': '创建标签'})

# 更新标签
def tag_update(request, tag_id):
    tag = get_object_or_404(Tag, id=tag_id)
    if request.method == 'POST':
        form = TagForm(request.POST, instance=tag)
        if form.is_valid():
            tag = form.save(commit=False)
            # 更新slug
            tag.slug = tag.name.lower().replace(' ', '-')
            tag.save()
            messages.success(request, '标签更新成功！')
            return redirect('tag_list')
    else:
        form = TagForm(instance=tag)
    return render(request, 'encyclopedia/tag_form.html', {'form': form, 'title': '更新标签', 'tag': tag})

# 删除标签
def tag_delete(request, tag_id):
    tag = get_object_or_404(Tag, id=tag_id)
    if request.method == 'POST':
        tag.delete()
        messages.success(request, '标签删除成功！')
        return redirect('tag_list')
    return render(request, 'encyclopedia/tag_confirm_delete.html', {'tag': tag})

# 查看词条历史记录
def entry_history(request, entry_id):
    entry = get_object_or_404(Entry, id=entry_id)
    history_list = entry.history.order_by('-created_at')
    
    # 添加分页
    paginator = Paginator(history_list, 15)  # 每页显示15条历史记录
    page = request.GET.get('page')
    try:
        history = paginator.page(page)
    except PageNotAnInteger:
        history = paginator.page(1)
    except EmptyPage:
        history = paginator.page(paginator.num_pages)
    
    return render(request, 'encyclopedia/entry_history.html', {
        'entry': entry,
        'history': history,
        'paginator': paginator,
        'page_obj': history
    })

# 用户登录视图
def user_login(request):
    if request.user.is_authenticated:
        return redirect('user_profile')
    
    if request.method == 'POST':
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, f'欢迎回来，{username}！')
                return redirect('user_profile')
            else:
                messages.error(request, '用户名或密码错误')
    else:
        form = LoginForm()
    
    return render(request, 'encyclopedia/login.html', {'form': form, 'title': '用户登录'})

# 用户注册视图
def user_register(request):
    if request.user.is_authenticated:
        return redirect('user_profile')
    
    if request.method == 'POST':
        form = UserRegistrationForm(request.POST)
        if form.is_valid():
            user = form.save()
            messages.success(request, '注册成功！请登录')
            return redirect('user_login')
    else:
        form = UserRegistrationForm()
    
    return render(request, 'encyclopedia/register.html', {'form': form, 'title': '用户注册'})

# 用户退出登录
def user_logout(request):
    logout(request)
    messages.success(request, '已成功退出登录')
    return redirect('entry_list')

# 用户个人中心视图
@login_required
def user_profile(request):
    user = request.user
    # 获取用户创建的词条
    user_entries_list = Entry.objects.filter(author=user).order_by('-created_at')
    # 获取用户贡献的词条
    contributed_entries_list = Entry.objects.filter(contributors=user).exclude(author=user).order_by('-updated_at')
    
    # 为创建的词条添加分页
    user_paginator = Paginator(user_entries_list, 10)  # 每页显示10条
    user_page = request.GET.get('user_page')
    try:
        user_entries = user_paginator.page(user_page)
    except PageNotAnInteger:
        user_entries = user_paginator.page(1)
    except EmptyPage:
        user_entries = user_paginator.page(user_paginator.num_pages)
    
    # 为贡献的词条添加分页
    contributed_paginator = Paginator(contributed_entries_list, 10)  # 每页显示10条
    contributed_page = request.GET.get('contributed_page')
    try:
        contributed_entries = contributed_paginator.page(contributed_page)
    except PageNotAnInteger:
        contributed_entries = contributed_paginator.page(1)
    except EmptyPage:
        contributed_entries = contributed_paginator.page(contributed_paginator.num_pages)
    
    context = {
        'user': user,
        'user_entries': user_entries,
        'contributed_entries': contributed_entries,
        'title': '个人中心',
        'user_paginator': user_paginator,
        'user_page_obj': user_entries,
        'contributed_paginator': contributed_paginator,
        'contributed_page_obj': contributed_entries
    }
    
    return render(request, 'encyclopedia/profile.html', context)

# 帖子发布视图
@login_required
def post_create(request):
    if request.method == 'POST':
        form = PostForm(request.POST)
        if form.is_valid():
            post = form.save(commit=False)
            post.author = request.user
            post.save()
            return redirect('post_detail', post_id=post.id)
    else:
        form = PostForm()
    return render(request, 'encyclopedia/post_create.html', {'form': form})

# 帖子详情视图
def post_detail(request, post_id):
    post = get_object_or_404(Post, id=post_id, status='published')
    # 增加浏览量
    post.views += 1
    post.save()
    return render(request, 'encyclopedia/post_detail.html', {'post': post})

# 帖子列表视图
def post_list(request):
    posts = Post.objects.filter(status='published').order_by('-published_at')
    paginator = Paginator(posts, 10)  # 每页10条
    page = request.GET.get('page')
    try:
        posts = paginator.page(page)
    except PageNotAnInteger:
        posts = paginator.page(1)
    except EmptyPage:
        posts = paginator.page(paginator.num_pages)
    return render(request, 'encyclopedia/post_list.html', {'posts': posts})

# 帖子管理视图
@login_required
def post_manage(request):
    posts_list = Post.objects.filter(author=request.user).order_by('-created_at')
    
    # 添加分页
    paginator = Paginator(posts_list, 10)  # 每页显示10条
    page = request.GET.get('page')
    try:
        posts = paginator.page(page)
    except PageNotAnInteger:
        posts = paginator.page(1)
    except EmptyPage:
        posts = paginator.page(paginator.num_pages)
    
    context = {
        'posts': posts,
        'title': '我的帖子管理',
        'paginator': paginator,
        'page_obj': posts
    }
    return render(request, 'encyclopedia/post_manage.html', context)

# 帖子编辑视图
@login_required
def post_edit(request, post_id):
    post = get_object_or_404(Post, id=post_id, author=request.user)
    if request.method == 'POST':
        form = PostForm(request.POST, instance=post)
        if form.is_valid():
            post = form.save()
            return redirect('post_detail', post_id=post.id)
    else:
        form = PostForm(instance=post)
    return render(request, 'encyclopedia/post_edit.html', {'form': form, 'post': post})

# 帖子删除视图
@login_required
def post_delete(request, post_id):
    post = get_object_or_404(Post, id=post_id, author=request.user)
    if request.method == 'POST':
        post.delete()
        return redirect('post_manage')
    return render(request, 'encyclopedia/post_delete.html', {'post': post})
