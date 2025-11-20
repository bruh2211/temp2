import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#EFF3EF] border-b border-[#436F6C]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="text-[#1F3A37] tracking-[0.2em]">
            LUXE
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12 lg:gap-16">
            <a href="#services" className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300">
              Services
            </a>
            <a href="#about" className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300">
              About
            </a>
            <a href="#portfolio" className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300">
              Work
            </a>
            <a href="#contact" className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#1F3A37]"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-[#1F3A37] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#1F3A37] transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#1F3A37] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96 pb-8' : 'max-h-0'}`}>
          <div className="flex flex-col gap-6 pt-4">
            <a 
              href="#services" 
              className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a 
              href="#about" 
              className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a 
              href="#portfolio" 
              className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Work
            </a>
            <a 
              href="#contact" 
              className="text-[#1F3A37] hover:text-[#3A6F7D] transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
