import { Play, Pause, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import afrosonanceEP from 'figma:asset/988476b03dfe718c55cd3c12315e877b70960d35.png';
import vodooSingle from 'figma:asset/488aa1f30053ae69974e6b91cf49dfe794e9d23c.png';
import towobadeSingle from 'figma:asset/47703f255e0f4a83a4bc8d81c6184c76aae02472.png';
import wetinConcernMe from 'figma:asset/02e65189789e249aea0daf54bb3d6888a4ea69c4.png';
import myLife from 'figma:asset/2dc4a18268540b2adf43b181a9b30f423393d3ce.png';
import weekend from 'figma:asset/3a8da85e3d104ee96ea98cb066a87e3ebc6a5482.png';

export function Music() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);

  // Albums and EPs
  const albums = [
    {
      id: 1,
      title: "Afrosonance EP",
      type: "EP",
      year: "2024",
      cover: afrosonanceEP,
      description: "A unique blend of Afrobeat rhythms and contemporary sounds showcasing Persontee's evolution as an artist.",
      tracks: [
        { title: "It could have been worse", duration: "3:42" },
        { title: "Mayonnaise (Dey play)", duration: "4:15" },
        { title: "Navigate", duration: "3:28" },
        { title: "Confidential", duration: "4:03" },
        { title: "Life Love and Peace", duration: "3:55" },
        { title: "Man go", duration: "3:17" }
      ],
      featured: true
    }
  ];

  // Singles and Collaborations
  const singles = [
    {
      id: 2,
      title: "Vodoo",
      artist: "Akira & Persontee",
      type: "Single",
      year: "2024",
      duration: "3:45",
      cover: vodooSingle
    },
    {
      id: 3,
      title: "Towobade",
      artist: "Versano x Persontee",
      type: "Single", 
      year: "2024",
      duration: "4:12",
      cover: towobadeSingle
    }
  ];

  // Music Videos
  const musicVideos = [
    {
      id: 10,
      title: "Wetin Concern Me",
      artist: "Mixnaija & Ptee",
      type: "Music Video",
      year: "2024",
      duration: "3:28",
      cover: wetinConcernMe
    },
    {
      id: 11,
      title: "My Life",
      artist: "Persontee",
      type: "Music Video",
      year: "2024",
      duration: "4:05",
      cover: myLife
    },
    {
      id: 12,
      title: "Weekend",
      artist: "Persontee",
      type: "Music Video",
      year: "2024",
      duration: "3:52",
      cover: weekend
    }
  ];

  // All tracks for the track listing
  const allTracks = [
    // Afrosonance EP tracks
    ...albums[0].tracks.map((track, index) => ({
      id: index + 1,
      title: track.title,
      album: "Afrosonance EP",
      duration: track.duration,
      cover: afrosonanceEP
    })),
    // Singles
    {
      id: 7,
      title: "Vodoo",
      album: "Akira & Persontee",
      duration: "3:45",
      cover: vodooSingle
    },
    {
      id: 8,
      title: "Towobade", 
      album: "Versano x Persontee",
      duration: "4:12",
      cover: towobadeSingle
    },
    // Music Videos
    {
      id: 9,
      title: "Wetin Concern Me",
      album: "Mixnaija & Ptee",
      duration: "3:28",
      cover: wetinConcernMe
    },
    {
      id: 10,
      title: "My Life",
      album: "Music Video",
      duration: "4:05",
      cover: myLife
    },
    {
      id: 11,
      title: "Weekend",
      album: "Music Video",
      duration: "3:52",
      cover: weekend
    }
  ];

  const handlePlayPause = (trackId: number) => {
    if (currentlyPlaying === trackId) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(trackId);
    }
  };

  const platforms = [
    { name: "Spotify", color: "bg-green-500" },
    { name: "Apple Music", color: "bg-gray-800" },
    { name: "SoundCloud", color: "bg-orange-500" },
    { name: "YouTube Music", color: "bg-red-500" }
  ];

  return (
    <section id="music" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-white mb-12 text-center tracking-wider">
            MUSIC & PROJECTS
          </h2>

          {/* Featured Release - Afrosonance EP */}
          <div className="mb-16">
            <h3 className="text-2xl text-white mb-6">Latest Release</h3>
            <Card className="bg-gray-900 border-gray-700">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                  <div className="relative w-48 h-48 flex-shrink-0">
                    <ImageWithFallback 
                      src={albums[0].cover}
                      alt={albums[0].title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <Button
                      size="icon"
                      className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white text-black hover:bg-gray-200"
                      onClick={() => handlePlayPause(albums[0].id)}
                    >
                      {currentlyPlaying === albums[0].id ? 
                        <Pause className="h-8 w-8" /> : 
                        <Play className="h-8 w-8 ml-1" />
                      }
                    </Button>
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <h4 className="text-3xl text-white mb-2">{albums[0].title}</h4>
                    <p className="text-xl text-gray-400 mb-2">{albums[0].type} • {albums[0].year}</p>
                    <p className="text-gray-300 mb-4">
                      {albums[0].description}
                    </p>
                    <div className="mb-6">
                      <h5 className="text-lg text-white mb-3">Track Listing:</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300">
                        {albums[0].tracks.map((track, index) => (
                          <div key={index} className="flex justify-between">
                            <span>{index + 1}. {track.title}</span>
                            <span>{track.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                      {platforms.map((platform) => (
                        <Button
                          key={platform.name}
                          variant="outline"
                          size="sm"
                          className={`${platform.color} text-white border-0 hover:opacity-80`}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {platform.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Singles & Collaborations */}
          <div className="mb-16">
            <h3 className="text-2xl text-white mb-6">Singles & Collaborations</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {singles.map((single) => (
                <Card key={single.id} className="bg-gray-900 border-gray-700 hover:border-gray-500 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <ImageWithFallback 
                          src={single.cover}
                          alt={single.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        <Button
                          size="icon"
                          className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white text-black hover:bg-gray-200"
                          onClick={() => handlePlayPause(single.id)}
                        >
                          {currentlyPlaying === single.id ? 
                            <Pause className="h-4 w-4" /> : 
                            <Play className="h-4 w-4 ml-0.5" />
                          }
                        </Button>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-xl text-white mb-1">{single.title}</h4>
                        <p className="text-gray-400 mb-1">{single.artist}</p>
                        <p className="text-sm text-gray-500">{single.type} • {single.year} • {single.duration}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Music Videos */}
          <div className="mb-16">
            <h3 className="text-2xl text-white mb-6">Music Videos</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {musicVideos.map((video) => (
                <Card key={video.id} className="bg-gray-900 border-gray-700 hover:border-gray-500 transition-colors group">
                  <CardContent className="p-0">
                    <div className="relative aspect-video">
                      <ImageWithFallback 
                        src={video.cover}
                        alt={video.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors rounded-t-lg"></div>
                      <Button
                        size="icon"
                        className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white text-black hover:bg-gray-200 shadow-lg"
                        onClick={() => handlePlayPause(video.id)}
                      >
                        {currentlyPlaying === video.id ? 
                          <Pause className="h-6 w-6" /> : 
                          <Play className="h-6 w-6 ml-1" />
                        }
                      </Button>
                    </div>
                    
                    <div className="p-4">
                      <h4 className="text-lg text-white mb-1">{video.title}</h4>
                      <p className="text-gray-400 text-sm mb-1">{video.artist}</p>
                      <p className="text-xs text-gray-500">{video.year} • {video.duration}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Complete Track List */}
          <div>
            <h3 className="text-2xl text-white mb-6">All Tracks</h3>
            <div className="space-y-4">
              {allTracks.map((track) => (
                <Card key={track.id} className="bg-gray-900 border-gray-700 hover:bg-gray-800 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <ImageWithFallback 
                          src={track.cover}
                          alt={track.title}
                          className="w-full h-full object-cover rounded"
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/70"
                          onClick={() => handlePlayPause(track.id)}
                        >
                          {currentlyPlaying === track.id ? 
                            <Pause className="h-4 w-4" /> : 
                            <Play className="h-4 w-4 ml-0.5" />
                          }
                        </Button>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-white mb-1">{track.title}</h4>
                        <p className="text-gray-400 text-sm">{track.album}</p>
                      </div>
                      
                      <div className="text-gray-400 text-sm">
                        {track.duration}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}