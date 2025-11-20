import { ImageWithFallback } from './figma/ImageWithFallback';

export function Portfolio() {
  const projects = [
    {
      title: "Aether Collection",
      category: "Brand Identity",
      image: "minimal luxury design"
    },
    {
      title: "Nordic Essence",
      category: "Digital Experience",
      image: "modern architecture interior"
    },
    {
      title: "Velvet Studios",
      category: "Creative Direction",
      image: "elegant minimalist space"
    },
    {
      title: "Celestial",
      category: "Art Direction",
      image: "contemporary design aesthetic"
    }
  ];

  return (
    <section id="portfolio" className="py-20 md:py-40 bg-[#EFF3EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 md:mb-24">
          <h2 className="text-[#1F3A37]">Selected Work</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="mb-6 md:mb-8 overflow-hidden bg-[#D8CBB3] aspect-[4/3]">
                <ImageWithFallback
                  src={`https://source.unsplash.com/1200x900/?${encodeURIComponent(project.image)}`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-[#3A6F7D] mb-3">{project.category}</div>
              <h3 className="text-[#1F3A37]">{project.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
