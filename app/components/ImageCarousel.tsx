"use client"
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function ImageCarousel() {
    const images = [
        "/bg-image_converted.webp",
        "/iyc_converted.webp"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    // Automatically move to the next slide every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, 3000);

        return () => clearInterval(interval); // Cleanup on component unmount
    }, [images.length]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };
    return (
        <div className="relative w-full overflow-hidden">
            <div
                className="flex transition-transform duration-500 "
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((image, index) => (
                    <div key={index} className="w-full flex-shrink-0">
                        <Image
                            key={index}
                            src={image}
                            alt={`Slide ${index + 1}`}
                            width={1080}
                            height={700}
                            className="w-full h-full object-cover"
                            priority
                            // fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 100vw"
                            // loader={({ src }) => src}
                        />
                    </div>
                ))}
            </div>

            {/* <div className="flex justify-center space-x-3 mt-4 absolute left-[45%] bottom-6">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                            }`}
                    ></button>
                ))}
            </div> */}
        </div>
    )
}
