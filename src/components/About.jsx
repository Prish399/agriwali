import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 lg:items-center">
          <div className="relative">
            <h2 className="text-base font-semibold text-emerald-600 tracking-wider uppercase">Our Mission</h2>
            <p className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl lg:text-5xl tracking-tight">
              Sowing Seeds for a Better Future
            </p>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              AgriWelfare was founded on the belief that a thriving agricultural sector is the backbone of a healthy nation. Our mission is to empower every farmer with the tools, knowledge, and support necessary to not only succeed but to become a steward of the land for future generations.
            </p>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              We focus on a holistic approach that combines economic viability with environmental sustainability. By promoting innovative farming techniques and ensuring fair market access, we help create a resilient and prosperous farming community.
            </p>
          </div>
          <div className="mt-12 lg:mt-0" aria-hidden="true">
            <div className="relative">
                <img
                    className="relative mx-auto rounded-3xl shadow-2xl w-full"
                    src="https://picsum.photos/id/1015/800/600"
                    alt="Mountain landscape representing growth and stability"
                    loading="lazy"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;