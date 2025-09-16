import { ImageWithFallback } from './figma/ImageWithFallback';
import heroImage from 'figma:asset/2d77faf447ba5b76969ca0ace4b8e82415ec7126.png';

export function Hero() {
  return (
    <section id="home" className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src={heroImage}
          alt="Persontee - Electronic Press Kit"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6">
        <div className="max-w-4xl mx-auto">
          {/* This content is already in the image, so we'll keep it minimal */}
          <div className="mb-8">
            <p className="text-white/80 text-lg tracking-wider">Welcome to</p>
          </div>
          
          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-black hover:bg-gray-200 transition-colors text-sm uppercase tracking-wider font-medium"
            >
              Learn More
            </button>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border border-white text-white hover:bg-white hover:text-black transition-colors text-sm uppercase tracking-wider font-medium"
            >
              View Projects
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60">
        <div className="animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}