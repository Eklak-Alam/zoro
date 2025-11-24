'use client'

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { GrAnalytics, GrDashboard } from 'react-icons/gr';
import { File, Search } from 'lucide-react';
import { GiTeamIdea } from 'react-icons/gi';

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const dashboardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth staggered animations
      const tl = gsap.timeline();

      tl.fromTo(titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      )
      .fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      )
      .fromTo(ctaRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      )
      .fromTo(dashboardRef.current,
        { y: 25, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" },
        "-=0.2"
      );

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-32 pb-10 md:pb-20">
        <div className="text-center">
          {/* Announcement Badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-6"
          >
            <span className="w-2 h-2 bg-blue-900 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-blue-900">
              Next-Gen AI Workspace
            </span>
          </motion.div>

          {/* Main Title - Better responsive */}
          <div ref={titleRef} className="mb-6 opacity-0 px-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 mb-4 leading-tight">
              Your All-in-One{' '}
              <span className="text-blue-900 block sm:inline">AI Workspace</span>
            </h1>
          </div>

          {/* Subtitle - Better responsive */}
          <div ref={subtitleRef} className="max-w-2xl mx-auto mb-8 opacity-0 px-4">
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed">
              Generate contracts, collaborate in group chats, and leverage AI assistants—all in one intelligent platform.
            </p>
          </div>

          {/* CTA Buttons - Better responsive */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 opacity-0 px-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-700 transition-all duration-200 flex items-center space-x-2 shadow-lg w-full sm:w-auto justify-center"
            >
              <span>Start Free Trial</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-white transition-all duration-200 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Watch Demo</span>
            </motion.button>
          </div>

        {/* Enhanced Dashboard Preview */}
        <div ref={dashboardRef} className="max-w-6xl mx-auto opacity-0">
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden h-[670px]">
            {/* Dashboard Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="flex space-x-1">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="text-sm font-medium text-gray-700">AI Workspace Dashboard</div>
            </div>
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Live • 24 members online</span>
                </div>
                <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-blue-800 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    New Project
                </button>
                <div className="w-8 h-8 bg-blue-800 rounded-lg flex items-center justify-center text-white text-lg font-bold cursor-pointer hover:bg-blue-800">
                    +
                </div>
                </div>
            </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex h-full">
            {/* Sidebar - Clean & Professional */}
            <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
                {/* Workspace Navigation */}
                <div className="mb-6">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Workspace</div>
                <div className="space-y-1">
                    {[
                    { name: 'Overview', icon: <GrDashboard />, active: true },
                    { name: 'Projects', icon: <File />, active: false },
                    { name: 'Team', icon: <GiTeamIdea />, active: false },
                    { name: 'Analytics', icon: <GrAnalytics />, active: false },
                    ].map((item, index) => (
                    <div key={item.name} className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm cursor-pointer transition-all ${
                        item.active 
                        ? 'bg-blue-100 text-blue-700 font-medium border border-blue-200' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}>
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                        {item.active && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-auto"></div>
                        )}
                    </div>
                    ))}
                </div>
                </div>

                {/* Channels Section */}
                <div className="mb-6">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center justify-between">
                    <span>Channels</span>
                    <button className="text-gray-400 hover:text-gray-600 text-lg">+</button>
                </div>
                <div className="space-y-1">
                    {[
                    { name: 'general', unread: true, members: 24 },
                    { name: 'random', unread: false, members: 18 },
                    { name: 'projects', unread: false, members: 12 },
                    { name: 'contracts', unread: true, members: 8 },
                    { name: 'engineering', unread: false, members: 15 },
                    { name: 'design', unread: false, members: 9 },
                    { name: 'marketing', unread: false, members: 11 }
                    ].map((channel, index) => (
                    <div key={channel.name} className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer group transition-all ${
                        channel.unread 
                        ? 'bg-blue-50 text-blue-600 font-medium' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}>
                        <div className="flex items-center space-x-2">
                        <span className="text-gray-400 group-hover:text-gray-600">#</span>
                        <span>{channel.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-400">{channel.members}</span>
                        {channel.unread && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            </div>

            {/* Main Content Area - Enhanced Chat */}
            <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="border-b border-gray-200 px-6 py-4 bg-white">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900 text-lg">#general</span>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <span className="text-sm text-gray-500">Team discussions</span>
                    </div>
                    <div className="flex -space-x-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full border-2 border-white shadow-sm"></div>
                        ))}
                        <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-medium shadow-sm">
                        +18
                        </div>
                    </div>
                    </div>
                    <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 bg-blue-800 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
                        Invite Members
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <Search />
                        </svg>
                    </button>
                    </div>
                </div>
                </div>

                {/* Chat Messages - Enhanced */}
                <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
                <div className="space-y-6 max-w-4xl mx-auto">
                    {/* Date Divider */}
                    <div className="flex items-center justify-center">
                    <div className="bg-white px-4 py-2 rounded-full text-sm text-gray-500 border shadow-sm">
                        Today • November 23, 2024
                    </div>
                    </div>

                    {/* Messages */}
                    {[
                    {
                        user: 'Alex Chen',
                        role: 'Project Manager',
                        avatar: 'blue',
                        time: '10:30 AM',
                        message: 'Just finished the Q3 contract draft. The AI assistant helped optimize the legal clauses significantly. The document is now ready for team review.',
                        attachments: 2
                    },
                    {
                        user: 'Sarah Kim',
                        role: 'Legal Counsel',
                        avatar: 'green',
                        time: '10:32 AM',
                        message: 'Amazing work! I\'ve reviewed the AI-generated clauses and they look comprehensive. The data protection section is particularly well-done.',
                        reactions: ['👍', '👏']
                    },
                    {
                        user: 'Contract AI',
                        role: 'AI Assistant',
                        avatar: 'purple',
                        time: '10:33 AM',
                        message: 'I\'ve analyzed the contract and optimized clauses 3.2, 4.1, and 7.3 for better legal coverage. The document compliance score improved from 78% to 94%.',
                        isAI: true,
                        metrics: '+25% compliance'
                    }
                    ].map((msg, index) => (
                    <div key={index} className={`flex space-x-4 group hover:bg-white/50 rounded-xl p-3 transition-all ${
                        msg.isAI ? 'bg-blue-50 border border-blue-100' : ''
                    }`}>
                        {/* Avatar */}
                        <div className={`w-12 h-12 rounded-xl flex-shrink-0 ${
                        msg.avatar === 'blue' ? 'bg-blue-500' :
                        msg.avatar === 'green' ? 'bg-green-500' :
                        msg.avatar === 'orange' ? 'bg-orange-500' :
                        msg.avatar === 'purple' ? 'bg-purple-500' :
                        msg.avatar === 'pink' ? 'bg-pink-500' : 'bg-red-500'
                        } flex items-center justify-center text-white font-bold text-lg shadow-sm`}>
                        {msg.isAI ? 'AI' : msg.user.charAt(0)}
                        </div>

                        {/* Message Content */}
                        <div className="flex-1 min-w-0">
                        <div className="flex items-baseline space-x-2 mb-1">
                            <span className="font-semibold text-gray-900">{msg.user}</span>
                            <span className="text-xs text-gray-500">{msg.role}</span>
                            <span className="text-xs text-gray-400">{msg.time}</span>
                            {msg.isAI && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                AI Assistant
                            </span>
                            )}
                        </div>
                        
                        <div className={`text-sm leading-relaxed ${
                            msg.isAI ? 'text-gray-700' : 'text-gray-600'
                        }`}>
                            {msg.message}
                        </div>

                        {/* Message Meta */}
                        <div className="flex items-center space-x-4 mt-2">
                            {msg.attachments && (
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                                </svg>
                                <span>{msg.attachments} file{msg.attachments > 1 ? 's' : ''}</span>
                            </div>
                            )}
                            
                            {msg.metrics && (
                            <div className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                {msg.metrics}
                            </div>
                            )}

                            {msg.reactions && (
                            <div className="flex items-center space-x-1">
                                {msg.reactions.map((reaction, i) => (
                                <span key={i} className="px-2 py-1 bg-gray-100 rounded text-xs">
                                    {reaction}
                                </span>
                                ))}
                            </div>
                            )}
                        </div>
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;