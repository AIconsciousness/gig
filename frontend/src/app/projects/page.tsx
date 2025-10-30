'use client'

import Link from 'next/link'
import { useState } from 'react'

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    description: 'Need a full-stack developer to build a modern e-commerce platform with payment integration, product catalog, and admin panel.',
    budget: '₹50,000 - ₹80,000',
    budgetType: 'Fixed Price',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    duration: '2-3 months',
    level: 'Expert',
    proposals: 12,
    postedTime: '2 hours ago',
    client: {
      name: 'Rajesh Kumar',
      location: 'Mumbai, India',
      rating: 4.8,
      jobsPosted: 15,
      verified: true
    }
  },
  {
    id: 2,
    title: 'Mobile App UI/UX Design',
    description: 'Looking for creative designer to design modern UI/UX for fitness tracking mobile application. Need Figma designs with prototype.',
    budget: '₹25,000 - ₹40,000',
    budgetType: 'Fixed Price',
    skills: ['Figma', 'UI/UX', 'Mobile Design', 'Prototyping'],
    duration: '3-4 weeks',
    level: 'Intermediate',
    proposals: 8,
    postedTime: '5 hours ago',
    client: {
      name: 'Priya Sharma',
      location: 'Bangalore, India',
      rating: 4.9,
      jobsPosted: 8,
      verified: true
    }
  },
  {
    id: 3,
    title: 'Content Writing for Tech Blog',
    description: 'Need experienced tech writer for creating SEO-optimized articles about AI, ML, and web development. 10 articles per month.',
    budget: '₹800 - ₹1,200/article',
    budgetType: 'Per Article',
    skills: ['Content Writing', 'SEO', 'Technical Writing', 'Research'],
    duration: 'Ongoing',
    level: 'Intermediate',
    proposals: 15,
    postedTime: '1 day ago',
    client: {
      name: 'Tech Solutions Pvt Ltd',
      location: 'Delhi, India',
      rating: 4.7,
      jobsPosted: 23,
      verified: true
    }
  },
  {
    id: 4,
    title: 'Video Editing for YouTube Channel',
    description: 'Looking for skilled video editor for educational YouTube channel. Need 4 videos per week with motion graphics and effects.',
    budget: '₹15,000 - ₹25,000/month',
    budgetType: 'Monthly',
    skills: ['Premiere Pro', 'After Effects', 'Video Editing', 'Motion Graphics'],
    duration: 'Long-term',
    level: 'Expert',
    proposals: 20,
    postedTime: '3 hours ago',
    client: {
      name: 'Amit Verma',
      location: 'Pune, India',
      rating: 5.0,
      jobsPosted: 12,
      verified: true
    }
  },
  {
    id: 5,
    title: '3D Architectural Visualization',
    description: 'Need 3D renders for residential building project. High-quality photorealistic renders with interior and exterior views.',
    budget: '₹30,000 - ₹50,000',
    budgetType: 'Fixed Price',
    skills: ['3DS Max', 'V-Ray', 'SketchUp', 'Photoshop'],
    duration: '1 month',
    level: 'Expert',
    proposals: 6,
    postedTime: '4 hours ago',
    client: {
      name: 'Design Studio',
      location: 'Ahmedabad, India',
      rating: 4.6,
      jobsPosted: 18,
      verified: true
    }
  },
  {
    id: 6,
    title: 'Digital Marketing Campaign',
    description: 'Looking for digital marketing expert to run Facebook and Google Ads campaigns for startup. Need to increase brand awareness.',
    budget: '₹20,000 - ₹35,000',
    budgetType: 'Fixed Price',
    skills: ['Facebook Ads', 'Google Ads', 'SEO', 'Social Media Marketing'],
    duration: '2 months',
    level: 'Intermediate',
    proposals: 18,
    postedTime: '6 hours ago',
    client: {
      name: 'Startup Hub',
      location: 'Hyderabad, India',
      rating: 4.5,
      jobsPosted: 5,
      verified: false
    }
  }
]

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBudget, setSelectedBudget] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navigation */}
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
              <Link href="/dashboard" className="text-gray-700 hover:text-primary-600 font-medium">Dashboard</Link>
              <Link href="/my-proposals" className="text-gray-700 hover:text-primary-600 font-medium">My Proposals</Link>
              <Link href="/profile" className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                RK
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Projects</h1>
          <p className="text-gray-600">Find your next opportunity from thousands of available projects</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search projects by title, skills, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="web-dev">Web Development</option>
                <option value="mobile">Mobile Apps</option>
                <option value="design">Design</option>
                <option value="writing">Writing</option>
                <option value="video">Video Editing</option>
                <option value="marketing">Digital Marketing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Any Budget</option>
                <option value="0-25k">₹0 - ₹25,000</option>
                <option value="25k-50k">₹25,000 - ₹50,000</option>
                <option value="50k+">₹50,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-gray-900">{PROJECTS_DATA.length} projects</span> found
          </p>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
            <option>Newest First</option>
            <option>Highest Budget</option>
            <option>Lowest Budget</option>
            <option>Most Proposals</option>
          </select>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {PROJECTS_DATA.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-soft hover:shadow-medium transition-all p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <Link href={`/projects/${project.id}`} className="group">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                      {project.title}
                    </h3>
                  </Link>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {project.postedTime}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {project.client.location}
                    </span>
                    {project.client.verified && (
                      <span className="flex items-center text-success-600">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified Client
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right ml-6">
                  <div className="text-2xl font-bold text-primary-600">{project.budget}</div>
                  <div className="text-sm text-gray-500">{project.budgetType}</div>
                </div>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                    {project.proposals} Proposals
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    {project.duration}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                    {project.level}
                  </span>
                </div>

                <Link
                  href={`/projects/${project.id}/submit-proposal`}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                >
                  Submit Proposal
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Next
            </button>
          </nav>
        </div>
      </div>
    </div>
  )
}
