import React from 'react';

const AlumniCard = ({ alumni }) => {
    const fullName = `${alumni.firstName} ${alumni.lastName}`;

    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
            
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