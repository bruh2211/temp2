export function Footer() {
  return (
    <footer className="bg-[#1F3A37] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-20">
          <div className="col-span-2 md:col-span-1">
            <div className="text-[#EFF3EF] tracking-wider mb-6">LUXE</div>
            <p className="text-[#436F6C]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
          <div>
            <div className="text-[#EFF3EF] mb-6">Contact</div>
            <div className="space-y-3 text-[#436F6C]">
              <div>hello@luxe.studio</div>
              <div>+1 (555) 123-4567</div>
            </div>
          </div>
          <div>
            <div className="text-[#EFF3EF] mb-6">Follow</div>
            <div className="space-y-3 text-[#436F6C]">
              <div><a href="#" className="hover:text-[#3A6F7D] transition-colors">Instagram</a></div>
              <div><a href="#" className="hover:text-[#3A6F7D] transition-colors">LinkedIn</a></div>
            </div>
          </div>
          <div>
            <div className="text-[#EFF3EF] mb-6">Location</div>
            <div className="text-[#436F6C]">
              New York, NY
            </div>
          </div>
        </div>
        <div className="pt-8 md:pt-12 border-t border-[#3A6F7D] text-[#436F6C]">
          © 2025 Luxe Studio
        </div>
      </div>
    </footer>
  );
}
