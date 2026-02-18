import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import AdminLayout from './components/layout/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import CandidateList from './pages/admin/CandidateList';
import QuestionBank from './pages/admin/QuestionBank';
import ExamManagement from './pages/admin/ExamManagement';
import Reports from './pages/admin/Reports';
import ExamLogin from './pages/exam/ExamLogin';
import ExamTaking from './pages/exam/ExamTaking';
import './index.css';

// Placeholder - Settings page
const Settings = () => (
  <div style={{ padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
    <h2 style={{ marginBottom: 16 }}>Cài đặt hệ thống</h2>
    <p>Module Cài đặt sẽ được phát triển trong Phase tiếp theo.</p>
  </div>
);

function App() {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 8,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
        components: {
          Button: { borderRadius: 8 },
          Card: { borderRadius: 12 },
          Table: { borderRadius: 8 },
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="candidates" element={<CandidateList />} />
            <Route path="questions" element={<QuestionBank />} />
            <Route path="exams" element={<ExamManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Exam Portal Routes */}
          <Route path="/exam">
            <Route index element={<ExamLogin />} />
            <Route path="login" element={<ExamLogin />} />
            <Route path="taking" element={<ExamTaking />} />
          </Route>

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/admin" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
