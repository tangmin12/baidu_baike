from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from encyclopedia.models import Entry, Category, Tag, Post, EntryHistory
import random
import datetime

class Command(BaseCommand):
    help = '生成测试数据以验证分页功能'
    
    def handle(self, *args, **kwargs):
        # 创建测试用户
        self.stdout.write('创建测试用户...')
        users = []
        for i in range(5):
            username = f'testuser{i+1}'
            user, created = User.objects.get_or_create(
                username=username,
                defaults={
                    'email': f'{username}@example.com',
                    'password': 'testpassword123'
                }
            )
            if created:
                user.set_password('testpassword123')
                user.save()
            users.append(user)
        self.stdout.write(self.style.SUCCESS('测试用户创建完成'))
        
        # 创建测试分类
        self.stdout.write('创建测试分类...')
        categories = []
        category_names = ['科技', '历史', '文化', '艺术', '体育', '科学', '教育', '娱乐', '健康', '生活']
        for i, name in enumerate(category_names):
            # 确保slug唯一性
            slug = f'{name.lower()}-{i+1}'
            category, created = Category.objects.get_or_create(
                name=name,
                defaults={'slug': slug}
            )
            # 如果分类已存在但slug有问题，更新slug
            if not created and not category.slug:
                category.slug = slug
                category.save()
            categories.append(category)
        self.stdout.write(self.style.SUCCESS('测试分类创建完成'))
        
        # 创建测试标签
        self.stdout.write('创建测试标签...')
        tags = []
        tag_names = ['人工智能', '古代文明', '文学', '音乐', '足球', '物理', '数学', '电影', '营养', '旅行']
        for i, name in enumerate(tag_names):
            # 确保slug唯一性
            slug = f'{name.lower().replace(" ", "-")}-{i+1}'
            tag, created = Tag.objects.get_or_create(
                name=name,
                defaults={'slug': slug}
            )
            # 如果标签已存在但slug有问题，更新slug
            if not created and not tag.slug:
                tag.slug = slug
                tag.save()
            tags.append(tag)
        self.stdout.write(self.style.SUCCESS('测试标签创建完成'))
        
        # 创建测试词条
        self.stdout.write('创建测试词条...')
        import time
        timestamp = int(time.time())
        for i in range(50):  # 创建50个词条
            unique_id = f'{i+1}-{timestamp}-{random.randint(100, 999)}'
            title = f'测试词条{unique_id}'
            content = f'这是测试词条{unique_id}的内容。\n' * 5  # 生成一些段落
            author = random.choice(users)
            category = random.choice(categories)
            
            # 确保slug唯一性
            slug = f'test-entry-{unique_id}'
            entry = Entry.objects.create(
                title=title,
                content=content,
                status='published',
                author=author,
                category=category,
                slug=slug,
                created_at=datetime.datetime.now() - datetime.timedelta(days=i),
                updated_at=datetime.datetime.now() - datetime.timedelta(days=i)
            )
            
            # 添加随机标签
            num_tags = random.randint(1, 3)
            selected_tags = random.sample(tags, num_tags)
            entry.tags.set(selected_tags)
            
            # 添加一些历史记录
            for j in range(random.randint(2, 5)):
                history_user = random.choice(users)
                EntryHistory.objects.create(
                    entry=entry,
                    title=f'测试词条{i+1}的历史版本{j}',
                    content=f'这是测试词条{i+1}的历史版本{j}的内容。\n' * 3,
                    editor=history_user,
                    created_at=datetime.datetime.now() - datetime.timedelta(days=i+j/10)
                )
        self.stdout.write(self.style.SUCCESS('测试词条创建完成'))
        
        # 创建测试帖子
        self.stdout.write('创建测试帖子...')
        for i in range(30):  # 创建30个帖子
            title = f'测试帖子{i+1}'
            content = f'这是测试帖子{i+1}的内容。\n' * 3  # 生成一些段落
            author = random.choice(users)
            
            Post.objects.create(
                title=title,
                content=content,
                author=author,
                likes=random.randint(0, 100),
                views=random.randint(100, 1000),
                created_at=datetime.datetime.now() - datetime.timedelta(days=i/2),
                updated_at=datetime.datetime.now() - datetime.timedelta(days=i/2)
            )
        self.stdout.write(self.style.SUCCESS('测试帖子创建完成'))
        
        self.stdout.write(self.style.SUCCESS('所有测试数据生成完成！'))