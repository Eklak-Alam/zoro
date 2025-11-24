'use client'
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';

const NavbarSection = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const navLinks = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'features', label: 'Features', path: '/' },
    { id: 'pricing', label: 'Pricing', path: '/' },
    { id: 'docs', label: 'Docs', path: '/' },
    { id: 'examples', label: 'Examples', path: '/' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(navbarRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
    );
  }, []);

  useEffect(() => {
    if (mobileMenuRef.current) {
      if (isMobileMenuOpen) {
        gsap.to(mobileMenuRef.current, {
          height: 'auto',
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      } else {
        gsap.to(mobileMenuRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in"
        });
      }
    }
  }, [isMobileMenuOpen]);

  const handleLinkClick = (linkId) => {
    setActiveLink(linkId);
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(linkId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      ref={navbarRef}
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200' 
          : 'bg-white'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10flex items-center justify-center">
                <img src='/logo.png'>
                </img>
              </div>
              <span className="text-xl font-bold text-gray-900">
                Gaprio
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className={`
                  relative cursor-pointer text-sm font-medium transition-all duration-200
                  ${activeLink === link.id
                    ? 'text-violet-700 font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                  }
                `}
              >
                {link.label}
                {/* Simple underline for active link */}
                {activeLink === link.id && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-600 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href='/sign-up' className="text-sm cursor-pointer font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200">
              Sign in
            </Link>
            
            <Link
              href='/'
              className="
                cursor-pointer px-6 py-2.5 text-sm font-medium text-white 
                bg-gradient-to-r from-violet-600 to-purple-700
                rounded-lg transition-all duration-200 
                hover:from-violet-700 hover:to-purple-800
                hover:shadow-md
                active:scale-95
                shadow-sm
              "
            >
              Get started free
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          ref={mobileMenuRef}
          className="md:hidden overflow-hidden h-0 opacity-0 bg-white border-t border-gray-200"
        >
          <div className="py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                className={`
                  w-full text-left cursor-pointer px-4 py-3 text-base font-medium transition-all duration-200 rounded-lg
                  ${activeLink === link.id
                    ? 'text-violet-700 bg-violet-50 font-semibold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Mobile CTA Buttons */}
            <div className="pt-4 space-y-3 border-t border-gray-200">
              <Link href='/sign-up' className="w-full cursor-pointer text-center px-4 py-3 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200 rounded-lg">
                Sign in
              </Link>
              <Link
                href='/'
                className="w-full cursor-pointer text-center px-4 py-3 text-base font-medium text-white bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 transition-all duration-200 rounded-lg shadow-sm"
              >
                Get started free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarSection;