import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Globe, Megaphone, Camera, MessageCircle, LogOut, Bell, UserPlus
} from 'lucide-react';

const Layout = ({ children, user, onLogout }) => {
  const location = useLocation();
  
  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <div className="w-72 bg-slate-900 text-white flex flex-col shadow-xl z-20">
        <div className="h-20 flex items-center px-8 font-bold text-2xl border-b border-slate-800 tracking-tight">
          <span className="text-white">SCPK</span>
          <span className="text-indigo-500 ml-2">CRM</span>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {user.role === 'admin' ? (
            <>
              <Link 
                to="/" 
                className={`flex items-center px-4 py-3.5 rounded-xl transition-all ${location.pathname === '/' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <LayoutDashboard className="w-5 h-5 mr-3.5" />
                <span className="font-medium">Admin Dashboard</span>
              </Link>
              
              <div className="pt-6 pb-2 px-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead Sources</p>
              </div>
              
              <Link 
                to="/leads/wholesale" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/leads/wholesale' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <Globe className="w-5 h-5 mr-3.5 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span className="font-medium">1. Wholesale Leads</span>
              </Link>
              <Link 
                to="/leads/facebook" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/leads/facebook' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <Megaphone className="w-5 h-5 mr-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="font-medium">2. Facebook Ads</span>
              </Link>
              <Link 
                to="/leads/instagram" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/leads/instagram' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <Camera className="w-5 h-5 mr-3.5 text-pink-500 group-hover:scale-110 transition-transform" />
                <span className="font-medium">3. Instagram Ads</span>
              </Link>
              <Link 
                to="/leads/whatsapp" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/leads/whatsapp' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <MessageCircle className="w-5 h-5 mr-3.5 text-green-500 group-hover:scale-110 transition-transform" />
                <span className="font-medium">4. WhatsApp API</span>
              </Link>
              
              <div className="pt-6 pb-2 px-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Team Management</p>
              </div>
              <Link 
                to="/team/add" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/team/add' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <UserPlus className="w-5 h-5 mr-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Add Employee</span>
              </Link>
              <Link 
                to="/team" 
                className={`flex items-center px-4 py-3 rounded-xl transition-all group ${location.pathname === '/team' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <Users className="w-5 h-5 mr-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">All Employees</span>
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/" 
                className={`flex items-center px-4 py-3.5 rounded-xl transition-all ${location.pathname === '/' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <Users className="w-5 h-5 mr-3.5" />
                <span className="font-medium">My Workspace</span>
              </Link>
            </>
          )}
        </nav>
        <div className="p-6 border-t border-slate-800 flex justify-between items-center group">
           <Link to="/profile" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold shadow-inner">
                {user.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-slate-400 truncate w-24">{user.email}</p>
              </div>
           </Link>
           <button onClick={onLogout} className="p-2 text-slate-500 hover:text-rose-400 transition-colors" title="Logout">
              <LogOut className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 bg-white shadow-sm border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="text-slate-500 font-medium flex items-center">
            {location.pathname === '/' ? 'Overview & Analytics' : 
             location.pathname === '/sales' ? 'Sales Representative Workspace' : 
             'Lead Management'}
          </div>
          <div className="flex items-center gap-5">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full animate-pulse"></span>
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
