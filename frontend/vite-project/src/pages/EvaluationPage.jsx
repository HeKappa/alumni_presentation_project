import React from 'react';

const EvaluationPage = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Evaluation</h1>
            <form>
                {/* Example form fields */}
                <div className="mb-4">
                    <label className="block">Question 1</label>
                    <input type="text" className="mt-1 block w-full" />
                </div>
                <div className="mb-4">
                    <label className="block">Question 2</label>
                    <select className="mt-1 block w-full">
                        <option>Option 1</option>
                        <option>Option 2</option>
                    </select>
                </div>
                {/* Add more form elements as needed */}
                <button type="submit" className="mt-4 p-2 bg-blue-500 text-white rounded hover:bg-blue-700">
                    Submit Evaluation
                </button>
            </form>
        </div>
    );
};

export default EvaluationPage;