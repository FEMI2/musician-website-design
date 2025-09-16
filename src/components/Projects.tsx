import { useState } from 'react';
import { Play, Pause, ExternalLink, Crown, Video, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import projectsImage from 'figma:asset/39e3b2e627ed116561458327858748a319cdccb9.png';
import afrosonanceEP from 'figma:asset/2b343b7747cc777cd82f7bdd6ce016681b52e672.png';
import vodooSingle from 'figma:asset/7afbdef1a3f4276b6bf8baca180af7e2ed69db25.png';
import towobadeSingle from 'figma:asset/91f0da242452b1a17f0079c56686a62c8b2ccbb0.png';
import wetinConcernMe from 'figma:asset/1226d634022bbb11cc549720d0a08d6a80688e8d.png';
import myLife from 'figma:asset/c330847ddee3d6b3593060345f0fa47f38489e40.png';
import weekend from 'figma:asset/192f0ffe308aeee36a5b7d9ff736eff6dd2ae5c6.png';

export function Projects() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);

  const handlePlayPause = (trackId: number) => {
    if (currentlyPlaying === trackId) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(trackId);
    }
  };

  const featuredReleases = [
    {
      id: 1,
      title: "Afrosonance EP",
      artist: "Persontee",
      type: "EP",
      year: "2024",
      image: afrosonanceEP,
      description: "Afrosonance is an EP by Persontee, showcasing a unique blend of Afrobeat rhythms and contemporary sounds.",
      tracks: [
        "It could have been worse",
        "Mayonnaise (Dey play)",
        "Navigate", 
        "Confidential",
        "Life Love and Peace",
        "Man go"
      ],
      featured: true
    },
    {
      id: 2,
      title: "Vodoo",
      artist: "Akpa & Persontee",
      type: "Single",
      year: "2024",
      image: vodooSingle,
      description: "A powerful collaboration between Akpa and Persontee, blending their unique styles.",
      tracks: ["Vodoo"],
      featured: false
    },
    {
      id: 3,
      title: "Towobade",
      artist: "Versano x Persontee", 
      type: "Single",
      year: "2024",
      image: towobadeSingle,
      description: "An exciting collaboration between Versano and Persontee showcasing dynamic musical chemistry.",
      tracks: ["Towobade"],
      featured: false
    }
  ];

  const exclusiveVideos = [
    {
      id: 4,
      title: "Wetin Concern Me",
      type: "Music Video",
      year: "2024",
      image: wetinConcernMe,
      description: "An intimate visual narrative exploring personal struggles and resilience through powerful imagery.",
      duration: "3:42",
      views: "125K",
      exclusive: true,
      featured: true
    },
    {
      id: 5,
      title: "My Life",
      type: "Music Video", 
      year: "2024",
      image: myLife,
      description: "A cinematic journey through Persontee's personal story and artistic evolution.",
      duration: "4:15",
      views: "89K",
      exclusive: true,
      featured: false
    },
    {
      id: 6,
      title: "Weekend",
      type: "Music Video",
      year: "2024",
      image: weekend,
      description: "High-energy visuals celebrating life, freedom, and the joy of weekend vibes.",
      duration: "3:28",
      views: "156K",
      exclusive: true,
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Projects Header */}
          <div className="relative mb-16">
            <ImageWithFallback 
              src={projectsImage}
              alt="Projects"
              className="w-full h-auto"
            />
          </div>

          {/* Featured Releases */}
          <div className="mb-20">
            <h3 className="text-4xl text-white mb-12 text-center uppercase tracking-wider">Featured Releases</h3>
            
            {/* Featured EP - Afrosonance */}
            <div className="mb-16">
              <div className="relative rounded-2xl overflow-hidden">
                <ImageWithFallback 
                  src={afrosonanceEP}
                  alt="Afrosonance EP"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex flex-col md:flex-row gap-8 justify-center">
                    <Button 
                      className="bg-white text-black hover:bg-gray-200 uppercase tracking-wider"
                      onClick={() => handlePlayPause(1)}
                    >
                      {currentlyPlaying === 1 ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                      Play EP
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-white text-white hover:bg-white hover:text-black uppercase tracking-wider"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Listen on Spotify
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Collaboration Singles */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Vodoo */}
              <div className="relative group">
                <div className="relative rounded-2xl overflow-hidden">
                  <ImageWithFallback 
                    src={vodooSingle}
                    alt="Vodoo - Akpa & Persontee"
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm uppercase tracking-wider">Collaboration</p>
                        <h4 className="text-white text-lg uppercase tracking-wider">Akpa & Persontee</h4>
                      </div>
                      <Button
                        size="icon"
                        className="bg-white/20 hover:bg-white hover:text-black backdrop-blur-sm"
                        onClick={() => handlePlayPause(2)}
                      >
                        {currentlyPlaying === 2 ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Towobade */}
              <div className="relative group">
                <div className="relative rounded-2xl overflow-hidden">
                  <ImageWithFallback 
                    src={towobadeSingle}
                    alt="Towobade - Versano x Persontee"
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-300 text-sm uppercase tracking-wider">Collaboration</p>
                        <h4 className="text-white text-lg uppercase tracking-wider">Versano x Persontee</h4>
                      </div>
                      <Button
                        size="icon"
                        className="bg-white/20 hover:bg-white hover:text-black backdrop-blur-sm"
                        onClick={() => handlePlayPause(3)}
                      >
                        {currentlyPlaying === 3 ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Exclusive Music Videos */}
          <div>
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Crown className="h-6 w-6 text-yellow-400" />
                <h3 className="text-4xl text-white uppercase tracking-wider">Exclusive Videos</h3>
                <Crown className="h-6 w-6 text-yellow-400" />
              </div>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Premium visual content showcasing Persontee's artistic vision and storytelling mastery
              </p>
            </div>

            {/* Featured Video - Wetin Concern Me */}
            <div className="mb-12">
              <div className="relative group rounded-2xl overflow-hidden">
                <ImageWithFallback 
                  src={wetinConcernMe}
                  alt="Wetin Concern Me - Music Video"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Exclusive Badge */}
                <div className="absolute top-6 left-6">
                  <Badge className="bg-yellow-500 text-black font-bold uppercase tracking-wider">
                    <Crown className="h-3 w-3 mr-1" />
                    Exclusive
                  </Badge>
                </div>

                {/* Video Stats */}
                <div className="absolute top-6 right-6 flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-white/80">
                    <Eye className="h-4 w-4" />
                    <span className="text-sm">125K</span>
                  </div>
                  <div className="text-white/80 text-sm">3:42</div>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="icon"
                    className="w-20 h-20 rounded-full bg-white/90 hover:bg-white text-black hover:scale-110 transition-all duration-300 shadow-2xl"
                    onClick={() => handlePlayPause(4)}
                  >
                    {currentlyPlaying === 4 ? 
                      <Pause className="h-8 w-8 ml-1" /> : 
                      <Play className="h-8 w-8 ml-1" />
                    }
                  </Button>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                      <h4 className="text-3xl text-white mb-2 uppercase tracking-wider">Wetin Concern Me</h4>
                      <p className="text-gray-300 max-w-lg">
                        An intimate visual narrative exploring personal struggles and resilience through powerful imagery.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white hover:text-black uppercase tracking-wider"
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Watch Full
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-white/30 text-white hover:bg-white hover:text-black uppercase tracking-wider"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        YouTube
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Exclusive Videos Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* My Life */}
              <div className="relative group rounded-2xl overflow-hidden">
                <ImageWithFallback 
                  src={myLife}
                  alt="My Life - Music Video"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>
                
                {/* Exclusive Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-yellow-500 text-black text-xs uppercase tracking-wider">
                    <Crown className="h-3 w-3 mr-1" />
                    Exclusive
                  </Badge>
                </div>

                {/* Video Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-3">
                  <div className="flex items-center space-x-1 text-white/80">
                    <Eye className="h-3 w-3" />
                    <span className="text-xs">89K</span>
                  </div>
                  <div className="text-white/80 text-xs">4:15</div>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="icon"
                    className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white hover:scale-110 transition-all duration-300"
                    onClick={() => handlePlayPause(5)}
                  >
                    {currentlyPlaying === 5 ? 
                      <Pause className="h-6 w-6 ml-1" /> : 
                      <Play className="h-6 w-6 ml-1" />
                    }
                  </Button>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="text-xl text-white mb-2 uppercase tracking-wider">My Life</h4>
                  <p className="text-gray-300 text-sm mb-4">
                    A cinematic journey through Persontee's personal story and artistic evolution.
                  </p>
                  <div className="flex gap-2">
                    <Button 
                      size="sm"
                      className="bg-white/10 backdrop-blur-sm text-white text-xs uppercase tracking-wider"
                    >
                      <Video className="h-3 w-3 mr-1" />
                      Watch
                    </Button>
                    <Button 
                      size="sm"
                      variant="outline" 
                      className="border-white/30 text-white text-xs uppercase tracking-wider"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>

              {/* Weekend */}
              <div className="relative group rounded-2xl overflow-hidden">
                <ImageWithFallback 
                  src={weekend}
                  alt="Weekend - Music Video"
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>
                
                {/* Exclusive Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-yellow-500 text-black text-xs uppercase tracking-wider">
                    <Crown className="h-3 w-3 mr-1" />
                    Exclusive
                  </Badge>
                </div>

                {/* Video Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-3">
                  <div className="flex items-center space-x-1 text-white/80">
                    <Eye className="h-3 w-3" />
                    <span className="text-xs">156K</span>
                  </div>
                  <div className="text-white/80 text-xs">3:28</div>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="icon"
                    className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white hover:scale-110 transition-all duration-300"
                    onClick={() => handlePlayPause(6)}
                  >
                    {currentlyPlaying === 6 ? 
                      <Pause className="h-6 w-6 ml-1" /> : 
                      <Play className="h-6 w-6 ml-1" />
                    }
                  </Button>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="text-xl text-white mb-2 uppercase tracking-wider">Weekend</h4>
                  <p className="text-gray-300 text-sm mb-4">
                    High-energy visuals celebrating life, freedom, and the joy of weekend vibes.
                  </p>
                  <div className="flex gap-2">
                    <Button 
                      size="sm"
                      className="bg-white/10 backdrop-blur-sm text-white text-xs uppercase tracking-wider"
                    >
                      <Video className="h-3 w-3 mr-1" />
                      Watch
                    </Button>
                    <Button 
                      size="sm"
                      variant="outline" 
                      className="border-white/30 text-white text-xs uppercase tracking-wider"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Features Call-to-Action */}
            <div className="mt-16">
              <Card className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
                <CardContent className="p-8 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Crown className="h-6 w-6 text-yellow-400" />
                    <h3 className="text-2xl text-white uppercase tracking-wider">Exclusive Access</h3>
                  </div>
                  <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    Get behind-the-scenes content, director's cuts, and early access to new music videos before they go public.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button className="bg-yellow-500 text-black hover:bg-yellow-400 uppercase tracking-wider">
                      <Crown className="h-4 w-4 mr-2" />
                      Join VIP Access
                    </Button>
                    <Button variant="outline" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500 hover:text-black uppercase tracking-wider">
                      <Video className="h-4 w-4 mr-2" />
                      View All Videos
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="p-8">
                <h3 className="text-3xl text-white mb-4 uppercase tracking-wider">Stream All Releases</h3>
                <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                  Experience Persontee's complete musical journey across all major streaming platforms.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-white text-black hover:bg-gray-200 uppercase tracking-wider">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Spotify
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-white hover:text-black uppercase tracking-wider">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apple Music
                  </Button>
                  <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-white hover:text-black uppercase tracking-wider">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    YouTube Music
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}