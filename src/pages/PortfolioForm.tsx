import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function PortfolioForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const templateId = location.state?.templateId || 1;
  const editData = location.state?.editData;

  const [activeTab, setActiveTab] = useState('basic');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    template_id: editData?.template_id || templateId,
    name: editData?.name || '',
    title: editData?.title || '',
    tagline: editData?.tagline || '',
    profile_image: editData?.profile_image || '',
    bio: editData?.bio || '',
    email: editData?.email || '',
    phone: editData?.phone || '',
    location: editData?.location || '',
    age: editData?.age || '',
    experience_years: editData?.experience_years || '',
    project_count: editData?.project_count || '',
    rating: editData?.rating || '',
    socials: editData?.socials || [{ platform: '', url: '' }],
    skills: editData?.skills || [''],
    services: editData?.services || [
      {
        title: 'Drone Pilot Training',
        description:
          'Comprehensive RPAS training programs tailored for aspiring drone pilots — ground school, simulator practice and practical flying sessions. DGCA-aligned curriculum and certification support.',
        icon: ''
      },
      {
        title: 'Aerospace Education',
        description:
          'Aviation-focused education covering flight dynamics, stability, aerodynamics, and applied aerospace projects for students and professionals.',
        icon: ''
      },
      {
        title: 'Research & Technical Writing',
        description:
          'Research assistance, technical papers, curriculum development and publication support across propulsion, stability and applied aeronautics topics.',
        icon: ''
      },
      {
        title: 'Workshops & Event Management',
        description:
          'Organising hands-on workshops, seminars and conferences including course delivery, event logistics and speaker coordination.',
        icon: ''
      }
    ],
    projects: editData?.projects || [
      {
        title: 'Autonomous Drone Survey',
        image: 'https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg',
        description:
          'Developed an autonomous flight planning and data-acquisition pipeline for large-area aerial surveys, including image stitching and geotagging.'
      },
      {
        title: 'Wind Tunnel Test Campaign',
        image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg',
        description:
          'Designed and executed wind-tunnel experiments to validate aerodynamic models and refine control surface configurations.'
      },
      {
        title: 'UAV Propulsion Research',
        image: 'https://images.pexels.com/photos/358504/pexels-photo-358504.jpeg',
        description:
          'Published research on propulsion efficiency and control strategies for small UAV platforms, including prototype testing.'
      }
    ],
    testimonials: editData?.testimonials || [
      {
        name: 'Dr. A. K. Sharma',
        quote: 'Outstanding expertise in aerospace training and research — helped our team deliver complex UAV projects on schedule.',
        role: 'Conference Organizer'
      },
      {
        name: 'Priya Rao',
        quote: 'The training program was practical, well-structured and career changing. Highly recommended.',
        role: 'Alumni / Student'
      }
    ],
    blog_title: editData?.blog_title || '',
    blog_summary: editData?.blog_summary || '',
    contact_message: editData?.contact_message || ''
  });

  const tabs = [
    { id: 'basic', label: 'Basic Details' },
    { id: 'hero', label: 'Header & Hero' },
    { id: 'about', label: 'About Section' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'testimonials', label: 'Clients & Testimonials' },
    { id: 'contact', label: 'Contact' },
    { id: 'footer', label: 'Footer' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dataToSubmit = {
        ...formData,
        age: formData.age ? parseInt(formData.age.toString()) : null,
        experience_years: formData.experience_years ? parseInt(formData.experience_years.toString()) : null,
        project_count: formData.project_count ? parseInt(formData.project_count.toString()) : null,
        rating: formData.rating ? parseFloat(formData.rating.toString()) : null,
        socials: formData.socials.filter((s: { platform?: string; url?: string }) => s.platform && s.url),
        skills: formData.skills.filter((s: string) => s.trim()),
        services: formData.services.filter((s: { title?: string; description?: string }) => s.title && s.description),
        projects: formData.projects.filter((p: { title?: string; description?: string }) => p.title && p.description),
        testimonials: formData.testimonials.filter((t: { name?: string; quote?: string }) => t.name && t.quote)
      };

      if (editData?.id) {
        const { error } = await supabase
          .from('portfolios')
          .update(dataToSubmit)
          .eq('id', editData.id);

        if (error) throw error;
        navigate(`/portfolio/${editData.id}`);
      } else {
        const { data, error } = await supabase
          .from('portfolios')
          .insert([dataToSubmit])
          .select()
          .single();

        if (error) throw error;
        navigate(`/portfolio/${data.id}`);
      }
    } catch (error) {
      console.error('Error saving portfolio:', error);
      alert('Error saving portfolio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const updateFormData = (field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value } as any));
  };
  /* eslint-enable @typescript-eslint/no-explicit-any */

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const updateArrayField = (field: string, index: number, subField: string, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as unknown[]).map((item, i) => {
        if (i !== index) return item;

        // If subField is an empty string or not provided, treat the array as a primitive array
        // (e.g., skills: string[]). Replace the item with the provided value.
        if (!subField) {
          return value as any;
        }

        // Otherwise treat the item as an object and update the specified subField.
        return { ...(typeof item === 'object' && item !== null ? (item as any) : {}), [subField]: value };
      })
    } as any));
  };
  /* eslint-enable @typescript-eslint/no-explicit-any */

  const addArrayItem = (field: string, template: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof typeof prev] as unknown[]), template]
    }));
  };

  // Trigger a file selector and update an array field's subField (e.g., projects[index].image)
  const triggerImageUpload = (field: string, index: number, subField: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (!target.files || target.files.length === 0) return;
      const file = target.files[0];
      const url = URL.createObjectURL(file);
      updateArrayField(field, index, subField, url);
    };
    input.click();
  };

  // Clear an image subfield in an array item
  const clearArrayImage = (field: string, index: number, subField: string) => {
    updateArrayField(field, index, subField, '');
  };

  // Trigger a file selector for a single (non-array) image field like profile_image
  const triggerSingleImageUpload = (field: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (!target.files || target.files.length === 0) return;
      const file = target.files[0];
      const url = URL.createObjectURL(file);
      updateFormData(field, url);
    };
    input.click();
  };

  const clearSingleImage = (field: string) => {
    updateFormData(field, '');
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as unknown[]).filter((_, i: number) => i !== index)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-300 p-6">
            <h1 className="text-3xl font-bold text-black">
              {editData ? 'Edit Your Portfolio' : 'Create Your Portfolio'}
            </h1>
            <p className="text-gray-800 mt-2">Template {formData.template_id} Selected</p>
          </div>

          <div className="flex overflow-x-auto border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 whitespace-nowrap font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {activeTab === 'basic' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Basic Company Details</h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateFormData('name', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => updateFormData('age', e.target.value)}
                      placeholder="30"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Rating (0-5)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.rating}
                      onChange={(e) => updateFormData('rating', e.target.value)}
                      placeholder="4.8"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hero' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Header & Hero Section</h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Professional Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => updateFormData('title', e.target.value)}
                    placeholder="Software Engineer"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tagline</label>
                  <input
                    type="text"
                    value={formData.tagline}
                    onChange={(e) => updateFormData('tagline', e.target.value)}
                    placeholder="Building innovative solutions"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Profile Image URL</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="url"
                      value={formData.profile_image}
                      onChange={(e) => updateFormData('profile_image', e.target.value)}
                      placeholder="https://images.pexels.com/..."
                      className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                    <button
                      type="button"
                      onClick={() => triggerSingleImageUpload('profile_image')}
                      className="px-3 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                    >
                      Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => clearSingleImage('profile_image')}
                      className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                  {formData.profile_image && (
                    <img src={formData.profile_image} alt="profile preview" className="mt-2 w-28 h-28 object-cover rounded-full" />
                  )}
                  <p className="text-xs text-gray-500 mt-1">Use Pexels image URL or upload an image</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => updateFormData('location', e.target.value)}
                    placeholder="San Francisco, CA"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Years of Experience</label>
                    <input
                      type="number"
                      value={formData.experience_years}
                      onChange={(e) => updateFormData('experience_years', e.target.value)}
                      placeholder="5"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Projects Completed</label>
                    <input
                      type="number"
                      value={formData.project_count}
                      onChange={(e) => updateFormData('project_count', e.target.value)}
                      placeholder="120"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">About Section</h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => updateFormData('bio', e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Skills</label>
                  {formData.skills.map((skill: string, index: number) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={skill}
                        onChange={(e) => updateArrayField('skills', index, '', e.target.value)}
                        placeholder="e.g., React, Node.js"
                        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayItem('skills', index)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayItem('skills', '')}
                    className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                  >
                    Add Skill
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Social Links</label>
                  {formData.socials.map((social: { platform?: string; url?: string }, index: number) => (
                    <div key={index} className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={social.platform}
                        onChange={(e) => updateArrayField('socials', index, 'platform', e.target.value)}
                        placeholder="Platform (e.g., LinkedIn)"
                        className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                      <input
                        type="url"
                        value={social.url}
                        onChange={(e) => updateArrayField('socials', index, 'url', e.target.value)}
                        placeholder="URL"
                        className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addArrayItem('socials', { platform: '', url: '' })}
                    className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                  >
                    Add Social Link
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Services</h2>
                {formData.services && formData.services.length > 0 ? (
                  formData.services.map((service: { title?: string; description?: string; icon?: string }, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h3 className="font-semibold mb-3">Service {index + 1}</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={service.title}
                            onChange={(e) => updateArrayField('services', index, 'title', e.target.value)}
                            placeholder="Service Title"
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          />
                          <button
                            type="button"
                            onClick={() => triggerImageUpload('services', index, 'icon')}
                            className="px-3 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                          >
                            Upload Icon
                          </button>
                          <button
                            type="button"
                            onClick={() => clearArrayImage('services', index, 'icon')}
                            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                          >
                            Cancel
                          </button>
                        </div>
                        {service.icon && (
                          <img src={service.icon} alt={`service-${index}-icon`} className="w-16 h-16 object-contain mt-2" />
                        )}
                        <textarea
                          value={service.description}
                          onChange={(e) => updateArrayField('services', index, 'description', e.target.value)}
                          placeholder="Service Description"
                          rows={3}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <h3 className="font-semibold mb-3">Demo Service</h3>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={'Sample Service'}
                        disabled
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-100 text-gray-500"
                      />
                      <textarea
                        value={'This is a demo service description. Click "Add Service" to create your own.'}
                        disabled
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-100 text-gray-500"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('services', { title: '', description: '', icon: '' })}
                    className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                  >
                    Add Service
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Portfolio Projects</h2>
                {formData.projects && formData.projects.length > 0 ? (
                  formData.projects.map((project: { title?: string; image?: string; description?: string }, index: number) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h3 className="font-semibold mb-3">Project {index + 1}</h3>
                      <div className="space-y-3">
                        <div className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => updateArrayField('projects', index, 'title', e.target.value)}
                            placeholder="Project Title"
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                          />
                          <button
                            type="button"
                            onClick={() => triggerImageUpload('projects', index, 'image')}
                            className="px-3 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                          >
                            Upload
                          </button>
                          <button
                            type="button"
                            onClick={() => clearArrayImage('projects', index, 'image')}
                            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                          >
                            Cancel
                          </button>
                        </div>
                        {project.image && (
                          <img src={project.image} alt={`project-${index}-preview`} className="w-full h-40 object-cover rounded-md mt-2" />
                        )}
                        <textarea
                          value={project.description}
                          onChange={(e) => updateArrayField('projects', index, 'description', e.target.value)}
                          placeholder="Project Description"
                          rows={3}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <h3 className="font-semibold mb-3">Demo Project</h3>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={'Sample Project'}
                        disabled
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-100 text-gray-500"
                      />
                      <textarea
                        value={'This is a demo project description. Click "Add Project" to create your own.'}
                        disabled
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-100 text-gray-500"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('projects', { title: '', image: '', description: '' })}
                    className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                  >
                    Add Project
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Client Testimonials</h2>
                {formData.testimonials.map((testimonial: { name?: string; quote?: string; role?: string }, index: number) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between mb-3">
                      <h3 className="font-semibold">Testimonial {index + 1}</h3>
                      {formData.testimonials.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayItem('testimonials', index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={testimonial.name}
                        onChange={(e) => updateArrayField('testimonials', index, 'name', e.target.value)}
                        placeholder="Client Name"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                      <input
                        type="text"
                        value={testimonial.role}
                        onChange={(e) => updateArrayField('testimonials', index, 'role', e.target.value)}
                        placeholder="Client Role/Company"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                      <textarea
                        value={testimonial.quote}
                        onChange={(e) => updateArrayField('testimonials', index, 'quote', e.target.value)}
                        placeholder="Testimonial Quote"
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('testimonials', { name: '', quote: '', role: '' })}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                >
                  Add Testimonial
                </button>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Contact Section</h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Message</label>
                  <textarea
                    value={formData.contact_message}
                    onChange={(e) => updateFormData('contact_message', e.target.value)}
                    placeholder="Get in touch with me..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blog Title (Optional)</label>
                  <input
                    type="text"
                    value={formData.blog_title}
                    onChange={(e) => updateFormData('blog_title', e.target.value)}
                    placeholder="My Blog"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blog Summary (Optional)</label>
                  <textarea
                    value={formData.blog_summary}
                    onChange={(e) => updateFormData('blog_summary', e.target.value)}
                    placeholder="Brief description of your blog..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'footer' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-black mb-6">Footer Information</h2>
                <p className="text-gray-600">
                  Footer will automatically include your contact information and social links.
                  Review your details in other tabs to ensure everything is correct.
                </p>
              </div>
            )}

            <div className="flex gap-4 mt-8 pt-8 border-t">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:border-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Saving...' : editData ? 'Update Portfolio' : 'Create Portfolio'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
