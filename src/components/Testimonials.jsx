import React from 'react';

const testimonialsData = [
  {
    quote: "AgriWelfare's training programs transformed my farm. My crop yield has increased by 40%, and I'm using sustainable methods that are better for the environment and my bottom line.",
    author: 'Aarav Patel',
    location: 'Gujarat, India',
    image: 'https://source.unsplash.com/100x100/?portrait,indian,farmer,male',
  },
  {
    quote: "The financial support I received was a game-changer. It allowed me to invest in modern irrigation technology, saving water and securing my family's future.",
    author: 'Priya Singh',
    location: 'Punjab, India',
    image: 'https://source.unsplash.com/100x100/?portrait,indian,farmer,female',
  },
  {
    quote: "Connecting with other farmers and experts through their network has been invaluable. We share knowledge, support each other, and grow together as a community.",
    author: 'Rohan Kumar',
    location: 'Maharashtra, India',
    image: 'https://source.unsplash.com/100x100/?portrait,indian,farmer,person',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-emerald-600 tracking-wider uppercase">Success Stories</h2>
          <p className="mt-2 text-3xl font-black text-gray-900 sm:text-4xl lg:text-5xl tracking-tight">
            Voices from the Field
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Hear directly from the farmers we've had the privilege to support.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="backdrop-blur-xl bg-gray-50/80 rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col">
              <div className="flex-grow">
                <p className="text-gray-700 text-lg leading-relaxed">"{testimonial.quote}"</p>
              </div>
              <div className="mt-8 flex items-center">
                <img className="h-14 w-14 rounded-full object-cover" src={testimonial.image} alt={testimonial.author} loading="lazy" />
                <div className="ml-4">
                  <p className="text-base font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;