import React from 'react';
import { useNavigate } from 'react-router-dom';

const AlumniCard = ({ alumni }) => {
    const fullName = `${alumni.firstName} ${alumni.lastName}`;

    const navigate = useNavigate();

    const handleAlumniClick = () => {
        navigate('/alumni/' + alumni.id, { state: { alumni } });
    };

    return (
        <div className="w-100 h-100 rounded overflow-hidden shadow-lg bg-white" onClick={handleAlumniClick}>
            
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-2">{fullName}</div>
                <ul className="text-gray-700 text-base">
                    <li>Graduated in: <span className="font-semibold">{alumni.graduationYear}</span></li>
                    <li>Institution: <span className="font-semibold">{alumni.educationInstitute}</span></li>
                    <li>Current Job: <span className="font-semibold">{alumni.currentJob}</span></li>
                </ul>
            </div>
        </div>
    );
};

export default AlumniCard;