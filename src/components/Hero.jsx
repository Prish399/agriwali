import React from 'react';

const Hero = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="hero" className="relative bg-gray-800 text-white overflow-hidden min-h-[85vh] md:min-h-screen flex items-center">
            <div className="absolute inset-0">
                <img
                    src="https://source.unsplash.com/1920x1080/?agriculture,farm,field"
                    alt="Lush green farm field"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 animate-fade-in">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white drop-shadow-2xl">
                    <span className="block">Cultivating Prosperity,</span>
                    <span className="block bg-gradient-to-r from-emerald-300 to-green-400 bg-clip-text text-transparent">Empowering Farmers.</span>
                </h1>
                <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-200 drop-shadow-lg">
                    We are dedicated to fostering a sustainable agricultural future by providing farmers with the resources, knowledge, and support they need to thrive.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={() => scrollToSection('features')}
                        className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_25px_rgba(45,212,191,0.5)] hover:shadow-[0_0_40px_rgba(45,212,191,0.8)] hover:scale-105 transform transition-all duration-300 active:scale-95"
                    >
                        Explore Our Programs
                    </button>
                    <button
                        onClick={() => scrollToSection('about')}
                        className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transform transition-all duration-300 active:scale-95"
                    >
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;