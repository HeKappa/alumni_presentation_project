import React, { useState,useEffect } from 'react';
import AlumniListItem from './AlumniListItem';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const ListRepresentation = ({ updateSequence }) => {
    const [alumniData, setAlumniData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Update the sequence when the component mounts
        const sessionUUID = sessionStorage.getItem('userUUID');
        if (sessionUUID) {
            axios.post('http://localhost:5000/update-sequence', { uuid: sessionUUID, page: 'list' })
                .then(response => console.log('Sequence updated'))
                .catch(error => console.error('Failed to update sequence', error));
        }
    }, []);

    useEffect(() => {
        // Fetch alumni data from the backend
        axios.get('http://localhost:5000/users') // Adjust this URL to your actual API endpoint
            .then(response => {
                setAlumniData(response.data); // Assuming the response contains the alumni data
            })
            .catch(error => console.error('Failed to fetch alumni data', error));
    }, []);

    return (
        
        <div className="container mx-auto p-6">
            <div className="flex justify-center items-center">
            <h1 className="text-3xl font-bold mb-6">List Representation</h1>
            <button className="btn-next" onClick={() => {
                    updateSequence('list'); // Assuming this function updates the backend and the local state of visited pages
                    navigate('/initial-representations'); // Replace '/initial-representations' with the correct path to your initial representations page
                 }}> Next </button>
            
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex justify-center items-center">
                {alumniData.map((alumni,index) => (
                    <AlumniListItem key={index} alumni={alumni} />
                ))}
            </div>



        </div>
    );
};

export default ListRepresentation;