from django.urls import path
from . import views

urlpatterns = [
    # 首页 - 显示所有词条
    path('', views.entry_list, name='entry_list'),
    # 词条详情页
    path('entry/<int:entry_id>/', views.entry_detail, name='entry_detail'),
    # 创建词条
    path('entry/create/', views.entry_create, name='entry_create'),
    # 更新词条
    path('entry/<int:entry_id>/update/', views.entry_update, name='entry_update'),
    # 删除词条
    path('entry/<int:entry_id>/delete/', views.entry_delete, name='entry_delete'),
    # 词条历史
    path('entry/<int:entry_id>/history/', views.entry_history, name='entry_history'),
    # 分类列表页
    path('categories/', views.category_list, name='category_list'),
    # 创建分类
    path('category/create/', views.category_create, name='category_create'),
    # 按分类查看词条
    path('category/<int:category_id>/', views.category_entries, name='category_entries'),
    # 更新分类
    path('category/<int:category_id>/update/', views.category_update, name='category_update'),
    # 删除分类
    path('category/<int:category_id>/delete/', views.category_delete, name='category_delete'),
    # 标签列表页
    path('tags/', views.tag_list, name='tag_list'),
    # 按标签查看词条
    path('tag/<int:tag_id>/', views.tag_entries, name='tag_entries'),
    # 创建标签
    path('tag/create/', views.tag_create, name='tag_create'),
    # 更新标签
    path('tag/<int:tag_id>/update/', views.tag_update, name='tag_update'),
    # 删除标签
    path('tag/<int:tag_id>/delete/', views.tag_delete, name='tag_delete'),
    # 热门词条
    path('popular/', views.popular_entries, name='popular_entries'),
    # 最近更新
    path('recent/', views.recent_updates, name='recent_updates'),
    # 搜索功能
    path('search/', views.entry_search, name='entry_search'),
    # 高级筛选
    path('filter/', views.advanced_filter, name='advanced_filter'),
    # 用户管理相关路由
    path('login/', views.user_login, name='user_login'),
    path('register/', views.user_register, name='user_register'),
    path('logout/', views.user_logout, name='user_logout'),
    path('profile/', views.user_profile, name='user_profile'),
    
    # 帖子相关路由
    path('posts/', views.post_list, name='post_list'),
    path('post/<int:post_id>/', views.post_detail, name='post_detail'),
    path('post/create/', views.post_create, name='post_create'),
    path('post/manage/', views.post_manage, name='post_manage'),
    path('post/<int:post_id>/edit/', views.post_edit, name='post_edit'),
    path('post/<int:post_id>/delete/', views.post_delete, name='post_delete'),
]