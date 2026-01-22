import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/loginPage';
import Layout from './layout/layout';
import AdminLayout from './layout/adminLayout';
import OrganizerLayout from './layout/organizerLayout';
import AuctionPage from './pages/auctionPage';
import CategoryPage from './pages/categoryPage';
import RegisterPage from './pages/registerPage';

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/user" element={<Layout />} />
        <Route path="/admin" element={<AdminLayout />} />
        <Route path="/category" element={<CategoryPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/auction" element={<AuctionPage />} />
        <Route path="/organizer" element={<OrganizerLayout />} />
      </Routes>
    </Router>
  );
}

export default App;
