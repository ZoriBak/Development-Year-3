import React from 'react';
import { motion } from 'framer-motion';

export default function Features() {
  const items = [
    { title: 'One-touch brew', text: 'Pick a cup size and the machine handles extraction.' },
    { title: 'Compact footprint', text: 'Fits small counters without fuss.' },
    { title: 'Centrifusion tech', text: 'Spins the capsule for a smooth crema every time.' }
  ];

  return (
    <div className="features container">
      <h2>Features</h2>
      <p style={{ color: '#6b7280' }}>Small details that make mornings nicer.</p>

      <div className="features-grid" style={{ marginTop: 12 }}>
        {items.map((it, i) => (
          <motion.div className="feature" key={i}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 80 }}
          >
            <strong>{it.title}</strong>
            <p style={{ marginTop: 8, color: '#6b7280' }}>{it.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
