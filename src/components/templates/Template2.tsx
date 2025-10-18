import { Portfolio } from '../../lib/supabase';
import { Mail, Phone, MapPin, Star, ExternalLink } from 'lucide-react';

interface Template2Props {
  portfolio: Portfolio;
}

export default function Template2({ portfolio }: Template2Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-yellow-400 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-black">{portfolio.name}</h1>
            <div className="flex gap-6">
              <a href="#about" className="text-black hover:text-gray-700 font-medium">About</a>
              <a href="#skills" className="text-black hover:text-gray-700 font-medium">Skills</a>
              <a href="#services" className="text-black hover:text-gray-700 font-medium">Services</a>
              <a href="#portfolio" className="text-black hover:text-gray-700 font-medium">Portfolio</a>
              <a href="#contact" className="text-black hover:text-gray-700 font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative bg-gradient-to-r from-yellow-300 to-yellow-200 py-32 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            {portfolio.profile_image && (
              <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={portfolio.profile_image}
                  alt={portfolio.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          <div>
            <div className="bg-red-600 text-white px-4 py-2 rounded-lg inline-block mb-4 font-semibold">
              {portfolio.title}
            </div>
            <h1 className="text-6xl font-bold text-black mb-6">{portfolio.name}</h1>
            {portfolio.tagline && (
              <p className="text-2xl text-gray-800 mb-6">{portfolio.tagline}</p>
            )}
            <div className="space-y-3 mb-8">
              {portfolio.email && (
                <div className="flex items-center gap-3 text-gray-800">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <Mail size={20} className="text-white" />
                  </div>
                  <span className="font-medium">{portfolio.email}</span>
                </div>
              )}
              {portfolio.phone && (
                <div className="flex items-center gap-3 text-gray-800">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-white" />
                  </div>
                  <span className="font-medium">{portfolio.phone}</span>
                </div>
              )}
              {portfolio.location && (
                <div className="flex items-center gap-3 text-gray-800">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <span className="font-medium">{portfolio.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {portfolio.bio && (
        <section id="about" className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-black mb-12">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">{portfolio.bio}</p>
                {portfolio.rating && (
                  <div className="flex items-center gap-2 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={28}
                        className={i < Math.floor(portfolio.rating!) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}
                      />
                    ))}
                    <span className="text-2xl font-bold ml-2">{portfolio.rating}</span>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-6">
                {portfolio.experience_years && (
                  <div className="bg-yellow-100 p-6 rounded-xl">
                    <p className="text-4xl font-bold text-black mb-2">{portfolio.experience_years}</p>
                    <p className="text-gray-700 font-medium">Years Experience</p>
                  </div>
                )}
                {portfolio.project_count && (
                  <div className="bg-yellow-100 p-6 rounded-xl">
                    <p className="text-4xl font-bold text-black mb-2">{portfolio.project_count}</p>
                    <p className="text-gray-700 font-medium">Projects</p>
                  </div>
                )}
                {portfolio.age && (
                  <div className="bg-yellow-100 p-6 rounded-xl">
                    <p className="text-4xl font-bold text-black mb-2">{portfolio.age}</p>
                    <p className="text-gray-700 font-medium">Years Old</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {portfolio.skills && portfolio.skills.length > 0 && (
        <section id="skills" className="py-20 px-4 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-black mb-12">
              My <span className="text-red-600">Skills</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {portfolio.skills.map((skill, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-black">{skill}</h3>
                  </div>
                  <div className="mt-4 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full"
                      style={{ width: `${85 + Math.random() * 15}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.services && portfolio.services.length > 0 && (
        <section id="services" className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-black mb-4 text-center">
              My <span className="text-red-600">Services</span>
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Specialized drone and aerospace training programs tailored for individuals, institutions, and organizations
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {portfolio.services.map((service, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-yellow-400 to-yellow-300 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <div className="text-5xl mb-6">
                    {service.icon || ['🎯', '✈️', '📚'][index] || '⭐'}
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-4">{service.title}</h3>
                  <p className="text-gray-800 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.projects && portfolio.projects.length > 0 && (
        <section id="portfolio" className="py-20 px-4 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-black mb-12 text-center">
              Photo <span className="text-red-600">Gallery</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  {project.image && (
                    <div className="h-64 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-black mb-3">{project.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.testimonials && portfolio.testimonials.length > 0 && (
        <section className="py-20 px-4 bg-black text-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold mb-4 text-center">
              <span className="text-yellow-400">Certifications</span> & Achievements
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {portfolio.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-900 p-6 rounded-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                  {testimonial.role && (
                    <p className="text-gray-500 text-sm mt-2">{testimonial.role}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(portfolio.blog_title || portfolio.blog_summary) && (
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-bold text-black mb-6">{portfolio.blog_title || 'Blog'}</h2>
            {portfolio.blog_summary && (
              <p className="text-xl text-gray-700 leading-relaxed">{portfolio.blog_summary}</p>
            )}
          </div>
        </section>
      )}

      <section id="contact" className="py-20 px-4 bg-gradient-to-r from-yellow-400 to-yellow-300">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-black mb-6">Let's Work Together</h2>
          {portfolio.contact_message && (
            <p className="text-xl text-gray-800 mb-12 max-w-2xl mx-auto">{portfolio.contact_message}</p>
          )}
          <div className="flex flex-wrap gap-6 justify-center mb-12">
            {portfolio.email && (
              <a
                href={`mailto:${portfolio.email}`}
                className="flex items-center gap-3 bg-black text-yellow-400 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg"
              >
                <Mail size={24} />
                Send Email
              </a>
            )}
            {portfolio.phone && (
              <a
                href={`tel:${portfolio.phone}`}
                className="flex items-center gap-3 bg-black text-yellow-400 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg"
              >
                <Phone size={24} />
                Call Now
              </a>
            )}
          </div>
          {portfolio.socials && portfolio.socials.length > 0 && (
            <div className="flex flex-wrap gap-6 justify-center">
              {portfolio.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-black hover:text-gray-700 transition-colors font-medium"
                >
                  <ExternalLink size={20} />
                  {social.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-black text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-2xl font-bold mb-4">{portfolio.name}</p>
          <p className="text-gray-400">© 2024 All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
