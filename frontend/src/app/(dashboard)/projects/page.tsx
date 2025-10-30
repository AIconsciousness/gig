'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const categories = [
    { id: 'web-development', name: 'Web Development', icon: '🌐' },
    { id: 'mobile-development', name: 'Mobile Development', icon: '📱' },
    { id: 'design', name: 'Design & Creative', icon: '🎨' },
    { id: 'architecture', name: 'Architecture & Engineering', icon: '🏗️' },
    { id: 'video', name: 'Video & Animation', icon: '🎬' },
    { id: 'writing', name: 'Writing & Translation', icon: '✍️' },
    { id: 'marketing', name: 'Digital Marketing', icon: '📈' },
    { id: 'data', name: 'Data Science & AI', icon: '🤖' }
  ];

  const budgetRanges = [
    { id: '0-10000', label: '₹0 - ₹10,000', range: [0, 10000] },
    { id: '10000-50000', label: '₹10,000 - ₹50,000', range: [10000, 50000] },
    { id: '50000-100000', label: '₹50,000 - ₹1,00,000', range: [50000, 100000] },
    { id: '100000+', label: '₹1,00,000+', range: [100000, 999999] }
  ];

  const experienceLevels = [
    { id: 'beginner', label: 'Beginner', description: '0-2 years' },
    { id: 'intermediate', label: 'Intermediate', description: '2-5 years' },
    { id: 'expert', label: 'Expert', description: '5+ years' }
  ];

  const locations = [
    { id: 'remote', label: 'Remote', description: 'Work from anywhere' },
    { id: 'local', label: 'Local', description: 'Same city/country' },
    { id: 'hybrid', label: 'Hybrid', description: 'Mix of both' }
  ];

  const sortOptions = [
    { id: 'recent', label: 'Most Recent' },
    { id: 'budget-high', label: 'Highest Budget' },
    { id: 'budget-low', label: 'Lowest Budget' },
    { id: 'deadline', label: 'Deadline' }
  ];

  // Mock projects data
  const projects = [
    {
      id: 1,
      title: 'E-commerce Website Development',
      description: 'Need a full-stack e-commerce website with React frontend and Node.js backend. Should include user authentication, product catalog, shopping cart, and payment integration.',
      category: 'web-development',
      subcategory: 'Full Stack',
      budget: { min: 45000, max: 80000, currency: 'INR' },
      timeline: '2-3 months',
      experience: 'intermediate',
      location: 'remote',
      skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      client: {
        name: 'TechCorp Solutions',
        rating: 4.8,
        totalSpent: '₹2,50,000',
        verified: true
      },
      posted: '2 hours ago',
      proposals: 12,
      featured: true
    },
    {
      id: 2,
      title: 'Mobile App UI/UX Design',
      description: 'Looking for a talented UI/UX designer to create modern, intuitive designs for a food delivery mobile app. Need both iOS and Android designs with prototype.',
      category: 'design',
      subcategory: 'UI/UX',
      budget: { min: 25000, max: 45000, currency: 'INR' },
      timeline: '3-4 weeks',
      experience: 'intermediate',
      location: 'remote',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'Mobile Design'],
      client: {
        name: 'StartupXYZ',
        rating: 4.5,
        totalSpent: '₹1,20,000',
        verified: false
      },
      posted: '1 day ago',
      proposals: 8,
      featured: false
    },
    {
      id: 3,
      title: 'Database Optimization & Migration',
      description: 'Need help optimizing existing MySQL database and migrating to PostgreSQL. Current database has performance issues and needs restructuring.',
      category: 'web-development',
      subcategory: 'Backend',
      budget: { min: 35000, max: 60000, currency: 'INR' },
      timeline: '4-6 weeks',
      experience: 'expert',
      location: 'hybrid',
      skills: ['MySQL', 'PostgreSQL', 'Database Design', 'Performance Tuning'],
      client: {
        name: 'Enterprise Ltd',
        rating: 4.9,
        totalSpent: '₹5,00,000',
        verified: true
      },
      posted: '3 days ago',
      proposals: 15,
      featured: false
    },
    {
      id: 4,
      title: '3D Architectural Visualization',
      description: 'Create high-quality 3D renders and walkthroughs for a residential project. Need exterior and interior visualizations with realistic lighting and materials.',
      category: 'architecture',
      subcategory: '3D Modeling',
      budget: { min: 80000, max: 150000, currency: 'INR' },
      timeline: '6-8 weeks',
      experience: 'expert',
      location: 'remote',
      skills: ['3ds Max', 'V-Ray', 'AutoCAD', 'Architectural Design'],
      client: {
        name: 'Architect Studio',
        rating: 4.7,
        totalSpent: '₹8,00,000',
        verified: true
      },
      posted: '1 week ago',
      proposals: 6,
      featured: true
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || project.category === selectedCategory;
    const matchesBudget = !selectedBudget || 
      (project.budget.min >= budgetRanges.find(b => b.id === selectedBudget)?.range[0]! &&
       project.budget.max <= budgetRanges.find(b => b.id === selectedBudget)?.range[1]!);
    const matchesExperience = !selectedExperience || project.experience === selectedExperience;
    const matchesLocation = !selectedLocation || project.location === selectedLocation;

    return matchesSearch && matchesCategory && matchesBudget && matchesExperience && matchesLocation;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'budget-high':
        return b.budget.max - a.budget.max;
      case 'budget-low':
        return a.budget.min - b.budget.min;
      case 'deadline':
        return new Date(a.timeline).getTime() - new Date(b.timeline).getTime();
      default:
        return 0; // Most recent (already sorted in mock data)
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Find Projects</h1>
              <p className="text-sm text-gray-600">Discover amazing opportunities that match your skills</p>
            </div>
            <Link href="/projects/create" className="btn-primary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Post a Project
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-soft p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Projects
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or description..."
                  className="input w-full"
                />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Categories
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(selectedCategory === category.id ? '' : category.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="font-medium">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Budget Range
                </label>
                <div className="space-y-2">
                  {budgetRanges.map((budget) => (
                    <button
                      key={budget.id}
                      onClick={() => setSelectedBudget(selectedBudget === budget.id ? '' : budget.id)}
                      className={`w-full p-3 rounded-lg text-left transition-colors ${
                        selectedBudget === budget.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {budget.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Experience Level
                </label>
                <div className="space-y-2">
                  {experienceLevels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setSelectedExperience(selectedExperience === level.id ? '' : level.id)}
                      className={`w-full p-3 rounded-lg text-left transition-colors ${
                        selectedExperience === level.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-medium">{level.label}</div>
                      <div className="text-sm text-gray-500">{level.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Location
                </label>
                <div className="space-y-2">
                  {locations.map((location) => (
                    <button
                      key={location.id}
                      onClick={() => setSelectedLocation(selectedLocation === location.id ? '' : location.id)}
                      className={`w-full p-3 rounded-lg text-left transition-colors ${
                        selectedLocation === location.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-medium">{location.label}</div>
                      <div className="text-sm text-gray-500">{location.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory || selectedBudget || selectedExperience || selectedLocation) && (
                <button
                  onClick={() => {
                    setSelectedCategory('');
                    setSelectedBudget('');
                    setSelectedExperience('');
                    setSelectedLocation('');
                  }}
                  className="w-full btn-outline"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>

          {/* Projects List */}
          <div className="lg:col-span-3">
            {/* Sort and Results Count */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  {sortedProjects.length} project{sortedProjects.length !== 1 ? 's' : ''} found
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input text-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="space-y-6">
              {sortedProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-lg shadow-soft p-6">
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-medium">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{project.description}</p>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Budget:</span>
                      <div className="text-lg font-semibold text-gray-900">
                        ₹{project.budget.min.toLocaleString()} - ₹{project.budget.max.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Timeline:</span>
                      <div className="text-gray-900">{project.timeline}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Experience:</span>
                      <div className="text-gray-900 capitalize">{project.experience}</div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Location:</span>
                      <div className="text-gray-900 capitalize">{project.location}</div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-700">Required Skills:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Client Info & Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-medium text-sm">
                            {project.client.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{project.client.name}</div>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <span>⭐ {project.client.rating}</span>
                            <span>•</span>
                            <span>₹{project.client.totalSpent}</span>
                            {project.client.verified && (
                              <>
                                <span>•</span>
                                <span className="text-success-600">✓ Verified</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Posted {project.posted}</div>
                        <div className="text-sm text-gray-600">{project.proposals} proposals</div>
                      </div>
                      <Link
                        href={`/projects/${project.id}`}
                        className="btn-primary"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {sortedProjects.length === 0 && (
              <div className="bg-white rounded-lg shadow-soft p-12 text-center">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search terms to find more projects.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('');
                    setSelectedBudget('');
                    setSelectedExperience('');
                    setSelectedLocation('');
                  }}
                  className="btn-outline"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}





