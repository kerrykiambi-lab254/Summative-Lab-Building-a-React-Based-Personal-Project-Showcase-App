import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './components/Home';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import AddProduct from './components/AddProduct';
import EditProduct from './components/EditProduct';
import About from './components/About';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <>
      <Navigation />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProjectList />} />
          <Route path="/products/new" element={<AddProduct />} />
          <Route path="/products/:id" element={<ProjectDetail />} />
          <Route path="/products/:id/edit" element={<EditProduct />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/support" element={<Contact />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
