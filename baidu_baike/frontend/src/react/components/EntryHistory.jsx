import React, { useState } from 'react';

const EntryHistory = () => {
  const [selectedEntryId, setSelectedEntryId] = useState(1);
  const [entryHistory, setEntryHistory] = useState([
    // Vue.js词条历史
    {
      id: 1,
      entry_id: 1,
      version: 'v1.3.0',
      title: 'Vue.js基础教程',
      content_diff: '添加Vue 3.3新特性，更新Suspense和Transition组件用法，修复部分代码示例',
      created_at: '2023-10-10T14:30:00Z',
      author: '张三',
      editor: '张三',
      edit_reason: '更新Vue 3.3新特性',
      changes_count: 23,
      lines_added: 345,
      lines_deleted: 78,
      status: 'published',
      is_current: true,
      commit_message: '更新Vue 3.3新特性',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-10T16:45:00Z',
      edit_duration: 45,
      importance_level: 'high'
    },
    {
      id: 2,
      entry_id: 1,
      version: 'v1.2.0',
      title: 'Vue.js基础教程',
      content_diff: '添加Vue 3 Composition API高级用法，更新响应式原理说明，优化性能建议',
      created_at: '2023-10-05T14:30:00Z',
      author: '张三',
      editor: '张三',
      edit_reason: '完善Composition API部分',
      changes_count: 15,
      lines_added: 234,
      lines_deleted: 45,
      status: 'published',
      is_current: false,
      commit_message: '完善Composition API部分',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-05T16:20:00Z',
      edit_duration: 38,
      importance_level: 'medium'
    },
    {
      id: 3,
      entry_id: 1,
      version: 'v1.1.0',
      title: 'Vue.js基础教程',
      content_diff: '更新组件生命周期说明，添加函数组件示例，优化代码结构',
      created_at: '2023-10-03T10:00:00Z',
      author: '李四',
      editor: '李四',
      edit_reason: '更新生命周期文档',
      changes_count: 8,
      lines_added: 120,
      lines_deleted: 23,
      status: 'published',
      is_current: false,
      commit_message: '更新生命周期文档',
      review_status: 'approved',
      reviewer: '张三',
      review_time: '2023-10-03T11:30:00Z',
      edit_duration: 25,
      importance_level: 'medium'
    },
    {
      id: 4,
      entry_id: 1,
      version: 'v1.0.0',
      title: 'Vue.js基础教程',
      content_diff: '初始创建Vue.js基础教程，包含Vue核心概念、组件系统、状态管理等内容',
      created_at: '2023-10-01T09:00:00Z',
      author: '张三',
      editor: '张三',
      edit_reason: '创建Vue.js基础教程',
      changes_count: 1,
      lines_added: 650,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建Vue.js基础教程',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-01T14:00:00Z',
      edit_duration: 120,
      importance_level: 'high'
    },
    // React词条历史
    {
      id: 5,
      entry_id: 2,
      version: 'v2.2.0',
      title: 'React组件开发',
      content_diff: '更新React 18并发特性，添加Suspense SSR相关内容，优化性能优化章节',
      created_at: '2023-10-08T11:20:00Z',
      author: '王五',
      editor: '王五',
      edit_reason: '添加React 18并发特性',
      changes_count: 18,
      lines_added: 276,
      lines_deleted: 67,
      status: 'published',
      is_current: true,
      commit_message: '添加React 18并发特性',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-08T15:30:00Z',
      edit_duration: 52,
      importance_level: 'high'
    },
    {
      id: 6,
      entry_id: 2,
      version: 'v2.1.0',
      title: 'React组件开发',
      content_diff: '添加自定义Hooks示例，更新TypeScript集成部分，修复部分代码示例',
      created_at: '2023-10-04T11:20:00Z',
      author: '王五',
      editor: '王五',
      edit_reason: '添加自定义Hooks内容',
      changes_count: 12,
      lines_added: 189,
      lines_deleted: 34,
      status: 'published',
      is_current: false,
      commit_message: '添加自定义Hooks内容',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-04T16:00:00Z',
      edit_duration: 43,
      importance_level: 'medium'
    },
    {
      id: 7,
      entry_id: 2,
      version: 'v2.0.0',
      title: 'React组件开发',
      content_diff: '重构组件通信部分，添加Context API高级用法，更新Hooks最佳实践',
      created_at: '2023-10-02T15:30:00Z',
      author: '李四',
      editor: '李四',
      edit_reason: '重构组件通信章节',
      changes_count: 15,
      lines_added: 210,
      lines_deleted: 89,
      status: 'published',
      is_current: false,
      commit_message: '重构组件通信章节',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-02T18:45:00Z',
      edit_duration: 58,
      importance_level: 'medium'
    },
    {
      id: 8,
      entry_id: 2,
      version: 'v1.0.0',
      title: 'React组件开发',
      content_diff: '初始创建React组件开发文档，包含组件创建、生命周期、属性传递等内容',
      created_at: '2023-10-01T10:00:00Z',
      author: '王五',
      editor: '王五',
      edit_reason: '创建React组件开发指南',
      changes_count: 1,
      lines_added: 520,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建React组件开发指南',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-01T17:00:00Z',
      edit_duration: 150,
      importance_level: 'high'
    },
    // Python词条历史
    {
      id: 9,
      entry_id: 3,
      version: 'v1.2.0',
      title: 'Python数据分析',
      content_diff: '添加Pandas 2.0新特性，更新NumPy高级数组操作，添加Matplotlib 3.7新绘图功能',
      created_at: '2023-10-09T09:30:00Z',
      author: '赵六',
      editor: '赵六',
      edit_reason: '更新数据科学库内容',
      changes_count: 21,
      lines_added: 320,
      lines_deleted: 56,
      status: 'published',
      is_current: true,
      commit_message: '更新数据科学库内容',
      review_status: 'approved',
      reviewer: '孙七',
      review_time: '2023-10-09T16:20:00Z',
      edit_duration: 65,
      importance_level: 'high'
    },
    {
      id: 10,
      entry_id: 3,
      version: 'v1.1.0',
      title: 'Python数据分析',
      content_diff: '添加Scikit-learn机器学习示例，更新数据预处理部分，优化代码示例',
      created_at: '2023-10-05T13:00:00Z',
      author: '赵六',
      editor: '赵六',
      edit_reason: '添加机器学习内容',
      changes_count: 14,
      lines_added: 234,
      lines_deleted: 45,
      status: 'published',
      is_current: false,
      commit_message: '添加机器学习内容',
      review_status: 'approved',
      reviewer: '孙七',
      review_time: '2023-10-05T18:30:00Z',
      edit_duration: 48,
      importance_level: 'medium'
    },
    {
      id: 11,
      entry_id: 3,
      version: 'v1.0.0',
      title: 'Python数据分析',
      content_diff: '初始创建Python数据分析教程，包含Pandas基础、数据清洗、数据可视化等内容',
      created_at: '2023-10-02T11:00:00Z',
      author: '赵六',
      editor: '赵六',
      edit_reason: '创建数据分析教程',
      changes_count: 1,
      lines_added: 750,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建数据分析教程',
      review_status: 'approved',
      reviewer: '孙七',
      review_time: '2023-10-02T19:00:00Z',
      edit_duration: 180,
      importance_level: 'high'
    },
    // MySQL词条历史
    {
      id: 12,
      entry_id: 4,
      version: 'v2.3.0',
      title: 'MySQL性能优化',
      content_diff: '添加MySQL 8.0新索引特性，更新InnoDB存储引擎优化，增加高并发场景调优',
      created_at: '2023-10-11T10:45:00Z',
      author: '孙七',
      editor: '孙七',
      edit_reason: '更新MySQL 8.0优化内容',
      changes_count: 25,
      lines_added: 389,
      lines_deleted: 89,
      status: 'published',
      is_current: true,
      commit_message: '更新MySQL 8.0优化内容',
      review_status: 'approved',
      reviewer: '周八',
      review_time: '2023-10-11T16:30:00Z',
      edit_duration: 75,
      importance_level: 'critical'
    },
    {
      id: 13,
      entry_id: 4,
      version: 'v2.2.0',
      title: 'MySQL性能优化',
      content_diff: '添加查询执行计划详解，更新索引优化策略，添加分区表最佳实践',
      created_at: '2023-10-07T14:30:00Z',
      author: '孙七',
      editor: '孙七',
      edit_reason: '添加查询优化内容',
      changes_count: 18,
      lines_added: 276,
      lines_deleted: 56,
      status: 'published',
      is_current: false,
      commit_message: '添加查询优化内容',
      review_status: 'approved',
      reviewer: '周八',
      review_time: '2023-10-07T19:45:00Z',
      edit_duration: 62,
      importance_level: 'high'
    },
    {
      id: 14,
      entry_id: 4,
      version: 'v2.1.0',
      title: 'MySQL性能优化',
      content_diff: '添加MySQL锁机制详解，更新事务隔离级别，修复部分示例SQL',
      created_at: '2023-10-04T10:00:00Z',
      author: '孙七',
      editor: '孙七',
      edit_reason: '添加锁机制内容',
      changes_count: 15,
      lines_added: 210,
      lines_deleted: 45,
      status: 'published',
      is_current: false,
      commit_message: '添加锁机制内容',
      review_status: 'approved',
      reviewer: '周八',
      review_time: '2023-10-04T15:30:00Z',
      edit_duration: 55,
      importance_level: 'high'
    },
    {
      id: 15,
      entry_id: 4,
      version: 'v2.0.0',
      title: 'MySQL性能优化',
      content_diff: '重构整本文档，更新性能调优方法论，添加更多案例分析',
      created_at: '2023-10-01T09:30:00Z',
      author: '孙七',
      editor: '孙七',
      edit_reason: '重构性能优化文档',
      changes_count: 28,
      lines_added: 645,
      lines_deleted: 234,
      status: 'published',
      is_current: false,
      commit_message: '重构性能优化文档',
      review_status: 'approved',
      reviewer: '周八',
      review_time: '2023-10-01T18:00:00Z',
      edit_duration: 120,
      importance_level: 'critical'
    },
    // MongoDB词条历史
    {
      id: 16,
      entry_id: 5,
      version: 'v1.1.0',
      title: 'MongoDB高级查询',
      content_diff: '添加MongoDB 6.0新聚合操作符，更新索引优化策略，添加时序数据支持',
      created_at: '2023-10-06T11:20:00Z',
      author: '周八',
      editor: '周八',
      edit_reason: '更新MongoDB 6.0内容',
      changes_count: 16,
      lines_added: 245,
      lines_deleted: 67,
      status: 'published',
      is_current: true,
      commit_message: '更新MongoDB 6.0内容',
      review_status: 'approved',
      reviewer: '张三',
      review_time: '2023-10-06T16:45:00Z',
      edit_duration: 50,
      importance_level: 'medium'
    },
    {
      id: 17,
      entry_id: 5,
      version: 'v1.0.0',
      title: 'MongoDB高级查询',
      content_diff: '初始创建MongoDB高级查询文档，包含聚合管道、索引优化、事务操作等内容',
      created_at: '2023-10-03T13:30:00Z',
      author: '周八',
      editor: '周八',
      edit_reason: '创建MongoDB高级查询指南',
      changes_count: 1,
      lines_added: 580,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建MongoDB高级查询指南',
      review_status: 'approved',
      reviewer: '张三',
      review_time: '2023-10-03T18:30:00Z',
      edit_duration: 140,
      importance_level: 'medium'
    },
    // Git词条历史
    {
      id: 18,
      entry_id: 6,
      version: 'v1.1.0',
      title: 'Git工作流最佳实践',
      content_diff: '添加GitHub Actions集成，更新分支管理策略，添加冲突解决高级技巧',
      created_at: '2023-10-08T15:00:00Z',
      author: '吴九',
      editor: '吴九',
      edit_reason: '更新CI/CD集成内容',
      changes_count: 14,
      lines_added: 210,
      lines_deleted: 45,
      status: 'published',
      is_current: true,
      commit_message: '更新CI/CD集成内容',
      review_status: 'approved',
      reviewer: '郑十',
      review_time: '2023-10-08T19:30:00Z',
      edit_duration: 45,
      importance_level: 'high'
    },
    {
      id: 19,
      entry_id: 6,
      version: 'v1.0.0',
      title: 'Git工作流最佳实践',
      content_diff: '初始创建Git工作流最佳实践，包含分支管理、团队协作、版本发布等内容',
      created_at: '2023-10-05T10:30:00Z',
      author: '吴九',
      editor: '吴九',
      edit_reason: '创建Git工作流指南',
      changes_count: 1,
      lines_added: 420,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建Git工作流指南',
      review_status: 'approved',
      reviewer: '郑十',
      review_time: '2023-10-05T16:00:00Z',
      edit_duration: 110,
      importance_level: 'high'
    },
    // Django词条历史
    {
      id: 20,
      entry_id: 7,
      version: 'v2.1.0',
      title: 'Django REST API开发',
      content_diff: '添加Django 4.2新特性，更新API认证方案，添加缓存策略优化',
      created_at: '2023-10-07T10:00:00Z',
      author: '郑十',
      editor: '郑十',
      edit_reason: '更新Django 4.2内容',
      changes_count: 17,
      lines_added: 267,
      lines_deleted: 56,
      status: 'published',
      is_current: true,
      commit_message: '更新Django 4.2内容',
      review_status: 'approved',
      reviewer: '李四',
      review_time: '2023-10-07T15:30:00Z',
      edit_duration: 55,
      importance_level: 'high'
    },
    {
      id: 21,
      entry_id: 7,
      version: 'v2.0.0',
      title: 'Django REST API开发',
      content_diff: '重构API设计章节，更新序列化器使用，添加测试最佳实践',
      created_at: '2023-10-04T09:30:00Z',
      author: '郑十',
      editor: '郑十',
      edit_reason: '重构API设计文档',
      changes_count: 19,
      lines_added: 320,
      lines_deleted: 89,
      status: 'published',
      is_current: false,
      commit_message: '重构API设计文档',
      review_status: 'approved',
      reviewer: '李四',
      review_time: '2023-10-04T16:30:00Z',
      edit_duration: 68,
      importance_level: 'medium'
    },
    // Docker词条历史
    {
      id: 22,
      entry_id: 8,
      version: 'v1.1.0',
      title: 'Docker容器化实践',
      content_diff: '更新Docker Compose v3.9语法，添加多阶段构建最佳实践，更新安全配置',
      created_at: '2023-10-09T14:00:00Z',
      author: '张三',
      editor: '张三',
      edit_reason: '更新容器化最佳实践',
      changes_count: 15,
      lines_added: 234,
      lines_deleted: 45,
      status: 'published',
      is_current: true,
      commit_message: '更新容器化最佳实践',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-09T18:30:00Z',
      edit_duration: 52,
      importance_level: 'medium'
    },
    {
      id: 23,
      entry_id: 8,
      version: 'v1.0.0',
      title: 'Docker容器化实践',
      content_diff: '初始创建Docker容器化实践文档，包含镜像构建、容器编排、性能优化等内容',
      created_at: '2023-10-03T11:30:00Z',
      author: '张三',
      editor: '张三',
      edit_reason: '创建Docker容器化指南',
      changes_count: 1,
      lines_added: 480,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建Docker容器化指南',
      review_status: 'approved',
      reviewer: '王五',
      review_time: '2023-10-03T17:30:00Z',
      edit_duration: 130,
      importance_level: 'medium'
    },
    // TypeScript词条历史
    {
      id: 24,
      entry_id: 9,
      version: 'v1.2.0',
      title: 'TypeScript类型系统详解',
      content_diff: '添加TypeScript 5.0新特性，更新泛型高级用法，添加装饰器使用示例',
      created_at: '2023-10-10T11:30:00Z',
      author: '李四',
      editor: '李四',
      edit_reason: '更新TypeScript 5.0内容',
      changes_count: 18,
      lines_added: 276,
      lines_deleted: 67,
      status: 'published',
      is_current: true,
      commit_message: '更新TypeScript 5.0内容',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-10T17:00:00Z',
      edit_duration: 60,
      importance_level: 'high'
    },
    {
      id: 25,
      entry_id: 9,
      version: 'v1.1.0',
      title: 'TypeScript类型系统详解',
      content_diff: '添加条件类型示例，更新类型推断规则，修复部分类型示例',
      created_at: '2023-10-06T10:00:00Z',
      author: '李四',
      editor: '李四',
      edit_reason: '添加高级类型示例',
      changes_count: 14,
      lines_added: 210,
      lines_deleted: 56,
      status: 'published',
      is_current: false,
      commit_message: '添加高级类型示例',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-06T15:30:00Z',
      edit_duration: 52,
      importance_level: 'medium'
    },
    {
      id: 26,
      entry_id: 9,
      version: 'v1.0.0',
      title: 'TypeScript类型系统详解',
      content_diff: '初始创建TypeScript类型系统文档，包含基础类型、接口、泛型等内容',
      created_at: '2023-10-02T14:30:00Z',
      author: '李四',
      editor: '李四',
      edit_reason: '创建TypeScript类型系统指南',
      changes_count: 1,
      lines_added: 520,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建TypeScript类型系统指南',
      review_status: 'approved',
      reviewer: '赵六',
      review_time: '2023-10-02T20:00:00Z',
      edit_duration: 145,
      importance_level: 'high'
    },
    // 数据分析词条历史
    {
      id: 27,
      entry_id: 10,
      version: 'v1.1.0',
      title: '数据可视化技术',
      content_diff: '添加ECharts 5.4新特性，更新数据故事化方法，添加交互式可视化设计',
      created_at: '2023-10-11T13:00:00Z',
      author: '王五',
      editor: '王五',
      edit_reason: '更新可视化技术内容',
      changes_count: 16,
      lines_added: 245,
      lines_deleted: 56,
      status: 'published',
      is_current: true,
      commit_message: '更新可视化技术内容',
      review_status: 'approved',
      reviewer: '孙七',
      review_time: '2023-10-11T18:30:00Z',
      edit_duration: 55,
      importance_level: 'medium'
    },
    {
      id: 28,
      entry_id: 10,
      version: 'v1.0.0',
      title: '数据可视化技术',
      content_diff: '初始创建数据可视化技术文档，包含图表选择、配色方案、交互设计等内容',
      created_at: '2023-10-04T14:00:00Z',
      author: '王五',
      editor: '王五',
      edit_reason: '创建数据可视化指南',
      changes_count: 1,
      lines_added: 480,
      lines_deleted: 0,
      status: 'published',
      is_current: false,
      commit_message: '创建数据可视化指南',
      review_status: 'approved',
      reviewer: '孙七',
      review_time: '2023-10-04T20:30:00Z',
      edit_duration: 130,
      importance_level: 'medium'
    }
  ]);

  const entries = [
    { id: 1, title: 'Vue.js基础教程' },
    { id: 2, title: 'React组件开发' },
    { id: 3, title: 'Python数据分析' },
    { id: 4, title: 'MySQL性能优化' },
    { id: 5, title: 'MongoDB高级查询' },
    { id: 6, title: 'Git工作流最佳实践' },
    { id: 7, title: 'Django REST API开发' },
    { id: 8, title: 'Docker容器化实践' },
    { id: 9, title: 'TypeScript类型系统详解' },
    { id: 10, title: '数据可视化技术' }
  ];

  const handleEntryChange = (e) => {
    const entryId = parseInt(e.target.value);
    setSelectedEntryId(entryId);
    console.log('选择词条:', entryId);
    // 这里将来会根据选择的词条加载对应的历史记录
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const viewVersion = (id) => {
    console.log('查看版本:', id);
    // 这里将来会实现查看版本详情功能
  };

  const revertToVersion = (versionId) => {
    console.log('回滚到版本:', versionId);
    // 这里将来会实现回滚功能
  };

  // 状态管理
  const [selectedVersions, setSelectedVersions] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareResults, setCompareResults] = useState([]);

  const toggleVersionSelection = (versionId) => {
    setSelectedVersions(prev => {
      if (prev.includes(versionId)) {
        return prev.filter(id => id !== versionId);
      }
      // 限制最多选择两个版本进行比较
      return [...prev.slice(-1), versionId];
    });
  };

  const openCompareModal = () => {
    setIsCompareModalOpen(true);
    // 模拟比较结果
    setCompareResults([
      { field: '标题', version1: 'React基础教程', version2: 'React基础教程' },
      { field: '内容', version1: '初始创建词条，包含React基础概念', version2: '更新了组件生命周期说明，添加了函数组件示例' }
    ]);
  };

  const closeCompareModal = () => {
    setIsCompareModalOpen(false);
  };

  const compareVersions = (id) => {
    if (id) {
      // 单个版本的对比操作
      console.log('准备与当前版本对比:', id);
      // 这里可以实现与当前版本的对比功能
    } else {
      // 通用对比功能
      if (selectedVersions.length < 2) {
        alert('请选择两个版本进行比较');
        return;
      }
      openCompareModal();
    }
  };

  return (
    <div className="entry-history">
      <div className="card mb-4">
        <div className="card-header">
          <h3>词条历史记录</h3>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <label htmlFor="entrySelect" className="form-label">选择词条</label>
            <select
              className="form-control"
              id="entrySelect"
              value={selectedEntryId}
              onChange={handleEntryChange}
            >
              {entries.map(entry => (
                <option key={entry.id} value={entry.id}>{entry.title}</option>
              ))}
            </select>
          </div>
          
          {entryHistory.length > 0 ? (
            <div>
              <div className="mb-3">
                <button 
                  className="btn btn-primary"
                  onClick={() => compareVersions()}
                >
                  比较版本
                </button>
              </div>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                    <th>版本</th>
                    <th>标题</th>
                    <th>内容变更</th>
                    <th>作者</th>
                    <th>编辑者</th>
                    <th>审核状态</th>
                    <th>审核者</th>
                    <th>变更统计</th>
                    <th>重要性</th>
                    <th>编辑时长</th>
                    <th>创建时间</th>
                    <th>操作</th>
                  </tr>
                  </thead>
                  <tbody>
                    {entryHistory.map((version) => (
                      <tr key={version.id} className={version.is_current ? 'table-success' : ''}>
                        <td>
                          <div>
                            {version.version}
                            {version.is_current && <span className="ml-2 badge bg-success">当前版本</span>}
                          </div>
                        </td>
                        <td>{version.title}</td>
                        <td className="text-muted">{version.content_diff.substring(0, 80)}...</td>
                        <td>{version.author}</td>
                        <td>{version.editor}</td>
                        <td>
                          <span className={`badge ${version.review_status === 'approved' ? 'bg-success' : 'bg-warning'}`}>
                            {version.review_status === 'approved' ? '已审核' : '待审核'}
                          </span>
                        </td>
                        <td>{version.reviewer}</td>
                        <td>
                          <div className="text-sm">
                            <span className="text-primary">+{version.lines_added}</span> / 
                            <span className="text-danger">-{version.lines_deleted}</span>
                            <div className="mt-1">变更: {version.changes_count}处</div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${version.importance_level === 'critical' ? 'bg-danger' : version.importance_level === 'high' ? 'bg-warning' : 'bg-info'}`}>
                            {version.importance_level === 'critical' ? '核心' : version.importance_level === 'high' ? '重要' : '一般'}
                          </span>
                        </td>
                        <td>{version.edit_duration} 分钟</td>
                        <td>{formatDate(version.created_at)}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <button 
                              className="btn btn-sm btn-primary"
                              onClick={() => viewVersion(version.id)}
                              title="查看此版本详细内容"
                            >
                              <i className="bi bi-eye"></i>
                            </button>
                            <button 
                              className="btn btn-sm btn-info"
                              onClick={() => compareVersions(version.id)}
                              title="与当前版本对比"
                            >
                              <i className="bi bi-git-compare"></i>
                            </button>
                            {!version.is_current && (
                              <button 
                                className="btn btn-sm btn-warning"
                                onClick={() => revertToVersion(version.id)}
                                title="回滚到此版本"
                              >
                                <i className="bi bi-arrow-counterclockwise"></i>
                              </button>
                            )}
                            <button 
                              className="btn btn-sm btn-secondary"
                              onClick={() => console.log('查看审核历史:', version.id)}
                              title="查看审核历史"
                            >
                              <i className="bi bi-check-circle"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="alert alert-info">该词条暂无历史记录</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EntryHistory;