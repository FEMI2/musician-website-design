import { Instagram, Twitter, Facebook, Youtube, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, url: 'https://instagram.com/persontee_official', label: 'Instagram' },
    { icon: Twitter, url: 'https://twitter.com/persontee_music', label: 'Twitter' },
    { icon: Facebook, url: 'https://facebook.com/personteemusic', label: 'Facebook' },
    { icon: Youtube, url: 'https://youtube.com/@PersonteeMusic', label: 'YouTube' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl text-white mb-4 uppercase tracking-wider font-bold">Persontee</h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Afrobeat recording and performing artist blending traditional Nigerian styles 
              with modern global influences from Amsterdam.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection('home')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('tours')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Tours
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('thankyou')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Thank You
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-2">
              <a 
                href="mailto:Persontee@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Persontee@gmail.com</span>
              </a>
              <p className="text-gray-400 text-sm">Amsterdam, Netherlands</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Persontee. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm uppercase tracking-wider">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm uppercase tracking-wider">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}