import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import img from '../assets/vertuo-pink.avif';

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <div className="hero container">
      <div className="left">
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} style={{ fontWeight: 700 }}>
          Meet the Vertuo Pop — Candy Pink
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          Small, colourful, and easy to use. The Vertuo Pop makes a rich cup of coffee with the push of a button — great for busy mornings.
        </motion.p>

        <motion.div style={{ marginTop: 14 }}>
          <motion.a className="btn btn-primary" href="#buy"
            whileHover={reduce ? {} : { scale: 1.04, y: -3 }}
            whileTap={reduce ? {} : { scale: 0.97 }}
            aria-label="Buy Now">
            Buy Now
          </motion.a>
        </motion.div>
      </div>

      <div className="right">
        <motion.div initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }} whileHover={reduce ? {} : { rotate: 3, y: -6 }} style={{ cursor: 'pointer', display: 'inline-block' }} tabIndex={0} aria-hidden={reduce}>
          <img className="product-image" src={img} alt="Vertuo Pop Candy Pink" />
        </motion.div>
      </div>
    </div>
  );
}
