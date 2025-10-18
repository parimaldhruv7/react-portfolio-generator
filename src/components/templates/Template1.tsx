import { Portfolio } from '../../lib/supabase';
import { Mail, Phone, MapPin, Star, ExternalLink } from 'lucide-react';

interface Template1Props {
  portfolio: Portfolio;
}

export default function Template1({ portfolio }: Template1Props) {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-300 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-48 h-48 rounded-full overflow-hidden bg-white shadow-2xl">
              {portfolio.profile_image ? (
                <img
                  src={portfolio.profile_image}
                  alt={portfolio.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-yellow-600">
                  {portfolio.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-bold text-black mb-2">{portfolio.name}</h1>
              <p className="text-2xl text-gray-800 mb-4">{portfolio.title}</p>
              {portfolio.tagline && (
                <p className="text-lg text-gray-700 mb-6">{portfolio.tagline}</p>
              )}
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                {portfolio.email && (
                  <div className="flex items-center gap-2 text-gray-800">
                    <Mail size={18} />
                    <span>{portfolio.email}</span>
                  </div>
                )}
                {portfolio.phone && (
                  <div className="flex items-center gap-2 text-gray-800">
                    <Phone size={18} />
                    <span>{portfolio.phone}</span>
                  </div>
                )}
                {portfolio.location && (
                  <div className="flex items-center gap-2 text-gray-800">
                    <MapPin size={18} />
                    <span>{portfolio.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {portfolio.bio && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-8">About Me</h2>
            <p className="text-lg text-gray-700 leading-relaxed">{portfolio.bio}</p>
            {portfolio.rating && (
              <div className="flex items-center gap-2 mt-6">
                <span className="text-lg font-semibold">Rating:</span>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className={i < Math.floor(portfolio.rating!) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}
                  />
                ))}
                <span className="text-xl font-bold ml-2">{portfolio.rating}</span>
              </div>
            )}
            <div className="flex gap-8 mt-6">
              {portfolio.experience_years && (
                <div>
                  <p className="text-3xl font-bold text-black">{portfolio.experience_years} years</p>
                  <p className="text-gray-600">Experience</p>
                </div>
              )}
              {portfolio.project_count && (
                <div>
                  <p className="text-3xl font-bold text-black">{portfolio.project_count}</p>
                  <p className="text-gray-600">Projects Completed</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {portfolio.skills && portfolio.skills.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-8">
              My <span className="text-yellow-600">Skills</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              {portfolio.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-yellow-100 text-gray-800 rounded-full font-semibold hover:bg-yellow-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.services && portfolio.services.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-4 text-center">
              My <span className="text-yellow-600">Services</span>
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
              Specialized drone and aerospace training programs tailored for individuals, institutions, and organizations
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {portfolio.services.map((service, index) => (
                <div
                  key={index}
                  className="bg-yellow-400 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-4xl mb-4">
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
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-12 text-center">
              Photo <span className="text-yellow-600">Gallery</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {portfolio.projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {project.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2">{project.title}</h3>
                    <p className="text-gray-600">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {portfolio.testimonials && portfolio.testimonials.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-12 text-center">
              Client <span className="text-yellow-600">Testimonials</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {portfolio.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                  <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold text-black">{testimonial.name}</p>
                    {testimonial.role && (
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(portfolio.blog_title || portfolio.blog_summary) && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-black mb-4">{portfolio.blog_title || 'Blog'}</h2>
            {portfolio.blog_summary && (
              <p className="text-lg text-gray-700">{portfolio.blog_summary}</p>
            )}
          </div>
        </section>
      )}

      <section className="py-16 px-4 bg-yellow-400">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-black mb-4">Get In Touch</h2>
          {portfolio.contact_message && (
            <p className="text-lg text-gray-800 mb-8">{portfolio.contact_message}</p>
          )}
          <div className="flex flex-wrap gap-6 justify-center">
            {portfolio.email && (
              <a
                href={`mailto:${portfolio.email}`}
                className="flex items-center gap-2 bg-black text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
              >
                <Mail size={20} />
                Email Me
              </a>
            )}
            {portfolio.phone && (
              <a
                href={`tel:${portfolio.phone}`}
                className="flex items-center gap-2 bg-black text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
              >
                <Phone size={20} />
                Call Me
              </a>
            )}
          </div>
          {portfolio.socials && portfolio.socials.length > 0 && (
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              {portfolio.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-black hover:text-gray-700 transition-colors"
                >
                  <ExternalLink size={18} />
                  {social.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-black text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">© 2024 {portfolio.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
