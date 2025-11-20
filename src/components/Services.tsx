export function Services() {
  const services = [
    {
      title: "Creative Direction",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
    },
    {
      title: "Brand Strategy",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat."
    },
    {
      title: "Digital Experience",
      description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa."
    }
  ];

  return (
    <section id="services" className="py-20 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 md:gap-20">
          {services.map((service, index) => (
            <div key={index}>
              <h3 className="text-[#1F3A37] mb-6 md:mb-8">
                {service.title}
              </h3>
              <p className="text-[#436F6C]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
