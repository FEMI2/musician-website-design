import { Calendar, MapPin, Clock, ExternalLink, Play, Pause } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import toursHeader from 'figma:asset/00b3783198ebeb4e7be5e7b5488b2a4e291a7c4e.png';
import tourVideosImage from 'figma:asset/dee889e5c42517226b1c6f1dc53f1b18092514a0.png';

export function Tour() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<number | null>(null);

  const handlePlayPause = (videoId: number) => {
    if (currentlyPlaying === videoId) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(videoId);
    }
  };

  // Tour Performance Videos
  const tourVideos = [
    {
      id: 1,
      title: "Afrosonance Live",
      location: "Amsterdam",
      venue: "Melkweg",
      date: "2024",
      description: "Live performance of the Afrosonance EP",
      thumbnail: tourVideosImage
    },
    {
      id: 2,
      title: "Afrosonance EP Tour",
      location: "Poland",
      venue: "Warsaw Music Club",
      date: "2024",
      description: "European tour highlights",
      thumbnail: tourVideosImage
    }
  ];

  const tourDates = [
    {
      id: 1,
      date: "2025-03-15",
      venue: "Paradiso",
      city: "Amsterdam",
      country: "Netherlands",
      time: "20:00",
      status: "available",
      price: "€35"
    },
    {
      id: 2,
      date: "2025-03-22",
      venue: "O2 Academy Brixton",
      city: "London",
      country: "UK",
      time: "19:30",
      status: "available",
      price: "£40"
    },
    {
      id: 3,
      date: "2025-04-05",
      venue: "Le Bataclan",
      city: "Paris",
      country: "France",
      time: "20:30",
      status: "soldout",
      price: "€45"
    },
    {
      id: 4,
      date: "2025-04-12",
      venue: "Columbiahalle",
      city: "Berlin",
      country: "Germany",
      time: "20:00",
      status: "available",
      price: "€38"
    },
    {
      id: 5,
      date: "2025-04-28",
      venue: "Afrika Festival",
      city: "Hertme",
      country: "Netherlands",
      time: "16:00",
      status: "festival",
      price: "€65"
    },
    {
      id: 6,
      date: "2025-05-10",
      venue: "Roskilde Festival",
      city: "Roskilde",
      country: "Denmark",
      time: "18:00",
      status: "festival",
      price: "Festival Pass"
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString().padStart(2, '0'),
      month: date.toLocaleDateString('en', { month: 'short' }).toUpperCase(),
      year: date.getFullYear()
    };
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'soldout':
        return <Badge variant="destructive">Sold Out</Badge>;
      case 'festival':
        return <Badge className="bg-purple-600">Festival</Badge>;
      default:
        return <Badge className="bg-green-600">Available</Badge>;
    }
  };

  return (
    <section id="tour" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Tours Header */}
          <div className="relative mb-16 rounded-2xl overflow-hidden">
            <ImageWithFallback 
              src={toursHeader}
              alt="Tours Header"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-6xl md:text-8xl text-white tracking-wider font-bold">
                TOURS
              </h2>
            </div>
          </div>

          {/* Tour Performance Videos */}
          <div className="mb-16">
            <h3 className="text-3xl text-white mb-8 text-center">Live Performances</h3>
            <div className="relative mb-8">
              <ImageWithFallback 
                src={tourVideosImage}
                alt="Tour Videos"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
              
              {/* Amsterdam Video */}
              <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
                <div className="text-center">
                  <h4 className="text-2xl text-white mb-4 tracking-wider">AMSTERDAM</h4>
                  <div className="relative w-48 h-32 bg-blue-600 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                       onClick={() => handlePlayPause(1)}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-800"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <h5 className="text-yellow-300 text-lg mb-2">Afrosonance</h5>
                        <Button
                          size="icon"
                          className="w-12 h-12 rounded-full bg-white text-black hover:bg-gray-200"
                        >
                          {currentlyPlaying === 1 ? 
                            <Pause className="h-6 w-6" /> : 
                            <Play className="h-6 w-6 ml-1" />
                          }
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Poland Video */}
              <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
                <div className="text-center">
                  <h4 className="text-2xl text-white mb-4 tracking-wider">POLAND</h4>
                  <div className="relative w-48 h-32 bg-red-600 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                       onClick={() => handlePlayPause(2)}>
                    <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-800"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <h5 className="text-white text-sm mb-1">PERSONTEE VPT</h5>
                        <h6 className="text-white text-xs mb-2">Afrosonance EP Tour</h6>
                        <Button
                          size="icon"
                          className="w-12 h-12 rounded-full bg-white text-black hover:bg-gray-200"
                        >
                          {currentlyPlaying === 2 ? 
                            <Pause className="h-6 w-6" /> : 
                            <Play className="h-6 w-6 ml-1" />
                          }
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-3xl text-white mb-8 text-center">Upcoming Dates</h3>

          <div className="space-y-4">
            {tourDates.map((show) => {
              const dateInfo = formatDate(show.date);
              
              return (
                <Card key={show.id} className="bg-black border-gray-700 hover:border-gray-500 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
                      {/* Date */}
                      <div className="flex items-center space-x-6">
                        <div className="text-center min-w-[80px]">
                          <div className="text-2xl text-white">{dateInfo.day}</div>
                          <div className="text-sm text-gray-400">{dateInfo.month}</div>
                          <div className="text-xs text-gray-500">{dateInfo.year}</div>
                        </div>

                        {/* Venue Info */}
                        <div className="flex-1">
                          <h3 className="text-xl text-white mb-2">{show.venue}</h3>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-gray-400">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{show.city}, {show.country}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{show.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Status and Price */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                        <div className="flex flex-col items-start sm:items-end space-y-2">
                          {getStatusBadge(show.status)}
                          <div className="text-lg text-white">{show.price}</div>
                        </div>
                        
                        <Button
                          variant={show.status === 'soldout' ? 'outline' : 'default'}
                          disabled={show.status === 'soldout'}
                          className={show.status === 'soldout' 
                            ? 'border-gray-600 text-gray-400 cursor-not-allowed' 
                            : 'bg-white text-black hover:bg-gray-200'
                          }
                        >
                          {show.status === 'soldout' ? (
                            'Sold Out'
                          ) : (
                            <>
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Buy Tickets
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Newsletter Signup for Tour Updates */}
          <div className="mt-16 text-center">
            <Card className="bg-gray-800 border-gray-600">
              <CardContent className="p-8">
                <h3 className="text-2xl text-white mb-4">Stay Updated</h3>
                <p className="text-gray-300 mb-6">
                  Be the first to know about new tour dates and exclusive presales.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-white focus:outline-none"
                  />
                  <Button className="bg-white text-black hover:bg-gray-200">
                    Subscribe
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