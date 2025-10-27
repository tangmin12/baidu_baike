from django.core.management.base import BaseCommand
from django.utils import timezone
from django.contrib.auth.models import User
from encyclopedia.models import Category, Tag, Entry

class Command(BaseCommand):
    help = '填充初始数据到数据库'

    def handle(self, *args, **kwargs):
        self.stdout.write('开始填充数据...')
        
        # 创建或获取管理员用户
        try:
            admin = User.objects.get(username='admin')
            self.stdout.write('已找到管理员用户')
        except User.DoesNotExist:
            admin = User.objects.create_superuser(
                username='admin',
                email='admin@example.com',
                password='admin123'
            )
            self.stdout.write('创建了管理员用户: admin/admin123')
        
        # 创建分类
        categories_data = [
            {'name': '科技', 'description': '科技相关词条'},
            {'name': '历史', 'description': '历史相关词条'},
            {'name': '文化', 'description': '文化相关词条'},
            {'name': '艺术', 'description': '艺术相关词条'},
            {'name': '科学', 'description': '科学相关词条'},
        ]
        
        categories = {}
        for cat_data in categories_data:
            cat, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'slug': cat_data['name'].lower().replace(' ', '-'),
                }
            )
            categories[cat.name] = cat
            if created:
                self.stdout.write(f'创建分类: {cat.name}')
        
        # 创建子分类
        subcategories_data = [
            {'name': '计算机科学', 'parent': categories['科技']},
            {'name': '人工智能', 'parent': categories['科技']},
            {'name': '中国历史', 'parent': categories['历史']},
            {'name': '世界历史', 'parent': categories['历史']},
            {'name': '绘画', 'parent': categories['艺术']},
        ]
        
        for subcat_data in subcategories_data:
            subcat, created = Category.objects.get_or_create(
                name=subcat_data['name'],
                defaults={
                    'parent': subcat_data['parent'],
                    'slug': subcat_data['name'].lower().replace(' ', '-'),
                }
            )
            categories[subcat.name] = subcat
            if created:
                self.stdout.write(f'创建子分类: {subcat.name} -> {subcat_data["parent"].name}')
        
        # 创建标签
        tags_data = ['Python', 'Django', '历史人物', '古代文明', '现代艺术', '天文', '数学', '文学']
        
        tags = {}
        for tag_name in tags_data:
            tag, created = Tag.objects.get_or_create(
                name=tag_name,
                defaults={'slug': tag_name.lower().replace(' ', '-')}
            )
            tags[tag_name] = tag
            if created:
                self.stdout.write(f'创建标签: {tag_name}')
        
        # 创建词条
        entries_data = [
            {
                'title': 'Python编程语言',
                'content': '''Python是一种广泛使用的解释型、高级和通用的编程语言。Python的设计哲学强调代码的可读性和简洁的语法（尤其是使用空格缩进划分代码块，而非使用大括号或关键词）。Python让开发者能够用更少的代码行表达想法，不管是小型还是大型程序，该语言都试图让程序的结构清晰明了。

Python支持多种编程范式，包括结构化、面向对象和函数式编程。其动态类型系统和垃圾回收功能使其成为一种面向对象、命令式、函数式和过程式编程的语言。它具有动态语义，并且解释器通常可以在许多操作系统上使用，允许Python代码在不同系统之间具有高度的可移植性。

Python的标准库广泛，被描述为"内置电池"，提供了覆盖领域广泛的工具，如字符串处理、Internet协议、软件开发和系统管理。Python的社区也开发了许多第三方库，如NumPy、SciPy、Django和PyTorch等，扩展了语言的功能。''',
                'summary': 'Python是一种解释型、高级和通用的编程语言，强调代码可读性和简洁语法。',
                'category': categories['计算机科学'],
                'tags': [tags['Python'], tags['Django']],
                'status': 'published'
            },
            {
                'title': '秦始皇',
                'content': '''秦始皇（前259年—前210年），嬴姓，赵氏，名政，又称赵政、祖龙，也有吕政一说。秦庄襄王和赵姬之子。中国历史上著名的政治家、战略家、改革家，首次完成中国大一统的政治人物，也是中国第一个称皇帝的君主。

秦始皇出生于赵国都城邯郸（今河北邯郸），后回到秦国。前247年，13岁时即王位。前238年，平定长信侯嫪毐的叛乱，之后又除掉权臣吕不韦，开始亲政。重用李斯、王翦等人，自前230年至前221年，先后灭韩、赵、魏、楚、燕、齐六国，完成了统一中国大业，建立起一个中央集权的统一的多民族国家——秦朝。

公元前221年，秦统一六国之后，秦王嬴政认为自己"德兼三皇，功过五帝"，于是采用三皇之"皇"、五帝之"帝"构成"皇帝"的称号，是中国历史上第一个使用"皇帝"称号的君主，所以自称"始皇帝"。同时在中央实行三公九卿，管理国家大事；地方上废除分封制，代以郡县制；同时书同文，车同轨，统一货币、度量衡。对外北击匈奴，南征百越，修筑万里长城；修筑灵渠，沟通长江和珠江水系。但是到了晚年，秦始皇求仙梦想长生，苛政虐民，扼杀民智，动摇了秦朝统治的根基。前210年，秦始皇东巡途中驾崩于邢台沙丘。

秦始皇奠定中国两千余年政治制度基本格局，被明代思想家李贽誉为"千古一帝"。''',
                'summary': '秦始皇是中国历史上第一个称皇帝的君主，完成了中国的大一统。',
                'category': categories['中国历史'],
                'tags': [tags['历史人物']],
                'status': 'published'
            },
            {
                'title': '达·芬奇',
                'content': '''列奥纳多·达·芬奇（Leonardo da Vinci，儒略历1452年4月15日—1519年5月2日），意大利文艺复兴时期的艺术家、科学家、发明家，与米开朗基罗和拉斐尔并称"文艺复兴三杰"。

达·芬奇出生于佛罗伦萨共和国芬奇镇（Vinci），父亲是一名公证人，母亲是一名农妇。他从小展现出非凡的艺术天赋，14岁时进入佛罗伦萨艺术家安德烈亚·德尔·韦罗基奥的工作室学习。

达·芬奇不仅是一位杰出的画家，创作了《蒙娜丽莎》《最后的晚餐》等世界名画，还是一位通才，在科学、工程、解剖学、音乐、建筑等多个领域都有深入研究和重要发现。他的笔记中包含了大量的发明设计，如飞行器、坦克、潜水服等，这些构想超前于他的时代数百年。

达·芬奇的艺术和科学成就对后世产生了深远影响，被誉为"文艺复兴时期最完美的代表"。他的作品和思想体现了人文主义精神，强调对自然和人体的精确观察与表现。''',
                'summary': '达·芬奇是意大利文艺复兴时期的艺术家、科学家和发明家，是文艺复兴三杰之一。',
                'category': categories['艺术'],
                'tags': [tags['现代艺术']],
                'status': 'published'
            },
            {
                'title': '人工智能',
                'content': '''人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，它试图了解智能的实质，并生产出一种新的能以人类智能相似的方式做出反应的智能机器。该领域的研究包括机器人、语言识别、图像识别、自然语言处理和专家系统等。

人工智能的概念在20世纪50年代被正式提出，经过几十年的发展，已经从理论研究走向了实际应用。人工智能的发展大致可以分为三个阶段：第一代是符号主义AI，主要基于逻辑推理；第二代是连接主义AI，主要基于神经网络；第三代是统计学习AI，结合了大数据和深度学习等技术。

人工智能在多个领域都有广泛应用，如医疗诊断、金融分析、自动驾驶、智能客服等。随着技术的不断进步，人工智能也面临着伦理、安全和隐私等方面的挑战。

深度学习是当前人工智能领域的热门研究方向，它通过模拟人脑的神经网络结构，使用多层神经网络进行特征提取和模式识别，在图像识别、语音识别等领域取得了突破性进展。''',
                'summary': '人工智能是计算机科学的一个分支，研究如何使机器具有类似人类的智能。',
                'category': categories['人工智能'],
                'tags': [tags['Python'], tags['Django']],
                'status': 'published'
            },
            {
                'title': '埃及金字塔',
                'content': '''埃及金字塔是古埃及法老（即国王）的陵墓，是古埃及文明的象征。金字塔主要分布在今天的埃及吉萨、萨卡拉和达舒尔等地，其中最著名的是吉萨金字塔群，包括胡夫金字塔、哈夫拉金字塔和门卡乌拉金字塔。

胡夫金字塔是埃及最大的金字塔，也是世界上最大的金字塔，建于公元前2580年左右，高约146.5米（现高约137米），由约230万块平均重2.5吨的石块砌成。金字塔的建造过程展示了古埃及人非凡的工程技术和组织能力。

金字塔不仅是陵墓，也是古埃及宗教和天文学思想的体现。金字塔的朝向精确对应着天上的星座，尤其是猎户座的腰带三星，反映了古埃及人对天文学的深入研究。

关于金字塔的建造方法，历史学家和考古学家提出了多种理论，包括使用坡道系统、杠杆和滚轴等工具。尽管如此，金字塔的精确建造和巨大规模仍然是人类文明史上的奇迹之一。''',
                'summary': '埃及金字塔是古埃及法老的陵墓，是古埃及文明的象征和人类建筑史上的奇迹。',
                'category': categories['世界历史'],
                'tags': [tags['古代文明']],
                'status': 'published'
            },
            {
                'title': '红楼梦',
                'content': '''《红楼梦》，中国古典四大名著之首，清代作家曹雪芹创作的章回体长篇小说，又名《石头记》《金玉缘》。小说以贾、史、王、薛四大家族的兴衰为背景，以富贵公子贾宝玉为视角，以贾宝玉与林黛玉、薛宝钗的爱情婚姻悲剧为主线，描绘了一批举止见识出于须眉之上的闺阁佳人的人生百态，展现了真正的人性美和悲剧美，可以说是一部从各个角度展现中国古代社会百态的史诗性著作。

《红楼梦》版本有120回"程本"和80回"脂本"两大系统。程本为程伟元排印的印刷本，脂本为脂砚斋在不同时期抄评的早期手抄本。脂本是程本的底本。

《红楼梦》是一部百科全书式的长篇小说，以宝黛爱情悲剧为主线，以四大家族的荣辱兴衰为背景，描绘了18世纪中国封建社会的方方面面，以及封建专制下新兴资本主义民主思想的萌动。全书结构宏大、情节委婉、细节精致，人物形象栩栩如生，声口毕现，堪称中国古代小说中的经典之作。

《红楼梦》在中国文学史上具有崇高的地位和深远的影响，被誉为"中国封建社会的百科全书"，"中国古典小说的巅峰之作"。''',
                'summary': '《红楼梦》是中国古典四大名著之首，描绘了贾、史、王、薛四大家族的兴衰和宝黛爱情悲剧。',
                'category': categories['文化'],
                'tags': [tags['文学']],
                'status': 'published'
            },
            {
                'title': '太阳系',
                'content': '''太阳系是以太阳为中心，由八大行星、矮行星、卫星、小行星、彗星、流星体和行星际物质组成的天体系统。太阳位于太阳系的中心，质量占太阳系总质量的99.86%。

八大行星按照离太阳由近及远的顺序依次是：水星、金星、地球、火星、木星、土星、天王星和海王星。其中，木星是太阳系中最大的行星，质量超过其他所有行星的总和。

太阳系的形成大约始于46亿年前，由一个巨大的分子云坍缩形成。太阳占据了太阳系大部分质量，其余物质则形成了行星、卫星和其他小天体。

除了八大行星外，太阳系中还有矮行星（如冥王星、谷神星等）、卫星（如月球、木卫二等）、小行星带（位于火星和木星之间）、柯伊伯带（位于海王星轨道之外）以及奥尔特云（可能存在的太阳系最外层结构）。

太阳系中的行星可分为两类：类地行星（水星、金星、地球、火星）和类木行星（木星、土星、天王星、海王星）。类地行星体积较小，密度较高，主要由岩石和金属组成；类木行星体积巨大，密度较低，主要由气体和冰组成。''',
                'summary': '太阳系是以太阳为中心，由八大行星、矮行星、卫星等天体组成的系统。',
                'category': categories['科学'],
                'tags': [tags['天文']],
                'status': 'published'
            },
            {
                'title': '毕达哥拉斯定理',
                'content': '''毕达哥拉斯定理（Pythagorean theorem），又称为勾股定理，是一个基本的几何定理，指直角三角形的两条直角边的平方和等于斜边的平方。如果设直角三角形的两条直角边长度分别是a和b，斜边长度是c，那么可以用数学公式表示为：a² + b² = c²。

这个定理在中国古代数学著作《周髀算经》中就有记载，被称为"勾股定理"，其中"勾三股四弦五"的特例早于毕达哥拉斯时代。在西方，这个定理被认为是由古希腊数学家毕达哥拉斯（约公元前570年—约公元前495年）及其学派证明的，因此得名毕达哥拉斯定理。

毕达哥拉斯定理在几何学、三角学、物理学等领域都有广泛应用，是数学中最基本、最重要的定理之一。它不仅在理论上有重要价值，在实际应用中也非常有用，如测量、建筑、导航等领域。

毕达哥拉斯定理的证明方法有很多种，据统计超过300种，包括几何证明、代数证明、微积分证明等。其中最著名的证明可能是欧几里得在《几何原本》中给出的证明。''',
                'summary': '毕达哥拉斯定理（勾股定理）指出直角三角形的两条直角边的平方和等于斜边的平方。',
                'category': categories['科学'],
                'tags': [tags['数学']],
                'status': 'published'
            },
        ]
        
        for entry_data in entries_data:
            entry, created = Entry.objects.get_or_create(
                title=entry_data['title'],
                defaults={
                    'content': entry_data['content'],
                    'summary': entry_data['summary'],
                    'category': entry_data['category'],
                    'status': entry_data['status'],
                    'author': admin,
                    'created_at': timezone.now(),
                    'published_at': timezone.now(),
                    'slug': entry_data['title'].lower().replace(' ', '-'),
                    'view_count': 10,
                    'edit_count': 1,
                }
            )
            
            # 添加标签
            for tag in entry_data['tags']:
                entry.tags.add(tag)
            
            if created:
                self.stdout.write(f'创建词条: {entry.title}')
        
        self.stdout.write('数据填充完成！')