import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TemplateSelection from './pages/TemplateSelection';
import PortfolioForm from './pages/PortfolioForm';
import PortfolioView from './pages/PortfolioView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<TemplateSelection />} />
        <Route path="/create/form" element={<PortfolioForm />} />
        <Route path="/portfolio/:id" element={<PortfolioView />} />
      </Routes>
    </Router>
  );
}

export default App;
