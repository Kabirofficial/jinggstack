/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from './animationVariants';

const About = () => {
    return (
        <motion.section
            id="about"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
        >
            <div className="container">
                <motion.h2 variants={fadeInUp}>Introducing JinggStack</motion.h2>
                <motion.ul variants={staggerContainer}>
                    <motion.li variants={fadeInUp}><strong>✅ Full Stack Web Development (React + Python)</strong></motion.li>
                    <motion.li variants={fadeInUp}><strong>⚙️ Smart Web Automation (Flask, APIs, Bots)</strong></motion.li>
                    <motion.li variants={fadeInUp}><strong>🔒 Secure, scalable, startup-friendly builds</strong></motion.li>
                </motion.ul>
            </div>
        </motion.section>
    );
};

export default About;