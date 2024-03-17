import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import TermsAcceptance from './pages/TermsAcceptance';
import DataDeclaration from './pages/DataDeclaration';
import InitialRepresentations from './pages/InitialRepresentations';
import ListRepresentation from './pages/ListRepresentation';
import CardRepresentation from './pages/CardRepresentation';
import BlogRepresentation from './pages/BlogRepresentation';
import VideoRepresentation from './pages/VideoRepresentation';
import EvaluationPage from './pages/EvaluationPage';
import AlumniDetailPage from './pages/AlumniDetailPage';
import './index.css';
import Header from './pages/Header'; // Import the Header component
import 'normalize.css';

// Custom hook to clear sessionStorage when navigating to the root URL
const UseClearSessionStorage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/') {
      sessionStorage.removeItem('visitedPages');
    }
  }, [location.pathname]);

  return null;
};


const App = () => {
  const [pageSequence, setPageSequence] = useState([]);

  const updateSequence = (pageName) => {
    setPageSequence(prev => [...prev, pageName]);
  };
  
  return (
    <Router>
      <UseClearSessionStorage /> {/* Invoke the custom hook */}
      <div>
        <Header /> {/* This includes the header on every page */}
        <hr style={{ border: '10px solid #8B0000',marign:0, width: '100vw'}} />
      </div>
      <div className="flex justify-center items-center h-screen">
      <Routes>
        <Route path="/" element={<TermsAcceptance />} />
        <Route path="/data-declaration" element={<DataDeclaration pageSequence={pageSequence}/>} />
        <Route path="/initial-representations" element={<InitialRepresentations />} />
        <Route path="/list" element={<ListRepresentation updateSequence={updateSequence}/>} />
        <Route path="/card" element={<CardRepresentation updateSequence={updateSequence}/>} />
        <Route path="/blog" element={<BlogRepresentation updateSequence={updateSequence}/>} />
        <Route path="/video" element={<VideoRepresentation updateSequence={updateSequence}/>} />
        <Route path="/evaluation" element={<EvaluationPage updateSequence={updateSequence}/>} />
        <Route path="/alumni/:id" element={<AlumniDetailPage />} />
        {/* Redirect to the first page if an unknown route is accessed */}
        <Route path="*" element={<TermsAcceptance />} />
      </Routes>
      </div>
    </Router>
  );
};

export default App;