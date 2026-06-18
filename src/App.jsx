import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Instructors from './pages/Instructors';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <>
      <Router>
        <div className="container mt-4">

          <nav className="mb-4 d-flex flex-wrap gap-2">
            <Link to="/" className="btn btn-primary">Home</Link>
            <Link to="/courses" className="btn btn-primary">Courses</Link>
            <Link to="/instructors" className="btn btn-primary">Instructors</Link>
            <Link to="/profile" className="btn btn-primary">Profile</Link>
          </nav>
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/instructors" element={<Instructors />} />
            <Route path="/profile" element={<Profile />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;