import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function CTA() {
  const reduce = useReducedMotion();
  return (
    <div className="cta container">
      <h2>Ready to make mornings easier?</h2>
      <p style={{ color: '#6b7280' }}>Free shipping on first orders. 30-day returns.</p>
      <motion.a className="btn btn-primary" href="#"
        whileHover={reduce ? {} : { scale: 1.06, y: -4 }}
        whileTap={reduce ? {} : { scale: 0.98 }}
        style={{ marginTop: 12, display: 'inline-block' }}
      >Buy Now</motion.a>
    </div>
  );
}
