import React, { useState, useEffect } from 'react';
import { Users, Plus, Mail, Lock, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TeamManagement = ({ openAddModal = false }) => {
  const [employees, setEmployees] = useState([
    { _id: '1', name: 'Kiran Rajput', email: 'kiran@scpk.com', role: 'employee', avatar: 'KR' },
    { _id: '2', name: 'Aman Singh', email: 'aman@scpk.com', role: 'employee', avatar: 'AS' }
  ]);
  
  const [showAddForm, setShowAddForm] = useState(openAddModal);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  useEffect(() => {
    setShowAddForm(openAddModal);
  }, [openAddModal]);

  // Try to fetch real employees from DB
  useEffect(() => {
    fetch('http://localhost:5000/api/users/employees')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setEmployees(data);
        }
      })
      .catch(err => console.warn('Could not fetch real employees, using dummy data.'));
  }, []);

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/users/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        setEmployees([...employees, data.user]);
        setShowAddForm(false);
        setFormData({ name: '', email: '', password: '' });
        alert('Employee added successfully!');
      } else {
        alert(data.message || 'Failed to add employee');
      }
    } catch (error) {
      console.warn('Backend not reachable, adding locally for demo.');
      const newEmp = { 
        _id: Math.random().toString(), 
        ...formData, 
        role: 'employee', 
        avatar: formData.name.substring(0, 2).toUpperCase() 
      };
      setEmployees([...employees, newEmp]);
      setShowAddForm(false);
      setFormData({ name: '', email: '', password: '' });
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center">
            <Users className="w-8 h-8 mr-3 text-indigo-600" />
            Team Management
          </h1>
          <p className="text-slate-500 mt-1">Manage your sales team and their access to the CRM.</p>
        </div>
        <button 
          onClick={() => { setShowAddForm(true); navigate('/team/add'); }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition-colors flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" /> Add Employee
        </button>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-8 py-5 border-b border-slate-100 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-slate-800">Add New User</h2>
              <button onClick={() => { setShowAddForm(false); navigate('/team'); }} className="text-slate-400 hover:text-slate-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={handleAddEmployee} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 bg-slate-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="admin.admire@gmail.com" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                  <input type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Official Number</label>
                  <input type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Official contact number" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Emergency Number</label>
                  <input type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Emergency contact" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Salary</label>
                  <input type="text" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter salary amount" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Company <span className="text-red-500">*</span></label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                    <option value="">Select company</option>
                    <option value="SCPK">SCPK</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Department <span className="text-red-500">*</span></label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                    <option value="">Select department</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Support">Customer Support</option>
                    <option value="HR">HR</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Designation <span className="text-red-500">*</span></label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                    <option value="">Select designation</option>
                    <option value="Sales Representative">Sales Representative</option>
                    <option value="Team Leader">Team Leader</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Role <span className="text-red-500">*</span></label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                    <option value="">Select Role</option>
                    <option value="employee">Sales Employee</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Password <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input type="password" required minLength="6" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 bg-slate-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="••••••••" />
                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400 hover:text-indigo-600 font-medium">Show</button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-10 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => { setShowAddForm(false); navigate('/team'); }} className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-md">Add User</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800">Active Employees</h2>
        </div>
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50/80">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Employee Details</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Role</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {employees.map((emp) => (
              <tr key={emp._id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold mr-4">
                      {emp.avatar || emp.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{emp.name}</div>
                      <div className="text-sm text-slate-500">{emp.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded uppercase">Sales Agent</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Active
                  </span>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
               <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-slate-500">No employees added yet.</td>
               </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamManagement;
