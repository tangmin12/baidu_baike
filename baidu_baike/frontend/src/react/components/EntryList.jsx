import React, { useState, useEffect } from 'react';
import './EntryList.css';

function EntryList() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  // 从后端API获取词条列表
  const loadEntries = async (page = 1) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/entries/?page=${page}&page_size=${pageSize}`);
      if (response.ok) {
        const data = await response.json();
        // 转换数据格式以适应组件需求
        const formattedEntries = data.results.map(entry => ({
          id: entry.id,
          title: entry.title,
          category: entry.category ? entry.category.name : '未分类',
          subcategory: entry.category?.parent ? entry.category.parent.name : null,
          created_at: entry.created_at,
          view_count: entry.view_count || 0
        }));
        setEntries(formattedEntries);
      } else {
        // API调用失败时使用模拟数据
        setEntries(getMockEntries());
      }
    } catch (error) {
      console.error('加载词条列表失败:', error);
      setError('加载词条列表失败');
      // 使用模拟数据
      setEntries(getMockEntries());
    } finally {
      setLoading(false);
    }
  };

  // 模拟词条数据
  const getMockEntries = () => {
    return [
      {
        id: 1,
        title: 'Python编程语言',
        category: '科技',
        subcategory: '计算机科学',
        created_at: '2024-01-15T10:00:00Z',
        view_count: 1234
      },
      {
        id: 2,
        title: '秦始皇',
        category: '历史',
        subcategory: '中国历史',
        created_at: '2024-01-16T14:30:00Z',
        view_count: 2345
      },
      {
        id: 3,
        title: '达·芬奇',
        category: '艺术',
        subcategory: '绘画',
        created_at: '2024-01-17T09:00:00Z',
        view_count: 3456
      },
      {
        id: 4,
        title: '人工智能',
        category: '科技',
        subcategory: '人工智能',
        created_at: '2024-01-18T11:15:00Z',
        view_count: 4567
      },
      {
        id: 5,
        title: '埃及金字塔',
        category: '历史',
        subcategory: '世界历史',
        created_at: '2024-01-19T13:45:00Z',
        view_count: 5678
      },
      {
        id: 6,
        title: '量子力学基础',
        category: '科技',
        subcategory: '物理学',
        created_at: '2024-01-20T08:30:00Z',
        view_count: 1111
      },
      {
        id: 7,
        title: '莫扎特传',
        category: '艺术',
        subcategory: '音乐',
        created_at: '2024-01-21T16:20:00Z',
        view_count: 2222
      },
      {
        id: 8,
        title: '区块链技术',
        category: '科技',
        subcategory: '计算机科学',
        created_at: '2024-01-22T12:10:00Z',
        view_count: 3333
      }
    ];
  };

  // 页面加载时获取数据
  useEffect(() => {
    loadEntries(currentPage);
  }, [currentPage]);

  // 跳转到词条详情页
  const handleEntryClick = (id) => {
    window.location.hash = `/entry/${id}`;
  };

  // 页面切换处理
  const handlePageChange = (page) => {
    setCurrentPage(page);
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

  if (loading) {
    return <div className="entry-list-loading">加载中...</div>;
  }

  if (error) {
    return <div className="entry-list-error">{error}</div>;
  }

  return (
    <div className="entry-list">
      <div className="entry-list-header">
        <h2>词条列表</h2>
        <button 
          className="entry-list-create-btn"
          onClick={() => window.location.hash = '/create'}
        >
          创建新词条
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="entry-list-empty">
          <p>暂无词条数据</p>
        </div>
      ) : (
        <div className="entry-list-content">
          {entries.map(entry => (
            <div 
              key={entry.id} 
              className="entry-list-item"
              onClick={() => handleEntryClick(entry.id)}
            >
              <div className="entry-list-item-header">
                <h3 className="entry-list-item-title">{entry.title}</h3>
                <div className="entry-list-item-meta">
                  <span className="entry-list-item-category">
                    {entry.subcategory ? `${entry.subcategory} / ${entry.category}` : entry.category}
                  </span>
                  <span className="entry-list-item-date">{formatDate(entry.created_at)}</span>
                  <span className="entry-list-item-views">浏览: {entry.view_count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="entry-list-pagination">
        <button 
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          上一页
        </button>
        <span>第 {currentPage} 页</span>
        <button 
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={entries.length < pageSize}
        >
          下一页
        </button>
      </div>
    </div>
  );
}

export default EntryList;