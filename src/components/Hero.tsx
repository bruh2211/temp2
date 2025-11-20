export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#1F3A37] pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 md:py-24">
        <div className="max-w-4xl">
          <div className="mb-6 md:mb-8 text-[#3A6F7D] tracking-[0.3em] uppercase">Welcome</div>
          <h1 className="mb-8 md:mb-12 text-[#EFF3EF]">
            We craft experiences that resonate
          </h1>
          <p className="mb-12 md:mb-16 text-[#EFF3EF]/80 max-w-2xl">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <a href="#contact" className="inline-block px-12 md:px-16 py-5 md:py-6 bg-[#D8CBB3] text-[#1F3A37] hover:bg-[#EFF3EF] transition-all duration-500 tracking-wide">
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
}
