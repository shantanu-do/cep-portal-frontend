import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Contracts from './pages/Contracts';
import Usage from './pages/Usage';
import Cost from './pages/Cost';
import Weather from './pages/Weather';
import ESG from './pages/ESG';
import PeerReview from './pages/PeerReview';
import Chatbot from './components/common/Chatbot';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="usage" element={<Usage />} />
          <Route path="cost" element={<Cost />} />
          <Route path="weather" element={<Weather />} />
          <Route path="esg" element={<ESG />} />
          <Route path="peer-review" element={<PeerReview />} />
          <Route path="portfolio" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
      <Chatbot />
    </Router>
  );
}

export default App;
