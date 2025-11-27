/**
 * ============================================
 * ABOUT PAGE - Competition Ready
 * ============================================
 * 
 * Comprehensive information for judges:
 * - Problem statement
 * - Solution overview
 * - UN SDGs alignment
 * - Legal framework
 * - Budget & funding
 * - Technical architecture
 * - Scalability plan
 */

import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiExternalLink, FiCheck } from 'react-icons/fi';
import { FaCar, FaLeaf, FaUniversity, FaHandshake, FaBalanceScale, FaDollarSign, FaServer, FaChartLine } from 'react-icons/fa';

export default function About() {
  const [expandedSection, setExpandedSection] = useState('problem');

  // Toggle section
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  // Section component
  const Section = ({ id, icon: Icon, title, color, children }) => {
    const isExpanded = expandedSection === id;
    
    return (
      <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-4">
        <button
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="text-xl text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          </div>
          {isExpanded ? (
            <FiChevronUp className="text-gray-400 text-xl" />
          ) : (
            <FiChevronDown className="text-gray-400 text-xl" />
          )}
        </button>
        
        {isExpanded && (
          <div className="px-6 pb-6 animate-fadeIn">
            <div className="border-t border-gray-100 pt-6">
              {children}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-4">
            <FaCar />
            <span className="font-medium">City Studio Abbotsford × UFV</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Abbotsford City Carpool
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A community-driven solution connecting Abbotsford residents through shared rides, 
            reducing emissions, and building meaningful friendships.
          </p>
          <p className="mt-4 text-primary-600 font-semibold">
            Created by Alisha Merchant
          </p>
        </div>

        {/* Expandable Sections */}
        
        {/* Problem Statement */}
        <Section 
          id="problem" 
          icon={FaCar} 
          title="The Problem" 
          color="bg-red-500"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Abbotsford faces three interconnected transportation challenges that affect 
              students, workers, and residents daily:
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-5 bg-red-50 rounded-xl">
                <h3 className="font-semibold text-red-800 mb-2">Limited Public Transit</h3>
                <p className="text-sm text-gray-700">
                  Sparse bus routes, limited evening/weekend service, and long wait times 
                  leave many residents without reliable transportation options.
                </p>
              </div>
              <div className="p-5 bg-orange-50 rounded-xl">
                <h3 className="font-semibold text-orange-800 mb-2">Community Disconnect</h3>
                <p className="text-sm text-gray-700">
                  Modern life has reduced neighborhood connections. Many residents feel 
                  isolated despite living in a warm, welcoming community.
                </p>
              </div>
              <div className="p-5 bg-yellow-50 rounded-xl">
                <h3 className="font-semibold text-yellow-800 mb-2">Environmental Impact</h3>
                <p className="text-sm text-gray-700">
                  Single-occupancy vehicles contribute to traffic congestion and carbon 
                  emissions, affecting air quality and climate goals.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-800 mb-2">Impact on UFV Students</h3>
              <p className="text-gray-700 text-sm">
                UFV students particularly struggle with transportation. Many miss classes, 
                job opportunities, and campus events due to unreliable transit. International 
                students often lack vehicles and local connections, creating barriers to 
                both education and social integration.
              </p>
            </div>
          </div>
        </Section>

        {/* Solution */}
        <Section 
          id="solution" 
          icon={FaHandshake} 
          title="Our Solution" 
          color="bg-primary-500"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Abbotsford City Carpool is more than a ride-sharing app—it's a community-building 
              platform that addresses all three challenges simultaneously.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 bg-primary-50 rounded-xl">
                <h3 className="font-semibold text-primary-800 mb-2">Smart Matching</h3>
                <p className="text-sm text-gray-700">
                  Our algorithm matches drivers and passengers based on routes, schedules, 
                  and preferences—including partial route matches for maximum flexibility.
                </p>
              </div>
              <div className="p-5 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-blue-800 mb-2">Verified Users</h3>
                <p className="text-sm text-gray-700">
                  Government ID verification for all users. UFV students get automatic 
                  verification through their @student.ufv.ca email addresses.
                </p>
              </div>
              <div className="p-5 bg-purple-50 rounded-xl">
                <h3 className="font-semibold text-purple-800 mb-2">Thank You Gifts</h3>
                <p className="text-sm text-gray-700">
                  Instead of payment, riders can thank drivers with small gifts ($1-$50). 
                  This keeps the spirit friendly and community-focused.
                </p>
              </div>
              <div className="p-5 bg-green-50 rounded-xl">
                <h3 className="font-semibold text-green-800 mb-2">Real-time Chat</h3>
                <p className="text-sm text-gray-700">
                  In-app messaging lets matches coordinate details, share updates, and 
                  build relationships before and after rides.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="font-semibold text-gray-800 mb-3">Key Features</h3>
              <div className="grid sm:grid-cols-2 gap-2 text-sm">
                {[
                  'Government ID verification',
                  'UFV student email verification',
                  'Route-based smart matching',
                  'Real-time messaging',
                  'Ride tracking',
                  'User ratings & reviews',
                  'Thank You gift system',
                  'Driver credits & cash out',
                  'Push notifications',
                  'PWA (Add to Home Screen)',
                  'Mobile responsive design',
                  'Demo mode for testing'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <FiCheck className="text-primary-500 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Sustainability / SDGs */}
        <Section 
          id="sustainability" 
          icon={FaLeaf} 
          title="Sustainability & UN SDGs" 
          color="bg-green-600"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              City Carpool directly contributes to the United Nations Sustainable Development 
              Goals, making Abbotsford a model for sustainable urban mobility.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 bg-pink-50 rounded-xl border-l-4 border-pink-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                    10
                  </div>
                  <h3 className="font-semibold text-gray-800">Reduced Inequalities</h3>
                </div>
                <p className="text-sm text-gray-700">
                  Transportation equity for all residents, regardless of car ownership, 
                  income level, or physical ability. Special focus on students and newcomers.
                </p>
              </div>

              <div className="p-5 bg-orange-50 rounded-xl border-l-4 border-orange-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                    11
                  </div>
                  <h3 className="font-semibold text-gray-800">Sustainable Cities</h3>
                </div>
                <p className="text-sm text-gray-700">
                  Building inclusive, safe, resilient, and sustainable urban mobility. 
                  Reducing traffic congestion and parking demand.
                </p>
              </div>

              <div className="p-5 bg-amber-50 rounded-xl border-l-4 border-amber-600">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold">
                    12
                  </div>
                  <h3 className="font-semibold text-gray-800">Responsible Consumption</h3>
                </div>
                <p className="text-sm text-gray-700">
                  Maximizing the utility of existing vehicles. Sharing resources 
                  efficiently rather than each household needing multiple cars.
                </p>
              </div>

              <div className="p-5 bg-green-50 rounded-xl border-l-4 border-green-600">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold">
                    13
                  </div>
                  <h3 className="font-semibold text-gray-800">Climate Action</h3>
                </div>
                <p className="text-sm text-gray-700">
                  Direct reduction in carbon emissions. Each shared ride prevents 
                  approximately 5kg of CO₂ from entering the atmosphere.
                </p>
              </div>
            </div>

            <div className="bg-green-100 rounded-xl p-5">
              <h3 className="font-semibold text-green-800 mb-3">Environmental Impact Projections</h3>
              <div className="grid sm:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-green-700">500+</p>
                  <p className="text-sm text-gray-600">Tonnes CO₂ saved/year</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-700">50,000+</p>
                  <p className="text-sm text-gray-600">Rides shared/year</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-700">1M+</p>
                  <p className="text-sm text-gray-600">km emissions avoided</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-3 text-center">
                *Projections based on 5,000 active users with 2 rides/week average
              </p>
            </div>
          </div>
        </Section>

        {/* Legal Framework */}
        <Section 
          id="legal" 
          icon={FaBalanceScale} 
          title="Legal & Regulatory Framework" 
          color="bg-indigo-600"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              City Carpool is designed to operate within existing Canadian and BC 
              transportation regulations as a non-commercial carpooling platform.
            </p>

            <div className="space-y-4">
              <div className="p-5 bg-indigo-50 rounded-xl">
                <h3 className="font-semibold text-indigo-800 mb-2">Carpooling vs. Ridesharing</h3>
                <p className="text-sm text-gray-700">
                  Unlike commercial ridesharing (Uber/Lyft), carpooling is a cost-sharing 
                  arrangement where drivers don't profit. Our "Thank You Gifts" system 
                  ensures no driver earns more than their actual travel costs.
                </p>
              </div>

              <div className="p-5 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">Insurance Considerations</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Most personal auto insurance policies in BC cover occasional carpooling 
                  when no profit is made. We recommend users:
                </p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-primary-500 mt-0.5 flex-shrink-0" />
                    Verify their policy covers carpooling
                  </li>
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-primary-500 mt-0.5 flex-shrink-0" />
                    Consider ICBC's ridesharing endorsement if offering frequent rides
                  </li>
                  <li className="flex items-start gap-2">
                    <FiCheck className="text-primary-500 mt-0.5 flex-shrink-0" />
                    Keep gifts below actual travel costs
                  </li>
                </ul>
              </div>

              <div className="p-5 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">Privacy & Data Protection</h3>
                <p className="text-sm text-gray-700">
                  All user data is protected under PIPEDA (Personal Information Protection 
                  and Electronic Documents Act). Government IDs are securely stored and 
                  only used for verification purposes. Users can request data deletion 
                  at any time.
                </p>
              </div>

              <div className="p-5 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-2">Liability & Safety</h3>
                <p className="text-sm text-gray-700">
                  Users agree to our terms of service which include liability waivers. 
                  The platform facilitates connections but does not employ drivers or 
                  guarantee ride safety. Our verification system and rating system 
                  help maintain community trust.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Budget & Funding */}
        <Section 
          id="budget" 
          icon={FaDollarSign} 
          title="Budget & Funding Model" 
          color="bg-yellow-500"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              City Carpool is designed as a sustainable, community-focused platform 
              with minimal ongoing costs and multiple potential revenue streams.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Initial Development Costs</h3>
                <div className="space-y-2">
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Platform Development</span>
                    <span className="font-medium text-gray-800">$0*</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Firebase (Hosting/DB)</span>
                    <span className="font-medium text-gray-800">$0/mo**</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Domain Name</span>
                    <span className="font-medium text-gray-800">$15/year</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">SSL Certificate</span>
                    <span className="font-medium text-gray-800">$0 (included)</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  * Developed by Alisha Merchant<br/>
                  ** Firebase free tier covers up to 50K reads/day
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Scaling Costs (5,000+ users)</h3>
                <div className="space-y-2">
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Firebase Blaze Plan</span>
                    <span className="font-medium text-gray-800">~$50/mo</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Maps API</span>
                    <span className="font-medium text-gray-800">~$100/mo</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Push Notifications</span>
                    <span className="font-medium text-gray-800">~$25/mo</span>
                  </div>
                  <div className="flex justify-between p-3 bg-primary-50 rounded-lg">
                    <span className="font-medium text-primary-700">Total Monthly</span>
                    <span className="font-bold text-primary-700">~$175/mo</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-yellow-50 rounded-xl">
              <h3 className="font-semibold text-yellow-800 mb-3">Potential Funding Sources</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                {[
                  'City of Abbotsford Grants',
                  'BC Transit Partnership',
                  'CleanBC Community Fund',
                  'UFV Student Association',
                  'Federal Green Infrastructure Fund',
                  'Corporate Sponsorships',
                  'Optional Premium Features',
                  'Community Donations'
                ].map((source, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <FiCheck className="text-yellow-600 flex-shrink-0" />
                    {source}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Technical Architecture */}
        <Section 
          id="technical" 
          icon={FaServer} 
          title="Technical Architecture" 
          color="bg-gray-700"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Built with modern, scalable technologies designed for reliability, 
              performance, and ease of maintenance.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">Frontend</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><strong>React 18</strong> - Component-based UI</li>
                  <li><strong>Tailwind CSS</strong> - Utility-first styling</li>
                  <li><strong>React Router</strong> - Client-side routing</li>
                  <li><strong>Framer Motion</strong> - Animations</li>
                  <li><strong>PWA</strong> - Installable web app</li>
                </ul>
              </div>
              <div className="p-5 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-800 mb-3">Backend</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li><strong>Firebase Auth</strong> - Authentication</li>
                  <li><strong>Cloud Firestore</strong> - Real-time database</li>
                  <li><strong>Firebase Storage</strong> - File uploads</li>
                  <li><strong>Cloud Functions</strong> - Serverless logic</li>
                  <li><strong>Firebase Hosting</strong> - CDN delivery</li>
                </ul>
              </div>
            </div>

            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-3">Key Technical Features</h3>
              <div className="grid sm:grid-cols-2 gap-2 text-sm">
                {[
                  'Real-time data synchronization',
                  'Optimistic UI updates',
                  'Offline-first architecture',
                  'Progressive Web App (PWA)',
                  'Responsive mobile design',
                  'Secure authentication flow',
                  'Image compression & CDN',
                  'Automated matching algorithm'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <FiCheck className="text-primary-500 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Scalability */}
        <Section 
          id="scalability" 
          icon={FaChartLine} 
          title="Scalability & Future Vision" 
          color="bg-purple-600"
        >
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed">
              City Carpool is designed to grow with Abbotsford and potentially 
              expand to other communities facing similar transportation challenges.
            </p>

            <div className="space-y-4">
              <div className="p-5 bg-purple-50 rounded-xl">
                <h3 className="font-semibold text-purple-800 mb-2">Phase 1: Launch (Current)</h3>
                <p className="text-sm text-gray-700">
                  Core platform with matching, messaging, and verification. Focus on 
                  UFV students and Abbotsford residents. Target: 500 users.
                </p>
              </div>

              <div className="p-5 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-blue-800 mb-2">Phase 2: Enhancement</h3>
                <p className="text-sm text-gray-700">
                  GPS ride tracking, push notifications, recurring rides, BC Transit 
                  integration for hybrid commutes. Target: 2,000 users.
                </p>
              </div>

              <div className="p-5 bg-green-50 rounded-xl">
                <h3 className="font-semibold text-green-800 mb-2">Phase 3: Expansion</h3>
                <p className="text-sm text-gray-700">
                  Expand to Chilliwack, Mission, and other Fraser Valley communities. 
                  Carbon footprint calculator, gamification, employer programs. 
                  Target: 10,000+ users.
                </p>
              </div>

              <div className="p-5 bg-orange-50 rounded-xl">
                <h3 className="font-semibold text-orange-800 mb-2">Future Possibilities</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Partnership with BC Transit for integrated trip planning</li>
                  <li>• Electric vehicle priority matching for eco-conscious users</li>
                  <li>• Accessibility features for users with disabilities</li>
                  <li>• Event-based carpooling for concerts, games, festivals</li>
                  <li>• Corporate employee commute programs</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Call to Action */}
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 text-center text-white mt-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Experience City Carpool?</h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Try our demo mode to explore all features, or sign up to join the 
            Abbotsford carpooling community.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/demo-select"
              className="px-8 py-3 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              Try Demo Mode
            </a>
            <a
              href="/signup"
              className="px-8 py-3 bg-white/10 text-white border-2 border-white/30 rounded-xl font-semibold hover:bg-white/20 transition-colors"
            >
              Sign Up Free
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Alisha Merchant. All rights reserved.</p>
          <p className="mt-1">City Studio Abbotsford × UFV Initiative</p>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
