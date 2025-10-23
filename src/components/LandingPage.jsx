import React, { useState } from 'react';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    campaign: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-white">
              Campaign<span className="text-primary-red">Butler</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-sm text-white">
              <a href="#services" className="hover:text-gray-300 transition-colors">Services</a>
              <a href="#pricing" className="hover:text-gray-300 transition-colors">Pricing</a>
              <a href="#quick-start" className="hover:text-gray-300 transition-colors">Quick Start</a>
              <a href="#support" className="hover:text-gray-300 transition-colors">Support</a>
              <a href="#blog" className="hover:text-gray-300 transition-colors">Blog</a>
              <button className="bg-primary-red hover:bg-red-600 px-6 py-2 rounded-md transition-colors font-semibold">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0A0E27] via-[#14182F] to-[#0A0E27] text-white overflow-hidden min-h-[700px] lg:min-h-[800px]">
        {/* Decorative circles on the right */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
          <div className="absolute top-20 right-20 w-40 h-40 bg-blue-900/30 rounded-full blur-2xl"></div>
          <div className="absolute top-32 right-32 w-32 h-32">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-20">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#3B82F6" strokeWidth="1"/>
              <circle cx="50" cy="50" r="30" fill="none" stroke="#3B82F6" strokeWidth="1"/>
              <circle cx="50" cy="50" r="20" fill="none" stroke="#3B82F6" strokeWidth="1"/>
            </svg>
          </div>
          <div className="absolute top-48 right-16 w-24 h-24 bg-blue-800/20 rounded-full blur-xl"></div>
          <div className="absolute top-64 right-40 w-36 h-36">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-blue-600/10 rounded-full"></div>
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-15">
                <path d="M50 10 L90 90 L10 90 Z" fill="none" stroke="#60A5FA" strokeWidth="1"/>
              </svg>
            </div>
          </div>
          <div className="absolute bottom-32 right-24 w-28 h-28 bg-blue-700/20 rounded-full blur-2xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              Win Your Next Election<br />
              with Campaign Butler's<br />
              All-in-One Solution
            </h1>
            
            <p className="text-gray-300 text-base sm:text-lg mb-10 max-w-2xl leading-relaxed">
              From digital presence to boots on the ground, we deliver the tools, 
              technology, and expertise that modern campaigns need to connect 
              with voters and secure victory.
            </p>
            
            {/* Domain Search */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 flex items-center gap-2 max-w-xl mb-8">
              <span className="text-white text-sm pl-3">Find Your Domain</span>
              <input 
                type="text" 
                placeholder="Type here..."
                className="flex-1 bg-transparent text-white placeholder-gray-400 px-3 py-2 outline-none"
              />
              <span className="text-gray-400 text-sm">.pride</span>
              <button className="bg-primary-red hover:bg-red-600 text-white px-6 py-2 rounded-md transition-colors font-semibold">
                Search →
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button className="bg-primary-red hover:bg-red-600 transition-colors px-8 py-3 rounded-md font-semibold text-white shadow-lg">
                Launch Your Campaign Today →
              </button>
              <div className="flex gap-6 text-sm">
                <button className="text-white hover:text-gray-300 transition-colors">
                  See Our Pricing →
                </button>
                <button className="text-white hover:text-gray-300 transition-colors">
                  Schedule a Demo →
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* The Campaign Challenge Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative max-w-lg mx-auto">
                {/* Main Dashboard Container */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 shadow-2xl relative">
                  {/* Browser Controls */}
                  <div className="flex items-center gap-2 mb-6 bg-gray-900 rounded-t-xl -mx-6 -mt-6 px-4 py-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  
                  {/* Top Row - Bar Chart and Pie Chart */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {/* Bar Chart Card */}
                    <div className="bg-white rounded-xl p-4 shadow-md">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-2 bg-gray-300 rounded"></div>
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-end gap-1 h-16">
                        {[8, 14, 6, 12, 16, 10, 14].map((height, i) => (
                          <div key={i} className="flex-1 bg-gradient-to-t from-red-500 to-red-400 rounded-t" style={{height: `${height * 4}px`}}></div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Pie Chart Card */}
                    <div className="bg-white rounded-xl p-4 shadow-md">
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="relative w-20 h-20">
                          <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                            <circle cx="18" cy="18" r="16" fill="none" stroke="#E5E7EB" strokeWidth="4"/>
                            <circle cx="18" cy="18" r="16" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="70, 100"/>
                            <circle cx="18" cy="18" r="16" fill="none" stroke="#3B82F6" strokeWidth="4" strokeDasharray="25, 100" strokeDashoffset="-70"/>
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-xs font-bold text-gray-700">75%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* User Profile Card - Floating Left */}
                  <div className="absolute -left-6 top-1/2 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-3 shadow-xl transform -translate-y-1/2 z-10 w-32">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-2 bg-gray-600 rounded w-full mb-1"></div>
                        <div className="h-1.5 bg-gray-700 rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-gray-700 rounded w-full"></div>
                      <div className="h-1.5 bg-gray-700 rounded w-5/6"></div>
                    </div>
                  </div>
                  
                  {/* Analytics Chart - Bottom */}
                  <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-4 shadow-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <div className="h-1.5 bg-gray-700 rounded flex-1"></div>
                    </div>
                    <div className="flex items-end gap-1.5 h-20">
                      {[12, 8, 15, 10, 18, 14, 16, 11].map((height, i) => (
                        <div key={i} className={`flex-1 rounded-t ${i < 5 ? 'bg-gradient-to-t from-red-600 to-red-500' : 'bg-gradient-to-t from-gray-700 to-gray-600'}`} style={{height: `${height * 4}px`}}></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Floating Icons */}
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-3 shadow-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div className="absolute -top-8 -right-6 bg-white rounded-full p-4 shadow-xl">
                    <svg className="w-10 h-10 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  
                  {/* Message Card - Floating Right */}
                  <div className="absolute -right-8 top-1/3 bg-white rounded-lg p-3 shadow-xl w-40">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="h-2 bg-gray-200 rounded w-full"></div>
                        <div className="h-1.5 bg-gray-100 rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded p-2">
                      <div className="h-1.5 bg-blue-200 rounded w-full mb-1"></div>
                      <div className="h-1.5 bg-blue-200 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                The Campaign<br />Challenge
              </h2>
              <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
                Running campaigns in today's world requires juggling multiple platforms, managing voter data, 
                coordinating volunteers, and tracking engagement. It's overwhelming and time-consuming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Campaign Butler Solution Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                The Campaign<br />Butler Solution
              </h2>
              <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
                Launch a curated campaign designed to engage your audience through 
                mobile, email, and social media platforms and easily integrate 
                with your existing CRM. Amplify the message and consistency, 
                so that you save time, but save cost with turnkey solutions.
              </p>
            </div>
            
            <div>
              <div className="bg-white rounded-3xl p-6 shadow-2xl relative max-w-lg mx-auto">
                {/* Browser Header */}
                <div className="flex items-center gap-2 mb-6 bg-gray-900 rounded-t-xl -mx-6 -mt-6 px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-xs text-gray-400 ml-3">CampaignButler</span>
                  <div className="ml-auto w-24 h-5 bg-gray-700 rounded-full"></div>
                </div>
                
                {/* Main Interface */}
                <div className="bg-gradient-to-br from-[#0A0E27] to-[#1A1E3A] rounded-2xl p-6 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Left: Image with Vote */}
                    <div className="bg-blue-500/10 rounded-xl p-4 border-2 border-blue-500/30 relative">
                      <div className="w-full aspect-square bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                        {/* Image placeholder with icon */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-300/20 to-transparent"></div>
                        <svg className="w-16 h-16 text-white/80 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"/>
                        </svg>
                        {/* Decorative elements */}
                        <div className="absolute top-2 right-2 w-8 h-8 bg-white/20 rounded-full"></div>
                        <div className="absolute bottom-3 left-3 w-12 h-12 bg-red-500/60 rounded-full blur-sm"></div>
                      </div>
                      <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    </div>
                    
                    {/* Right: Menu Items */}
                    <div className="space-y-3">
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="h-2 bg-white/20 rounded w-3/4 mb-2"></div>
                        <div className="h-1.5 bg-white/10 rounded w-1/2"></div>
                      </div>
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
                        <div className="h-2 bg-white/20 rounded w-2/3 mb-2"></div>
                        <div className="h-1.5 bg-white/10 rounded w-3/5"></div>
                      </div>
                      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-3 shadow-lg">
                        <div className="h-2 bg-white rounded w-2/3 mb-2"></div>
                        <div className="h-1.5 bg-white/80 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
                      </svg>
                    </div>
                    <span className="text-sm text-gray-600 font-medium">Vote</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 lg:py-24 bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-12">
            Trusted by Winning Candidates
          </h2>
          
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-dark-800 to-black rounded-2xl p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-8 right-8 flex items-center gap-3">
                <svg className="w-16 h-16 text-primary-red opacity-50" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z"/>
                </svg>
                <div className="text-4xl font-bold text-white">40%</div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 items-center mb-8">
                <div className="relative">
                  <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden bg-gray-700">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800"></div>
                  </div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-primary-red rounded px-3 py-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
                
                <div className="relative md:col-span-1">
                  <div className="w-48 h-48 mx-auto rounded-lg overflow-hidden bg-gray-700 relative">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800"></div>
                    <button className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary-red rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                        </svg>
                      </div>
                    </button>
                  </div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-primary-red rounded px-3 py-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden bg-gray-700">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800"></div>
                  </div>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-primary-red rounded px-3 py-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <blockquote className="text-white text-center mb-6">
                <p className="text-lg sm:text-xl italic mb-4">
                  "The volunteer walkup app revolutionized our ground game. We tracked 
                  all the conversations with the same number of volunteers!"
                </p>
                <footer className="text-gray-400 text-sm">
                  <div>MELISSA THOMAS, COAST GLEE COLLEGE</div>
                </footer>
              </blockquote>
            </div>
            
            <div className="flex justify-center items-center gap-8 mt-12 flex-wrap opacity-60 grayscale">
              <div className="text-white text-xs font-semibold">THE BALLOT PROJECT</div>
              <div className="text-white text-xs font-semibold">PLANNED PARENTHOOD ACTION</div>
              <div className="text-white text-xs font-semibold">35 SEATS</div>
              <div className="text-white text-xs font-semibold">CALIFORNIA FEDERATION</div>
              <div className="text-white text-xs font-semibold">NARAL</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Ready to Launch Your <span className="text-primary-red">Winning Campaign?</span>
            </h2>
          </div>
          
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-primary-red to-[#E63946] rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden">
              {/* Decorative text */}
              <div className="absolute -bottom-4 -right-4 text-5xl lg:text-6xl font-bold text-black/20 rotate-12 pointer-events-none">
                use your GHL form
              </div>
              
              <div className="space-y-5 relative z-10">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="First Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-lg bg-white/20 backdrop-blur-sm border border-white/40 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/25 transition-all"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="w-full px-5 py-4 rounded-lg bg-white/20 backdrop-blur-sm border border-white/40 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/25 transition-all"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-lg bg-white/20 backdrop-blur-sm border border-white/40 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/25 transition-all"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (optional)"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-lg bg-white/20 backdrop-blur-sm border border-white/40 text-white placeholder-white/80 focus:outline-none focus:ring-2 focus:ring-white/60 focus:bg-white/25 transition-all"
                  />
                </div>
                
                <div className="flex items-start gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    id="consent"
                    className="mt-1 w-4 h-4 rounded border-white/40 bg-white/20"
                    required
                  />
                  <label htmlFor="consent" className="text-xs text-white/90 leading-relaxed">
                    I agree to receive text messages from Campaign Butler. By checking this box and providing your phone number,
                    you are providing express consent to receive marketing and other messages, including those sent using an
                    auto dialer, from Campaign Butler. <a href="#" className="underline">Read more</a>.
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-white text-primary-red font-bold py-4 px-6 rounded-lg hover:bg-gray-50 transition-colors shadow-lg text-lg"
                >
                  Launch My Campaign →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-[#0A0E27] to-black text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 mb-12">
            <div className="md:col-span-4">
              <h3 className="text-2xl font-bold mb-3">
                Campaign<span className="text-primary-red">Butler</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Winning campaigns that drive<br />
                real change & lasting impact
              </p>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="font-semibold mb-4 text-white">COMPANY</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="font-semibold mb-4 text-white">SUPPORT</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Support Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Campaign Resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div className="md:col-span-4 flex justify-end">
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-4 rounded-xl shadow-lg">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2025 Campaign Butler. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
