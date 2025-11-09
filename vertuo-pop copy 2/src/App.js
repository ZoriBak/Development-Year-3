import React from 'react';
import './App.css';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import CTA from './components/CTA';

export default function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="site-brand">Vertuo Pop</div>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#hero">Home</a>
          <a href="#features">Features</a>
          <a href="#gallery">Gallery</a>
          <a href="#buy">Buy</a>
        </nav>
      </header>

      <main>
        <section id="hero"><Hero /></section>
        <section id="features"><Features /></section>
        <section id="gallery"><Gallery /></section>
        <section id="buy"><CTA /></section>
      </main>

      <footer className="site-footer">
        © 2025 Vertuo Pop Showcase
      </footer>
    </div>
  );
}
