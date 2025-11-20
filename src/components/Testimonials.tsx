export function Testimonials() {
  const testimonials = [
    {
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      author: "Alexandra Chen",
      company: "Elevation Co."
    },
    {
      quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      author: "Marcus Sterling",
      company: "Sterling & Associates"
    }
  ];

  return (
    <section className="py-20 md:py-40 bg-[#436F6C]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {testimonials.map((testimonial, index) => (
            <div key={index}>
              <p className="text-[#EFF3EF] mb-8 md:mb-12 leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div>
                <div className="text-[#EFF3EF] mb-2">{testimonial.author}</div>
                <div className="text-[#EFF3EF]/70">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
