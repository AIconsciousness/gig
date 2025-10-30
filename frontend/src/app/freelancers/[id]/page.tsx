'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function FreelancerProfilePage() {
  const [activeTab, setActiveTab] = useState('overview')

  // Mock freelancer data
  const freelancer = {
    id: 1,
    name: 'Rajesh Kumar',
    title: 'Full Stack Developer & UI/UX Designer',
    avatar: 'RK',
    location: 'Mumbai, India',
    hourlyRate: '₹1,500',
    rating: 4.9,
    totalReviews: 127,
    totalEarnings: '₹12,50,000',
    completedProjects: 85,
    successRate: 98,
    responseTime: '1 hour',
    availability: 'Available',
    joined: 'January 2022',
    languages: ['Hindi', 'English', 'Marathi'],
    bio: 'Experienced full-stack developer with 8+ years in building modern web applications. Specialized in React, Node.js, and cloud technologies. Passionate about creating user-friendly interfaces and scalable backend systems.',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Node.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'MongoDB', level: 85 },
      { name: 'AWS', level: 80 },
      { name: 'Docker', level: 75 },
      { name: 'UI/UX Design', level: 85 },
      { name: 'Figma', level: 80 }
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect', year: 2023 },
      { name: 'Google Cloud Professional', year: 2022 },
      { name: 'Meta React Developer', year: 2021 }
    ],
    portfolio: [
      {
        id: 1,
        title: 'E-commerce Platform',
        description: 'Full-stack e-commerce solution with payment integration',
        image: '/portfolio1.jpg',
        category: 'Web Development'
      },
      {
        id: 2,
        title: 'Healthcare Dashboard',
        description: 'Patient management system with analytics',
        image: '/portfolio2.jpg',
        category: 'Web Development'
      },
      {
        id: 3,
        title: 'Mobile Banking App',
        description: 'React Native banking application',
        image: '/portfolio3.jpg',
        category: 'Mobile App'
      }
    ],
    reviews: [
      {
        id: 1,
        clientName: 'Priya Sharma',
        rating: 5,
        projectTitle: 'E-commerce Website Development',
        comment: 'Outstanding work! Rajesh delivered a high-quality e-commerce platform ahead of schedule. Great communication throughout the project.',
        date: '2 weeks ago'
      },
      {
        id: 2,
        clientName: 'Tech Solutions Ltd',
        rating: 5,
        projectTitle: 'Enterprise Dashboard',
        comment: 'Excellent developer with deep technical knowledge. The dashboard exceeded our expectations. Highly recommended!',
        date: '1 month ago'
      },
      {
        id: 3,
        clientName: 'Amit Verma',
        rating: 4,
        projectTitle: 'Mobile App Development',
        comment: 'Very professional and skilled. Delivered quality work with minor revisions. Would definitely hire again.',
        date: '2 months ago'
      }
    ],
    workHistory: [
      {
        id: 1,
        title: 'Full Stack E-commerce Development',
        client: 'Priya Sharma',
        budget: '₹75,000',
        duration: '2 months',
        rating: 5,
        status: 'Completed'
      },
      {
        id: 2,
        title: 'React Dashboard Development',
        client: 'Tech Solutions',
        budget: '₹1,20,000',
        duration: '3 months',
        rating: 5,
        status: 'Completed'
      }
    ]
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">KamKaj</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/freelancers" className="text-gray-700 hover:text-primary-600 font-medium">
                Browse Freelancers
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-primary-600 font-medium">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center text-primary-700 font-bold text-5xl shadow-lg">
                {freelancer.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{freelancer.name}</h1>
                    <p className="text-xl text-primary-100 mb-4">{freelancer.title}</p>
                    <div className="flex flex-wrap items-center gap-4 text-white">
                      <span className="flex items-center">
                        <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {freelancer.location}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-5 h-5 mr-1 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {freelancer.rating} ({freelancer.totalReviews} reviews)
                      </span>
                      <span className="px-3 py-1 bg-success-500 text-white rounded-full text-sm font-medium">
                        {freelancer.availability}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-white mb-2">{freelancer.hourlyRate}/hr</div>
                <button className="w-full px-8 py-3 bg-white text-primary-700 rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                  Hire Now
                </button>
                <button className="w-full mt-2 px-8 py-3 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-primary-700 transition-colors">
                  Send Message
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-white/20">
              <div>
                <div className="text-3xl font-bold text-white">{freelancer.completedProjects}</div>
                <div className="text-primary-200 text-sm">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{freelancer.successRate}%</div>
                <div className="text-primary-200 text-sm">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{freelancer.totalEarnings}</div>
                <div className="text-primary-200 text-sm">Total Earned</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{freelancer.responseTime}</div>
                <div className="text-primary-200 text-sm">Avg Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-soft mb-6">
              <div className="border-b border-gray-200">
                <nav className="flex -mb-px">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'portfolio', label: 'Portfolio' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'history', label: 'Work History' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary-600 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
                      <p className="text-gray-700 leading-relaxed">{freelancer.bio}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills</h3>
                      <div className="space-y-3">
                        {freelancer.skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                              <span className="text-sm text-gray-500">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-primary-600 h-2 rounded-full transition-all"
                                style={{ width: `${skill.level}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h3>
                      <div className="space-y-3">
                        {freelancer.certifications.map((cert, index) => (
                          <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                            <svg className="w-5 h-5 text-success-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <div>
                              <div className="font-medium text-gray-900">{cert.name}</div>
                              <div className="text-sm text-gray-500">{cert.year}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Portfolio Tab */}
                {activeTab === 'portfolio' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {freelancer.portfolio.map((item) => (
                      <div key={item.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-medium transition-shadow">
                        <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-6xl">
                          📁
                        </div>
                        <div className="p-4">
                          <div className="text-xs text-primary-600 font-semibold mb-1">{item.category}</div>
                          <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {freelancer.reviews.map((review) => (
                      <div key={review.id} className="pb-6 border-b border-gray-200 last:border-0">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-semibold text-gray-900">{review.clientName}</div>
                            <div className="text-sm text-gray-500">{review.projectTitle}</div>
                          </div>
                          <div className="flex items-center text-yellow-400">
                            {[...Array(review.rating)].map((_, i) => (
                              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{review.comment}</p>
                        <div className="text-sm text-gray-500">{review.date}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Work History Tab */}
                {activeTab === 'history' && (
                  <div className="space-y-4">
                    {freelancer.workHistory.map((work) => (
                      <div key={work.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900">{work.title}</h4>
                            <p className="text-sm text-gray-600">Client: {work.client}</p>
                          </div>
                          <span className="px-3 py-1 bg-success-100 text-success-700 rounded-full text-sm font-medium">
                            {work.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <span>{work.budget}</span>
                          <span>{work.duration}</span>
                          <div className="flex items-center text-yellow-400">
                            {[...Array(work.rating)].map((_, i) => (
                              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-xl shadow-soft p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Additional Information</h3>

              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Member Since</div>
                  <div className="font-medium text-gray-900">{freelancer.joined}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-600 mb-1">Languages</div>
                  <div className="flex flex-wrap gap-2">
                    {freelancer.languages.map((lang) => (
                      <span key={lang} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium transition-colors">
                    Contact {freelancer.name.split(' ')[0]}
                  </button>
                  <button className="w-full mt-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors">
                    Save to Favorites
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
