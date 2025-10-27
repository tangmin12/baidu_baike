from django.db import models
from django.utils import timezone
from django.contrib.auth.models import User

# 分类模型 - 支持层级结构
class Category(models.Model):
    name = models.CharField(max_length=100, verbose_name='分类名称')
    description = models.TextField(blank=True, verbose_name='分类描述')
    parent = models.ForeignKey('self', null=True, blank=True, on_delete=models.SET_NULL, related_name='children', verbose_name='父分类')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='创建时间')
    slug = models.SlugField(max_length=100, unique=True, blank=True, verbose_name='URL别名')
    
    class Meta:
        verbose_name = '分类'
        verbose_name_plural = '分类'
        ordering = ['name']
    
    def __str__(self):
        return self.name
    
    def get_full_path(self):
        """获取完整的分类路径"""
        path = [self.name]
        parent = self.parent
        while parent:
            path.append(parent.name)
            parent = parent.parent
        return ' > '.join(reversed(path))

# 标签模型
class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True, verbose_name='标签名称')
    slug = models.SlugField(max_length=50, unique=True, blank=True, verbose_name='URL别名')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='创建时间')
    
    class Meta:
        verbose_name = '标签'
        verbose_name_plural = '标签'
        ordering = ['name']
    
    def __str__(self):
        return self.name

# 词条模型
class Entry(models.Model):
    # 基本信息
    title = models.CharField(max_length=200, unique=True, verbose_name='标题')
    content = models.TextField(verbose_name='内容')
    summary = models.TextField(max_length=500, blank=True, verbose_name='摘要')
    
    # 分类与标签
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='entries', verbose_name='主分类')
    tags = models.ManyToManyField(Tag, blank=True, related_name='entries', verbose_name='标签')
    
    # 状态与元数据
    STATUS_CHOICES = (
        ('draft', '草稿'),
        ('published', '已发布'),
        ('reviewing', '审核中'),
        ('rejected', '已拒绝'),
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft', verbose_name='状态')
    
    # 作者信息
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='entries', verbose_name='作者')
    contributors = models.ManyToManyField(User, blank=True, related_name='contributed_entries', verbose_name='贡献者')
    
    # 统计信息
    view_count = models.IntegerField(default=0, verbose_name='浏览次数')
    edit_count = models.IntegerField(default=0, verbose_name='编辑次数')
    
    # SEO相关
    slug = models.SlugField(max_length=200, unique=True, blank=True, verbose_name='URL别名')
    keywords = models.CharField(max_length=200, blank=True, verbose_name='关键词')
    
    # 时间戳
    created_at = models.DateTimeField(default=timezone.now, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')
    published_at = models.DateTimeField(null=True, blank=True, verbose_name='发布时间')
    
    # 来源信息
    source = models.CharField(max_length=200, blank=True, verbose_name='信息来源')
    references = models.TextField(blank=True, verbose_name='参考文献')
    
    class Meta:
        verbose_name = '词条'
        verbose_name_plural = '词条'
        ordering = ['-updated_at']
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        # 如果首次发布，设置发布时间
        if self.status == 'published' and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

# 词条历史记录模型
class EntryHistory(models.Model):
    entry = models.ForeignKey(Entry, on_delete=models.CASCADE, related_name='history', verbose_name='词条')
    title = models.CharField(max_length=200, verbose_name='标题')
    content = models.TextField(verbose_name='内容')
    editor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='edit_history', verbose_name='编辑者')
    edit_reason = models.TextField(blank=True, verbose_name='编辑原因')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='编辑时间')
    
    class Meta:
        verbose_name = '词条历史'
        verbose_name_plural = '词条历史'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.entry.title} - {self.created_at}"

# 帖子模型
class Post(models.Model):
    STATUS_CHOICES = (
        ('draft', '草稿'),
        ('published', '已发布'),
    )
    
    title = models.CharField(max_length=200, verbose_name='标题')
    content = models.TextField(verbose_name='内容')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts', verbose_name='作者')
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='published', verbose_name='状态')
    views = models.PositiveIntegerField(default=0, verbose_name='浏览量')
    likes = models.PositiveIntegerField(default=0, verbose_name='点赞数')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')
    published_at = models.DateTimeField(null=True, blank=True, verbose_name='发布时间')

    class Meta:
        verbose_name = '帖子'
        verbose_name_plural = '帖子'
        ordering = ['-created_at']

    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        # 如果状态从草稿变为已发布，则设置发布时间
        if self.status == 'published' and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)
