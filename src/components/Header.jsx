/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <header>
            <div className="container">
                <a href="/" className="logo-link">
                    <img src={logo} alt="JinggStack Logo" className="logo-image" />
                </a>
                <nav>
                    <ul>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;