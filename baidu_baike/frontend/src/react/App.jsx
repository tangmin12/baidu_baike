import React, { useState, useEffect } from 'react';
import './App.css';
import AdvancedSearch from './components/AdvancedSearch';
import EntryHistory from './components/EntryHistory';
import UserCenter from './components/UserCenter';
import EntryDetail from './components/EntryDetail';
import EntryForm from './components/EntryForm';
import EntryList from './components/EntryList';

function App() {
  // 当前路由状态
  const [currentRoute, setCurrentRoute] = useState('#/entries');
  
  // 监听路由变化
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/entries';
      setCurrentRoute(hash);
    };
    
    // 初始化路由
    handleHashChange();
    
    // 添加事件监听
    window.addEventListener('hashchange', handleHashChange);
    
    // 清理函数
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);
  
  // 渲染当前路由组件
  const renderRouteComponent = () => {
    // 词条详情页
    if (currentRoute.match(/#\/entry\/\d+/)) {
      return <EntryDetail />;
    }
    
    // 编辑词条页
    if (currentRoute.match(/#\/edit\/\d+/)) {
      return <EntryForm />;
    }
    
    // 创建词条页
    if (currentRoute === '#/create') {
      return <EntryForm />;
    }
    
    // 搜索页
    if (currentRoute === '#/search') {
      return (
        <div className="search-page">
          <AdvancedSearch />
          <EntryHistory />
        </div>
      );
    }
    
    // 历史记录页
    if (currentRoute === '#/history') {
      return <EntryHistory />;
    }
    
    // 用户中心页
    if (currentRoute === '#/user') {
      return <UserCenter />;
    }
    
    // 默认/首页显示词条列表占位符
    if (currentRoute === '#/' || currentRoute === '#/entries') {
      return <EntryList />;
    }
    
    // 404页面
    return (
      <div className="alert alert-danger mt-4">
        <h3>页面不存在</h3>
        <p>您访问的页面不存在，请检查URL或返回首页。</p>
        <button 
          className="btn btn-primary" 
          onClick={() => window.location.href = '#/entries'}
        >
          返回首页
        </button>
      </div>
    );
  };

  return (
    <div className="App">
      <header className="App-header bg-info text-white p-3 mb-4">
        <div className="container">
          <div className="header-content">
            <h1>百度百科系统</h1>
            <nav className="header-nav">
        <a 
          href="#/" 
          className={`nav-link ${(currentRoute === '#/' || currentRoute === '#/entries') ? 'active' : ''}`}
        >
          首页
        </a>
        <a 
          href="#/create" 
          className={`nav-link ${currentRoute === '#/create' ? 'active' : ''}`}
        >
          创建词条
        </a>
        <a 
          href="#/search" 
          className={`nav-link ${currentRoute === '#/search' ? 'active' : ''}`}
        >
          高级搜索
        </a>
      </nav>
          </div>
        </div>
      </header>

      <main className="container">
        {renderRouteComponent()}
      </main>
      
      <footer className="App-footer">
        <p>&copy; 2024 百度百科系统</p>
      </footer>
    </div>
  );
}

export default App;