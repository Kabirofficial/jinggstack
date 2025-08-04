/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from './animationVariants';

const Hero = () => {
    return (
        <motion.section
            id="hero"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.6 }}
        >
            <div className="container">
                <motion.h2 variants={fadeInUp}>Full Stack Web Development & Smart Automation</motion.h2>
                <motion.p className="subtitle" variants={fadeInUp}>
                    We build things that just work. Whether you're launching your startup, automating your business, or scaling your tech — JinggStack delivers.
                </motion.p>
                <motion.div variants={fadeInUp}>
                    <a href="#contact" className="cta-button">DM to Get Started</a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Hero;