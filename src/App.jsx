import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Globe, Megaphone, Camera, MessageCircle } from 'lucide-react';

import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import SalesDashboard from './pages/SalesDashboard';
import LeadSourcePage from './pages/LeadSourcePage';
import ProfilePage from './pages/ProfilePage';
import TeamManagement from './pages/TeamManagement';

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  return (
    <BrowserRouter>
      <Layout user={user} onLogout={() => setUser(null)}>
        <Routes>
          {user.role === 'admin' ? (
            <>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/leads/wholesale" element={<LeadSourcePage source="Wholesale Leads" icon={Globe} color="text-emerald-500" />} />
              <Route path="/leads/facebook" element={<LeadSourcePage source="Facebook Ads" icon={Megaphone} color="text-blue-500" />} />
              <Route path="/leads/instagram" element={<LeadSourcePage source="Instagram Ads" icon={Camera} color="text-pink-500" />} />
              <Route path="/leads/whatsapp" element={<LeadSourcePage source="WhatsApp API" icon={MessageCircle} color="text-green-500" />} />
              <Route path="/team" element={<TeamManagement openAddModal={false} />} />
              <Route path="/team/add" element={<TeamManagement openAddModal={true} />} />
            </>
          ) : (
            <Route path="/" element={<SalesDashboard />} />
          )}
          <Route path="/profile" element={<ProfilePage user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
