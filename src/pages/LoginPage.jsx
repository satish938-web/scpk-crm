import React, { useState } from 'react';
import { Lock, Mail, Users, Settings } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Try hitting the real backend
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        onLogin(data.user);
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      console.warn('Backend not reachable, using fallback login for testing.');
      // Fallback if backend/DB is not running
      if (role === 'admin') {
        onLogin({ role: 'admin', name: 'Super Admin', email: email || 'admin@scpk.com', avatar: 'SA' });
      } else {
        onLogin({ role: 'employee', name: 'Sales Agent', email: email || 'agent@scpk.com', avatar: 'SA' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 mb-4">
             <Lock className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">SCPK CRM Login</h1>
          <p className="text-slate-500 mt-2">Enter your credentials to access the system.</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex items-center justify-center py-2 px-3 rounded-lg border ${role === 'admin' ? 'bg-indigo-50 border-indigo-600 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition-all text-sm font-medium`}
              >
                <Settings className="w-4 h-4 mr-2" /> Admin
              </button>
              <button
                type="button"
                onClick={() => setRole('employee')}
                className={`flex items-center justify-center py-2 px-3 rounded-lg border ${role === 'employee' ? 'bg-emerald-50 border-emerald-600 text-emerald-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition-all text-sm font-medium`}
              >
                <Users className="w-4 h-4 mr-2" /> Employee
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" 
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>
          
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl transition-colors shadow-sm mt-2">
            Secure Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
