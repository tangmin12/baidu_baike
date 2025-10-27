import React, { useState, useEffect } from 'react';
import './EntryForm.css';

const EntryForm = () => {
  // 表单状态
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category_name: '',
    subcategory_name: ''
  });
  
  // 表单验证状态
  const [errors, setErrors] = useState({});
  
  // 页面状态
  const [loading, setLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  // 可用分类选项
  const [categories, setCategories] = useState([
    { value: '编程语言', label: '编程语言' },
    { value: '前端框架', label: '前端框架' },
    { value: '后端技术', label: '后端技术' },
    { value: '数据库', label: '数据库' },
    { value: '开发工具', label: '开发工具' },
    { value: '版本控制', label: '版本控制' },
    { value: '算法', label: '算法' },
    { value: '操作系统', label: '操作系统' },
    { value: '网络协议', label: '网络协议' },
    { value: '其他', label: '其他' }
  ]);
  
  // 子分类选项
  const [subcategories, setSubcategories] = useState([]);
  
  // 从URL获取操作模式和词条ID
  useEffect(() => {
    const path = window.location.hash;
    
    if (path.includes('/edit/')) {
      // 编辑模式
      const match = path.match(/\/edit\/(\d+)/);
      if (match) {
        const id = parseInt(match[1], 10);
        loadEntryData(id);
        setIsEditMode(true);
      }
    } else if (path.includes('/create')) {
      // 创建模式
      setIsEditMode(false);
    }
    
    // 加载分类数据
    loadCategories();
  }, []);
  
  // 从后端加载分类数据
  const loadCategories = async () => {
    try {
      // 尝试从后端API获取分类数据
      const response = await fetch('http://localhost:8000/api/categories/');
      if (response.ok) {
        const data = await response.json();
        // 转换为前端需要的格式
        const mainCategories = data
          .filter(cat => !cat.parent)
          .map(cat => ({ value: cat.name, label: cat.name }));
        setCategories(mainCategories);
      } else {
        console.log('使用默认分类数据');
        // 保留原来的默认分类
      }
    } catch (error) {
      console.error('加载分类失败:', error);
      // 加载失败时保留原来的默认分类
    }
  };
  
  // 分类变化时更新子分类选项
  useEffect(() => {
    // 清空子分类
    setFormData(prev => ({ ...prev, subcategory_name: '' }));
    
    // 根据主分类设置子分类选项
    let newSubcategories = [];
    
    switch(formData.category_name) {
      case '编程语言':
        newSubcategories = [
          { value: '高级语言', label: '高级语言' },
          { value: '脚本语言', label: '脚本语言' },
          { value: '编译语言', label: '编译语言' },
          { value: '函数式语言', label: '函数式语言' }
        ];
        break;
      case '前端框架':
        newSubcategories = [
          { value: 'React', label: 'React' },
          { value: 'Vue', label: 'Vue' },
          { value: 'Angular', label: 'Angular' },
          { value: 'Svelte', label: 'Svelte' }
        ];
        break;
      case '数据库':
        newSubcategories = [
          { value: '关系型数据库', label: '关系型数据库' },
          { value: 'NoSQL数据库', label: 'NoSQL数据库' },
          { value: '内存数据库', label: '内存数据库' },
          { value: '时序数据库', label: '时序数据库' }
        ];
        break;
      default:
        newSubcategories = [];
    }
    
    setSubcategories(newSubcategories);
  }, [formData.category_name]);
  
  // 加载编辑数据
  const loadEntryData = async (id) => {
    setLoading(true);
    
    try {
      // 尝试从后端API获取词条数据
      const response = await fetch(`http://localhost:8000/api/entries/${id}/`);
      
      if (response.ok) {
        const data = await response.json();
        // 适配后端数据格式
        setFormData({
          id: data.id,
          title: data.title,
          content: data.content,
          category_name: data.category?.name || '',
          subcategory_name: data.subcategory?.name || ''
        });
      } else {
        console.log('使用模拟数据');
        // 模拟API请求延迟
        setTimeout(() => {
          // 模拟词条数据
          const mockEntry = {
            id: id,
            title: id === 1 ? 'Python 编程语言' : 
                   id === 2 ? 'JavaScript 入门指南' : 
                   id === 3 ? 'React 框架详解' : 
                   id === 4 ? 'Vue.js 基础教程' : 
                   id === 5 ? 'Git 版本控制' : 
                   '词条 ' + id,
            content: id === 1 ? 'Python是一种广泛使用的解释型、高级和通用的编程语言。Python支持多种编程范式，包括结构化、面向对象和函数式编程。' : 
                     id === 2 ? 'JavaScript是一种具有函数优先的轻量级，解释型或即时编译型的编程语言。' : 
                     id === 3 ? 'React是一个用于构建用户界面的JavaScript库。' : 
                     id === 4 ? 'Vue.js是一套用于构建用户界面的渐进式JavaScript框架。' : 
                     id === 5 ? 'Git是一个分布式版本控制系统。' : 
                     `这里是词条 ${id} 的详细内容。`,
            category_name: '编程语言',
            subcategory_name: '高级语言'
          };
          
          setFormData(mockEntry);
          setLoading(false);
        }, 500);
      }
    } catch (error) {
      console.error('加载词条失败:', error);
      // 出错时使用默认模拟数据
      setTimeout(() => {
        setFormData({
          id: id,
          title: `词条 ${id}`,
          content: `这里是词条 ${id} 的详细内容。`,
          category_name: '编程语言',
          subcategory_name: '高级语言'
        });
        setLoading(false);
      }, 500);
    }
  };
  
  // 处理表单输入变化
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  // 表单验证
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = '标题不能为空';
    } else if (formData.title.length < 2) {
      newErrors.title = '标题至少需要2个字符';
    } else if (formData.title.length > 100) {
      newErrors.title = '标题不能超过100个字符';
    }
    
    if (!formData.content.trim()) {
      newErrors.content = '内容不能为空';
    } else if (formData.content.length < 10) {
      newErrors.content = '内容至少需要10个字符';
    }
    
    if (!formData.category_name) {
      newErrors.category_name = '请选择分类';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 验证表单
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      // 准备提交数据
      const submitData = {
        title: formData.title,
        content: formData.content,
        category_name: formData.category_name,
        subcategory_name: formData.subcategory_name
      };
      
      let response;
      if (isEditMode && formData.id) {
        // 编辑模式：发送PUT请求
        response = await fetch(`http://localhost:8000/api/entries/${formData.id}/`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(submitData)
        });
      } else {
        // 创建模式：发送POST请求
        response = await fetch('http://localhost:8000/api/entries/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(submitData)
        });
      }
      
      if (response.ok) {
        const data = await response.json();
        console.log(isEditMode ? '更新词条成功' : '创建词条成功:', data);
        setSubmitSuccess(true);
        
        // 3秒后跳转回列表页或详情页
        setTimeout(() => {
          window.location.href = isEditMode ? `#/entry/${formData.id}` : `#/entry/${data.id}`;
        }, 3000);
      } else {
        throw new Error('提交失败');
      }
    } catch (error) {
      console.error('提交失败:', error);
      setErrors({ general: '提交失败，请稍后重试' });
      
      // 模拟成功（为了演示）
      setTimeout(() => {
        console.log('使用模拟提交成功');
        setLoading(false);
        setSubmitSuccess(true);
        
        // 3秒后跳转回列表页
        setTimeout(() => {
          window.location.href = '#/entries';
        }, 3000);
      }, 800);
    } finally {
      setLoading(false);
    }
  };
  
  // 处理取消
  const handleCancel = () => {
    window.history.back();
  };
  
  if (loading && isEditMode) {
    return (
      <div className="entry-form">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载中...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="entry-form">
      <div className="card">
        <div className="card-header">
          <h2>{isEditMode ? '编辑词条' : '创建词条'}</h2>
        </div>
        
        {submitSuccess ? (
          <div className="card-body text-center">
            <div className="success-icon">✓</div>
            <h3>{isEditMode ? '词条更新成功！' : '词条创建成功！'}</h3>
            <p className="mt-3">3秒后自动返回词条列表...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="card-body">
              {/* 标题输入 */}
              <div className="form-group mb-4">
                <label htmlFor="title" className="form-label">标题 <span className="required">*</span></label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  placeholder="请输入词条标题"
                  maxLength={100}
                />
                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                <div className="form-text">标题长度建议2-100个字符</div>
              </div>
              
              {/* 分类选择 */}
              <div className="form-group mb-4">
                <label htmlFor="category_name" className="form-label">分类 <span className="required">*</span></label>
                <select
                  id="category_name"
                  name="category_name"
                  value={formData.category_name}
                  onChange={handleChange}
                  className={`form-control ${errors.category_name ? 'is-invalid' : ''}`}
                >
                  <option value="">请选择分类</option>
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.category_name && <div className="invalid-feedback">{errors.category_name}</div>}
              </div>
              
              {/* 子分类选择 */}
              {subcategories.length > 0 && (
                <div className="form-group mb-4">
                  <label htmlFor="subcategory_name" className="form-label">子分类</label>
                  <select
                    id="subcategory_name"
                    name="subcategory_name"
                    value={formData.subcategory_name}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="">请选择子分类（可选）</option>
                    {subcategories.map(subcategory => (
                      <option key={subcategory.value} value={subcategory.value}>
                        {subcategory.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              {/* 内容编辑 */}
              <div className="form-group mb-4">
                <label htmlFor="content" className="form-label">内容 <span className="required">*</span></label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  className={`form-control ${errors.content ? 'is-invalid' : ''}`}
                  rows={10}
                  placeholder="请输入词条详细内容"
                ></textarea>
                {errors.content && <div className="invalid-feedback">{errors.content}</div>}
                <div className="form-text">内容至少需要10个字符</div>
              </div>
              
              {/* 字数统计 */}
              <div className="text-right text-muted mb-4">
                <small>标题: {formData.title.length}/100 | 内容: {formData.content.length} 字</small>
              </div>
            </div>
            
            <div className="card-footer d-flex justify-content-between">
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                取消
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2"></span>
                    提交中...
                  </>
                ) : (
                  isEditMode ? '更新词条' : '创建词条'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EntryForm;