import { useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';

export default function TemplateSelection() {
  const navigate = useNavigate();

  const templates = [
    {
      id: 1,
      name: 'Template 1',
      description: 'Modern and clean design with yellow hero section and professional layout',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Yellow Hero Section',
        'Testimonials Carousel',
        'Grid Portfolio',
        'Contact Form'
      ]
    },
    {
      id: 2,
      name: 'Template 2',
      description: 'Split-screen layout with timeline skills and masonry portfolio grid',
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: [
        'Split-screen Layout',
        'Skills Timeline',
        'Timeline Skills',
        'Blog Section'
      ]
    }
  ];

  const handleTemplateSelect = (templateId: number) => {
    navigate('/create/form', { state: { templateId } });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">
            Choose Your <span className="text-red-600">Template</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select a professional template that best represents your style and customize it to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="relative">
                <img
                  src={template.image}
                  alt={template.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full p-2">
                  <Eye size={20} className="text-gray-600" />
                </div>
                <div className="absolute bottom-4 left-4 bg-black text-white px-4 py-2 rounded-lg font-semibold">
                  {template.name}
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-700 mb-4">{template.description}</p>

                <div className="mb-6">
                  <p className="font-semibold text-black mb-3">Key Features:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {template.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleTemplateSelect(template.id)}
                    className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    Customize This Template →
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors flex items-center gap-2">
                    <Eye size={18} />
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
