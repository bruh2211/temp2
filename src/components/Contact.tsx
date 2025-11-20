export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl">
          <h2 className="text-[#1F3A37] mb-12 md:mb-16">Let's work together</h2>
          <form className="space-y-6 md:space-y-8">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <input
                type="text"
                placeholder="Name"
                className="px-0 py-4 md:py-6 bg-transparent text-[#1F3A37] placeholder-[#3A6F7D] border-b-2 border-[#3A6F7D] focus:border-[#1F3A37] outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                className="px-0 py-4 md:py-6 bg-transparent text-[#1F3A37] placeholder-[#3A6F7D] border-b-2 border-[#3A6F7D] focus:border-[#1F3A37] outline-none transition-colors"
              />
            </div>
            <textarea
              placeholder="Tell us about your project"
              rows={6}
              className="w-full px-0 py-4 md:py-6 bg-transparent text-[#1F3A37] placeholder-[#3A6F7D] border-b-2 border-[#3A6F7D] focus:border-[#1F3A37] outline-none transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full md:w-auto px-12 md:px-16 py-5 md:py-6 border-2 border-[#1F3A37] text-[#1F3A37] hover:bg-[#1F3A37] hover:text-[#EFF3EF] transition-colors duration-500"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
