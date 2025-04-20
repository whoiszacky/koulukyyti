'use client';

import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { Transition } from '@headlessui/react';
import { HiOutlineXMark, HiBars3 } from 'react-icons/hi2';

import Container from './Container';
import { siteDetails } from '@/data/siteDetails';
import { menuItems } from '@/data/menuItems';

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}>
            <Container className="!px-0">
                <nav className="mx-auto flex justify-between items-center py-4 px-5 md:py-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <img 
                            src={siteDetails.siteLogo} 
                            alt="Site Logo" 
                            className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" 
                        />
                        <span className="manrope text-xl font-bold text-foreground cursor-pointer">
                            {siteDetails.siteName}
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex items-center space-x-8">
                        {menuItems.map(item => (
                            <li key={item.text}>
                                <Link 
                                    href={item.url} 
                                    className="text-foreground hover:text-primary transition-colors duration-300 text-sm font-medium"
                                >
                                    {item.text}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link 
                                href="#cta" 
                                className="text-black bg-primary hover:bg-primary-accent px-6 py-2.5 rounded-full transition-all duration-300 text-sm font-medium hover:shadow-lg hover:-translate-y-0.5"
                            >
                                Lataa sovellus
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            type="button"
                            className="bg-primary/10 hover:bg-primary/20 text-primary p-2 rounded-full transition-colors duration-300"
                            aria-controls="mobile-menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? (
                                <HiOutlineXMark className="h-6 w-6" aria-hidden="true" />
                            ) : (
                                <HiBars3 className="h-6 w-6" aria-hidden="true" />
                            )}
                            <span className="sr-only">Toggle navigation</span>
                        </button>
                    </div>
                </nav>
            </Container>

            {/* Mobile Menu with Transition */}
            <Transition
                show={isOpen}
                enter="transition ease-out duration-200 transform"
                enterFrom="opacity-0 -translate-y-4"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150 transform"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 -translate-y-4"
            >
                <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100">
                    <ul className="flex flex-col space-y-4 p-6">
                        {menuItems.map(item => (
                            <li key={item.text}>
                                <Link 
                                    href={item.url} 
                                    className="text-foreground hover:text-primary block transition-colors duration-300" 
                                    onClick={toggleMenu}
                                >
                                    {item.text}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link 
                                href="#cta" 
                                className="text-black bg-primary hover:bg-primary-accent px-6 py-2.5 rounded-full transition-all duration-300 block w-fit hover:shadow-lg hover:-translate-y-0.5" 
                                onClick={toggleMenu}
                            >
                                Lataa sovellus
                            </Link>
                        </li>
                    </ul>
                </div>
            </Transition>
        </header>
    );
};

export default Header;
