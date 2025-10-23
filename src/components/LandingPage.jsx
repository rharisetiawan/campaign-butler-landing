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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-40 w-24 h-24 bg-blue-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 right-32 w-28 h-28 bg-blue-600 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Win Your Next Election<br />
              with Campaign Butler's<br />
              All-in-One Solution
            </h1>
            
            <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-xl">
              From digital campaigns to face-to-face grassroots outreach, we provide cutting-edge tools 
              and direct the "right campaign" path for your vision, values, and voters.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">Political Stories</span>
                <span className="text-white font-semibold">12k</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">Success</span>
                <span className="text-white font-semibold">8 wins</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-red hover:bg-primary-pink transition-colors px-8 py-3 rounded-md font-semibold text-white">
                Audit our campaign bundle
              </button>
              <div className="flex items-center gap-4">
                <button className="text-white hover:text-gray-300 transition-colors flex items-center gap-2">
                  See the Pricing <span className="text-primary-red">→</span>
                </button>
                <button className="text-white hover:text-gray-300 transition-colors flex items-center gap-2">
                  Schedule a Demo <span className="text-primary-red">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* The Campaign Challenge Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="bg-gray-100 rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 shadow">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="w-16 h-2 bg-gray-300 rounded"></div>
                          <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                        </div>
                        <div className="space-y-1">
                          <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 shadow">
                      <div className="w-full h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded flex items-center justify-center">
                        <div className="relative w-16 h-16">
                          <svg viewBox="0 0 36 36" className="w-16 h-16">
                            <circle cx="18" cy="18" r="16" fill="none" stroke="#E5E7EB" strokeWidth="3"/>
                            <circle cx="18" cy="18" r="16" fill="none" stroke="#EF4444" strokeWidth="3" strokeDasharray="75, 100" transform="rotate(-90 18 18)"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 bg-dark-900 rounded-lg p-4 text-white">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary-red rounded-full"></div>
                        <div className="flex-1 h-2 bg-gray-700 rounded"></div>
                      </div>
                      <div className="flex gap-2">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className={`flex-1 rounded ${i < 5 ? 'bg-primary-red h-12' : 'bg-gray-700 h-8'}`}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-lg p-3 shadow-lg">
                    <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
                    <svg className="w-8 h-8 text-primary-red" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                The Campaign<br />Challenge
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Running campaigns in today's world requires juggling multiple platforms, managing voter data, 
                coordinating volunteers, and tracking engagement. It's overwhelming and time-consuming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Campaign Butler Solution Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                The Campaign<br />Butler Solution
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Launch a curated campaign designed to engage your audience through 
                mobile, email, and social media platforms and easily integrate 
                with your existing CRM. Amplify the message and consistency, 
                so that you save time, but save cost with turnkey solutions.
              </p>
            </div>
            
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-sm text-gray-600 ml-2">CampaignButler</span>
                </div>
                
                <div className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-lg p-6 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                      <div className="w-full h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded flex items-center justify-center mb-3">
                        <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
                        </svg>
                      </div>
                      <div className="w-8 h-8 bg-primary-red rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="bg-white/10 rounded p-2">
                        <div className="h-2 bg-white/30 rounded w-3/4"></div>
                      </div>
                      <div className="bg-white/10 rounded p-2">
                        <div className="h-2 bg-white/30 rounded w-1/2"></div>
                      </div>
                      <div className="bg-primary-red rounded p-2">
                        <div className="h-2 bg-white rounded w-2/3"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
                      </svg>
                    </div>
                    <span>Vote</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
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
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Ready to Launch Your <span className="text-primary-red">Winning Campaign?</span>
            </h2>
          </div>
          
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-primary-red to-primary-pink rounded-2xl p-8 shadow-2xl relative">
              <div className="absolute -bottom-8 -right-8 text-6xl font-bold text-gray-800 opacity-20 rotate-12">
                Use your GHL form
              </div>
              
              <div className="space-y-6 relative z-10">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    name="campaign"
                    placeholder="Which campaign are you interested in?"
                    value={formData.campaign}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                    required
                  />
                </div>
                
                <div className="text-xs text-white/70">
                  By submitting this form, you agree to receive email and SMS communication from Campaign Butler.
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-white text-primary-red font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Get into the winning club
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                Campaign<span className="text-primary-red">Butler</span>
              </h3>
              <p className="text-gray-400 text-sm">
                Winning campaigns & Elections
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Product Roadmap</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">DEVELOPMENT</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <button className="bg-primary-red hover:bg-primary-pink transition-colors p-3 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
