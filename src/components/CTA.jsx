import React from 'react';

const CTA = () => {
    return (
        <section id="contact" className="bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800">
            <div className="max-w-4xl mx-auto text-center py-20 md:py-32 px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    Join Our Mission for a Greener Tomorrow
                </h2>
                <p className="mt-4 text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto">
                    Whether you're a farmer seeking support, a volunteer willing to help, or a partner looking to collaborate, we invite you to connect with us.
                </p>
                <div className="mt-8">
                    <a
                        href="mailto:contact@agriwelfare.org"
                        className="inline-block bg-white text-emerald-700 px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:bg-emerald-50 hover:scale-105 transform transition-all duration-300 active:scale-95"
                    >
                        Contact Us Today
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTA;