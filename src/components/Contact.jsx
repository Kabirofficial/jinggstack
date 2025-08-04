import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from './animationVariants';

const Contact = () => {
    return (
        <motion.section
            id="contact"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
        >
            <div className="container">
                <motion.h2 variants={fadeInUp}>Ready to Start Your Project?</motion.h2>
                <motion.p variants={fadeInUp} className="contact-subtitle">
                    Let's connect! Send a direct message to get the ball rolling.
                </motion.p>
                <motion.div variants={fadeInUp}>
                    {/* This is the mailto link that will open the user's default email app */}
                    <a href="mailto:jinggstack@gmail.com" className="cta-button">
                        Contact via Email 🚀
                    </a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default Contact;