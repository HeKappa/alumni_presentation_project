const AlumniVideoItem = ({ alumni }) => {
    
    const fullName = `${alumni.firstName} ${alumni.lastName}`;
    const graduationYear = alumni.graduationYear;
    const jobTitle = alumni.currentJob;
    const educationInstitute = alumni.educationInstitute;

    return (
        <div className="max-w-sm rounded shadow-lg bg-white overflow-auto ">
            <div className="video-wrapper relative overflow-auto">
                <video className="w-full h-full object-cover" controls>
                    <source src={alumni.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold">{fullName}</h3>
                <p>Graduated in: {graduationYear}</p>
                <p>Institution: {educationInstitute}</p>
                <p>Current Job: {jobTitle}</p>
            </div>
        </div>
    );
};

export default AlumniVideoItem;

