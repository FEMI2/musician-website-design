import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl text-white font-bold tracking-wider">PERSONTEE</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('tours')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Tours
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection('thankyou')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Thank You
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-white hover:text-gray-300 transition-colors text-sm uppercase tracking-wider"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-6 pb-6 border-t border-white/10 pt-6">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('tours')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Tours
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('thankyou')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Thank You
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-gray-300 transition-colors text-left text-sm uppercase tracking-wider"
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}