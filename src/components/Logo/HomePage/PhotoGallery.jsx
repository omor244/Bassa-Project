// import React, { useState, useEffect } from 'react';
import { galleryImages } from '@/Data/DataForHome';
import { ChevronUp } from 'lucide-react';
import { Link } from 'react-router';



export default function PhotoGallery() {
    // const [showTopBtn, setShowTopBtn] = useState(false);

    // Handle "Back to Top" visibility
    // useEffect(() => {
    //     const handleScroll = () => {
    //         setShowTopBtn(window.scrollY > 400);
    //     };
    //     window.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, []);

    // const goToTop = () => {
    //     window.scrollTo({ top: 0, behavior: "smooth" });
    // };

    return (
        <section className="py-16 bg-white relative">
            <div className="container mx-auto px-4">

                {/* Title Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-2">
                        Photo Gallery
                    </h2>
                    <div className="h-1 w-16 bg-[#26bba4] mx-auto" />
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
                    {galleryImages.map((image) => (
                        <div
                            key={image.id}
                            className="relative aspect-video overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={image.src}
                                alt="Gallery content"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Subtle hover overlay */}
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Link to={image.src} target='_blank' className="text-white text-sm font-medium border border-white px-4 py-2 rounded-full">
                                    View Large
                                </Link>
                            </div>
                        </div>
                    ))}

                </div>
           
                <section className="py-4 bg-slate-50">
                   

                        {/* Section Header */}
                        {/* <div className="text-center mb-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                                Our Community in Action
                            </h2>
                            <div className="h-1.5 w-20 bg-[#26bba4] mx-auto rounded-full" />
                        </div> */}

                        {/* Video Container */}
                 
                           

                            <div className=" bg-black h-[80vh] rounded-xl overflow-hidden shadow-2xl border border-slate-200">
                                <video
                                    className="w-full h-full aspect-video object-cover"
                                    src="https://bassa.net.au/wp-content/uploads/2021/11/VideoBASSA.mp4"
                                    autoPlay
                                    muted
                                    loop
                                    controls
                                    controlsList="nodownload"
                                    poster="https://bassa.net.au/wp-content/uploads/2021/11/s2-1.jpg" // Optional: adds a thumbnail before load
                                >
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                      

                     
                  
                </section>
            </div>

            {/* Floating Back to Top Button */}
            {/* {showTopBtn && (
                <button
                    onClick={goToTop}
                    className="fixed bottom-8 right-8 z-50 bg-[#1e293b] hover:bg-[#26bba4] text-white p-3 rounded shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                    aria-label="Back to top"
                >
                    <ChevronUp size={24} />
                </button> */}
            {/* )} */}
        </section>
    );
}