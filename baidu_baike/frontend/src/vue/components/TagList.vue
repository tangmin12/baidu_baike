<template>
  <div class="tag-list">
    <div class="card mb-4">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h3>标签管理</h3>
        <button class="btn btn-primary" @click="createTag">创建标签</button>
      </div>
      <div class="card-body">
        <div v-if="tags.length > 0" class="row">
          <div 
            v-for="tag in tags" 
            :key="tag.id" 
            class="col-md-4 mb-4"
          >
            <div class="card h-100">
              <div class="card-body">
              <div class="d-flex justify-content-between align-items-start">
                <div>
                  <div class="d-flex items-center gap-2 mb-2">
                    <div :style="{ backgroundColor: tag.color }" class="p-2 rounded-lg text-white">
                      <i v-if="tag.icon" :class="`bi ${tag.icon}`" class="text-lg"></i>
                      <span v-else class="inline-block w-5 h-5 rounded-full"></span>
                    </div>
                    <h5 class="m-0 d-flex items-center gap-2">
                      {{ tag.name }}
                      <span v-if="tag.is_hot" class="badge bg-danger">热门</span>
                      <span v-if="tag.importance === 'critical'" class="badge bg-warning">核心</span>
                    </h5>
                  </div>
                  <p class="text-sm text-muted mb-2">{{ tag.description }}</p>
                  <div class="d-flex flex-wrap gap-2 mb-2">
                    <span v-if="tag.importance === 'critical'" class="badge bg-warning text-xs">核心标签</span>
                    <span v-else-if="tag.importance === 'high'" class="badge bg-info text-xs">重要标签</span>
                    <span v-else class="badge bg-secondary text-xs">普通标签</span>
                    <span class="badge bg-primary text-xs">{{ tag.entry_count }} 词条</span>
                  </div>
                  <div class="d-flex flex-wrap gap-3 text-xs text-muted mb-2">
                    <span><i class="bi bi-eye"></i> 搜索: {{ tag.search_count }}</span>
                    <span><i class="bi bi-diagram-2"></i> 使用: {{ tag.usage_count }}</span>
                    <span><i class="bi bi-calendar"></i> 创建: {{ formatDate(tag.created_at) }}</span>
                    <span><i class="bi bi-calendar2-check"></i> 最近: {{ formatDate(tag.last_used) }}</span>
                  </div>
                  <div class="text-xs text-muted">
                    创建者: {{ tag.creator.nickname }}
                  </div>
                </div>
                <div>
                  <button class="btn btn-sm btn-info mb-1" @click="viewEntries(tag.id)">查看词条</button>
                  <button class="btn btn-sm btn-warning mb-1" @click="editTag(tag.id)">编辑</button>
                  <button class="btn btn-sm btn-danger" @click="deleteTag(tag.id)">删除</button>
                </div>
            </div>
            </div>
          </div>
        </div>
        <div v-else class="alert alert-info">暂无标签数据</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TagList',
  data() {
    return {
      tags: [
        {
          id: 1,
          name: 'Vue.js',
          entry_count: 25,
          created_at: '2023-10-01T10:00:00Z',
          updated_at: '2023-10-28T14:30:00Z',
          last_used: '2023-10-28T15:45:00Z',
          color: '#42b883',
          description: '渐进式JavaScript框架，用于构建用户界面',
          is_hot: true,
          importance: 'high',
          usage_count: 1254,
          search_count: 890,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-v',
          related_tags: [2, 5, 6, 7]
        },
        {
          id: 2,
          name: 'React',
          entry_count: 30,
          created_at: '2023-10-01T10:30:00Z',
          updated_at: '2023-10-28T13:15:00Z',
          last_used: '2023-10-28T16:20:00Z',
          color: '#61dafb',
          description: '用于构建用户界面的JavaScript库，由Facebook开发',
          is_hot: true,
          importance: 'high',
          usage_count: 2135,
          search_count: 1456,
          creator: { id: 2, username: 'lisi', nickname: '李四' },
          icon: 'bi-r-square',
          related_tags: [1, 5, 6, 7]
        },
        {
          id: 3,
          name: 'Python',
          entry_count: 45,
          created_at: '2023-10-01T11:00:00Z',
          updated_at: '2023-10-28T10:00:00Z',
          last_used: '2023-10-28T17:00:00Z',
          color: '#3776ab',
          description: '高级编程语言，用于Web开发、数据分析、人工智能等',
          is_hot: true,
          importance: 'critical',
          usage_count: 3567,
          search_count: 2890,
          creator: { id: 3, username: 'wangwu', nickname: '王五' },
          icon: 'bi-file-code',
          related_tags: [4, 8, 11, 15]
        },
        {
          id: 4,
          name: 'Django',
          entry_count: 15,
          created_at: '2023-10-02T14:00:00Z',
          updated_at: '2023-10-27T16:45:00Z',
          last_used: '2023-10-28T10:30:00Z',
          color: '#092e20',
          description: '高级Python Web框架，鼓励快速开发和简洁实用的设计',
          is_hot: false,
          importance: 'medium',
          usage_count: 876,
          search_count: 678,
          creator: { id: 2, username: 'lisi', nickname: '李四' },
          icon: 'bi-database',
          related_tags: [3, 8, 12]
        },
        {
          id: 5,
          name: 'TypeScript',
          entry_count: 22,
          created_at: '2023-10-02T15:00:00Z',
          updated_at: '2023-10-28T11:30:00Z',
          last_used: '2023-10-28T16:45:00Z',
          color: '#3178c6',
          description: 'JavaScript的超集，添加了静态类型定义',
          is_hot: true,
          importance: 'high',
          usage_count: 1845,
          search_count: 1234,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-code',
          related_tags: [1, 2, 6, 10]
        },
        {
          id: 6,
          name: 'HTML5',
          entry_count: 18,
          created_at: '2023-10-03T09:00:00Z',
          updated_at: '2023-10-27T14:00:00Z',
          last_used: '2023-10-28T15:00:00Z',
          color: '#e34c26',
          description: '超文本标记语言，用于创建网页结构',
          is_hot: false,
          importance: 'critical',
          usage_count: 987,
          search_count: 789,
          creator: { id: 3, username: 'wangwu', nickname: '王五' },
          icon: 'bi-filetype-html',
          related_tags: [1, 2, 5, 7]
        },
        {
          id: 7,
          name: 'CSS3',
          entry_count: 16,
          created_at: '2023-10-03T09:30:00Z',
          updated_at: '2023-10-27T13:30:00Z',
          last_used: '2023-10-28T14:30:00Z',
          color: '#264de4',
          description: '层叠样式表，用于描述网页的表现和布局',
          is_hot: false,
          importance: 'critical',
          usage_count: 892,
          search_count: 678,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-filetype-css',
          related_tags: [1, 2, 5, 6]
        },
        {
          id: 8,
          name: 'Flask',
          entry_count: 10,
          created_at: '2023-10-03T10:00:00Z',
          updated_at: '2023-10-26T09:15:00Z',
          last_used: '2023-10-28T09:00:00Z',
          color: '#000000',
          description: '轻量级Python Web框架',
          is_hot: false,
          importance: 'medium',
          usage_count: 456,
          search_count: 345,
          creator: { id: 2, username: 'lisi', nickname: '李四' },
          icon: 'bi-flask',
          related_tags: [3, 4, 12]
        },
        {
          id: 9,
          name: 'Angular',
          entry_count: 12,
          created_at: '2023-10-04T11:00:00Z',
          updated_at: '2023-10-27T10:00:00Z',
          last_used: '2023-10-28T11:15:00Z',
          color: '#dd0031',
          description: 'TypeScript编写的Web框架，由Google维护',
          is_hot: false,
          importance: 'medium',
          usage_count: 678,
          search_count: 456,
          creator: { id: 4, username: 'zhaoliu', nickname: '赵六' },
          icon: 'bi-angular',
          related_tags: [1, 2, 5, 6]
        },
        {
          id: 10,
          name: 'Node.js',
          entry_count: 28,
          created_at: '2023-10-04T12:00:00Z',
          updated_at: '2023-10-28T12:00:00Z',
          last_used: '2023-10-28T16:00:00Z',
          color: '#339933',
          description: '基于Chrome V8引擎的JavaScript运行环境',
          is_hot: true,
          importance: 'high',
          usage_count: 2345,
          search_count: 1567,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-node-plus',
          related_tags: [1, 2, 5, 12]
        },
        {
          id: 11,
          name: 'MongoDB',
          entry_count: 14,
          created_at: '2023-10-05T10:00:00Z',
          updated_at: '2023-10-27T15:00:00Z',
          last_used: '2023-10-28T13:45:00Z',
          color: '#4db33d',
          description: 'NoSQL文档数据库',
          is_hot: false,
          importance: 'medium',
          usage_count: 567,
          search_count: 432,
          creator: { id: 5, username: 'sunqi', nickname: '孙七' },
          icon: 'bi-database',
          related_tags: [3, 12, 14]
        },
        {
          id: 12,
          name: 'MySQL',
          entry_count: 19,
          created_at: '2023-10-05T11:00:00Z',
          updated_at: '2023-10-28T10:30:00Z',
          last_used: '2023-10-28T14:00:00Z',
          color: '#4479a1',
          description: '开源关系型数据库管理系统',
          is_hot: false,
          importance: 'high',
          usage_count: 1023,
          search_count: 789,
          creator: { id: 5, username: 'sunqi', nickname: '孙七' },
          icon: 'bi-table',
          related_tags: [4, 8, 11, 14]
        },
        {
          id: 13,
          name: 'Git',
          entry_count: 15,
          created_at: '2023-10-06T09:00:00Z',
          updated_at: '2023-10-27T11:30:00Z',
          last_used: '2023-10-28T15:15:00Z',
          color: '#f05032',
          description: '分布式版本控制系统',
          is_hot: true,
          importance: 'high',
          usage_count: 1789,
          search_count: 1123,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-git-branch',
          related_tags: [16, 17, 18]
        },
        {
          id: 14,
          name: 'PostgreSQL',
          entry_count: 11,
          created_at: '2023-10-06T10:30:00Z',
          updated_at: '2023-10-26T14:00:00Z',
          last_used: '2023-10-28T10:00:00Z',
          color: '#336791',
          description: '开源对象关系型数据库系统',
          is_hot: false,
          importance: 'medium',
          usage_count: 654,
          search_count: 432,
          creator: { id: 5, username: 'sunqi', nickname: '孙七' },
          icon: 'bi-database',
          related_tags: [11, 12]
        },
        {
          id: 15,
          name: '机器学习',
          entry_count: 24,
          created_at: '2023-10-07T14:00:00Z',
          updated_at: '2023-10-28T16:30:00Z',
          last_used: '2023-10-28T17:30:00Z',
          color: '#ff6b6b',
          description: '人工智能的一个分支，专注于数据驱动的学习算法',
          is_hot: true,
          importance: 'high',
          usage_count: 2456,
          search_count: 3123,
          creator: { id: 4, username: 'zhaoliu', nickname: '赵六' },
          icon: 'bi-brain',
          related_tags: [3, 19, 20]
        },
        {
          id: 16,
          name: 'DevOps',
          entry_count: 17,
          created_at: '2023-10-07T15:30:00Z',
          updated_at: '2023-10-28T11:00:00Z',
          last_used: '2023-10-28T12:30:00Z',
          color: '#06b6d4',
          description: '开发和运维的结合，强调自动化和协作',
          is_hot: true,
          importance: 'medium',
          usage_count: 1234,
          search_count: 890,
          creator: { id: 2, username: 'lisi', nickname: '李四' },
          icon: 'bi-workflow',
          related_tags: [13, 17, 18]
        },
        {
          id: 17,
          name: 'Docker',
          entry_count: 13,
          created_at: '2023-10-08T10:00:00Z',
          updated_at: '2023-10-27T14:30:00Z',
          last_used: '2023-10-28T13:15:00Z',
          color: '#2496ed',
          description: '容器化平台',
          is_hot: true,
          importance: 'high',
          usage_count: 1567,
          search_count: 1023,
          creator: { id: 3, username: 'wangwu', nickname: '王五' },
          icon: 'bi-box',
          related_tags: [13, 16, 18]
        },
        {
          id: 18,
          name: 'Kubernetes',
          entry_count: 10,
          created_at: '2023-10-08T11:30:00Z',
          updated_at: '2023-10-26T15:00:00Z',
          last_used: '2023-10-28T12:00:00Z',
          color: '#326ce5',
          description: '容器编排平台',
          is_hot: true,
          importance: 'medium',
          usage_count: 987,
          search_count: 765,
          creator: { id: 2, username: 'lisi', nickname: '李四' },
          icon: 'bi-diagram-3',
          related_tags: [13, 16, 17]
        },
        {
          id: 19,
          name: '数据分析',
          entry_count: 21,
          created_at: '2023-10-09T14:00:00Z',
          updated_at: '2023-10-28T15:30:00Z',
          last_used: '2023-10-28T16:45:00Z',
          color: '#5a29e4',
          description: '从数据中提取有价值的信息和洞察',
          is_hot: true,
          importance: 'high',
          usage_count: 2134,
          search_count: 2567,
          creator: { id: 4, username: 'zhaoliu', nickname: '赵六' },
          icon: 'bi-bar-chart',
          related_tags: [3, 15, 20]
        },
        {
          id: 20,
          name: '数据可视化',
          entry_count: 16,
          created_at: '2023-10-09T15:30:00Z',
          updated_at: '2023-10-27T13:00:00Z',
          last_used: '2023-10-28T14:15:00Z',
          color: '#ff8c00',
          description: '将数据以图形化方式呈现',
          is_hot: false,
          importance: 'medium',
          usage_count: 1345,
          search_count: 987,
          creator: { id: 1, username: 'zhangsan', nickname: '张三' },
          icon: 'bi-pie-chart',
          related_tags: [3, 15, 19]
        }
      ]
    }
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN')
    },
    createTag() {
      console.log('创建标签')
      // 这里将来会实现创建标签的逻辑
    },
    editTag(id) {
      console.log('编辑标签:', id)
      // 这里将来会实现编辑标签的逻辑
    },
    deleteTag(id) {
      if (confirm('确定要删除这个标签吗？')) {
        console.log('删除标签:', id)
        // 这里将来会实现删除标签的逻辑
      }
    },
    viewEntries(id) {
      console.log('查看标签下的词条:', id)
      // 这里将来会实现查看标签下词条的逻辑
    }
  }
}
</script>

<style scoped>
.tag-list {
  max-width: 100%;
}
</style>