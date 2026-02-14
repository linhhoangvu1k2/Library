// src/App.js (tiếp tục)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import MembersPage from './pages/MembersPage'; // Import trang MembersPage
import { Container } from 'react-bootstrap';

function App() {
  return (
    <Router>
      <Header />
      <main className="py-3">
        <Container>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/users" element={<MembersPage />} /> {/* Thêm Route này */}
          </Routes>
        </Container>
      </main>
    </Router>
  );
}

export default App;