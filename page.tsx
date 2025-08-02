
// Original code:
// ...
// Modified content:
// ...

// Merged Code:

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [pricingToggle, setPricingToggle] = useState('plans');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: ''
  });

  // Floating particles effect
  const createParticles = (element: HTMLElement) => {
    for (let i = 0; i < 6; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatParticles ${3 + Math.random() * 2}s infinite ease-in-out;
        animation-delay: ${Math.random() * 2}s;
        filter: blur(0.5px);
      `;
      element.appendChild(particle);
    }
  };

  const removeParticles = (element: HTMLElement) => {
    const particles = element.querySelectorAll('.floating-particle');
    particles.forEach(particle => {
      particle.remove();
    });
  };

  useEffect(() => {
    // Add CSS animations to document
    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatParticles {
        0%, 100% {
          transform: translate(0, 0) rotate(0deg);
          opacity: 0;
        }
        10%, 90% {
          opacity: 0.6;
        }
        50% {
          transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) rotate(180deg);
          opacity: 0.8;
        }
      }

      @keyframes glowPulse {
        0%, 100% {
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
        }
        50% {
          box-shadow: 0 0 40px rgba(255, 255, 255, 0.2);
        }
      }

      .glow-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .glow-hover:hover {
        transform: scale(1.03);
        box-shadow: 0 0 30px rgba(255, 255, 255, 0.15), 0 0 60px rgba(255, 255, 255, 0.1);
        background: radial-gradient(circle at center, rgba(255, 255, 255, 0.02) 0%, transparent 70%);
      }

      .button-glow {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      .button-glow:hover {
        transform: scale(1.05);
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.1);
      }

      .button-glow:before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .button-glow:hover:before {
        opacity: 1;
      }

      .card-glow {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
      }

      .card-glow:hover {
        transform: scale(1.03);
        box-shadow: 0 0 40px rgba(255, 255, 255, 0.15), 0 0 80px rgba(255, 255, 255, 0.08);
      }

      .stagger-animation {
        opacity: 0;
        transform: translateY(20px);
        animation: staggerFadeIn 0.6s ease-out forwards;
      }

      @keyframes staggerFadeIn {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .particle-container {
        position: relative;
        overflow: hidden;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const tools = [
    {
      id: 'whatsapp-basic',
      title: 'WhatsApp Chatbot (Non-API)',
      summary: 'Automate replies, qualify leads, and reduce response time',
      features: [
        'Works without needing WhatsApp API approval',
        'Smart auto-replies for common questions',
        'Lead qualification and routing',
        'Works on any phone number instantly'
      ],
      pricing: '₹8,000 Setup + ₹2,499/month',
      icon: 'ri-chat-3-line'
    },
    {
      id: 'whatsapp-api',
      title: 'WhatsApp API Chatbot',
      summary: 'Official green-tick verified business messaging with advanced features',
      features: [
        'Verified business account with green tick',
        'Advanced automation and workflows',
        'CRM integration and payment collection',
        'Broadcast messages and analytics'
      ],
      pricing: '₹15,000 Setup + ₹6,000/month',
      icon: 'ri-verified-badge-line'
    },
    {
      id: 'ai-receptionist',
      title: 'AI Receptionist',
      summary: 'Your intelligent assistant that handles calls, messages, and bookings 24/7',
      features: [
        'Handles voice calls and text messages',
        'Automatic appointment booking and scheduling',
        'Multilingual support for diverse customers',
        'Integrates with calendars and CRM systems'
      ],
      pricing: '₹12,000 Setup + ₹9,000/month',
      icon: 'ri-robot-2-line'
    },
    {
      id: 'automation-pack',
      title: 'Automation Pack',
      summary: 'Connect everything and run your business on complete autopilot',
      features: [
        'End-to-end workflow automation',
        'Connect all tools and platforms seamlessly',
        'Smart lead nurturing sequences',
        'Custom triggers and actions'
      ],
      pricing: '₹25,000 Setup + ₹7,000/month',
      icon: 'ri-settings-4-line'
    },
    {
      id: 'notion-dashboard',
      title: 'Notion Dashboard',
      summary: 'Centralized command center for managing your entire business',
      features: [
        'Real-time business metrics and KPIs',
        'Team collaboration and task management',
        'Customer database and lead tracking',
        'Custom reports and analytics'
      ],
      pricing: '₹10,000 Setup + ₹5,000/month',
      icon: 'ri-dashboard-3-line'
    },
    {
      id: 'lead-tracking',
      title: 'Lead Tracking + Heatmaps',
      summary: 'Advanced analytics to optimize conversions and track every customer interaction',
      features: [
        'Visual heatmaps showing user behavior',
        'Conversion funnel analysis',
        'A/B testing and optimization tools',
        'Real-time visitor tracking and alerts'
      ],
      pricing: '₹8,000 Setup + ₹5,000/month',
      icon: 'ri-line-chart-line'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleToolClick = (toolId: string) => {
    setSelectedTool(selectedTool === toolId ? null : toolId);
  };

  const handleCardHover = (e: React.MouseEvent<HTMLDivElement>, isEntering: boolean) => {
    const card = e.currentTarget;
    if (isEntering) {
      createParticles(card);
    } else {
      setTimeout(() => removeParticles(card), 500);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="px-6 py-4 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-white">NexaFlow</div>
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="text-gray-300 hover:text-white cursor-pointer flex items-center transition-all duration-300 glow-hover rounded-xl px-3 py-2"
              >
                Elite Tools
                <i className={`ri-arrow-down-s-line ml-1 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}></i>
              </button>

              {/* Accordion Dropdown */}
              <div className={`absolute top-full left-0 mt-2 w-80 bg-black rounded-3xl border border-gray-700 shadow-2xl shadow-gray-800/50 z-50 overflow-hidden transition-all duration-500 ${servicesOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-4 pointer-events-none'}`}>
                <div className="p-6">
                  <div className="space-y-3">
                    {tools.map((tool, index) => (
                      <div
                        key={tool.id}
                        className={`transform transition-all duration-300 ${servicesOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                        style={{ transitionDelay: servicesOpen ? `${index * 100}ms` : '0ms' }}
                      >
                        <button
                          onClick={() => handleToolClick(tool.id)}
                          onMouseEnter={(e) => handleCardHover(e, true)}
                          onMouseLeave={(e) => handleCardHover(e, false)}
                          className="w-full text-left p-4 rounded-2xl border border-gray-700 particle-container card-glow group"
                        >
                          <div className="flex items-center space-x-3 relative z-10">
                            <div className="w-8 h-8 flex items-center justify-center">
                              <i className={`${tool.icon} text-gray-400 group-hover:text-white transition-colors duration-300`}></i>
                            </div>
                            <span className="text-gray-300 group-hover:text-white font-medium transition-colors duration-300">{tool.title}</span>
                            <i className={`ri-arrow-right-s-line ml-auto text-gray-500 group-hover:text-gray-300 transition-all duration-300 ${selectedTool === tool.id ? 'rotate-90' : ''}`}></i>
                          </div>
                        </button>

                        {/* Tool Details */}
                        <div className={`overflow-hidden transition-all duration-400 ${selectedTool === tool.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <div className="p-4 mt-2 bg-gray-900 rounded-2xl border border-gray-800 shadow-inner">
                            <div className={`transform transition-all duration-300 ${selectedTool === tool.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                              <h4 className="text-white font-bold text-lg mb-2">{tool.title}</h4>
                              <p className="text-gray-300 text-sm mb-4">{tool.summary}</p>

                              <div className="mb-4">
                                <h5 className="text-white font-semibold mb-2 text-sm">Key Features:</h5>
                                <ul className="space-y-1">
                                  {tool.features.map((feature, idx) => (
                                    <li key={idx} className="text-gray-400 text-xs flex items-start">
                                      <span className="text-gray-500 mr-2">•</span>
                                      {feature}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="mb-4">
                                <div className="text-white font-bold text-sm">{tool.pricing}</div>
                              </div>

                              <button className="w-full bg-white text-black py-2 px-4 rounded-2xl font-semibold text-sm button-glow">
                                Start 7-Day Free Trial
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <a href="#pricing" className="text-gray-300 hover:text-white cursor-pointer transition-colors duration-300 glow-hover rounded-xl px-3 py-2">Pricing</a>
            <a href="#testimonials" className="text-gray-300 hover:text-white cursor-pointer transition-colors duration-300 glow-hover rounded-xl px-3 py-2">Reviews</a>
            <a href="#contact" className="text-gray-300 hover:text-white cursor-pointer transition-colors duration-300 glow-hover rounded-xl px-3 py-2">Contact</a>
            <button className="bg-white text-black px-6 py-2 rounded-2xl whitespace-nowrap cursor-pointer button-glow">
              Get Started
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight stagger-animation">
                NexaFlow: Automate Everything.
                <span className="text-gray-400"> Save Time. Scale Faster.</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed stagger-animation" style={{ animationDelay: '0.1s' }}>
                Transform your business with elite automation tools that work silently in the background.
                From WhatsApp chatbots to AI receptionists, we handle the tech so you can focus on growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 stagger-animation" style={{ animationDelay: '0.2s' }}>
                <button className="bg-white text-black px-8 py-4 text-lg font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow">
                  Get Started
                </button>
                <button className="border-2 border-white text-white px-8 py-4 text-lg font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow">
                  See Demo
                </button>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-12 pt-4 stagger-animation" style={{ animationDelay: '0.3s' }}>
                <div className="text-center glow-hover rounded-2xl p-4">
                  <div className="text-3xl font-bold text-white">50%</div>
                  <div className="text-sm text-gray-400">Time Saved</div>
                </div>
                <div className="text-center glow-hover rounded-2xl p-4">
                  <div className="text-3xl font-bold text-white">20%</div>
                  <div className="text-sm text-gray-400">More Leads</div>
                </div>
                <div className="text-center glow-hover rounded-2xl p-4">
                  <div className="text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-gray-400">Automation</div>
                </div>
              </div>
            </div>
            <div className="relative stagger-animation" style={{ animationDelay: '0.4s' }}>
              <img
                src="https://readdy.ai/api/search-image?query=Futuristic%20minimal%20automation%20dashboard%20wireframe%20with%20clean%20black%20and%20white%20interface%20elements%2C%20geometric%20shapes%20and%20lines%20representing%20data%20flow%20and%20connectivity%2C%20modern%20tech%20aesthetic%20with%20simple%20icons%20and%20grid%20layout%2C%20monochrome%20design%20with%20no%20depth%20effects&width=600&height=500&seq=nexaflow-hero-minimal&orientation=landscape"
                alt="NexaFlow Automation Dashboard"
                className="w-full h-auto rounded-3xl shadow-2xl shadow-gray-900/50 object-top glow-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">Elite Tools That Transform Your Business</h2>
            <p className="text-xl text-gray-400 stagger-animation" style={{ animationDelay: '0.1s' }}>Choose from our suite of automation tools</p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* Website Development */}
            <div
              id="website"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.2s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-code-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=Minimal%20website%20wireframe%20mockup%20with%20clean%20black%20and%20white%20line%20art%20showing%20responsive%20layout%20blocks%20and%20navigation%20elements%2C%20simple%20geometric%20shapes%20representing%20content%20areas%2C%20monochrome%20flat%20design%20with%20no%20colors%20or%20gradients&width=300&height=200&seq=website-wireframe&orientation=landscape"
                alt="Website Development"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">Website Development</h3>
              <p className="text-gray-400 mb-4">Professional websites that convert visitors into customers</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• Save 30+ hours of design work</li>
                <li>• Convert 25% more visitors</li>
                <li>• Mobile-optimized for all devices</li>
                <li>• SEO-ready for better rankings</li>
              </ul>
            </div>

            {/* WhatsApp Chatbot Basic */}
            <div
              id="chatbot-basic"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.3s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-chat-3-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=Simple%20WhatsApp%20chat%20interface%20wireframe%20with%20message%20bubbles%20and%20automated%20responses%2C%20clean%20black%20and%20white%20line%20art%20showing%20conversation%20flow%2C%20minimal%20flat%20design%20with%20outline%20elements%20only&width=300&height=200&seq=whatsapp-basic-wireframe&orientation=landscape"
                alt="WhatsApp Chatbot"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">WhatsApp Chatbot</h3>
              <p className="text-gray-400 mb-4">Smart replies that work 24/7 without API access</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• Never miss a customer inquiry</li>
                <li>• Reduce staff workload by 40%</li>
                <li>• Convert 2x more than forms</li>
                <li>• Works on any phone number</li>
              </ul>
            </div>

            {/* WhatsApp API Chatbot */}
            <div
              id="chatbot-api"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border-2 border-gray-400 p-8 relative particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.4s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="absolute -top-3 left-4 bg-white text-black px-3 py-1 text-sm font-semibold rounded-2xl">MOST POPULAR</div>
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-verified-badge-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20WhatsApp%20Business%20API%20interface%20wireframe%20with%20verification%20badge%20and%20advanced%20features%2C%20clean%20black%20and%20white%20line%20art%20showing%20business%20messaging%20flow%2C%20minimal%20flat%20design%20with%20outline%20elements&width=300&height=200&seq=whatsapp-api-wireframe&orientation=landscape"
                alt="WhatsApp API Chatbot"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">WhatsApp API Chatbot</h3>
              <p className="text-gray-400 mb-4">Official green-tick verified business messaging</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• 3x higher trust with green tick</li>
                <li>• Boost conversions by 50%</li>
                <li>• Integrate with CRM and payments</li>
                <li>• Advanced analytics and insights</li>
              </ul>
            </div>

            {/* AI Receptionist */}
            <div
              id="ai-receptionist"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border-2 border-gray-400 p-8 relative particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.5s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="absolute -top-3 left-4 bg-gray-400 text-black px-3 py-1 text-sm font-semibold rounded-2xl">HOT</div>
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-robot-2-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=AI%20receptionist%20interface%20wireframe%20with%20call%20handling%20and%20appointment%20booking%20elements%2C%20clean%20black%20and%20white%20line%20art%20showing%20voice%20and%20chat%20integration%2C%20minimal%20flat%20design%20with%20simple%20icons&width=300&height=200&seq=ai-receptionist-wireframe&orientation=landscape"
                alt="AI Receptionist"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">AI Receptionist</h3>
              <p className="text-gray-400 mb-4">Your intelligent assistant that handles everything</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• Handle calls and messages 24/7</li>
                <li>• Book appointments automatically</li>
                <li>• Reduce hiring costs by 80%</li>
                <li>• Multilingual support included</li>
              </ul>
            </div>

            {/* Notion Dashboard */}
            <div
              id="notion"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.6s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-dashboard-3-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=Minimal%20Notion%20dashboard%20wireframe%20with%20organized%20data%20tables%20and%20task%20management%20blocks%2C%20clean%20black%20and%20white%20line%20art%20showing%20project%20organization%20system%2C%20simple%20flat%20design%20with%20grid%20layout&width=300&height=200&seq=notion-wireframe&orientation=landscape"
                alt="Notion Dashboard"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">Notion Dashboard</h3>
              <p className="text-gray-400 mb-4">Centralized command center for your business</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• Track leads and customers</li>
                <li>• Improve team collaboration</li>
                <li>• Save ₹5,000/month on tools</li>
                <li>• Real-time business insights</li>
              </ul>
            </div>

            {/* Lead Tracking */}
            <div
              id="tracking"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.7s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                  <i className="ri-line-chart-line text-gray-400 text-2xl"></i>
                </div>
              </div>
              <img
                src="https://readdy.ai/api/search-image?query=Analytics%20dashboard%20wireframe%20with%20simple%20charts%20and%20data%20visualization%20elements%2C%20clean%20black%20and%20white%20line%20art%20showing%20metrics%20and%20performance%20graphs%2C%20minimal%20flat%20design%20with%20basic%20geometric%20shapes&width=300&height=200&seq=tracking-wireframe&orientation=landscape"
                alt="Lead Tracking"
                className="w-full h-32 object-cover mb-6 object-top border border-gray-700 rounded-2xl glow-hover"
              />
              <h3 className="text-xl font-bold text-white mb-3">Lead Tracking + Heatmaps</h3>
              <p className="text-gray-400 mb-4">Know exactly what works and what doesn't</p>
              <ul className="space-y-2 text-sm text-gray-300 relative z-10">
                <li>• See where visitors click and drop off</li>
                <li>• Optimize for 20% more conversions</li>
                <li>• Track campaign performance</li>
                <li>• Make data-driven decisions</li>
              </ul>
            </div>

            {/* Automation Pack */}
            <div
              id="automation"
              className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 lg:col-span-2 xl:col-span-3 particle-container card-glow stagger-animation"
              style={{ animationDelay: '0.8s' }}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl mx-auto mb-4 glow-hover">
                  <i className="ri-settings-4-line text-gray-400 text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Automation Pack</h3>
                <p className="text-gray-400 mb-6">Connect everything and run your business on autopilot</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 relative z-10">
                <div className="text-center glow-hover rounded-2xl p-4">
                  <img
                    src="https://readdy.ai/api/search-image?query=Simple%20workflow%20diagram%20showing%20connected%20automation%20steps%2C%20clean%20black%20and%20white%20line%20art%20with%20arrows%20and%20process%20boxes%2C%20minimal%20flat%20design%20representing%20automated%20business%20flow&width=200&height=150&seq=automation-flow&orientation=landscape"
                    alt="Automation Flow"
                    className="w-full h-24 object-cover mb-4 object-top border border-gray-700 rounded-2xl mx-auto glow-hover"
                  />
                  <h4 className="text-white font-semibold mb-2">Smart Workflows</h4>
                  <p className="text-sm text-gray-300">Website → WhatsApp → Email → Calendar flows automatically</p>
                </div>
                <div className="text-center glow-hover rounded-2xl p-4">
                  <img
                    src="https://readdy.ai/api/search-image?query=Integration%20network%20diagram%20with%20connected%20nodes%20and%20data%20flow%2C%20clean%20black%20and%20white%20line%20art%20showing%20system%20connections%2C%20minimal%20flat%20design%20with%20simple%20geometric%20elements&width=200&height=150&seq=integration-network&orientation=landscape"
                    alt="Integration Network"
                    className="w-full h-24 object-cover mb-4 object-top border border-gray-700 rounded-2xl mx-auto glow-hover"
                  />
                  <h4 className="text-white font-semibold mb-2">Full Integration</h4>
                  <p className="text-sm text-gray-300">Connect all your tools and platforms seamlessly</p>
                </div>
                <div className="text-center glow-hover rounded-2xl p-4">
                  <img
                    src="https://readdy.ai/api/search-image?query=Time%20saving%20productivity%20chart%20with%20efficiency%20metrics%2C%20clean%20black%20and%20white%20line%20art%20showing%20performance%20improvement%2C%20minimal%20flat%20design%20with%20simple%20bar%20graphs&width=200&height=150&seq=productivity-chart&orientation=landscape"
                    alt="Productivity Boost"
                    className="w-full h-24 object-cover mb-4 object-top border border-gray-700 rounded-2xl mx-auto glow-hover"
                  />
                  <h4 className="text-white font-semibold mb-2">Time Freedom</h4>
                  <p className="text-sm text-gray-300">Save 15+ hours weekly with complete automation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Helps Clients Section */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">How It Helps Our Clients</h2>
            <p className="text-xl text-gray-400 stagger-animation" style={{ animationDelay: '0.1s' }}>Real results from real businesses</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: 'ri-time-line', title: 'Save 30-50% Time', desc: 'Automate repetitive tasks and focus on growth', delay: '0.2s' },
              { icon: 'ri-arrow-up-line', title: 'Convert 20% More Leads', desc: 'Smart automation captures every opportunity', delay: '0.3s' },
              { icon: 'ri-phone-line', title: 'Never Miss Clients', desc: '24/7 availability means zero missed opportunities', delay: '0.4s' },
              { icon: 'ri-team-line', title: 'Reduce Staff Workload', desc: 'AI handles routine tasks so teams focus on value', delay: '0.5s' },
              { icon: 'ri-heart-line', title: 'Improve Customer Experience', desc: 'Instant responses and seamless interactions', delay: '0.6s' },
              { icon: 'ri-money-dollar-circle-line', title: 'Cut Operating Costs', desc: 'Reduce manual labor and overhead expenses', delay: '0.7s' },
              { icon: 'ri-rocket-line', title: 'Scale Without Limits', desc: 'Handle 10x more customers with same team', delay: '0.8s' },
              { icon: 'ri-bar-chart-line', title: 'Data-Driven Growth', desc: 'Make decisions based on real insights', delay: '0.9s' }
            ].map((item, index) => (
              <div key={index} className={`text-center glow-hover rounded-2xl p-6 stagger-animation`} style={{ animationDelay: item.delay }}>
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gray-400 rounded-2xl mx-auto mb-4 glow-hover">
                  <i className={`${item.icon} text-gray-400 text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-6 py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-400 stagger-animation" style={{ animationDelay: '0.1s' }}>Choose what works for your business</p>

            <div className="flex items-center justify-center mt-8 bg-black rounded-2xl shadow-2xl shadow-gray-700/50 border border-gray-600 p-1 w-fit mx-auto stagger-animation" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => setPricingToggle('plans')}
                className={`px-6 py-2 rounded-2xl whitespace-nowrap cursor-pointer button-glow ${pricingToggle === 'plans' ? 'bg-white text-black shadow-lg shadow-white/20' : 'text-gray-400 hover:text-white'}`}
              >
                Complete Plans
              </button>
              <button
                onClick={() => setPricingToggle('addons')}
                className={`px-6 py-2 rounded-2xl whitespace-nowrap cursor-pointer button-glow ${pricingToggle === 'addons' ? 'bg-white text-black shadow-lg shadow-white/20' : 'text-gray-400 hover:text-white'}`}
              >
                Individual Add-Ons
              </button>
            </div>
          </div>

          {pricingToggle === 'plans' ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Basic Setup',
                  desc: 'Perfect for small businesses starting their automation journey',
                  price: '₹10,000',
                  period: 'one-time + ₹3,000/month',
                  features: ['Professional Website', 'Basic WhatsApp Chatbot', 'Simple Dashboard', 'Email Support'],
                  roi: 'Saves 4+ hours/day = ₹20,000+ monthly value',
                  button: 'Get Started',
                  highlight: false,
                  delay: '0.3s'
                },
                {
                  title: 'Business Pro',
                  desc: 'Complete automation suite for growing businesses',
                  price: '₹35,000',
                  period: 'one-time + ₹15,000/month',
                  features: ['Everything in Basic', 'WhatsApp API Chatbot', 'AI Receptionist', 'Advanced Notion Dashboard', 'Lead Tracking'],
                  roi: 'Saves 20+ hours/week = ₹80,000+ monthly value',
                  button: 'Choose Pro',
                  highlight: true,
                  delay: '0.4s'
                },
                {
                  title: 'Enterprise',
                  desc: 'Full automation for scaling businesses',
                  price: 'Custom',
                  period: 'based on needs',
                  features: ['Everything in Business Pro', 'Full Automation Pack', 'Custom Integrations', 'Dedicated Support', 'White-label Options'],
                  roi: 'Scale 10x with same team = ₹200,000+ savings',
                  button: 'Contact Sales',
                  highlight: false,
                  delay: '0.5s'
                }
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`bg-black rounded-3xl shadow-2xl shadow-gray-700/50 p-8 particle-container card-glow stagger-animation ${plan.highlight ? 'border-2 border-gray-400' : 'border border-gray-600'} relative`}
                  style={{ animationDelay: plan.delay }}
                  onMouseEnter={(e) => handleCardHover(e, true)}
                  onMouseLeave={(e) => handleCardHover(e, false)}
                >
                  {plan.highlight && (
                    <div className="absolute -top-3 left-4 bg-white text-black px-3 py-1 text-sm font-semibold rounded-2xl">RECOMMENDED</div>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.title}</h3>
                  <p className="text-gray-400 mb-6">{plan.desc}</p>
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-white">{plan.price}</div>
                    <div className="text-gray-400">{plan.period}</div>
                  </div>
                  <ul className="space-y-4 mb-8 relative z-10">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <i className="ri-check-line text-white w-5 h-5 flex items-center justify-center"></i>
                        <span className="ml-3 text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-gray-800 rounded-2xl p-4 mb-6 text-sm text-gray-300">
                    <strong className="text-white">ROI:</strong> {plan.roi}
                  </div>
                  <button className={`w-full py-3 font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow ${plan.highlight ? 'bg-gray-400 text-black' : plan.title === 'Enterprise' ? 'border-2 border-white text-white hover:bg-white hover:text-black' : 'bg-white text-black'}`}>
                    {plan.button}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'AI Receptionist', price: '₹9,000/mo', desc: 'Handles calls, messages, and bookings 24/7', delay: '0.3s' },
                { title: 'WhatsApp API Chatbot', price: '₹6,000/mo', desc: 'Verified business messaging with green tick', delay: '0.4s' },
                { title: 'Notion Dashboard', price: '₹5,000/mo', desc: 'Centralized command center for your business', delay: '0.5s' },
                { title: 'Lead Tracking + Heatmaps', price: '₹5,000/mo', desc: 'Advanced analytics and conversion optimization', delay: '0.6s' },
                { title: 'Automation Pack', price: '₹7,000/mo', desc: 'Complete workflow automation between all tools', delay: '0.7s' },
                { title: 'No Plan Option', price: 'Mix & Match', desc: 'Pick only the tools you need, when you need them', delay: '0.8s' }
              ].map((addon, index) => (
                <div
                  key={index}
                  className={`bg-black rounded-3xl shadow-2xl shadow-gray-700/50 border border-gray-600 p-6 particle-container card-glow stagger-animation`}
                  style={{ animationDelay: addon.delay }}
                  onMouseEnter={(e) => handleCardHover(e, true)}
                  onMouseLeave={(e) => handleCardHover(e, false)}
                >
                  <h4 className="text-lg font-bold text-white mb-3">{addon.title}</h4>
                  <div className="text-2xl font-bold text-white mb-3">{addon.price}</div>
                  <p className="text-gray-400 text-sm mb-4">{addon.desc}</p>
                  <button className={`w-full py-2 text-sm font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow ${addon.title === 'No Plan Option' ? 'border-2 border-white text-white hover:bg-white hover:text-black' : 'bg-white text-black'}`}>
                    {addon.title === 'No Plan Option' ? 'Customize' : 'Add to Plan'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-400 stagger-animation" style={{ animationDelay: '0.1s' }}>Everything you need to know about NexaFlow</p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'How quickly can you set up my automation?',
                a: 'Most basic setups are completed within 3-5 business days. Complex enterprise solutions may take 1-2 weeks depending on integrations required.',
                delay: '0.2s'
              },
              {
                q: 'Do I need technical knowledge to use these tools?',
                a: 'Not at all! We handle all the technical setup and provide simple dashboards. You\'ll get training on how to manage everything easily.',
                delay: '0.3s'
              },
              {
                q: 'What if the automation doesn\'t work for my business?',
                a: 'We offer a 30-day money-back guarantee. If you don\'t see measurable ROI within the first month, we\'ll refund your setup fee.',
                delay: '0.4s'
              },
              {
                q: 'Can I start with one tool and add more later?',
                a: 'Absolutely! Start with what you need and scale up. All our tools are designed to integrate seamlessly with each other.',
                delay: '0.5s'
              },
              {
                q: 'How do you ensure my customer data is secure?',
                a: 'We use enterprise-grade security with encrypted data transmission and storage. All integrations follow industry best practices for data protection.',
                delay: '0.6s'
              }
            ].map((faq, index) => (
              <div key={index} className={`bg-gray-900 rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-6 glow-hover stagger-animation`} style={{ animationDelay: faq.delay }}>
                <h3 className="text-xl font-semibold text-white mb-3">{faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="px-6 py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">What Our Clients Say</h2>
            <p className="text-xl text-gray-400 stagger-animation" style={{ animationDelay: '0.1s' }}>Real results from real businesses</p>
          </div>

          <div className="bg-black rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-12 particle-container card-glow stagger-animation" style={{ animationDelay: '0.2s' }} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)}>
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  img: "https://readdy.ai/api/search-image?query=Professional%20Indian%20business%20owner%20portrait%20in%20minimal%20black%20and%20white%20style%2C%20clean%20monochrome%20headshot%20with%20neutral%20background%2C%20confident%20entrepreneur%20wearing%20business%20attire%2C%20high%20contrast%20composition&width=80&height=80&seq=testimonial-1-bw&orientation=squarish",
                  quote: "NexaFlow transformed our clinic. The WhatsApp API chatbot alone increased our appointment bookings by 60%. We're saving 3 hours daily on admin work.",
                  name: "Dr. Rajesh Kumar",
                  title: "Skin Care Clinic, Mumbai",
                  delay: '0.3s'
                },
                {
                  img: "https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20entrepreneur%20portrait%20in%20black%20and%20white%20minimal%20style%2C%20clean%20monochrome%20headshot%20with%20neutral%20background%2C%20business%20coach%20wearing%20professional%20attire%2C%20high%20contrast%20clean%20composition&width=80&height=80&seq=testimonial-2-bw&orientation=squarish",
                  quote: "The AI receptionist is incredible. It handles calls, books appointments, and follows up better than my previous assistant. ROI was visible in week 1.",
                  name: "Priya Sharma",
                  title: "Fitness Coach, Delhi",
                  delay: '0.4s'
                },
                {
                  img: "https://readdy.ai/api/search-image?query=Professional%20Indian%20male%20business%20owner%20portrait%20in%20minimal%20black%20and%20white%20style%2C%20clean%20monochrome%20headshot%20with%20neutral%20background%2C%20agency%20owner%20wearing%20business%20shirt%2C%20high%20contrast%20composition&width=80&height=80&seq=testimonial-3-bw&orientation=squarish",
                  quote: "Complete game-changer! The automation pack connects everything seamlessly. We scaled from 50 to 200 clients without hiring more staff.",
                  name: "Arjun Patel",
                  title: "Digital Agency, Bangalore",
                  delay: '0.5s'
                }
              ].map((testimonial, index) => (
                <div key={index} className={`text-center glow-hover rounded-2xl p-4 stagger-animation`} style={{ animationDelay: testimonial.delay }}>
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-2xl mx-auto mb-4 object-cover object-top border border-gray-600 glow-hover"
                  />
                  <blockquote className="text-gray-300 mb-4 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="px-6 py-20 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4 stagger-animation">Ready to Automate Your Business?</h2>
            <p className="text-xl text-gray-300 mb-8 stagger-animation" style={{ animationDelay: '0.1s' }}>Get a free consultation and see how NexaFlow can transform your operations</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="stagger-animation" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold text-white mb-6">Let's Build Your Automation Stack</h3>
              <div className="space-y-4">
                {[
                  { icon: 'ri-phone-line', title: 'Free Consultation Call', desc: 'Discuss your needs and get personalized recommendations', delay: '0.3s' },
                  { icon: 'ri-settings-line', title: 'Custom Setup', desc: 'We configure everything specifically for your business', delay: '0.4s' },
                  { icon: 'ri-rocket-line', title: 'Go Live Fast', desc: 'Start seeing results within days, not months', delay: '0.5s' }
                ].map((item, index) => (
                  <div key={index} className={`flex items-center space-x-4 glow-hover rounded-2xl p-4 stagger-animation`} style={{ animationDelay: item.delay }}>
                    <div className="w-12 h-12 flex items-center justify-center border-2 border-gray-400 rounded-2xl glow-hover">
                      <i className={`${item.icon} text-gray-400 text-xl`}></i>
                    </div>
                    <div>
                      <div className="text-white font-semibold">{item.title}</div>
                      <div className="text-gray-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl shadow-2xl shadow-gray-800/50 border border-gray-700 p-8 particle-container card-glow stagger-animation" style={{ animationDelay: '0.6s' }} onMouseEnter={(e) => handleCardHover(e, true)} onMouseLeave={(e) => handleCardHover(e, false)}>
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label htmlFor="name" className="block text-white font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-600 rounded-2xl text-white p-3 focus:border-gray-400 focus:outline-none glow-hover"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-600 rounded-2xl text-white p-3 focus:border-gray-400 focus:outline-none glow-hover"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-white font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-gray-600 rounded-2xl text-white p-3 focus:border-gray-400 focus:outline-none glow-hover"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="business" className="block text-white font-semibold mb-2">Business Type</label>
                  <input
                    type="text"
                    id="business"
                    name="business"
                    value={formData.business}
                    onChange={handleInputChange}
                    placeholder="e.g., Clinic, Agency, Coaching"
                    className="w-full bg-black border border-gray-600 rounded-2xl text-white p-3 focus:border-gray-400 focus:outline-none glow-hover"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-white font-semibold mb-2">Tell us about your needs</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    maxLength={500}
                    className="w-full bg-black border border-gray-600 rounded-2xl text-white p-3 focus:border-gray-400 focus:outline-none resize-none glow-hover"
                    placeholder="Describe your current challenges and what you'd like to automate..."
                    required
                  ></textarea>
                  <div className="text-right text-gray-400 text-sm mt-1">{formData.message.length}/500</div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-black py-4 text-lg font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow"
                >
                  Get Free Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="stagger-animation">
              <div className="text-2xl font-bold text-white mb-4">NexaFlow</div>
              <p className="text-gray-400 mb-4">Automate everything. Save time. Scale faster.</p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-2xl cursor-pointer button-glow">
                  <i className="ri-twitter-line text-gray-400 hover:text-white"></i>
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-2xl cursor-pointer button-glow">
                  <i className="ri-linkedin-line text-gray-400 hover:text-white"></i>
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-2xl cursor-pointer button-glow">
                  <i className="ri-instagram-line text-gray-400 hover:text-white"></i>
                </a>
              </div>
            </div>
            <div className="stagger-animation" style={{ animationDelay: '0.1s' }}>
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#website" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Website Development</a></li>
                <li><a href="#chatbot-basic" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">WhatsApp Chatbot</a></li>
                <li><a href="#chatbot-api" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">WhatsApp API</a></li>
                <li><a href="#ai-receptionist" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">AI Receptionist</a></li>
              </ul>
            </div>
            <div className="stagger-animation" style={{ animationDelay: '0.2s' }}>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">About Us</a></li>
                <li><a href="#testimonials" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Success Stories</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Blog</a></li>
                <li><a href="#contact" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Contact</a></li>
              </ul>
            </div>
            <div className="stagger-animation" style={{ animationDelay: '0.3s' }}>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Help Center</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Documentation</a></li>
                <li><a href="#" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">API Reference</a></li>
                <li><a href="mailto:support@nexaflow.com" className="hover:text-white cursor-pointer glow-hover rounded px-2 py-1">support@nexaflow.com</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <p className="text-gray-400"> 2024 NexaFlow. All rights reserved.</p>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white cursor-pointer glow-hover rounded px-2 py-1">Cookie Policy</a>
              </div>
              <div className="text-center lg:text-right">
                <button className="bg-white text-black px-6 py-2 font-semibold rounded-2xl whitespace-nowrap cursor-pointer button-glow">
                  Start Automating Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
