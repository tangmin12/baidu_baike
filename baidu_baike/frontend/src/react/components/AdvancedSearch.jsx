import React, { useState } from 'react';

const AdvancedSearch = () => {
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    category: '',
    tag: '',
    dateFrom: '',
    dateTo: ''
  });

  const [searchResults, setSearchResults] = useState([
    {
      id: 1,
      title: 'React入门教程',
      content: 'React是一个用于构建用户界面的JavaScript库，由Facebook开发和维护。它允许开发者创建大型Web应用程序，这些应用程序可以随着数据的变化而更新。React的核心思想是组件化开发，将UI拆分为独立可复用的部分。本文详细介绍了React的基础知识，包括JSX语法、组件创建、状态管理、生命周期等核心概念。',
      category: '前端技术',
      subcategory: 'JavaScript框架',
      tags: ['React', 'JavaScript', '框架', 'UI', '前端开发'],
      created_at: '2023-10-01T10:00:00Z',
      updated_at: '2023-10-05T14:30:00Z',
      author: '张三',
      editor: '王五',
      view_count: 1567,
      comment_count: 45,
      favorite_count: 89,
      share_count: 123,
      rating: 4.8,
      status: 'published',
      importance: 'high',
      version: '1.2.0',
      last_editor: '王五',
      is_hot: true,
      has_draft: false,
      search_rank: 1
    },
    {
      id: 2,
      title: 'Vue.js组件开发',
      content: 'Vue.js组件是可复用的Vue实例，带有一个名称。组件系统是Vue的一个重要概念，因为它是一种抽象，允许我们使用小型、独立和通常可复用的组件构建大型应用。组件可以扩展HTML元素，封装可重用的代码。本文深入探讨了Vue组件的生命周期、通信方式、动态组件和异步组件等高级特性。',
      category: '前端技术',
      subcategory: 'JavaScript框架',
      tags: ['Vue.js', 'JavaScript', '组件', '前端', '响应式编程'],
      created_at: '2023-10-02T09:00:00Z',
      updated_at: '2023-10-04T11:20:00Z',
      author: '李四',
      editor: '李四',
      view_count: 987,
      comment_count: 32,
      favorite_count: 67,
      share_count: 89,
      rating: 4.7,
      status: 'published',
      importance: 'medium',
      version: '2.1.0',
      last_editor: '李四',
      is_hot: false,
      has_draft: false,
      search_rank: 2
    },
    {
      id: 3,
      title: 'Django REST framework实战',
      content: 'Django REST framework是一个功能强大且灵活的工具包，用于构建Web API。它提供了序列化器、视图、认证和权限等核心功能，使开发者能够快速构建高质量的RESTful API。本文通过实际项目案例，详细介绍了DRF的核心概念和最佳实践。',
      category: '后端技术',
      subcategory: 'Python框架',
      tags: ['Django', 'Python', 'REST', 'API', '后端开发'],
      created_at: '2023-09-28T15:00:00Z',
      updated_at: '2023-10-03T10:45:00Z',
      author: '王五',
      editor: '赵六',
      view_count: 2341,
      comment_count: 78,
      favorite_count: 156,
      share_count: 210,
      rating: 4.9,
      status: 'published',
      importance: 'high',
      version: '3.0.0',
      last_editor: '赵六',
      is_hot: true,
      has_draft: true,
      search_rank: 3
    },
    {
      id: 4,
      title: 'TypeScript高级类型系统',
      content: 'TypeScript提供了丰富的类型系统，包括接口、联合类型、交叉类型、泛型等高级特性。这些特性使得代码更加健壮，提高了开发效率和代码质量。本文深入探讨了TypeScript的类型系统原理和高级用法，帮助开发者写出更加类型安全的代码。',
      category: '编程语言',
      subcategory: 'TypeScript',
      tags: ['TypeScript', 'JavaScript', '类型系统', '编程', '静态类型'],
      created_at: '2023-10-03T13:00:00Z',
      updated_at: '2023-10-06T09:15:00Z',
      author: '赵六',
      editor: '孙七',
      view_count: 1123,
      comment_count: 56,
      favorite_count: 98,
      share_count: 145,
      rating: 4.6,
      status: 'published',
      importance: 'medium',
      version: '1.1.0',
      last_editor: '孙七',
      is_hot: false,
      has_draft: false,
      search_rank: 4
    },
    {
      id: 5,
      title: 'Flask微服务开发',
      content: 'Flask是一个轻量级的Python Web框架，非常适合构建微服务。本文将介绍如何使用Flask构建RESTful API，以及如何处理认证、数据库交互和测试等关键问题。同时，还将探讨Flask在微服务架构中的应用场景和最佳实践。',
      category: '后端技术',
      subcategory: 'Python框架',
      tags: ['Flask', 'Python', '微服务', 'REST', '云原生'],
      created_at: '2023-09-30T11:00:00Z',
      updated_at: '2023-10-02T16:20:00Z',
      author: '孙七',
      editor: '周八',
      view_count: 876,
      comment_count: 23,
      favorite_count: 45,
      share_count: 67,
      rating: 4.5,
      status: 'published',
      importance: 'medium',
      version: '1.0.0',
      last_editor: '周八',
      is_hot: false,
      has_draft: false,
      search_rank: 5
    },
    {
      id: 6,
      title: 'MySQL性能优化指南',
      content: 'MySQL性能优化是后端开发中的重要话题。本文涵盖了索引优化、查询优化、配置优化等多个方面，帮助开发者构建高性能的数据库系统。通过实际案例分析，深入讲解了慢查询分析、执行计划解读和索引设计等核心技能。',
      category: '数据库',
      subcategory: '关系型数据库',
      tags: ['MySQL', '数据库', '性能优化', 'SQL', '索引'],
      created_at: '2023-10-04T14:00:00Z',
      updated_at: '2023-10-07T11:30:00Z',
      author: '周八',
      editor: '吴九',
      view_count: 3456,
      comment_count: 123,
      favorite_count: 278,
      share_count: 345,
      rating: 4.9,
      status: 'published',
      importance: 'high',
      version: '2.3.0',
      last_editor: '吴九',
      is_hot: true,
      has_draft: false,
      search_rank: 6
    },
    {
      id: 7,
      title: 'MongoDB高级查询与聚合',
      content: 'MongoDB作为主流的NoSQL数据库，提供了强大的查询和聚合功能。本文详细介绍了MongoDB的查询操作符、聚合管道、索引优化和数据建模最佳实践，帮助开发者充分利用MongoDB的特性构建高性能应用。',
      category: '数据库',
      subcategory: 'NoSQL数据库',
      tags: ['MongoDB', 'NoSQL', '数据库', '聚合管道', '文档数据库'],
      created_at: '2023-10-05T10:30:00Z',
      updated_at: '2023-10-08T15:45:00Z',
      author: '吴九',
      editor: '郑十',
      view_count: 1678,
      comment_count: 67,
      favorite_count: 123,
      share_count: 189,
      rating: 4.7,
      status: 'published',
      importance: 'medium',
      version: '1.1.0',
      last_editor: '郑十',
      is_hot: false,
      has_draft: true,
      search_rank: 7
    },
    {
      id: 8,
      title: 'Git工作流最佳实践',
      content: 'Git是现代软件开发中不可或缺的版本控制系统。本文介绍了Git的基本概念和常用命令，并深入探讨了多种Git工作流程模式，包括Git Flow、GitHub Flow和GitLab Flow等，帮助团队选择适合自己的协作方式。',
      category: '开发工具',
      subcategory: '版本控制',
      tags: ['Git', '版本控制', '工作流', '协作', 'DevOps'],
      created_at: '2023-10-01T14:00:00Z',
      updated_at: '2023-10-06T11:20:00Z',
      author: '郑十',
      editor: '张三',
      view_count: 2103,
      comment_count: 89,
      favorite_count: 167,
      share_count: 234,
      rating: 4.8,
      status: 'published',
      importance: 'high',
      version: '1.2.0',
      last_editor: '张三',
      is_hot: true,
      has_draft: false,
      search_rank: 8
    },
    {
      id: 9,
      title: 'Python数据分析与可视化',
      content: 'Python已经成为数据科学和数据分析领域的主流编程语言。本文介绍了如何使用Python的Pandas、NumPy、Matplotlib等库进行数据处理、分析和可视化，通过实际案例展示了数据分析的完整流程。',
      category: '编程语言',
      subcategory: 'Python',
      tags: ['Python', '数据分析', 'Pandas', '可视化', '数据科学'],
      created_at: '2023-09-29T09:30:00Z',
      updated_at: '2023-10-07T14:15:00Z',
      author: '张三',
      editor: '李四',
      view_count: 2890,
      comment_count: 145,
      favorite_count: 234,
      share_count: 312,
      rating: 4.9,
      status: 'published',
      importance: 'high',
      version: '1.3.0',
      last_editor: '李四',
      is_hot: true,
      has_draft: false,
      search_rank: 9
    },
    {
      id: 10,
      title: 'Docker容器化实战',
      content: 'Docker已经成为现代应用部署和开发的标准工具。本文详细介绍了Docker的基本概念、镜像管理、容器编排以及在CI/CD流程中的应用，帮助开发者构建高效的容器化应用和部署流水线。',
      category: '开发工具',
      subcategory: '容器技术',
      tags: ['Docker', '容器化', 'DevOps', 'CI/CD', '微服务'],
      created_at: '2023-10-03T16:00:00Z',
      updated_at: '2023-10-08T10:30:00Z',
      author: '李四',
      editor: '王五',
      view_count: 1987,
      comment_count: 76,
      favorite_count: 145,
      share_count: 201,
      rating: 4.7,
      status: 'published',
      importance: 'medium',
      version: '1.1.0',
      last_editor: '王五',
      is_hot: false,
      has_draft: true,
      search_rank: 10
    },
    {
      id: 11,
      title: '数据结构与算法优化',
      content: '数据结构和算法是计算机科学的基础，也是程序员必备的核心技能。本文详细介绍了常用数据结构的实现原理和应用场景，以及算法设计和优化的关键技巧，通过大量实例帮助读者提升编程能力。',
      category: '计算机基础',
      subcategory: '数据结构与算法',
      tags: ['算法', '数据结构', '编程基础', '性能优化', '面试'],
      created_at: '2023-10-02T11:30:00Z',
      updated_at: '2023-10-09T13:45:00Z',
      author: '王五',
      editor: '赵六',
      view_count: 3210,
      comment_count: 156,
      favorite_count: 289,
      share_count: 367,
      rating: 4.9,
      status: 'published',
      importance: 'high',
      version: '1.4.0',
      last_editor: '赵六',
      is_hot: true,
      has_draft: false,
      search_rank: 11
    },
    {
      id: 12,
      title: 'Node.js性能调优指南',
      content: 'Node.js凭借其非阻塞I/O特性，在高并发场景下表现出色。本文介绍了Node.js的事件循环机制、内存管理、异步编程模式，以及性能监控和调优的实用技巧，帮助开发者构建高性能的Node.js应用。',
      category: '后端技术',
      subcategory: 'JavaScript后端',
      tags: ['Node.js', 'JavaScript', '性能调优', '后端', '异步编程'],
      created_at: '2023-10-04T09:00:00Z',
      updated_at: '2023-10-07T16:20:00Z',
      author: '赵六',
      editor: '孙七',
      view_count: 1789,
      comment_count: 89,
      favorite_count: 156,
      share_count: 210,
      rating: 4.6,
      status: 'published',
      importance: 'medium',
      version: '1.2.0',
      last_editor: '孙七',
      is_hot: false,
      has_draft: false,
      search_rank: 12
    }
  ]);

  const categories = [
    { id: 1, name: '前端技术' },
    { id: 2, name: '后端技术' },
    { id: 3, name: '编程语言' },
    { id: 4, name: '数据库' },
    { id: 5, name: '开发工具' },
    { id: 6, name: '计算机基础' },
    { id: 7, name: '网络安全' },
    { id: 8, name: '云计算' },
    { id: 9, name: '人工智能' },
    { id: 10, name: '移动开发' }
  ];

  const tags = [
    { id: 1, name: 'JavaScript' },
    { id: 2, name: 'Python' },
    { id: 3, name: 'React' },
    { id: 4, name: 'Vue.js' },
    { id: 5, name: '框架' },
    { id: 6, name: '库' },
    { id: 7, name: '前端' },
    { id: 8, name: '后端' },
    { id: 9, name: '数据库' },
    { id: 10, name: 'MySQL' },
    { id: 11, name: 'MongoDB' },
    { id: 12, name: 'API' },
    { id: 13, name: 'REST' },
    { id: 14, name: '性能优化' },
    { id: 15, name: 'Git' },
    { id: 16, name: 'Docker' },
    { id: 17, name: 'TypeScript' },
    { id: 18, name: '数据分析' },
    { id: 19, name: '算法' },
    { id: 20, name: '微服务' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('执行高级搜索:', searchParams);
    // 这里将来会调用API进行搜索
    // 模拟搜索结果已在state中初始化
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

  const viewEntry = (id) => {
    console.log('查看词条:', id);
    // 这里将来会通过API获取详情并显示
  };

  return (
    <div className="advanced-search">
      <div className="card mb-4">
        <div className="card-header">
          <h3>高级搜索</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSearch}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="keyword" className="form-label">关键词</label>
                <input
                  type="text"
                  className="form-control"
                  id="keyword"
                  name="keyword"
                  value={searchParams.keyword}
                  onChange={handleInputChange}
                  placeholder="输入词条标题或内容"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="category" className="form-label">分类</label>
                <select
                  className="form-control"
                  id="category"
                  name="category"
                  value={searchParams.category}
                  onChange={handleInputChange}
                >
                  <option value="">全部分类</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="tag" className="form-label">标签</label>
                <select
                  className="form-control"
                  id="tag"
                  name="tag"
                  value={searchParams.tag}
                  onChange={handleInputChange}
                >
                  <option value="">全部标签</option>
                  {tags.map(tag => (
                    <option key={tag.id} value={tag.id}>{tag.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">更新时间范围</label>
                <div className="row">
                  <div className="col-6 pr-1">
                    <input
                      type="date"
                      className="form-control"
                      name="dateFrom"
                      value={searchParams.dateFrom}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-6 pl-1">
                    <input
                      type="date"
                      className="form-control"
                      name="dateTo"
                      value={searchParams.dateTo}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">搜索</button>
            <button type="button" className="btn btn-secondary ml-2" onClick={() => setSearchParams({ keyword: '', category: '', tag: '', dateFrom: '', dateTo: '' })}>重置</button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>搜索结果 ({searchResults.length})</h3>
        </div>
        <div className="card-body">
          {searchResults.length > 0 ? (
            <div>
              {searchResults.map((entry) => (
                <div key={entry.id} className="card mb-3">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5 className="card-title mb-0">
                          {entry.title}
                          <span className="ml-2 badge bg-primary">{entry.rating} ★</span>
                          {entry.is_hot && <span className="ml-2 badge bg-danger">热门</span>}
                          {entry.has_draft && <span className="ml-2 badge bg-secondary">有草稿</span>}
                        </h5>
                        <div className="text-sm text-muted mt-1">
                          <span>搜索排名: #{entry.search_rank}</span> | 
                          <span>版本: {entry.version}</span> | 
                          <span>最后编辑: {entry.last_editor}</span>
                        </div>
                      </div>
                      <span className={`badge ${entry.importance === 'high' ? 'bg-danger' : entry.importance === 'medium' ? 'bg-warning' : 'bg-info'}`}>
                        {entry.importance === 'high' ? '重要' : entry.importance === 'medium' ? '中等' : '一般'}
                      </span>
                    </div>
                    <p className="card-text mt-3 text-muted">{entry.content.substring(0, 180)}...</p>
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      {entry.tags.map((tag, index) => (
                        <span key={index} className="badge bg-secondary">{tag}</span>
                      ))}
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-2">
                      <div className="d-flex flex-wrap gap-3 text-sm text-muted">
                        <span>分类: {entry.category} / {entry.subcategory}</span>
                        <span>作者: {entry.author}</span>
                        <span>编辑: {entry.editor}</span>
                        <span>创建: {formatDate(entry.created_at)}</span>
                        <span>更新: {formatDate(entry.updated_at)}</span>
                      </div>
                      <div className="d-flex flex-wrap gap-4 text-sm">
                        <span className="text-primary"><i className="bi bi-eye"></i> {entry.view_count.toLocaleString()}</span>
                        <span className="text-success"><i className="bi bi-chat-dots"></i> {entry.comment_count}</span>
                        <span className="text-danger"><i className="bi bi-heart"></i> {entry.favorite_count}</span>
                        <span className="text-info"><i className="bi bi-share"></i> {entry.share_count}</span>
                      </div>
                    </div>
                    <button 
                      className="btn btn-sm btn-primary mt-3"
                      onClick={() => viewEntry(entry.id)}
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="alert alert-info">未找到相关词条</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedSearch;