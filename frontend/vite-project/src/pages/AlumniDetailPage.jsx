import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const AlumniDetailPage = () => {
  const location = useLocation();
  const alumni = location.state.alumni; // Access the passed alumni data
  const navigate = useNavigate();
  
  return (
    <div>
       <button className="btn-next" onClick={() => {
            //updateSequence('card'); // Assuming this function updates the backend and the local state of visited pages
            navigate('/initial-representations'); // Replace '/initial-representations' with the correct path to your initial representations page
        }}> Next 
        </button> 
      <h2>{alumni.fullName}</h2>
      <p>Graduation Year: {alumni.graduationYear}</p>
      <p>Current Job: {alumni.currentJob}</p>
      <p>Institution: {alumni.educationInstitute}</p>
      {/* Display more alumni details as needed */}
    </div>
  );
};

export default AlumniDetailPage;