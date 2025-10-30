'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('basic');
  const [isLoading, setIsLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    basic: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      location: 'Mumbai, India',
      timezone: 'Asia/Kolkata',
      bio: 'Full-stack developer with 5+ years of experience in React, Node.js, and Python. Passionate about creating scalable web applications and solving complex problems.',
      headline: 'Senior Full-Stack Developer | React | Node.js | Python',
      website: 'https://johndoe.dev',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe'
    },
    skills: [
      { name: 'React', level: 'expert', years: 4, verified: true },
      { name: 'Node.js', level: 'expert', years: 4, verified: true },
      { name: 'Python', level: 'intermediate', years: 3, verified: false },
      { name: 'TypeScript', level: 'expert', years: 3, verified: true },
      { name: 'MongoDB', level: 'intermediate', years: 2, verified: false },
      { name: 'AWS', level: 'intermediate', years: 2, verified: false }
    ],
    experience: [
      {
        id: 1,
        company: 'TechCorp Solutions',
        position: 'Senior Full-Stack Developer',
        startDate: '2022-01',
        endDate: 'present',
        description: 'Led development of enterprise web applications using React, Node.js, and AWS. Managed team of 5 developers and improved application performance by 40%.'
      },
      {
        id: 2,
        company: 'StartupXYZ',
        position: 'Full-Stack Developer',
        startDate: '2020-03',
        endDate: '2021-12',
        description: 'Built and maintained multiple client websites and web applications. Collaborated with design team to implement responsive UI/UX designs.'
      }
    ],
    education: [
      {
        id: 1,
        institution: 'Mumbai University',
        degree: 'Bachelor of Engineering in Computer Science',
        startDate: '2016',
        endDate: '2020',
        description: 'Graduated with First Class. Completed final year project on "AI-Powered E-commerce Recommendation System".'
      }
    ],
    portfolio: [
      {
        id: 1,
        title: 'E-commerce Platform',
        description: 'Full-stack e-commerce solution with React frontend and Node.js backend',
        image: '/api/placeholder/400/300',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        link: 'https://ecommerce-demo.com',
        featured: true
      },
      {
        id: 2,
        title: 'Task Management App',
        description: 'Real-time task management application with collaborative features',
        image: '/api/placeholder/400/300',
        technologies: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
        link: 'https://task-app-demo.com',
        featured: false
      }
    ],
    availability: {
      status: 'available',
      hoursPerWeek: 40,
      responseTime: '2 hours',
      timeSlots: [
        { day: 'Monday', start: '09:00', end: '18:00' },
        { day: 'Tuesday', start: '09:00', end: '18:00' },
        { day: 'Wednesday', start: '09:00', end: '18:00' },
        { day: 'Thursday', start: '09:00', end: '18:00' },
        { day: 'Friday', start: '09:00', end: '18:00' }
      ]
    },
    rates: {
      hourly: 2500,
      daily: 18000,
      weekly: 80000,
      currency: 'INR'
    }
  });

  const handleInputChange = (section: string, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handleSkillChange = (index: number, field: string, value: any) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addSkill = () => {
    setProfileData(prev => ({
      ...prev,
      skills: [...prev.skills, { name: '', level: 'beginner', years: 0, verified: false }]
    }));
  };

  const removeSkill = (index: number) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async (section: string) => {
    setIsLoading(true);
    try {
      // TODO: Implement API call to save profile data
      console.log(`Saving ${section}:`, profileData[section as keyof typeof profileData]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Show success message
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'portfolio', label: 'Portfolio', icon: '🖼️' },
    { id: 'availability', label: 'Availability', icon: '📅' },
    { id: 'rates', label: 'Rates', icon: '💰' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Profile Management</h1>
              <p className="text-sm text-gray-600">Complete your profile to attract more clients</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-success-50 border border-success-200 rounded-lg px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                  <span className="text-sm font-medium text-success-700">Profile Strength: 85%</span>
                </div>
              </div>
              <button
                onClick={() => router.back()}
                className="btn-outline"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-soft p-6">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-700 border border-primary-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Basic Information Tab */}
            {activeTab === 'basic' && (
              <div className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
                  <button
                    onClick={() => handleSave('basic')}
                    disabled={isLoading}
                    className="btn-primary"
                  >
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={profileData.basic.firstName}
                      onChange={(e) => handleInputChange('basic', 'firstName', e.target.value)}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={profileData.basic.lastName}
                      onChange={(e) => handleInputChange('basic', 'lastName', e.target.value)}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profileData.basic.email}
                      onChange={(e) => handleInputChange('basic', 'email', e.target.value)}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={profileData.basic.phone}
                      onChange={(e) => handleInputChange('basic', 'phone', e.target.value)}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={profileData.basic.location}
                      onChange={(e) => handleInputChange('basic', 'location', e.target.value)}
                      className="input w-full"
                      placeholder="City, Country"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Timezone
                    </label>
                    <select
                      value={profileData.basic.timezone}
                      onChange={(e) => handleInputChange('basic', 'timezone', e.target.value)}
                      className="input w-full"
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (UTC+5:30)</option>
                      <option value="Asia/Dubai">Asia/Dubai (UTC+4)</option>
                      <option value="Europe/London">Europe/London (UTC+0)</option>
                      <option value="America/New_York">America/New_York (UTC-5)</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Professional Headline
                    </label>
                    <input
                      type="text"
                      value={profileData.basic.headline}
                      onChange={(e) => handleInputChange('basic', 'headline', e.target.value)}
                      className="input w-full"
                      placeholder="e.g., Senior Full-Stack Developer | React | Node.js"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      rows={4}
                      value={profileData.basic.bio}
                      onChange={(e) => handleInputChange('basic', 'bio', e.target.value)}
                      className="input w-full"
                      placeholder="Tell clients about your experience, skills, and what makes you unique..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Website
                    </label>
                    <input
                      type="url"
                      value={profileData.basic.website}
                      onChange={(e) => handleInputChange('basic', 'website', e.target.value)}
                      className="input w-full"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      value={profileData.basic.linkedin}
                      onChange={(e) => handleInputChange('basic', 'linkedin', e.target.value)}
                      className="input w-full"
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      GitHub
                    </label>
                    <input
                      type="url"
                      value={profileData.basic.github}
                      onChange={(e) => handleInputChange('basic', 'github', e.target.value)}
                      className="input w-full"
                      placeholder="https://github.com/yourusername"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Skills & Expertise</h2>
                  <button
                    onClick={addSkill}
                    className="btn-outline"
                  >
                    Add Skill
                  </button>
                </div>

                <div className="space-y-4">
                  {profileData.skills.map((skill, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Skill Name
                          </label>
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                            className="input w-full"
                            placeholder="e.g., React, Node.js"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Level
                          </label>
                          <select
                            value={skill.level}
                            onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                            className="input w-full"
                          >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="expert">Expert</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Years of Experience
                          </label>
                          <input
                            type="number"
                            value={skill.years}
                            onChange={(e) => handleSkillChange(index, 'years', parseInt(e.target.value))}
                            className="input w-full"
                            min="0"
                            max="20"
                          />
                        </div>

                        <div className="flex items-end space-x-2">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              checked={skill.verified}
                              onChange={(e) => handleSkillChange(index, 'verified', e.target.checked)}
                              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 text-sm text-gray-700">
                              Verified
                            </label>
                          </div>
                          <button
                            onClick={() => removeSkill(index)}
                            className="text-error-600 hover:text-error-500"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => handleSave('skills')}
                    disabled={isLoading}
                    className="btn-primary"
                  >
                    {isLoading ? 'Saving...' : 'Save Skills'}
                  </button>
                </div>
              </div>
            )}

            {/* Portfolio Tab */}
            {activeTab === 'portfolio' && (
              <div className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Portfolio Projects</h2>
                  <button className="btn-primary">
                    Add Project
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profileData.portfolio.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="aspect-video bg-gray-100 flex items-center justify-center">
                        <div className="text-gray-400 text-sm">Project Image</div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-gray-900">{project.title}</h3>
                          {project.featured && (
                            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-500 text-sm font-medium"
                          >
                            View Project →
                          </a>
                          <div className="flex items-center space-x-2">
                            <button className="text-gray-400 hover:text-gray-600">
                              Edit
                            </button>
                            <button className="text-error-400 hover:text-error-600">
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Availability Tab */}
            {activeTab === 'availability' && (
              <div className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Availability & Schedule</h2>
                  <button
                    onClick={() => handleSave('availability')}
                    disabled={isLoading}
                    className="btn-primary"
                  >
                    {isLoading ? 'Saving...' : 'Save Availability'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Availability Status
                    </label>
                    <select
                      value={profileData.availability.status}
                      onChange={(e) => handleInputChange('availability', 'status', e.target.value)}
                      className="input w-full"
                    >
                      <option value="available">Available for new projects</option>
                      <option value="busy">Busy with current projects</option>
                      <option value="unavailable">Not available</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hours per Week
                    </label>
                    <input
                      type="number"
                      value={profileData.availability.hoursPerWeek}
                      onChange={(e) => handleInputChange('availability', 'hoursPerWeek', parseInt(e.target.value))}
                      className="input w-full"
                      min="1"
                      max="168"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Response Time
                    </label>
                    <input
                      type="text"
                      value={profileData.availability.responseTime}
                      onChange={(e) => handleInputChange('availability', 'responseTime', e.target.value)}
                      className="input w-full"
                      placeholder="e.g., 2 hours, 1 day"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Working Hours</h3>
                  <div className="space-y-3">
                    {profileData.availability.timeSlots.map((slot, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <div className="w-24">
                          <span className="text-sm font-medium text-gray-700">{slot.day}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="time"
                            value={slot.start}
                            className="input"
                          />
                          <span className="text-gray-500">to</span>
                          <input
                            type="time"
                            value={slot.end}
                            className="input"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Rates Tab */}
            {activeTab === 'rates' && (
              <div className="bg-white rounded-lg shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Pricing & Rates</h2>
                  <button
                    onClick={() => handleSave('rates')}
                    disabled={isLoading}
                    className="btn-primary"
                  >
                    {isLoading ? 'Saving...' : 'Save Rates'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hourly Rate
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        ₹
                      </span>
                      <input
                        type="number"
                        value={profileData.rates.hourly}
                        onChange={(e) => handleInputChange('rates', 'hourly', parseInt(e.target.value))}
                        className="input w-full pl-8"
                        min="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Daily Rate
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        ₹
                      </span>
                      <input
                        type="number"
                        value={profileData.rates.daily}
                        onChange={(e) => handleInputChange('rates', 'daily', parseInt(e.target.value))}
                        className="input w-full pl-8"
                        min="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Weekly Rate
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        ₹
                      </span>
                      <input
                        type="number"
                        value={profileData.rates.weekly}
                        onChange={(e) => handleInputChange('rates', 'weekly', parseInt(e.target.value))}
                        className="input w-full pl-8"
                        min="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Currency
                    </label>
                    <select
                      value={profileData.rates.currency}
                      onChange={(e) => handleInputChange('rates', 'currency', e.target.value)}
                      className="input w-full"
                    >
                      <option value="INR">Indian Rupee (₹)</option>
                      <option value="USD">US Dollar ($)</option>
                      <option value="EUR">Euro (€)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Rate Recommendations</h4>
                  <p className="text-sm text-gray-600">
                    Based on your skills and experience, we recommend setting your hourly rate between ₹2,000 - ₹3,500. 
                    This will help you attract quality clients while maintaining competitive pricing.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}





