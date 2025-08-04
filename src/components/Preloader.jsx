/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Preloader = () => {
    return (
        <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 2.5, duration: 0.5 }}
        >
            <motion.img
                src={logo}
                alt="JinggStack Logo"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            />
        </motion.div>
    );
};

export default Preloader;