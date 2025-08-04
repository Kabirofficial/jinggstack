/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from './animationVariants';

const Services = () => {
    return (
        <motion.section 
            id="services"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
        >
            <div className="container">
                <motion.div
                    className="plan-card"
                    variants={fadeInUp}
                    whileHover={{ 
                        y: -10,
                        transition: { duration: 0.3 } 
                    }}
                >
                    <div className="plan-header">
                        <div className="icon-circle">✔️</div>
                        <h3>Basic Plan</h3>
                        <p>Perfect for individuals, creators, and early-stage businesses</p>
                    </div>
                    <div className="price">
                        <span className="amount">₹3,000 / $35</span>
                    </div>
                    <ul className="features">
                        <li><span className="check">✔</span> Custom landing page + home page</li>
                        <li><span className="check">✔</span> Company details, services, contact form</li>
                        <li><span className="check">✔</span> Mobile + desktop responsive design</li>
                        <li><span className="check">✔</span> Social links + logo integration</li>
                        <li><span className="check">✔</span> Free hosting setup (Netlify or Vercel)</li>
                        <li><span className="check">✔</span> Fast delivery: 2-3 days</li>
                        <li><span className="check">✔</span> 3 revisions included</li>
                    </ul>
                    <div className="plan-footer">
                        <p>Launch your online presence with a clean, modern site — quickly and affordably.</p>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Services;