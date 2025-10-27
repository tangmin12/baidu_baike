<template>
  <div class="entry-list">
    <div class="card mb-4">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3>词条列表</h3>
        <button class="btn btn-primary" @click="createEntry">创建词条</button>
      </div>
      <div class="card-body">
        <div v-if="paginatedEntries.length > 0" class="list-group">
          <div 
            v-for="entry in paginatedEntries" 
            :key="entry.id" 
            class="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <h5 class="mb-0">{{ entry.title }}</h5>
              <div class="d-flex flex-wrap gap-3 text-sm text-muted mt-1">
                <span>分类: {{ entry.category_name }}</span>
                <span v-if="entry.subcategory_name">子分类: {{ entry.subcategory_name }}</span>
                <span>创建时间: {{ formatDate(entry.created_at) }}</span>
              </div>
            </div>
            <div>
              <button class="btn btn-sm btn-info" @click="viewEntry(entry.id)">查看详情</button>
            </div>
          </div>
        </div>
        <div v-else class="alert alert-info">暂无词条数据</div>
        
        <!-- 分页控件 -->
        <div class="mt-4" v-if="totalPages > 1">
          <nav aria-label="Page navigation">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button class="page-link" @click="currentPage--" :disabled="currentPage === 1">上一页</button>
              </li>
              <li 
                v-for="page in pageNumbers" 
                :key="page" 
                class="page-item" 
                :class="{ active: page === currentPage }"
              >
                <button class="page-link" @click="currentPage = page">{{ page }}</button>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <button class="page-link" @click="currentPage++" :disabled="currentPage === totalPages">下一页</button>
              </li>
            </ul>
          </nav>
          <div class="text-center text-muted">
            共 {{ totalItems }} 条记录，第 {{ currentPage }} / {{ totalPages }} 页
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EntryList',
  data() {
    return {
      entries: [],
      currentPage: 1,
      pageSize: 5,
      loading: false
    }
  },
  computed: {
    totalItems() {
      return this.entries.length
    },
    totalPages() {
      return Math.ceil(this.totalItems / this.pageSize)
    },
    paginatedEntries() {
      const startIndex = (this.currentPage - 1) * this.pageSize
      const endIndex = startIndex + this.pageSize
      return this.entries.slice(startIndex, endIndex)
    },
    pageNumbers() {
      // 生成页码数组，最多显示10个页码
      const pages = []
      const maxVisiblePages = 10
      let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2))
      let endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1)
      
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
      
      return pages
    }
  },
  mounted() {
    // 从后端加载数据
    this.loadEntries()
  },
  methods: {
    loadEntries() {
      this.loading = true
      // 调用后端API获取词条列表
      fetch('http://localhost:8000/api/entries/')
        .then(response => response.json())
        .then(data => {
          // 转换数据格式以匹配前端显示需求
          this.entries = data.map(entry => ({
            id: entry.id,
            title: entry.title,
            category_name: entry.category.name,
            subcategory_name: entry.category.parent ? entry.category.parent.name : null,
            created_at: entry.created_at,
            // 其他可能需要的字段
          }))
        })
        .catch(error => {
          console.error('加载词条数据失败:', error)
          // 如果API调用失败，使用模拟数据
          this.entries = this.getMockEntries()
        })
        .finally(() => {
          this.loading = false
        })
    },
    getMockEntries() {
      // 当API不可用时提供模拟数据
      return [
        {
          id: 1,
          title: 'Python编程语言',
          category_name: '科技',
          subcategory_name: '计算机科学',
          created_at: '2024-01-15T10:00:00Z'
        },
        {
          id: 2,
          title: '秦始皇',
          category_name: '历史',
          subcategory_name: '中国历史',
          created_at: '2024-01-16T14:30:00Z'
        },
        {
          id: 3,
          title: '达·芬奇',
          category_name: '艺术',
          subcategory_name: '绘画',
          created_at: '2024-01-17T09:00:00Z'
        },
        {
          id: 4,
          title: '人工智能',
          category_name: '科技',
          subcategory_name: '人工智能',
          created_at: '2024-01-18T11:15:00Z'
        },
        {
          id: 5,
          title: '埃及金字塔',
          category_name: '历史',
          subcategory_name: '世界历史',
          created_at: '2024-01-19T13:45:00Z'
        },
        {
          id: 6,
          title: '红楼梦',
          category_name: '文化',
          subcategory_name: null,
          created_at: '2024-01-20T16:20:00Z'
        },
        {
          id: 7,
          title: '太阳系',
          category_name: '科学',
          subcategory_name: null,
          created_at: '2024-01-21T10:30:00Z'
        },
        {
          id: 8,
          title: '毕达哥拉斯定理',
          category_name: '科学',
          subcategory_name: null,
          created_at: '2024-01-22T15:10:00Z'
        }
      ]
    },
        {
          id: 1,
          title: 'Vue.js',
          summary: 'Vue.js是一个渐进式JavaScript框架，专注于构建用户界面',
          content: 'Vue (发音为 /vjuː/，类似 view) 是一款用于构建用户界面的 JavaScript 框架。它基于标准 HTML、CSS 和 JavaScript 构建，并提供了一套声明式的、组件化的编程模型，帮助开发者高效地开发用户界面，无论是简单还是复杂的界面。Vue 的核心库只关注视图层，不仅易于上手，还便于与第三方库或既有项目整合。',
          category_name: '前端技术',
          subcategory_name: 'JavaScript框架',
          tags: [{ id: 1, name: 'JavaScript' }, { id: 2, name: '框架' }, { id: 4, name: '前端' }, { id: 6, name: 'Vue' }],
          created_at: '2023-09-15T10:00:00Z',
          updated_at: '2023-10-26T12:00:00Z',
          author: {
            id: 1,
            username: 'zhangsan',
            nickname: '张三'
          },
          view_count: 12543,
          comment_count: 234,
          favorite_count: 890,
          rating: 4.8,
          importance: 'high',
          status: 'published',
          version: '3.3.4'
        },
        {
          id: 2,
          title: 'React',
          summary: 'React是一个用于构建用户界面的JavaScript库，由Facebook开发',
          content: 'React 是一个用于构建用户界面的 JavaScript 库。React 起源于 Facebook 的内部项目，该公司对市场上所有 JavaScript MVC 框架都不满意，就决定自己写一套，用来架设 Instagram（照片交友）的网站。React 拥有较高的性能，代码逻辑非常简单，越来越多的人已开始关注和使用它。',
          category_name: '前端技术',
          subcategory_name: 'JavaScript库',
          tags: [{ id: 1, name: 'JavaScript' }, { id: 3, name: '库' }, { id: 4, name: '前端' }, { id: 7, name: 'React' }],
          created_at: '2023-09-20T14:30:00Z',
          updated_at: '2023-10-25T15:30:00Z',
          author: {
            id: 2,
            username: 'lisi',
            nickname: '李四'
          },
          view_count: 25789,
          comment_count: 456,
          favorite_count: 1250,
          rating: 4.7,
          importance: 'high',
          status: 'published',
          version: '18.2.0'
        },
        {
          id: 3,
          title: 'Django',
          summary: 'Django是一个高级Python Web框架，鼓励快速开发和简洁实用的设计',
          content: 'Django 是一个开放源代码的 Web 应用框架，由 Python 写成。采用了 MVT 的软件设计模式，即模型（Model）、视图（View）和模板（Template）。它最初是被开发来用于管理劳伦斯出版集团旗下的一些以新闻内容为主的网站的，即是 CMS（内容管理系统）软件。并于 2005 年 7 月在 BSD 许可证下发布。',
          category_name: '后端技术',
          subcategory_name: 'Python框架',
          tags: [{ id: 8, name: 'Python' }, { id: 9, name: 'Web框架' }, { id: 5, name: '后端' }, { id: 10, name: 'Django' }],
          created_at: '2023-09-25T09:00:00Z',
          updated_at: '2023-10-24T10:00:00Z',
          author: {
            id: 3,
            username: 'wangwu',
            nickname: '王五'
          },
          view_count: 18902,
          comment_count: 189,
          favorite_count: 678,
          rating: 4.6,
          importance: 'medium',
          status: 'published',
          version: '4.2.5'
        },
        {
          id: 4,
          title: 'Flask',
          summary: 'Flask是一个轻量级的Python Web框架',
          content: 'Flask 是一个使用 Python 编写的轻量级 Web 应用框架。其 WSGI 工具箱采用 Werkzeug，模板引擎则使用 Jinja2。Flask 使用 BSD 授权。Flask 也被称为 "microframework"，因为它使用简单的核心，用 extension 增加其他功能。Flask 没有默认使用的数据库、窗体验证工具。',
          category_name: '后端技术',
          subcategory_name: 'Python框架',
          tags: [{ id: 8, name: 'Python' }, { id: 9, name: 'Web框架' }, { id: 5, name: '后端' }, { id: 11, name: 'Flask' }],
          created_at: '2023-09-30T11:15:00Z',
          updated_at: '2023-10-23T09:15:00Z',
          author: {
            id: 2,
            username: 'lisi',
            nickname: '李四'
          },
          view_count: 14321,
          comment_count: 156,
          favorite_count: 456,
          rating: 4.5,
          importance: 'medium',
          status: 'published',
          version: '2.3.3'
        },
        {
          id: 5,
          title: 'JavaScript',
          summary: 'JavaScript是一种具有函数优先的轻量级，解释型或即时编译型的编程语言',
          content: 'JavaScript（通常缩写为JS）是一种高级的、解释型的编程语言。JavaScript是一门基于原型、头等函数的语言，是一门多范式的语言，它支持函数式编程、命令式编程，以及面向对象编程。它提供语法来操控文本、数组、日期以及正则表达式等，不支持I/O，比如网络、存储和图形等，但这些都可以由它的宿主环境提供支持。',
          category_name: '编程语言',
          subcategory_name: '脚本语言',
          tags: [{ id: 1, name: 'JavaScript' }, { id: 12, name: '编程语言' }, { id: 4, name: '前端' }, { id: 5, name: '后端' }],
          created_at: '2023-10-01T13:30:00Z',
          updated_at: '2023-10-22T14:30:00Z',
          author: {
            id: 1,
            username: 'zhangsan',
            nickname: '张三'
          },
          view_count: 56789,
          comment_count: 678,
          favorite_count: 3245,
          rating: 4.9,
          importance: 'critical',
          status: 'published',
          version: 'ES2023'
        },
        {
          id: 6,
          title: 'TypeScript',
          summary: 'TypeScript是JavaScript的超集，添加了静态类型定义',
          content: 'TypeScript 是 JavaScript 的超集，扩展了 JavaScript 的语法，因此现有的 JavaScript 代码可与 TypeScript 一起工作无需任何修改，TypeScript 通过类型注解提供编译时的静态类型检查。TypeScript 可处理已有的 JavaScript 代码，并只对其中的 TypeScript 代码进行编译。',
          category_name: '编程语言',
          subcategory_name: 'JavaScript超集',
          tags: [{ id: 1, name: 'JavaScript' }, { id: 12, name: '编程语言' }, { id: 13, name: 'TypeScript' }, { id: 4, name: '前端' }],
          created_at: '2023-10-05T16:45:00Z',
          updated_at: '2023-10-21T16:45:00Z',
          author: {
            id: 3,
            username: 'wangwu',
            nickname: '王五'
          },
          view_count: 28901,
          comment_count: 345,
          favorite_count: 1567,
          rating: 4.7,
          importance: 'high',
          status: 'published',
          version: '5.2.2'
        },
        {
          id: 7,
          title: 'Python',
          summary: 'Python是一种解释型、面向对象、动态数据类型的高级程序设计语言',
          content: 'Python是一种广泛使用的解释型、高级的通用编程语言。Python的设计哲学强调代码的可读性和简洁的语法。相比于C++或Java，Python让开发者能够用更少的代码表达想法。Python支持多种编程范式，包括面向对象、命令式、函数式和过程式编程。',
          category_name: '编程语言',
          subcategory_name: '高级语言',
          tags: [{ id: 8, name: 'Python' }, { id: 12, name: '编程语言' }, { id: 5, name: '后端' }, { id: 14, name: '数据分析' }],
          created_at: '2023-10-02T09:00:00Z',
          updated_at: '2023-10-20T11:30:00Z',
          author: {
            id: 4,
            username: 'zhaoliu',
            nickname: '赵六'
          },
          view_count: 45678,
          comment_count: 567,
          favorite_count: 2890,
          rating: 4.8,
          importance: 'critical',
          status: 'published',
          version: '3.11.5'
        },
        {
          id: 8,
          title: 'MySQL',
          summary: 'MySQL是一个关系型数据库管理系统',
          content: 'MySQL是一个关系型数据库管理系统，由瑞典MySQL AB公司开发，目前属于Oracle旗下产品。MySQL是最流行的关系型数据库管理系统之一，在WEB应用方面，MySQL是最好的RDBMS(Relational Database Management System，关系数据库管理系统)应用软件之一。',
          category_name: '数据库',
          subcategory_name: '关系型数据库',
          tags: [{ id: 15, name: 'MySQL' }, { id: 16, name: '数据库' }, { id: 17, name: 'SQL' }, { id: 5, name: '后端' }],
          created_at: '2023-10-08T14:00:00Z',
          updated_at: '2023-10-19T10:00:00Z',
          author: {
            id: 5,
            username: 'sunqi',
            nickname: '孙七'
          },
          view_count: 32123,
          comment_count: 234,
          favorite_count: 1234,
          rating: 4.6,
          importance: 'high',
          status: 'published',
          version: '8.1.0'
        },
        {
          id: 9,
          title: 'MongoDB',
          summary: 'MongoDB是一个基于分布式文件存储的NoSQL数据库系统',
          content: 'MongoDB是一个基于分布式文件存储的数据库。由C++语言编写。旨在为WEB应用提供可扩展的高性能数据存储解决方案。MongoDB是一个介于关系数据库和非关系数据库之间的产品，是非关系数据库当中功能最丰富，最像关系数据库的。',
          category_name: '数据库',
          subcategory_name: 'NoSQL数据库',
          tags: [{ id: 18, name: 'MongoDB' }, { id: 16, name: '数据库' }, { id: 19, name: 'NoSQL' }, { id: 5, name: '后端' }],
          created_at: '2023-10-10T15:30:00Z',
          updated_at: '2023-10-18T16:45:00Z',
          author: {
            id: 2,
            username: 'lisi',
            nickname: '李四'
          },
          view_count: 19876,
          comment_count: 189,
          favorite_count: 789,
          rating: 4.4,
          importance: 'medium',
          status: 'published',
          version: '7.0.2'
        },
        {
          id: 10,
          title: 'Git',
          summary: 'Git是一个开源的分布式版本控制系统',
          content: 'Git是一个开源的分布式版本控制系统，可以有效、高速地处理从很小到非常大的项目版本管理。Git 是 Linus Torvalds 为了帮助管理 Linux 内核开发而开发的一个开放源码的版本控制软件。Git与常用的版本控制工具CVS、Subversion等不同，它采用了分布式版本库的方式，不必服务器端软件支持。',
          category_name: '开发工具',
          subcategory_name: '版本控制',
          tags: [{ id: 20, name: 'Git' }, { id: 21, name: '版本控制' }, { id: 22, name: '开发工具' }, { id: 23, name: '分布式' }],
          created_at: '2023-10-12T11:15:00Z',
          updated_at: '2023-10-17T09:00:00Z',
          author: {
            id: 1,
            username: 'zhangsan',
            nickname: '张三'
          },
          view_count: 27654,
          comment_count: 312,
          favorite_count: 1456,
          rating: 4.8,
          importance: 'high',
          status: 'published',
          version: '2.42.0'
        }
      ]
    }
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    viewEntry(id) {
      console.log('查看词条:', id)
      // 跳转到React详情页
      window.location.href = `#/entry/${id}`
    },
    editEntry(id) {
      console.log('编辑词条:', id)
      window.location.href = `#/edit/${id}`
    },
    createEntry() {
      console.log('创建词条')
      window.location.href = '#/create'
    }
  }
}
</script>

<style scoped>
.entry-list {
  max-width: 100%;
}

.list-group-item {
  cursor: pointer;
  transition: background-color 0.2s;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}
</style>