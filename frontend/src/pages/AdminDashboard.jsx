import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle } from 'lucide-react';

import AdminSidebar from '../components/admin/AdminSidebar';
import OverviewTab from '../components/admin/OverviewTab';
import CalculatorsTab from '../components/admin/CalculatorsTab';
import ArticlesTab from '../components/admin/ArticlesTab';
import UsersTab from '../components/admin/UsersTab';
import SettingsTab from '../components/admin/SettingsTab';
import SecurityTab from '../components/admin/SecurityTab';

const API_URL = 'http://localhost:5000/api';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [articles, setArticles] = useState([]);
  const [calculators, setCalculators] = useState([]);
  const [settings, setSettings] = useState({ siteTitle: '', siteDescription: '', adsensePublisherId: '', adsenseEnabled: true });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    const savedUser = localStorage.getItem('adminUser');
    if (!token || !savedUser) {
      navigate('/admin');
      return;
    }
    setUser(JSON.parse(savedUser));
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [artRes, setRes, calcRes] = await Promise.all([
        fetch(`${API_URL}/admin/articles`, { headers }),
        fetch(`${API_URL}/admin/settings`, { headers }),
        fetch(`${API_URL}/admin/calculators`, { headers }).catch(() => null)
      ]);
      if (artRes.ok) setArticles(await artRes.json());
      if (setRes.ok) setSettings(await setRes.json());
      if (calcRes && calcRes.ok) setCalculators(await calcRes.json());

      const role = JSON.parse(localStorage.getItem('adminUser'))?.role;
      if (role === 'Super Admin') {
        const userRes = await fetch(`${API_URL}/admin/users`, { headers });
        if (userRes.ok) setUsersList(await userRes.json());
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 4000);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin');
  };

  const handleCreateArticle = async (newArticle, resetForm) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newArticle)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setArticles([data, ...articles]);
      resetForm();
      showMessage('success', 'Article published successfully!');
    } catch (err) {
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateArticle = async (editingArticle, closeEdit) => {
    try {
      const res = await fetch(`${API_URL}/admin/articles/${editingArticle._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(editingArticle)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setArticles(articles.map(a => a._id === data._id ? data : a));
      closeEdit();
      showMessage('success', 'Article updated');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    try {
      const res = await fetch(`${API_URL}/admin/articles/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setArticles(articles.filter(a => a._id !== id));
        showMessage('success', 'Article deleted');
      }
    } catch {
      showMessage('error', 'Failed to delete');
    }
  };

  const handleCreateUser = async (newUser, resetForm) => {
    try {
      const res = await fetch(`${API_URL}/admin/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newUser)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setUsersList([...usersList, data]);
      resetForm();
      showMessage('success', 'Admin created');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleToggleUserStatus = async (id, currentStatus) => {
    try {
      const res = await fetch(`${API_URL}/admin/users/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ isActive: !currentStatus })
      });
      const data = await res.json();
      if (!res.ok) return showMessage('error', data.message);
      setUsersList(usersList.map(u => u._id === id ? data : u));
      showMessage('success', `User ${data.isActive ? 'activated' : 'deactivated'}`);
    } catch {
      showMessage('error', 'Failed to update status');
    }
  };

  const handleResetPassword = async (id, newPassword) => {
    try {
      const res = await fetch(`${API_URL}/admin/users/${id}/password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      showMessage('success', 'Password reset successfully');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleSaveSettings = async (newSettings) => {
    try {
      const res = await fetch(`${API_URL}/admin/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) showMessage('success', 'Settings saved successfully');
    } catch {
      showMessage('error', 'Failed to save settings');
    }
  };

  const handleCreateCalc = async (newCalc, resetForm) => {
    try {
      const res = await fetch(`${API_URL}/admin/calculators`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newCalc)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setCalculators([data, ...calculators]);
      resetForm();
      showMessage('success', 'Calculator created in DB');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleUpdateCalc = async (editingCalc, closeEdit) => {
    try {
      const res = await fetch(`${API_URL}/admin/calculators/${editingCalc._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(editingCalc)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setCalculators(calculators.map(c => c._id === data._id ? data : c));
      closeEdit();
      showMessage('success', 'Calculator updated');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleChangePassword = async (form, resetForm) => {
    try {
      const res = await fetch(`${API_URL}/auth/change-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      resetForm();
      showMessage('success', 'Your password has been changed');
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  if (!user) return null;

  return (
    <div className="flex flex-col md:flex-row min-h-[85vh] bg-slate-100 dark:bg-slate-950">
      <AdminSidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg flex items-center gap-2 text-sm font-medium ${
            message.type === 'success' 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
              : 'bg-rose-50 text-rose-700 border border-rose-200'
          }`}>
            {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {message.text}
          </div>
        )}

        {activeTab === 'overview' && <OverviewTab user={user} calculators={calculators} articles={articles} />}
        
        {activeTab === 'calculators' && (
          <CalculatorsTab 
            user={user} 
            calculators={calculators} 
            onCreateCalc={handleCreateCalc} 
            onUpdateCalc={handleUpdateCalc} 
          />
        )}

        {activeTab === 'articles' && (
          <ArticlesTab 
            user={user} 
            articles={articles} 
            loading={loading} 
            onCreateArticle={handleCreateArticle} 
            onUpdateArticle={handleUpdateArticle} 
            onDeleteArticle={handleDeleteArticle} 
          />
        )}

        {activeTab === 'users' && user.role === 'Super Admin' && (
          <UsersTab 
            currentUser={user} 
            usersList={usersList} 
            onCreateUser={handleCreateUser} 
            onToggleStatus={handleToggleUserStatus} 
            onResetPassword={handleResetPassword} 
          />
        )}

        {activeTab === 'settings' && ['Super Admin', 'Administrator'].includes(user.role) && (
          <SettingsTab settings={settings} setSettings={setSettings} onSave={handleSaveSettings} />
        )}

        {activeTab === 'security' && (
          <SecurityTab onChangePassword={handleChangePassword} />
        )}
      </main>
    </div>
  );
}