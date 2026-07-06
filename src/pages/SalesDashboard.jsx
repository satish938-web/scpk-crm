import React from 'react';
import { Clock, Search, MessageCircle, Phone, Bell, CheckCircle } from 'lucide-react';

const SalesDashboard = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Sales Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Workspace</h1>
          <p className="text-slate-500 mt-1">Manage your assigned leads and boost your conversions.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Target Achieved</span>
              <span className="text-2xl font-bold text-emerald-600">85<span className="text-sm text-slate-400">/100</span></span>
           </div>
        </div>
      </div>

      {/* Sales Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">New Leads Today</p>
            <p className="text-2xl font-bold text-slate-800">12</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Bell className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Follow-ups Pending</p>
            <p className="text-2xl font-bold text-slate-800">5</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Deals Converted</p>
            <p className="text-2xl font-bold text-slate-800">8</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Urgent Follow-ups Alert */}
      <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-4">
         <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
            <Clock className="w-6 h-6" />
         </div>
         <div>
            <h3 className="text-rose-800 font-semibold">Urgent Follow-ups Required</h3>
            <p className="text-rose-600 text-sm mt-1">You have 3 leads that were scheduled for a callback today but haven't been contacted yet.</p>
         </div>
      </div>

      {/* Assigned Leads Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-800">Assigned Leads (Active)</h2>
            <div className="flex gap-3">
              <select className="bg-white border border-slate-200 text-slate-600 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2 outline-none">
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="follow">Follow Up</option>
                <option value="converted">Converted</option>
              </select>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search name or phone..." 
                  className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64"
                />
              </div>
            </div>
         </div>
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50/80">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Remarks / Notes</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase">Quick Actions</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase">Save</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {[
              { name: 'Sunita Rao', phone: '+91 88776 65544', status: 'Follow Up', statusColor: 'text-amber-700 bg-amber-50 border-amber-200', source: 'Facebook Ad', remark: 'Asked to call tomorrow at 11 AM' },
              { name: 'Priya Singh', phone: '+91 77665 54433', status: 'New', statusColor: 'text-blue-700 bg-blue-50 border-blue-200', source: 'WhatsApp', remark: 'Shared catalog PDF via WhatsApp' },
            ].map((lead, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-slate-900">{lead.name}</div>
                  <div className="text-xs text-slate-500 bg-slate-100 inline-block px-2 py-0.5 rounded mt-1">{lead.source}</div>
                </td>
                <td className="px-6 py-4">
                  <select className={`px-3 py-1.5 text-xs font-semibold rounded-full border focus:outline-none appearance-none cursor-pointer ${lead.statusColor}`}>
                     <option>{lead.status}</option>
                     <option>Converted</option>
                     <option>Rejected</option>
                     <option>Follow Up</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  <input type="text" defaultValue={lead.remark} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                     <a href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="p-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition-colors" title="WhatsApp Customer">
                        <MessageCircle className="w-4 h-4" />
                     </a>
                     <a href={`tel:${lead.phone}`} className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Call Customer">
                        <Phone className="w-4 h-4" />
                     </a>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors shadow-sm">
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesDashboard;
