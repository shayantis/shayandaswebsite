import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogPost from './pages/BlogPost';

export default function App() {
  return (
    <div className="noise-bg">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/writings" element={<BlogList />} />
        <Route path="/writings/:id" element={<BlogPost />} />
      </Routes>
      <Footer />
    </div>
  );
}
