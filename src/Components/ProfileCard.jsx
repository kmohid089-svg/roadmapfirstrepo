function ProfileCard({ student }) {

    const socialLinks = [
        {
            name: "Facebook",
            url: "https://facebook.com"
        },
        {
            name: "Instagram",
            url: "https://instagram.com"
        },
        {
            name: "LinkedIn",
            url: "https://linkedin.com"
        }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center w-80">

            <img
                src={student.Image}
                alt={student.name}
                className="w-28 h-28 rounded-full mx-auto object-cover"
            />

            <h2 className="text-2xl font-bold mt-4 text-gray-800">
                {student.name}
            </h2>

            <p className="text-gray-500 mt-2">
                {student.bio}
            </p>

            <div className="flex justify-center gap-5 mt-5">

                {socialLinks.map((link, index) => (
                    <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 font-medium"
                    >
                        {link.name}
                    </a>
                ))}

            </div>

        </div>
    );
}

export default ProfileCard;