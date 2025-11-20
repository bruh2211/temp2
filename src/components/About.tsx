export function About() {
  return (
    <section id="about" className="py-20 md:py-40 bg-[#EFF3EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-32">
          <div>
            <h2 className="text-[#1F3A37] mb-8 md:mb-12">About Our Studio</h2>
            <div className="space-y-6 md:space-y-8 text-[#436F6C]">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>
          </div>
          <div className="space-y-12 md:space-y-16 md:pt-20">
            <div>
              <div className="text-[#1F3A37] mb-3">150+</div>
              <div className="text-[#3A6F7D]">Projects Completed</div>
            </div>
            <div>
              <div className="text-[#1F3A37] mb-3">12 Years</div>
              <div className="text-[#3A6F7D]">Industry Experience</div>
            </div>
            <div>
              <div className="text-[#1F3A37] mb-3">45+</div>
              <div className="text-[#3A6F7D]">Global Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
