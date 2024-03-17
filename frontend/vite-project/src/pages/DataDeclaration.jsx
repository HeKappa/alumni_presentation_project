import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const DataDeclaration = () => {
    const navigate = useNavigate();
    const [pageSequence, setPageSequence] = useState([]);
    const [formData, setFormData] = useState({
        uuid: " ",
        participation: '',
        ageGroup: '',
        genderIdentity: '',
        country: '',
        englishProficiency: '',
        firstPage:"",
        secondPage:"",
        thirdPage:"",
        fourthPage:""
    });

    useEffect(() => {
        if (!sessionStorage.getItem('userUUID')) {
            sessionStorage.setItem('userUUID', uuidv4());
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({...prevState,[name]: name === "ageGroup" ? parseInt(value.split("-")[0], 10) : value}));  
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const sessionUUID = sessionStorage.getItem('userUUID');
        if (formData.participation && formData.ageGroup && formData.genderIdentity && formData.country && formData.englishProficiency) {
            try {
                const response = await axios.post('http://localhost:5000/declare-data', { ...formData,uuid: sessionUUID});
    
                console.log('Submission successful', response.data);
                navigate('/initial-representations'); // Update with the correct route
            } catch (error) {
                console.error('Error submitting form', error.response ? error.response.data : error.message);
            }
        } else {
            alert('Please complete all fields.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen ">
            <form className=" bottom-0 mb-4 bg-white shadow-md rounded px-8 pb-8 " onSubmit={handleSubmit}>
                <h1 className="text-xl text-gray-700 font-bold text-center mb-6">Data Declaration</h1>
                <div className="mb-4">
                    <p>Please answer the following questions about yourself.</p>
                </div>
    
                {/* Participation question */}
                <div className="mb-4">
                    <fieldset className="mb-4">
                    <legend className="text-gray-700">Have you ever participated in this or another similar study before?</legend>
                    <label className="text-gray-700 block">
                        <input type="radio" name="participation" value="no" checked={formData.participation === 'no'} onChange={handleChange} />
                        No
                    </label>
                    <label className="text-gray-700 block">
                        <input type="radio" name="participation" value="yes" checked={formData.participation === 'yes'} onChange={handleChange} />
                        Yes
                    </label>
                    </fieldset>
                </div>

                {/* Age Group */}
                <div className="mb-4">
                    <fieldset className="mb-4">
                    <legend className="text-gray-700">How old are you?</legend>
                    {["18-24", "25-34", "35-44", "45-54", "55-64", "65+"].map(ageRange => (
                        <label key={ageRange} className="block text-gray-700">
                            <input
                                type="radio"
                                name="ageGroup"
                                value={ageRange}
                                checked={formData.ageGroup === parseInt(ageRange.split("-")[0], 10)}
                                onChange={handleChange}
                            />
                        {ageRange}
                        </label>
                    ))}
                    </fieldset>
                </div>    

                {/* Gender Identity */}
                <div className="mb-4">
                    <fieldset className="mb-4">
                    <legend className="text-gray-700">What is your gender identity?</legend>
                    {["Female", "Male", "Non-binary / third gender", "Prefer not to say"].map(gender => (
                        <label key={gender} className="block text-gray-700">
                            <input type="radio" name="genderIdentity" value={gender} checked={formData.genderIdentity === gender} onChange={handleChange} />
                            {gender}
                        </label>
                    ))}
                    </fieldset>
                </div>       

                {/* Country Select - Unchanged */}
                <div className="mb-4">
                    <p>Where do you currently live?</p>
                    <select name="country" onChange={handleChange} className="form-select text-black">
                        <option className="text-black" value="">Select a country</option>
                        <option className="text-black" value="Country1">Country1</option>
                        <option className="text-black" value="Country2">Country2</option>
                    </select>
                </div>

                {/* English Proficiency */}
                <div className="mb-4">
                    <fieldset className="mb-4">
                    <legend className="text-gray-700">What is your level of proficiency in English?</legend>
                    {["Beginner", "Elementary", "Intermediate", "Upper-intermediate", "Advanced", "Proficient"].map(level => (
                        <label key={level} className="block text-gray-700">
                            <input type="radio" name="englishProficiency" value={level} checked={formData.englishProficiency === level} onChange={handleChange} />
                            {level}
                        </label>
                    ))}
                    </fieldset>
                </div>
                
                <div className="flex items-center justify-center">         
                    <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 mt-4 rounded hover:bg-blue-700 focus:outline-none">
                        Submit
                    </button>
                </div>   
            </form>
        </div>
    );
};

export default DataDeclaration;