import React from 'react';
import { useNavigate } from 'react-router-dom';

const AlumniListItem = ({ alumni }) => {
    const fullName = `${alumni.firstName} ${alumni.lastName}`;
    const graduationYear = alumni.graduationYear;
    const jobTitle = alumni.currentJob;
    const educationInstitute = alumni.educationInstitute;

    const navigate = useNavigate();

    const handleAlumniClick = () => {
        navigate('/alumni/' + alumni.id, { state: { alumni } });
    };

    return (
        <div className="w-100 h-100 rounded overflow-hidden shadow-lg bg-white" onClick={handleAlumniClick}>
            <li className="mb-4">
                <ul>
                    <li><span className="font-bold">Name:</span> {fullName}</li>
                    <li><span className="font-bold">Graduated in:</span> {graduationYear}</li>
                    <li><span className="font-bold">Institution:</span> {educationInstitute}</li>
                    <li><span className="font-bold">Current Job:</span> {jobTitle}</li>
                </ul>
            </li>
        </div>
    );
};

export default AlumniListItem;