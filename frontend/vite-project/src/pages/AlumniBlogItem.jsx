const AlumniBlogItem = ({ alumni }) => {
    const fullName = `${alumni.firstName} ${alumni.lastName}`;
    const graduationYear = alumni.graduationYear;
    const jobTitle = alumni.currentJob;
    const educationInstitute = alumni.educationInstitute;
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eu vestibulum ligula, nec dignissim massa. Etiam tristique urna ante, eget commodo quam vehicula nec. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nullam non quam vel nulla tincidunt maximus non gravida massa. Maecenas auctor nulla condimentum, dictum leo vitae, sagittis odio. Praesent tempor aliquam sem, vitae porta odio. Donec ac massa ac leo cursus facilisis. Aliquam consectetur, ipsum quis tristique volutpat, elit eros fringilla sapien, eget dapibus nisl leo feugiat risus. Aliquam ornare suscipit sem at laoreet. "; // Placeholder text

    return (
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white ">
        <article className="items-center justify-center flex flex-row max-w-4xl mx-auto bg-white rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out mb-8">
            <img className="flex-none w-48 h-auto rounded-l-lg" src={alumni.image || 'https://thispersondoesnotexist.com/'} alt={fullName} />
            <div className="p-6 flex items-center justify-center">
                <h2 className="block mt-2 text-2xl font-semibold text-gray-800 hover:text-gray-600">{fullName}</h2>
                <p className="mt-2 text-sm text-gray-600">{description}</p>
                <div className="mt-4 flex items-center justify-center">
                    <div className="text-teal-600">Graduated in: {graduationYear} from {educationInstitute}</div>
                    <div className="text-teal-600">Current Role: {jobTitle}</div>
                </div>
            </div>
        </article>
        </div>
    );
};

export default AlumniBlogItem;