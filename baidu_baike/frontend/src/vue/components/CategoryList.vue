<template>
  <div class="category-list">
    <div class="card mb-4">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3>分类管理</h3>
        <button class="btn btn-primary" @click="createCategory">创建分类</button>
      </div>
      <div class="card-body">
        <div v-if="categories.length > 0">
          <div 
            v-for="category in categories" 
            :key="category.id" 
            class="border p-3 mb-3 rounded"
          >
            <div class="d-flex justify-content-between align-items-center">
              <div class="flex-grow-1">
                <div class="d-flex items-center gap-2 mb-2">
                  <div :style="{ color: category.color }" class="text-xl">
                    <i :class="`bi ${category.icon}`"></i>
                  </div>
                  <h5 class="card-title m-0 d-flex items-center gap-2">
                    {{ category.name }}
                    <span v-if="category.featured" class="badge bg-warning">推荐</span>
                    <span class="badge" :style="{ backgroundColor: category.color }">
                      {{ category.entry_count }} 词条
                    </span>
                  </h5>
                </div>
                <p class="card-text text-muted small mb-2">{{ category.description }}</p>
                <div class="d-flex flex-wrap gap-3 text-xs text-muted mb-2">
                  <span><i class="bi bi-eye"></i> {{ category.view_count.toLocaleString() }} 浏览</span>
                  <span>创建: {{ formatDate(category.created_at) }}</span>
                  <span>更新: {{ formatDate(category.updated_at) }}</span>
                  <span>最后更新: {{ category.last_updated_by.nickname }}</span>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <span v-if="category.parent_id" class="badge bg-info text-xs">子分类</span>
                  <span v-else class="badge bg-success text-xs">主分类</span>
                  <span v-if="category.parent_id" class="text-sm text-muted">
                    父分类: {{ getParentCategoryName(category.parent_id) }}
                  </span>
                </div>
              </div>
              <div class="mt-3">
                <button class="btn btn-sm btn-warning" @click="editCategory(category.id)">编辑</button>
                <button class="btn btn-sm btn-danger ml-2" @click="deleteCategory(category.id)">删除</button>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="alert alert-info">暂无分类数据</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CategoryList',
  data() {
    return {
      categories: [
        {
          id: 1,
          name: '前端技术',
          entry_count: 156,
          view_count: 125678,
          parent_id: null,
          created_at: '2023-10-01T10:00:00Z',
          updated_at: '2023-10-28T14:30:00Z',
          description: '前端开发相关的技术、框架和工具，包括HTML、CSS、JavaScript等基础技术和各类前端框架',
          status: 'active',
          sort_order: 1,
          icon: 'bi-layers',
          color: '#4285F4',
          featured: true,
          last_updated_by: { id: 1, username: 'zhangsan', nickname: '张三' }
        },
        {
          id: 2,
          name: '后端技术',
          entry_count: 203,
          view_count: 145890,
          parent_id: null,
          created_at: '2023-10-01T10:30:00Z',
          updated_at: '2023-10-27T16:45:00Z',
          description: '后端开发相关的技术、框架和工具，包括服务器端编程语言、Web框架、API开发等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-server',
          color: '#34A853',
          featured: true,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        },
        {
          id: 3,
          name: 'JavaScript框架',
          entry_count: 48,
          view_count: 67890,
          parent_id: 1,
          created_at: '2023-10-02T14:00:00Z',
          updated_at: '2023-10-26T09:15:00Z',
          description: 'JavaScript相关的前端框架，包括Vue.js、React、Angular等主流框架',
          status: 'active',
          sort_order: 1,
          icon: 'bi-code',
          color: '#FBBC05',
          featured: true,
          last_updated_by: { id: 3, username: 'wangwu', nickname: '王五' }
        },
        {
          id: 4,
          name: 'Python框架',
          entry_count: 35,
          view_count: 54321,
          parent_id: 2,
          created_at: '2023-10-02T15:00:00Z',
          updated_at: '2023-10-25T11:30:00Z',
          description: 'Python相关的后端框架，包括Django、Flask、FastAPI等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-file-code',
          color: '#EA4335',
          featured: false,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        },
        {
          id: 5,
          name: '编程语言',
          entry_count: 98,
          view_count: 189000,
          parent_id: null,
          created_at: '2023-10-01T11:00:00Z',
          updated_at: '2023-10-28T10:00:00Z',
          description: '各种编程语言的介绍、教程和最佳实践，包括JavaScript、Python、Java、C++等',
          status: 'active',
          sort_order: 3,
          icon: 'bi-terminal',
          color: '#8C24F5',
          featured: true,
          last_updated_by: { id: 4, username: 'zhaoliu', nickname: '赵六' }
        },
        {
          id: 6,
          name: '数据库',
          entry_count: 67,
          view_count: 98765,
          parent_id: null,
          created_at: '2023-10-01T11:30:00Z',
          updated_at: '2023-10-27T13:45:00Z',
          description: '数据库相关技术和工具，包括关系型数据库和NoSQL数据库',
          status: 'active',
          sort_order: 4,
          icon: 'bi-database',
          color: '#0F9D58',
          featured: false,
          last_updated_by: { id: 5, username: 'sunqi', nickname: '孙七' }
        },
        {
          id: 7,
          name: 'Vue.js',
          entry_count: 12,
          view_count: 34567,
          parent_id: 3,
          created_at: '2023-10-03T09:00:00Z',
          updated_at: '2023-10-26T15:30:00Z',
          description: 'Vue.js框架相关内容，包括基础教程、组件开发、状态管理等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-v',
          color: '#4FC08D',
          featured: true,
          last_updated_by: { id: 1, username: 'zhangsan', nickname: '张三' }
        },
        {
          id: 8,
          name: 'React',
          entry_count: 18,
          view_count: 45678,
          parent_id: 3,
          created_at: '2023-10-03T09:30:00Z',
          updated_at: '2023-10-26T14:00:00Z',
          description: 'React框架相关内容，包括React基础、Hooks、Router等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-r-square',
          color: '#61DAFB',
          featured: true,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        },
        {
          id: 9,
          name: 'Angular',
          entry_count: 10,
          view_count: 23456,
          parent_id: 3,
          created_at: '2023-10-03T10:00:00Z',
          updated_at: '2023-10-25T16:30:00Z',
          description: 'Angular框架相关内容，包括Angular基础、组件、服务等',
          status: 'active',
          sort_order: 3,
          icon: 'bi-angular',
          color: '#DD0031',
          featured: false,
          last_updated_by: { id: 3, username: 'wangwu', nickname: '王五' }
        },
        {
          id: 10,
          name: 'Django',
          entry_count: 15,
          view_count: 31234,
          parent_id: 4,
          created_at: '2023-10-03T10:30:00Z',
          updated_at: '2023-10-24T10:15:00Z',
          description: 'Django框架相关内容，包括Django基础、ORM、Admin等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-django',
          color: '#092E20',
          featured: true,
          last_updated_by: { id: 3, username: 'wangwu', nickname: '王五' }
        },
        {
          id: 11,
          name: 'Flask',
          entry_count: 8,
          view_count: 21345,
          parent_id: 4,
          created_at: '2023-10-03T11:00:00Z',
          updated_at: '2023-10-23T09:45:00Z',
          description: 'Flask框架相关内容，包括Flask基础、扩展、部署等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-flask',
          color: '#000000',
          featured: false,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        },
        {
          id: 12,
          name: '数据分析',
          entry_count: 45,
          view_count: 87654,
          parent_id: null,
          created_at: '2023-10-01T12:00:00Z',
          updated_at: '2023-10-27T11:00:00Z',
          description: '数据分析相关技术和工具，包括数据处理、可视化、机器学习等',
          status: 'active',
          sort_order: 5,
          icon: 'bi-bar-chart',
          color: '#5A29E4',
          featured: true,
          last_updated_by: { id: 4, username: 'zhaoliu', nickname: '赵六' }
        },
        {
          id: 13,
          name: '开发工具',
          entry_count: 78,
          view_count: 112345,
          parent_id: null,
          created_at: '2023-10-01T13:00:00Z',
          updated_at: '2023-10-28T09:30:00Z',
          description: '软件开发工具和环境，包括IDE、版本控制、构建工具等',
          status: 'active',
          sort_order: 6,
          icon: 'bi-tools',
          color: '#FF6B6B',
          featured: false,
          last_updated_by: { id: 1, username: 'zhangsan', nickname: '张三' }
        },
        {
          id: 14,
          name: 'NoSQL数据库',
          entry_count: 18,
          view_count: 34567,
          parent_id: 6,
          created_at: '2023-10-04T10:00:00Z',
          updated_at: '2023-10-26T16:00:00Z',
          description: 'NoSQL数据库相关内容，包括MongoDB、Redis、Cassandra等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-grip-vertical',
          color: '#FF8C00',
          featured: false,
          last_updated_by: { id: 5, username: 'sunqi', nickname: '孙七' }
        },
        {
          id: 15,
          name: '关系型数据库',
          entry_count: 25,
          view_count: 45678,
          parent_id: 6,
          created_at: '2023-10-04T09:00:00Z',
          updated_at: '2023-10-27T10:30:00Z',
          description: '关系型数据库相关内容，包括MySQL、PostgreSQL、SQL Server等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-table',
          color: '#4479A1',
          featured: true,
          last_updated_by: { id: 5, username: 'sunqi', nickname: '孙七' }
        },
        {
          id: 16,
          name: '版本控制',
          entry_count: 12,
          view_count: 28901,
          parent_id: 13,
          created_at: '2023-10-05T14:00:00Z',
          updated_at: '2023-10-28T11:15:00Z',
          description: '版本控制工具相关内容，包括Git、SVN等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-git-branch',
          color: '#F05032',
          featured: true,
          last_updated_by: { id: 1, username: 'zhangsan', nickname: '张三' }
        },
        {
          id: 17,
          name: '微服务',
          entry_count: 34,
          view_count: 56789,
          parent_id: 2,
          created_at: '2023-10-06T10:30:00Z',
          updated_at: '2023-10-26T13:45:00Z',
          description: '微服务架构相关内容，包括服务拆分、API网关、服务发现等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-diagram-3',
          color: '#7C3AED',
          featured: true,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        },
        {
          id: 18,
          name: 'DevOps',
          entry_count: 29,
          view_count: 43210,
          parent_id: 13,
          created_at: '2023-10-07T15:00:00Z',
          updated_at: '2023-10-27T15:30:00Z',
          description: 'DevOps相关内容，包括CI/CD、容器化、自动化部署等',
          status: 'active',
          sort_order: 2,
          icon: 'bi-workflow',
          color: '#06B6D4',
          featured: false,
          last_updated_by: { id: 4, username: 'zhaoliu', nickname: '赵六' }
        },
        {
          id: 19,
          name: 'Node.js',
          entry_count: 22,
          view_count: 51234,
          parent_id: 2,
          created_at: '2023-10-08T11:00:00Z',
          updated_at: '2023-10-25T14:15:00Z',
          description: 'Node.js相关内容，包括Node.js基础、Express、Koa等框架',
          status: 'active',
          sort_order: 3,
          icon: 'bi-node-plus',
          color: '#339933',
          featured: true,
          last_updated_by: { id: 1, username: 'zhangsan', nickname: '张三' }
        },
        {
          id: 20,
          name: 'Java',
          entry_count: 28,
          view_count: 67890,
          parent_id: 5,
          created_at: '2023-10-09T10:00:00Z',
          updated_at: '2023-10-28T12:00:00Z',
          description: 'Java编程语言相关内容，包括Java基础、Spring框架、JavaEE等',
          status: 'active',
          sort_order: 1,
          icon: 'bi-cup-hot',
          color: '#007396',
          featured: true,
          last_updated_by: { id: 2, username: 'lisi', nickname: '李四' }
        }
      ]
    }
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN')
    },
    getParentCategoryName(parentId) {
      const parent = this.categories.find(c => c.id === parentId)
      return parent ? parent.name : '无'
    },
    createCategory() {
      console.log('创建分类')
      // 这里将来会实现创建分类的逻辑
    },
    editCategory(id) {
      console.log('编辑分类:', id)
      // 这里将来会实现编辑分类的逻辑
    },
    deleteCategory(id) {
      if (confirm('确定要删除这个分类吗？')) {
        console.log('删除分类:', id)
        // 这里将来会实现删除分类的逻辑
      }
    }
  }
}
</script>

<style scoped>
.category-list {
  max-width: 100%;
}
</style>