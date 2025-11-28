import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import { refreshUser } from './redux/slices/authSlice';  // ✅ FIXED IMPORT

import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';
import Board from './pages/Board';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function App() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  // Load user from localStorage ONCE
  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  // Prevent RTK Query from firing before refreshUser finishes
  if (user === undefined) return <div>Loading...</div>;

  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        {user && <Sidebar />}
        <div className="flex-1 flex flex-col">
          {user && <Navbar />}

          <main className="flex-1 overflow-auto p-4">
            <Routes>
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/project/:id" element={user ? <ProjectDetails /> : <Navigate to="/login" />} />
              <Route path="/board/:id" element={user ? <Board /> : <Navigate to="/login" />} />
              <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
