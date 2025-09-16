import { ImageWithFallback } from './figma/ImageWithFallback';
import aboutImage from 'figma:asset/bff5936132814f27e6a0988f1510b7e4563f8755.png';

export function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* About Image */}
          <div className="relative">
            <ImageWithFallback 
              src={aboutImage}
              alt="About Persontee"
              className="w-full h-auto"
            />
          </div>
          
          {/* Additional Content */}
          <div className="mt-16 text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl text-white mb-6 uppercase tracking-wider">The Journey</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                From the vibrant streets of Osun State to the cosmopolitan heart of Amsterdam, 
                Persontee's musical journey represents a bridge between cultures, sounds, and stories. 
                His work transcends geographical boundaries, creating a universal language through rhythm and melody.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-3xl text-white mb-2">🎵</div>
                  <h4 className="text-white text-lg mb-2 uppercase tracking-wider">Afrobeat</h4>
                  <p className="text-gray-400 text-sm">Traditional Nigerian rhythms</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl text-white mb-2">🌍</div>
                  <h4 className="text-white text-lg mb-2 uppercase tracking-wider">Global</h4>
                  <p className="text-gray-400 text-sm">International influences</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl text-white mb-2">🎤</div>
                  <h4 className="text-white text-lg mb-2 uppercase tracking-wider">Original</h4>
                  <p className="text-gray-400 text-sm">Unique sound fusion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}