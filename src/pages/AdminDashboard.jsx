import React from 'react';
import { 
  Globe, Megaphone, Camera, MessageCircle, 
  TrendingUp, Award, AlertCircle, Filter, Search, Phone, Download, Calendar
} from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Super Admin Overview</h1>
          <p className="text-slate-500 mt-1">Track leads, conversion rates, and team performance.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 px-4 py-2.5 rounded-lg font-medium shadow-sm transition-colors flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-slate-400" />
            This Month
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-medium shadow-sm transition-colors flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>
      
      {/* Lead Source Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Wholesale Form', count: '145', change: '+12%', icon: Globe, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { title: 'Facebook Ads', count: '320', change: '+24%', icon: Megaphone, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { title: 'Instagram Ads', count: '482', change: '+45%', icon: Camera, color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-100' },
          { title: 'WhatsApp API', count: '210', change: '+8%', icon: MessageCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' }
        ].map((source, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group cursor-pointer relative overflow-hidden">
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={`p-3 ${source.bg} ${source.color} rounded-xl border ${source.border}`}>
                <source.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center text-emerald-600 text-sm font-semibold bg-emerald-50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" /> {source.change}
              </span>
            </div>
            <div className="relative z-10">
              <p className="text-3xl font-bold text-slate-800">{source.count}</p>
              <h3 className="text-slate-500 text-sm font-medium mt-1">{source.title} Leads</h3>
            </div>
            {/* Background Decoration */}
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 ${source.bg} rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Conversion Rate Analytics */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-1">
          <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-indigo-500" />
            Conversion by Source
          </h2>
          <div className="space-y-6">
            {[
              { name: 'Instagram Ads', rate: 65, color: 'bg-pink-500' },
              { name: 'Wholesale', rate: 48, color: 'bg-emerald-500' },
              { name: 'WhatsApp API', rate: 42, color: 'bg-green-500' },
              { name: 'Facebook Ads', rate: 28, color: 'bg-blue-500' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-slate-700">{stat.name}</span>
                  <span className="text-slate-900">{stat.rate}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`${stat.color} h-2 rounded-full`} style={{ width: `${stat.rate}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Leaderboard */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
           <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <Award className="w-5 h-5 mr-2 text-amber-500" />
            Sales Team Leaderboard
          </h2>
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Agent</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Converted</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Conversion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Kiran Rajput', assigned: 120, converted: 85, avatar: 'KR' },
                { name: 'Aman Singh', assigned: 95, converted: 52, avatar: 'AS' },
                { name: 'Neha Sharma', assigned: 140, converted: 60, avatar: 'NS' },
              ].map((agent, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 flex items-center">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold mr-3">
                      {agent.avatar}
                    </div>
                    <span className="font-medium text-slate-800">{agent.name}</span>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-600 font-medium">{agent.assigned}</td>
                  <td className="px-4 py-3 text-center text-emerald-600 font-bold">{agent.converted}</td>
                  <td className="px-4 py-3 text-right font-medium text-slate-800">
                    {Math.round((agent.converted / agent.assigned) * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Unassigned Leads Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800 flex items-center">
             <AlertCircle className="w-5 h-5 mr-2 text-rose-500" />
             Pending Leads (Action Required)
          </h2>
          <div className="flex gap-2">
             <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
                <Filter className="w-4 h-4" />
             </button>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search leads..." 
                className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64"
              />
            </div>
          </div>
        </div>
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50/80">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer Info</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Query / Need</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Assign To</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {[
              { name: 'Pooja Verma', phone: '+91 99887 76655', source: 'Instagram Ad', icon: Camera, color: 'text-pink-600 bg-pink-50', note: 'Looking for party wear gowns in bulk', date: '10 Mins ago' },
              { name: 'Neha Boutique', phone: '+91 98765 43210', source: 'Wholesale', icon: Globe, color: 'text-emerald-600 bg-emerald-50', note: 'Wholesale inquiry for summer collection', date: '1 Hour ago' },
              { name: 'Anjali Sharma', phone: '+91 91234 56789', source: 'WhatsApp', icon: MessageCircle, color: 'text-green-600 bg-green-50', note: 'Can I get the price for the red lehenga?', date: '2 Hours ago' },
            ].map((lead, i) => (
              <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-slate-900">{lead.name}</div>
                  <div className="text-sm text-slate-500 flex items-center mt-1">
                    <Phone className="w-3 h-3 mr-1" /> {lead.phone}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 inline-flex items-center text-xs font-semibold rounded-full ${lead.color}`}>
                    <lead.icon className="w-3 h-3 mr-1.5" /> {lead.source}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">
                  {lead.note}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  {lead.date}
                </td>
                <td className="px-6 py-4 text-right">
                  <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2">
                    <option value="">Select Agent...</option>
                    <option value="kiran">Kiran Rajput</option>
                    <option value="aman">Aman Singh</option>
                    <option value="neha">Neha Sharma</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
