import React from 'react';
import { motion } from 'framer-motion';
import blackImg from '../assets/vertuo-black.webp';
import yellowImg from '../assets/vertuo-yellow.webp';

export default function Gallery() {
  const variants = [
    { name: 'Matte Black', img: blackImg },
    { name: 'Sunny Yellow', img: yellowImg }
  ];

  return (
    <div className="gallery container">
      <h2>Gallery & variants</h2>
      <p style={{ color: '#6b7280' }}>Available colors so you can pick a look that fits your kitchen.</p>

      <div className="gallery-grid" style={{ marginTop: 12 }}>
        {variants.map((v, i) => (
          <motion.div className="gallery-card" key={i}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.06 }}
          >
            <motion.img whileHover={{ scale: 1.03 }} src={v.img} alt={v.name} style={{ maxWidth: 220, borderRadius: 8 }} />
            <div style={{ marginTop: 8, fontWeight: 600 }}>{v.name}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
