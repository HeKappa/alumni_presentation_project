import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import listpreview from './previews/list-preview.png'; // Adjust the path to where your logo is stored
import cardpreview from './previews/card-preview.png'; // Adjust the path to where your logo is stored
import blogpreview from './previews/blog-preview.png'; // Adjust the path to where your logo is stored
import videopreview from './previews/video-preview.png'; // Adjust the path to where your logo is stored

const representations = [
    { id: 1, name: 'List Representation', route: '/list', previewImageUrl: listpreview },
    { id: 2, name: 'Card Representation', route: '/card', previewImageUrl: cardpreview },
    { id: 3, name: 'Blog Representation', route: '/blog', previewImageUrl: blogpreview },
    { id: 4, name: 'Video Representation', route: '/video', previewImageUrl: videopreview }
];

const InitialRepresentations = () => {// At the top of your component
    const [tooltipVisible, setTooltipVisible] = useState(false);
    const [currentTooltipImage, setCurrentTooltipImage] = useState('');
    const navigate = useNavigate();
    // Ensure visited is always an array of numbers for consistent comparison.
    const [visited, setVisited] = useState(() => JSON.parse(sessionStorage.getItem('visitedPages') || '[]'));
    const [randomRepresentations, setRandomRepresentations] = useState([]);

     // Determine if all representations have been visited
     const allVisited = representations.every(rep => visited.includes(rep.name));

    useEffect(() => {
        // Shuffling the representations array
        const shuffledRepresentations = [...representations].sort(() => Math.random() - 0.5);
        setRandomRepresentations(shuffledRepresentations);
    }, []);

    const handleSelection = (route, name) => {
        if (!visited.includes(name)) {
            const updatedVisited = [...visited, name];
            sessionStorage.setItem('visitedPages', JSON.stringify(updatedVisited));
            setVisited(updatedVisited);
            navigate(route);
        }
    };

    const goToEvaluation = () => navigate('/evaluation');

    return (
        <div className="container mx-auto p-4 relative  ">
            <h1 className="text-2xl font-bold mb-4 align-center">Initial Representations</h1>
            <div className="grid grid-cols-2 gap-4 flex justify-center items-center">
            {randomRepresentations.map(rep => (
                <div key={rep.id} className="relative group">
                    <button
                        onMouseEnter={() => {
                            setTooltipVisible(true);
                            setCurrentTooltipImage(rep.previewImageUrl);}
                        }
                        onMouseLeave={() => {
                            setTooltipVisible(false);
                        }}
                        disabled={visited.includes(rep.name)}
                        className={`text-red bg-gray-500 w-60 z-10 relative border p-4 cursor-pointer hover:border-blue-500 ${visited.includes(rep.name) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => handleSelection(rep.route, rep.name)}
                        title={`Go to ${rep.name}`}>
                        {rep.name}
                    </button>
                    {tooltipVisible && currentTooltipImage === rep.previewImageUrl && (
                        <div className="absolute -mt-20 ml-20 p-2 bg-white border border-gray-300 shadow-lg z-20">
                            <img src={rep.previewImageUrl} alt="Preview" style={{ width: '100px', height: 'auto',filter: 'blur(5px)' }} />
                        </div>
                    )}
                    </div>
            ))}
            {allVisited && (
                <div className="mt-4 flex justify-center">
                    <button
                        className="p-2 bg-blue-500 text-white rounded hover:bg-blue-700"
                        onClick={goToEvaluation}
                    >
                        Go to Evaluation
                    </button>
                </div>
            )}
            </div>
        </div>
    );
};

export default InitialRepresentations;