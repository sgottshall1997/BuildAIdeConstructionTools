'use client'

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import test1 from '@/assets/image/test1.png';
import test2 from '@/assets/image/test2.png';
import test3 from '@/assets/image/test3.png';

interface Testimonial {
    id: number;
    name: string;
    role: string;
    image: string;
    content: string;
}

interface TestimonialsProps {
    testimonials?: Testimonial[];
    autoPlay?: boolean;
    autoPlayInterval?: number;
    showNavigation?: boolean;
    showDots?: boolean;
    title?: string;
    subtitle?: string;
}

const Testimonials: React.FC<TestimonialsProps> = ({
    testimonials,
    autoPlay = true,
    autoPlayInterval = 5000,
    showNavigation = false,
    showDots = true,
}) => {
    const defaultTestimonials: Testimonial[] = [
        {
            id: 1,
            name: 'John Doe',
            role: 'Customer',
            image: test1,
            content: 'Ut ut eros risus, in luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus. In luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus eget ultrices purus. Sed mauris a nisl.'
        },
        {
            id: 2,
            name: 'Arita Benson',
            role: 'Customer',
            image: test2,
            content: 'Ut ut eros risus, in luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus. In luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus eget ultrices purus. Sed mauris a nisl.'
        },
        {
            id: 3,
            name: 'Adward Gilbert',
            role: 'Customer',
            image: test3,
            content: 'Ut ut eros risus, in luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus. In luctus fringilla augue, eget ultrices purus. Sed mauris a nisl ut ut eros risus eget ultrices purus. Sed mauris a nisl.'
        },
        {
            id: 4,
            name: 'Sarah Johnson',
            role: 'Customer',
            image: test2,
            content: 'Amazing service and support! The team went above and beyond to ensure our project was completed on time and within budget. Highly recommend their services to anyone looking for quality work.'
        },
        {
            id: 5,
            name: 'Michael Chen',
            role: 'Customer',
            image: test1,
            content: 'Professional, reliable, and efficient. They transformed our vision into reality with exceptional attention to detail. The entire process was smooth and stress-free.'
        }
    ];

    const data = testimonials || defaultTestimonials;
    const dataLength = data.length;
    const dataRef = useRef(data);
    dataRef.current = data;
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const [visibleTestimonials, setVisibleTestimonials] = useState<Testimonial[]>([]);

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % dataLength);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [isAutoPlaying, autoPlayInterval, dataLength]);

    // Navigation functions
    const goToSlide = useCallback((index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(autoPlay), 3000);
    }, [autoPlay]);

    const goToPrevious = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + dataLength) % dataLength);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(autoPlay), 3000);
    }, [dataLength, autoPlay]);

    const goToNext = useCallback(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % dataLength);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(autoPlay), 3000);
    }, [dataLength, autoPlay]);

    // Touch handlers for swipe functionality
    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;

        if (isLeftSwipe) {
            goToNext();
        } else if (isRightSwipe) {
            goToPrevious();
        }
    };

    // Update visible testimonials when currentIndex changes
    useEffect(() => {
        const updateTestimonials = () => {
            const currentData = dataRef.current;
            if (typeof window === 'undefined') {
                setVisibleTestimonials(currentData.slice(0, 3));
                return;
            }
            
            const visibleCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
            const testimonialsArray = [];

            for (let i = 0; i < visibleCount; i++) {
                const index = (currentIndex + i) % currentData.length;
                testimonialsArray.push(currentData[index]);
            }
            
            setVisibleTestimonials(testimonialsArray);
        };

        updateTestimonials();
    }, [currentIndex]);

    // Handle window resize events separately, without dependent state
    useEffect(() => {
        const handleResize = () => {
            const currentData = dataRef.current;
            if (typeof window === 'undefined') return;
            
            const visibleCount = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
            const testimonialsArray = [];

            for (let i = 0; i < visibleCount; i++) {
                const index = (currentIndex + i) % currentData.length;
                testimonialsArray.push(currentData[index]);
            }
            
            setVisibleTestimonials(testimonialsArray);
        };

        if (typeof window !== 'undefined') {
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, [currentIndex]);

    return (
        <section className="padding-container mx-auto">

            {/* Testimonials Container */}
            <div className="relative">
                {/* Testimonials Grid */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    {visibleTestimonials.map((testimonial, index) => (
                        <div
                            key={`${testimonial.id}-${currentIndex}-${index}`}
                            className="bg-white rounded-2xl cursor-pointer relative p-8 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                        >
                            {/* Profile Image */}
                            <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                                <div className="relative">
                                    <img
                                        src={testimonial.image || "/placeholder.svg"}
                                        alt={`${testimonial.name} profile`}
                                        className="w-36 h-36 rounded-full object-cover border-4 border-gray-100"
                                    />
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="text-center mt-[38px] mb-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                    {testimonial.name}
                                </h3>
                                <p className="text-dimGray text-sm font-medium">
                                    {testimonial.role}
                                </p>
                            </div>

                            {/* Testimonial Content */}
                            <p className="text-dimGray text-center leading-relaxed text-sm">
                                {testimonial.content}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Dots Navigation */}
                {showDots && (
                    <div className="flex justify-center mt-12 gap-2">
                        {data.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentIndex
                                    ? 'bg-royalBlue scale-125'
                                    : 'bg-white'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Testimonials;
