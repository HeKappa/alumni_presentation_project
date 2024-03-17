import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TermsAcceptance = () => {
    const [accepted, setAccepted] = useState(false);
    const navigate = useNavigate();

    const handleAcceptance = () => {
        if (accepted) {
            navigate('/data-declaration');
        }
    };

    return (
        <div className="flex justify-center items-center  min-h-screen overflow-hidden">
            <form onSubmit={handleAcceptance} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
                <div className="text-center space-y-4 px-8 pt-6 pb-8 mb-4">
                    <h1 className="text-3xl font-bold mb-4">Terms of Participation</h1>
                    <h2 className="text-2xl font-semibold mb-2">Study Researcher: [researcher name]</h2>
                    <h3 className="text-xl font-semibold mb-2">Institution: [institution]</h3>
                    <p className="text-gray-700 text-left">
                        Thank you for considering participation in this study. The following information will help you understand the purpose of the study, what will be expected of you, and your rights as a participant.
                    </p>
                    <p className="text-gray-700 text-left">
                        The purpose of this study is to understand decision-making processes and how various factors can influence the choices we make. Participants will be asked to:
                            <li>Perform a series of tasks.</li>
                            <li>Follow certain steps to complete the task, if asked.</li>
                        It is important that you follow the given instructions carefully.
                    </p>
                    <p className="text-gray-700 text-left">
                        The study is expected to take approximately 10-15 minutes of your time. There are no risks associated with this study. However, if you feel uncomfortable at any point, you are free to withdraw without any negative consequences. Your responses will be confidential and will be used for research purposes only. All data will be stored securely and will not be linked to any identifying information. Participation in this study is voluntary.
                    </p>
                    <p className="text-gray-700 text-left">
                        If you would like to contact the Researcher in the study to discuss this research, please email <a href="mailto:researcher@example.com" className="text-blue-600 underline">researcher@example.com</a>.
                    </p>
                    <p className="text-gray-700 text-left">
                        By clicking the button below, you acknowledge that your participation in the study is voluntary, you are 18 years of age or older, and that you are aware that you may choose to terminate your participation in the study at any time and for any reason.
                    </p>
                    </div>
                <div className="mt-6 flex justify-center">
                    <label htmlFor="acceptTerms" className="flex items-center">
                        <input
                            type="checkbox"
                            className="form-checkbox h-5 w-5 text-blue-600"
                            id="acceptTerms"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                        />
                        <span className="ml-2 text-gray-700">I accept the terms and conditions.</span>
                    </label>
                </div>
                <div className="flex justify-center mt-6">
                    <button
                        className={`px-4 py-2 rounded text-lg font-medium ${accepted ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                        onClick={handleAcceptance}
                        disabled={!accepted}
                    >
                        Continue
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TermsAcceptance;