import React, { useState, useEffect } from 'react';
import './EntryDetail.css';

function EntryDetail() {
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 从URL获取词条ID
  const getEntryId = () => {
    const hash = window.location.hash;
    const match = hash.match(/#\/entry\/(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  };
  
  // 获取模拟数据的函数
  const getMockEntryById = (id) => {
    const mockEntries = {
      1: {
        id: 1,
        title: 'Python编程语言',
        content: `<h2>Python简介</h2>
                  <p>Python是一种广泛使用的解释型、高级和通用的编程语言。Python的设计哲学强调代码的可读性和简洁的语法。</p>
                  <h3>历史背景</h3>
                  <p>Python由荷兰人Guido van Rossum于1989年圣诞节期间创建，最初的设计目标是提供一种比ABC语言更简单但功能更强大的替代品。</p>
                  <h3>特点</h3>
                  <ul>
                    <li>易于学习和使用</li>
                    <li>具有强大的标准库</li>
                    <li>支持多种编程范式</li>
                    <li>拥有活跃的社区</li>
                  </ul>`,
        category: { id: 1, name: '科技' },
        subcategory: { id: 2, name: '计算机科学' },
        tags: [{ id: 1, name: 'Python' }, { id: 2, name: 'Django' }],
        created_at: '2024-01-15T10:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 1234,
        edit_count: 1,
        status: 'published',
        summary: 'Python是一种解释型、高级和通用的编程语言，强调代码可读性和简洁语法。'
      },
      2: {
        id: 2,
        title: '秦始皇',
        content: `<h2>秦始皇简介</h2>
                  <p>秦始皇（前259年—前210年），嬴姓，赵氏，名政，又称赵政、祖龙，是中国历史上第一个称皇帝的君主。</p>
                  <h3>主要成就</h3>
                  <ul>
                    <li>统一六国，建立中国历史上第一个中央集权制国家</li>
                    <li>推行郡县制，统一文字、货币、度量衡</li>
                    <li>修筑万里长城</li>
                    <li>修筑灵渠，沟通长江和珠江水系</li>
                  </ul>`,
        category: { id: 3, name: '历史' },
        subcategory: { id: 4, name: '中国历史' },
        tags: [{ id: 3, name: '历史人物' }],
        created_at: '2024-01-16T14:30:00Z',
        updated_at: '2024-01-16T14:30:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 2345,
        edit_count: 1,
        status: 'published',
        summary: '秦始皇是中国历史上第一个称皇帝的君主，完成了中国的大一统。'
      },
      3: {
        id: 3,
        title: '达·芬奇',
        content: `<h2>达·芬奇简介</h2>
                  <p>列奥纳多·达·芬奇（Leonardo da Vinci，1452年4月15日—1519年5月2日），意大利文艺复兴时期的艺术家、科学家、发明家。</p>
                  <h3>艺术成就</h3>
                  <p>达·芬奇创作了许多世界名画，包括《蒙娜丽莎》和《最后的晚餐》，这些作品体现了他在解剖学、光学和艺术表现上的深入研究。</p>
                  <h3>科学贡献</h3>
                  <p>他的笔记中包含了大量的发明设计，如飞行器、坦克、潜水服等，这些构想超前于他的时代数百年。</p>`,
        category: { id: 5, name: '艺术' },
        subcategory: { id: 6, name: '绘画' },
        tags: [{ id: 4, name: '现代艺术' }],
        created_at: '2024-01-17T09:00:00Z',
        updated_at: '2024-01-17T09:00:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 3456,
        edit_count: 1,
        status: 'published',
        summary: '达·芬奇是意大利文艺复兴时期的艺术家、科学家和发明家，是文艺复兴三杰之一。'
      },
      4: {
        id: 4,
        title: '人工智能',
        content: `<h2>人工智能简介</h2>
                  <p>人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，研究如何使机器具有类似人类的智能。</p>
                  <h3>发展阶段</h3>
                  <p>人工智能的发展大致可以分为三个阶段：第一代是符号主义AI，第二代是连接主义AI，第三代是统计学习AI。</p>
                  <h3>应用领域</h3>
                  <ul>
                    <li>医疗诊断</li>
                    <li>金融分析</li>
                    <li>自动驾驶</li>
                    <li>智能客服</li>
                  </ul>`,
        category: { id: 1, name: '科技' },
        subcategory: { id: 7, name: '人工智能' },
        tags: [{ id: 1, name: 'Python' }, { id: 2, name: 'Django' }],
        created_at: '2024-01-18T11:15:00Z',
        updated_at: '2024-01-18T11:15:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 4567,
        edit_count: 1,
        status: 'published',
        summary: '人工智能是计算机科学的一个分支，研究如何使机器具有类似人类的智能。'
      },
      5: {
        id: 5,
        title: '埃及金字塔',
        content: `<h2>埃及金字塔简介</h2>
                  <p>埃及金字塔是古埃及法老（即国王）的陵墓，是古埃及文明的象征。</p>
                  <h3>吉萨金字塔群</h3>
                  <p>吉萨金字塔群包括胡夫金字塔、哈夫拉金字塔和门卡乌拉金字塔，其中胡夫金字塔是最大的金字塔，高约137米。</p>
                  <h3>建筑技术</h3>
                  <p>金字塔的建造展示了古埃及人非凡的工程技术和组织能力，关于其建造方法，历史学家和考古学家提出了多种理论。</p>`,
        category: { id: 3, name: '历史' },
        subcategory: { id: 8, name: '世界历史' },
        tags: [{ id: 5, name: '古代文明' }],
        created_at: '2024-01-19T13:45:00Z',
        updated_at: '2024-01-19T13:45:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 5678,
        edit_count: 1,
        status: 'published',
        summary: '埃及金字塔是古埃及法老的陵墓，是古埃及文明的象征和人类建筑史上的奇迹。'
      }
    };
    
    return mockEntries[id] || {
      id: parseInt(id),
      title: `词条 ${id}`,
      content: `<p>这是词条 ${id} 的详细内容。</p>`,
      category: { id: 1, name: '其他' },
      subcategory: null,
      tags: [],
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
      author: { id: 1, username: 'admin', nickname: '管理员' },
      view_count: 0,
      edit_count: 0,
      status: 'published',
      summary: `这是词条 ${id} 的摘要。`
    };
  };
  
  // 从后端API获取词条详情数据
  useEffect(() => {
    const entryId = getEntryId();
    if (!entryId) {
      setError('未找到词条ID');
      setLoading(false);
      return;
    }

    // 从后端API获取词条详情数据
    const fetchEntryDetail = async () => {
      setLoading(true);
      try {
        // 调用后端API
        const response = await fetch(`http://localhost:8000/api/entries/${entryId}/`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        
        // 格式化数据以适应组件需求
        const formattedEntry = {
          ...data,
          category: {
            id: data.category.id,
            name: data.category.name
          },
          subcategory: data.category.parent ? {
            id: data.category.parent.id,
            name: data.category.parent.name
          } : null,
          // 将标签数组转换为组件需要的格式
          tags: data.tags ? data.tags.map(tag => ({
            id: tag.id,
            name: tag.name
          })) : []
        };
        
        setEntry(formattedEntry);
      } catch (error) {
        setError('获取词条详情失败');
        console.error('Error fetching entry:', error);
        // 如果API调用失败，使用模拟数据
        setEntry(getMockEntryById(entryId));
      } finally {
        setLoading(false);
      }
    };

    fetchEntryDetail();
  }, []);
  
  // 获取模拟数据的函数
  const getMockEntryById = (id) => {
    const mockEntries = {
      1: {
        id: 1,
        title: 'Python编程语言',
        content: `<h2>Python简介</h2>
                  <p>Python是一种广泛使用的解释型、高级和通用的编程语言。Python的设计哲学强调代码的可读性和简洁的语法。</p>
                  <h3>历史背景</h3>
                  <p>Python由荷兰人Guido van Rossum于1989年圣诞节期间创建，最初的设计目标是提供一种比ABC语言更简单但功能更强大的替代品。</p>
                  <h3>特点</h3>
                  <ul>
                    <li>易于学习和使用</li>
                    <li>具有强大的标准库</li>
                    <li>支持多种编程范式</li>
                    <li>拥有活跃的社区</li>
                  </ul>`,
        category: { id: 1, name: '科技' },
        subcategory: { id: 2, name: '计算机科学' },
        tags: [{ id: 1, name: 'Python' }, { id: 2, name: 'Django' }],
        created_at: '2024-01-15T10:00:00Z',
        updated_at: '2024-01-15T10:00:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 1234,
        edit_count: 1,
        status: 'published',
        summary: 'Python是一种解释型、高级和通用的编程语言，强调代码可读性和简洁语法。'
      },
      2: {
        id: 2,
        title: '秦始皇',
        content: `<h2>秦始皇简介</h2>
                  <p>秦始皇（前259年—前210年），嬴姓，赵氏，名政，又称赵政、祖龙，是中国历史上第一个称皇帝的君主。</p>
                  <h3>主要成就</h3>
                  <ul>
                    <li>统一六国，建立中国历史上第一个中央集权制国家</li>
                    <li>推行郡县制，统一文字、货币、度量衡</li>
                    <li>修筑万里长城</li>
                    <li>修筑灵渠，沟通长江和珠江水系</li>
                  </ul>`,
        category: { id: 3, name: '历史' },
        subcategory: { id: 4, name: '中国历史' },
        tags: [{ id: 3, name: '历史人物' }],
        created_at: '2024-01-16T14:30:00Z',
        updated_at: '2024-01-16T14:30:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 2345,
        edit_count: 1,
        status: 'published',
        summary: '秦始皇是中国历史上第一个称皇帝的君主，完成了中国的大一统。'
      },
      3: {
        id: 3,
        title: '达·芬奇',
        content: `<h2>达·芬奇简介</h2>
                  <p>列奥纳多·达·芬奇（Leonardo da Vinci，1452年4月15日—1519年5月2日），意大利文艺复兴时期的艺术家、科学家、发明家。</p>
                  <h3>艺术成就</h3>
                  <p>达·芬奇创作了许多世界名画，包括《蒙娜丽莎》和《最后的晚餐》，这些作品体现了他在解剖学、光学和艺术表现上的深入研究。</p>
                  <h3>科学贡献</h3>
                  <p>他的笔记中包含了大量的发明设计，如飞行器、坦克、潜水服等，这些构想超前于他的时代数百年。</p>`,
        category: { id: 5, name: '艺术' },
        subcategory: { id: 6, name: '绘画' },
        tags: [{ id: 4, name: '现代艺术' }],
        created_at: '2024-01-17T09:00:00Z',
        updated_at: '2024-01-17T09:00:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 3456,
        edit_count: 1,
        status: 'published',
        summary: '达·芬奇是意大利文艺复兴时期的艺术家、科学家和发明家，是文艺复兴三杰之一。'
      },
      4: {
        id: 4,
        title: '人工智能',
        content: `<h2>人工智能简介</h2>
                  <p>人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，研究如何使机器具有类似人类的智能。</p>
                  <h3>发展阶段</h3>
                  <p>人工智能的发展大致可以分为三个阶段：第一代是符号主义AI，第二代是连接主义AI，第三代是统计学习AI。</p>
                  <h3>应用领域</h3>
                  <ul>
                    <li>医疗诊断</li>
                    <li>金融分析</li>
                    <li>自动驾驶</li>
                    <li>智能客服</li>
                  </ul>`,
        category: { id: 1, name: '科技' },
        subcategory: { id: 7, name: '人工智能' },
        tags: [{ id: 1, name: 'Python' }, { id: 2, name: 'Django' }],
        created_at: '2024-01-18T11:15:00Z',
        updated_at: '2024-01-18T11:15:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 4567,
        edit_count: 1,
        status: 'published',
        summary: '人工智能是计算机科学的一个分支，研究如何使机器具有类似人类的智能。'
      },
      5: {
        id: 5,
        title: '埃及金字塔',
        content: `<h2>埃及金字塔简介</h2>
                  <p>埃及金字塔是古埃及法老（即国王）的陵墓，是古埃及文明的象征。</p>
                  <h3>吉萨金字塔群</h3>
                  <p>吉萨金字塔群包括胡夫金字塔、哈夫拉金字塔和门卡乌拉金字塔，其中胡夫金字塔是最大的金字塔，高约137米。</p>
                  <h3>建筑技术</h3>
                  <p>金字塔的建造展示了古埃及人非凡的工程技术和组织能力，关于其建造方法，历史学家和考古学家提出了多种理论。</p>`,
        category: { id: 3, name: '历史' },
        subcategory: { id: 8, name: '世界历史' },
        tags: [{ id: 5, name: '古代文明' }],
        created_at: '2024-01-19T13:45:00Z',
        updated_at: '2024-01-19T13:45:00Z',
        author: { id: 1, username: 'admin', nickname: '管理员' },
        view_count: 5678,
        edit_count: 1,
        status: 'published',
        summary: '埃及金字塔是古埃及法老的陵墓，是古埃及文明的象征和人类建筑史上的奇迹。'
      }
    };
    
    return mockEntries[id] || {
      id: parseInt(id),
      title: `词条 ${id}`,
      content: `<p>这是词条 ${id} 的详细内容。</p>`,
      category: { id: 1, name: '其他' },
      subcategory: null,
      tags: [],
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
      author: { id: 1, username: 'admin', nickname: '管理员' },
      view_count: 0,
      edit_count: 0,
      status: 'published',
      summary: `这是词条 ${id} 的摘要。`
    };
  };

  // 处理编辑按钮点击
  const handleEdit = () => {
    window.location.href = `#/edit/${entry.id}`;
  };

  // 格式化日期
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

  // 渲染内容
  if (loading) {
    return (
      <div className="entry-detail">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载中...</p>
        </div>
      </div>
    );
  }

  if (error || !entry) {
    return (
      <div className="entry-detail">
        <div className="alert alert-danger">
          {error || '词条不存在'}
          <button className="btn btn-primary mt-3" onClick={() => window.history.back()}>返回列表</button>
        </div>
      </div>
    );
  }

  return (
    <div className="entry-detail">
      <div className="card mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2>{entry.title}</h2>
          <button className="btn btn-primary" onClick={handleEdit}>编辑词条</button>
        </div>
        <div className="card-body">
          {/* 词条元信息 */}
          <div className="entry-meta mb-4 p-3 bg-light rounded">
            <div className="d-flex flex-wrap gap-4">
              <span className="badge bg-info">分类: {entry.category?.name || '未分类'}</span>
              {entry.subcategory && (
                <span className="badge bg-info-subtle">子分类: {entry.subcategory.name}</span>
              )}
              <span>创建时间: {formatDate(entry.created_at || new Date())}</span>
              <span>更新时间: {formatDate(entry.updated_at || new Date())}</span>
              <span>作者: {entry.author?.nickname || entry.author?.username || '未知'}</span>
            </div>
          </div>

          {/* 词条内容 */}
          <div className="entry-content" dangerouslySetInnerHTML={{ __html: entry.content || '' }} />

          {/* 统计信息 */}
          <div className="entry-stats mt-6 p-3 bg-light rounded">
            <div className="d-flex gap-4">
              <div className="stat-item">
                <span className="stat-icon">👁️</span>
                <span className="stat-value">{(entry.view_count || 0).toLocaleString()}</span>
                <span className="stat-label">浏览</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">💬</span>
                <span className="stat-value">{entry.comment_count || 0}</span>
                <span className="stat-label">评论</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">❤️</span>
                <span className="stat-value">{entry.favorite_count || 0}</span>
                <span className="stat-label">收藏</span>
              </div>
            </div>
          </div>
        </div>
        <div className="card-footer">
          <button className="btn btn-secondary" onClick={() => window.history.back()}>返回列表</button>
        </div>
      </div>
    </div>
  );
}

export default EntryDetail;