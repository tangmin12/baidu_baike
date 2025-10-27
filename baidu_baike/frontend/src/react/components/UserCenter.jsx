import React, { useState } from 'react';

const UserCenter = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userInfo, setUserInfo] = useState({
    username: 'zhangsan',
    email: 'zhangsan@example.com',
    nickname: '张三',
    real_name: '张三',
    avatar: '/static/images/default-avatar.png',
    join_date: '2023-10-01',
    last_login: '2023-10-27T09:30:00Z',
    edit_count: 42,
    created_entries: 15,
    reviewed_entries: 8,
    contribution_score: 1250,
    level: '高级编辑',
    reputation: 4.8,
    badges: [
      { id: 1, name: '初心者', description: '首次编辑词条' },
      { id: 2, name: '内容贡献者', description: '编辑内容超过10篇' },
      { id: 3, name: '技术达人', description: '在技术分类下贡献突出' }
    ],
    skills: ['Vue.js', 'React', 'Python', 'Django', 'JavaScript'],
    location: '北京市',
    bio: '热爱前端技术，擅长Vue.js和React开发，对开源社区有浓厚兴趣。',
    is_verified: true,
    is_active: true
  });

  const [editHistory, setEditHistory] = useState([
    {
      id: 1,
      entry_id: 1,
      entry_title: 'Vue.js',
      edit_type: '更新',
      edit_time: '2023-10-26T12:00:00Z',
      edit_summary: '添加了Vue 3 Composition API相关内容',
      change_count: 15,
      lines_added: 234,
      lines_deleted: 45,
      is_approved: true,
      category: '前端技术'
    },
    {
      id: 2,
      entry_id: 2,
      entry_title: 'React',
      edit_type: '创建',
      edit_time: '2023-10-25T15:30:00Z',
      edit_summary: '创建React基础教程',
      change_count: 1,
      lines_added: 567,
      lines_deleted: 0,
      is_approved: true,
      category: '前端技术'
    },
    {
      id: 3,
      entry_id: 3,
      entry_title: 'JavaScript',
      edit_type: '更新',
      edit_time: '2023-10-24T10:00:00Z',
      edit_summary: '修复了部分示例代码错误',
      change_count: 8,
      lines_added: 23,
      lines_deleted: 15,
      is_approved: true,
      category: '编程语言'
    },
    {
      id: 4,
      entry_id: 4,
      entry_title: 'Django REST framework',
      edit_type: '更新',
      edit_time: '2023-10-23T14:20:00Z',
      edit_summary: '添加了API视图相关内容',
      change_count: 12,
      lines_added: 189,
      lines_deleted: 34,
      is_approved: true,
      category: '后端技术'
    },
    {
      id: 5,
      entry_id: 5,
      entry_title: 'TypeScript高级类型',
      edit_type: '创建',
      edit_time: '2023-10-22T09:15:00Z',
      edit_summary: '创建TypeScript高级类型系统教程',
      change_count: 1,
      lines_added: 432,
      lines_deleted: 0,
      is_approved: true,
      category: '编程语言'
    },
    {
      id: 6,
      entry_id: 6,
      entry_title: 'Flask微服务开发',
      edit_type: '更新',
      edit_time: '2023-10-21T16:45:00Z',
      edit_summary: '添加了Docker部署相关内容',
      change_count: 6,
      lines_added: 156,
      lines_deleted: 23,
      is_approved: true,
      category: '后端技术'
    }
  ]);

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

  const handleUpdateProfile = () => {
    console.log('更新用户信息:', userInfo);
    // 这里将来会实现更新用户信息的逻辑
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = () => {
    console.log('修改密码');
    // 这里将来会实现修改密码的逻辑
  };

  return (
    <div className="user-center">
      <div className="card mb-4">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h3>用户中心</h3>
            <div className="avatar">
              <img src={userInfo.avatar} alt="用户头像" className="rounded-circle" style={{ width: '50px', height: '50px' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <ul className="nav flex-column">
                <li className="nav-item">
                  <a 
                    className={`nav-link ${activeTab === 'profile' ? 'active bg-primary text-white' : ''}`}
                    onClick={() => setActiveTab('profile')}
                  >
                    个人资料
                  </a>
                </li>
                <li className="nav-item">
                  <a 
                    className={`nav-link ${activeTab === 'history' ? 'active bg-primary text-white' : ''}`}
                    onClick={() => setActiveTab('history')}
                  >
                    编辑历史
                  </a>
                </li>
                <li className="nav-item">
                  <a 
                    className={`nav-link ${activeTab === 'settings' ? 'active bg-primary text-white' : ''}`}
                    onClick={() => setActiveTab('settings')}
                  >
                    账户设置
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-9">
          <div className="card">
            <div className="card-body">
              {activeTab === 'profile' && (
                <div className="profile-section">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <h4>个人资料</h4>
                    {userInfo.is_verified && (
                      <span className="badge bg-success">已认证用户</span>
                    )}
                  </div>
                  
                  <div className="row mb-4">
                    <div className="col-md-4 text-center">
                      <img 
                        src={userInfo.avatar} 
                        alt="用户头像" 
                        className="rounded-circle mb-2" 
                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                      />
                      <h5>{userInfo.nickname}</h5>
                      <p className="text-muted">{userInfo.username}</p>
                      <span className="badge bg-primary mb-2">{userInfo.level}</span>
                    </div>
                    <div className="col-md-8">
                      <div className="stats row mb-3">
                        <div className="col text-center">
                          <div className="fs-3 font-bold">{userInfo.edit_count}</div>
                          <div className="text-muted">编辑次数</div>
                        </div>
                        <div className="col text-center">
                          <div className="fs-3 font-bold">{userInfo.created_entries}</div>
                          <div className="text-muted">创建词条</div>
                        </div>
                        <div className="col text-center">
                          <div className="fs-3 font-bold">{userInfo.reviewed_entries}</div>
                          <div className="text-muted">审核词条</div>
                        </div>
                        <div className="col text-center">
                          <div className="fs-3 font-bold">{userInfo.contribution_score}</div>
                          <div className="text-muted">贡献值</div>
                        </div>
                      </div>
                       
                      <div className="mb-3">
                        <div className="fs-5">声誉评分</div>
                        <div className="d-flex items-center">
                          <div className="text-primary fs-4 font-bold mr-2">{userInfo.reputation}</div>
                          <div>
                            {'★'.repeat(Math.floor(userInfo.reputation))}
                            {'☆'.repeat(5 - Math.floor(userInfo.reputation))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdateProfile(); }}>
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label className="form-label">真实姓名</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          name="real_name"
                          value={userInfo.real_name} 
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">邮箱</label>
                        <input 
                          type="email" 
                          className="form-control" 
                          name="email"
                          value={userInfo.email} 
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label className="form-label">注册时间</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={userInfo.join_date} 
                          disabled 
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">最后登录</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={formatDate(userInfo.last_login)} 
                          disabled 
                        />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">所在地</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="location"
                        value={userInfo.location} 
                        onChange={handleInputChange}
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">个人简介</label>
                      <textarea 
                        className="form-control" 
                        name="bio"
                        value={userInfo.bio} 
                        onChange={handleInputChange}
                        rows="3"
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label className="form-label">技能标签</label>
                      <div className="d-flex flex-wrap gap-2 mt-2">
                        {userInfo.skills.map((skill, index) => (
                          <span key={index} className="badge bg-info">{skill}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label className="form-label">获得徽章</label>
                      <div className="row mt-2">
                        {userInfo.badges.map(badge => (
                          <div key={badge.id} className="col-md-4 mb-2">
                            <div className="card p-2">
                              <div className="d-flex items-center">
                                <div className="bg-primary text-white rounded-full p-2 mr-3">🏆</div>
                                <div>
                                  <div className="font-bold">{badge.name}</div>
                                  <div className="text-sm text-muted">{badge.description}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button type="submit" className="btn btn-primary">更新资料</button>
                  </form>
                </div>
              )}

              {activeTab === 'history' && (
                <div className="history-section">
                  <h4>编辑历史</h4>
                  {editHistory.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>词条</th>
                            <th>分类</th>
                            <th>操作类型</th>
                            <th>编辑摘要</th>
                            <th>变更统计</th>
                            <th>审核状态</th>
                            <th>操作时间</th>
                            <th>操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {editHistory.map(item => (
                            <tr key={item.id}>
                              <td>{item.entry_title}</td>
                              <td>
                                <span className="badge bg-secondary">{item.category}</span>
                              </td>
                              <td>
                                <span className={`badge ${item.edit_type === '创建' ? 'bg-success' : 'bg-info'}`}>
                                  {item.edit_type}
                                </span>
                              </td>
                              <td title={item.edit_summary}>
                                <div className="text-truncate" style={{ maxWidth: '150px' }}>
                                  {item.edit_summary}
                                </div>
                              </td>
                              <td>
                                <div>
                                  <small>变更: <strong>{item.change_count}</strong></small><br />
                                  <small>新增: <span className="text-success">+{item.lines_added}</span></small><br />
                                  <small>删除: <span className="text-danger">-{item.lines_deleted}</span></small>
                                </div>
                              </td>
                              <td>
                                <span className={`badge ${item.is_approved ? 'bg-success' : 'bg-warning'}`}>
                                  {item.is_approved ? '已审核' : '待审核'}
                                </span>
                              </td>
                              <td>{formatDate(item.edit_time)}</td>
                              <td>
                                <div className="btn-group">
                                  <button className="btn btn-sm btn-info">查看</button>
                                  <button className="btn btn-sm btn-primary">查看差异</button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="alert alert-info">暂无编辑历史</div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="settings-section">
                  <h4>账户设置</h4>
                  <div className="mb-4">
                    <h5>修改密码</h5>
                    <button className="btn btn-secondary" onClick={handlePasswordChange}>
                      修改密码
                    </button>
                  </div>
                  <div className="mb-4">
                    <h5>通知设置</h5>
                    <div className="form-check mb-2">
                      <input type="checkbox" className="form-check-input" id="emailNotification" defaultChecked />
                      <label className="form-check-label" htmlFor="emailNotification">
                        接收邮件通知
                      </label>
                    </div>
                    <div className="form-check mb-2">
                      <input type="checkbox" className="form-check-input" id="entryUpdateNotification" defaultChecked />
                      <label className="form-check-label" htmlFor="entryUpdateNotification">
                        词条更新通知
                      </label>
                    </div>
                  </div>
                  <button className="btn btn-primary">保存设置</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCenter;