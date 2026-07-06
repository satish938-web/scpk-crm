import React from 'react';
import { Download, Search, Phone } from 'lucide-react';

const LeadSourcePage = ({ source, icon: Icon, color }) => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center">
            <Icon className={`w-8 h-8 mr-3 ${color}`} />
            {source}
          </h1>
          <p className="text-slate-500 mt-1">Manage all leads coming directly from {source}.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors flex items-center">
            <Download className="w-4 h-4 mr-2" /> Export
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800">All {source}</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder={`Search ${source}...`} 
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64"
            />
          </div>
        </div>
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50/80">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Query / Need</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Status / Assigned To</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {/* Dummy data specific to the source for now */}
            <tr className="hover:bg-slate-50/80 transition-colors">
              <td className="px-6 py-4">
                <div className="text-sm font-semibold text-slate-900">Riya Collection</div>
                <div className="text-sm text-slate-500 flex items-center mt-1">
                  <Phone className="w-3 h-3 mr-1" /> +91 98765 12345
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                Interested in new catalogue
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded mr-2">Pending</span>
                <span className="text-sm text-slate-500">Unassigned</span>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">Assign</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadSourcePage;
