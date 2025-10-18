import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase, Portfolio } from '../lib/supabase';
import Template1 from '../components/templates/Template1';
import Template2 from '../components/templates/Template2';
import { ArrowLeft, Edit } from 'lucide-react';

export default function PortfolioView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchPortfolio();
    }
  }, [id]);

  const fetchPortfolio = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      if (!data) {
        navigate('/');
        return;
      }
      setPortfolio(data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate('/create/form', { state: { editData: portfolio } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-600"></div>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-black mb-4">Portfolio not found</h1>
          <Link to="/" className="text-yellow-600 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="fixed top-4 left-4 z-50 flex gap-2">
        <button
          onClick={() => navigate('/')}
          className="bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-900 transition-colors"
          title="Back to Home"
        >
          <ArrowLeft size={24} />
        </button>
        <button
          onClick={handleEdit}
          className="bg-yellow-600 text-white p-3 rounded-full shadow-lg hover:bg-yellow-700 transition-colors"
          title="Edit Portfolio"
        >
          <Edit size={24} />
        </button>
      </div>

      {portfolio.template_id === 1 ? (
        <Template1 portfolio={portfolio} />
      ) : (
        <Template2 portfolio={portfolio} />
      )}
    </div>
  );
}
