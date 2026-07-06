import React from 'react';
import { Lock, Bell } from 'lucide-react';

const ProfilePage = ({ user }) => {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="h-32 bg-indigo-600"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md">
               <div className="w-full h-full rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl font-bold">
                 {user.avatar}
               </div>
            </div>
            <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-2 px-4 rounded-lg shadow-sm transition-colors">
              Edit Profile
            </button>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="text-slate-500 font-medium capitalize">{user.role}</p>
          </div>

          <div className="mt-8 space-y-6">
             <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <p className="text-sm text-slate-500 mb-1">Email Address</p>
                      <p className="font-medium text-slate-800">{user.email}</p>
                   </div>
                   <div>
                      <p className="text-sm text-slate-500 mb-1">Phone Number</p>
                      <p className="font-medium text-slate-800">+91 98765 43210</p>
                   </div>
                </div>
             </div>
             <hr className="border-slate-100" />
             <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Account Settings</h3>
                <div className="space-y-3">
                   <button className="flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                      <Lock className="w-4 h-4 mr-2" /> Change Password
                   </button>
                   <button className="flex items-center text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
                      <Bell className="w-4 h-4 mr-2" /> Notification Preferences
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
