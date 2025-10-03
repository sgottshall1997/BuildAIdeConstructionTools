import React from 'react';

interface TestimonialCardProps {
    name: string;
    role: string;
    image: string;
    content: string;
    className?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
    name,
    role,
    image,
    content,
    className = ''
}) => {
    return (
        <div className={`bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 ${className}`}>
            {/* Profile Image */}
            <div className="flex justify-center mb-6">
                <div className="relative">
                    <img
                        src={image || "/placeholder.svg"}
                        alt={`${name} profile`}
                        className="w-20 h-20 rounded-full object-cover border-4 border-gray-100"
                    />
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Customer Info */}
            <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {name}
                </h3>
                <p className="text-gray-500 text-sm font-medium">
                    {role}
                </p>
            </div>

            {/* Testimonial Content */}
            <p className="text-gray-600 text-center leading-relaxed text-sm">
                {content}
            </p>
        </div>
    );
};

export default TestimonialCard;
