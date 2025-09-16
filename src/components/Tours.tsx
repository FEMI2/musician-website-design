import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Ticket, Star, Users, Music } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import toursHeader from 'figma:asset/729386256c39f0180e200c17fd1303caf2a4a05a.png';
import tourLocations from 'figma:asset/3447db6d12dd6c7c54d191d11f6de1b243bf8680.png';

export function Tours() {
  const [selectedTour, setSelectedTour] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const tourDates = [
    {
      id: 1,
      city: 'Amsterdam',
      country: 'Netherlands',
      venue: 'Paradiso',
      date: '2024-10-15',
      time: '20:00',
      price: '€45',
      status: 'available',
      capacity: 1500,
      soldOut: false,
      featured: true
    },
    {
      id: 2,
      city: 'Warsaw',
      country: 'Poland',
      venue: 'Stodoła',
      date: '2024-10-22',
      time: '19:30',
      price: '€35',
      status: 'available',
      capacity: 800,
      soldOut: false,
      featured: true
    },
    {
      id: 3,
      city: 'Berlin',
      country: 'Germany',
      venue: 'SO36',
      date: '2024-11-05',
      time: '21:00',
      price: '€40',
      status: 'available',
      capacity: 600,
      soldOut: false,
      featured: false
    },
    {
      id: 4,
      city: 'Paris',
      country: 'France',
      venue: 'La Cigale',
      date: '2024-11-12',
      time: '20:30',
      price: '€50',
      status: 'sold-out',
      capacity: 1200,
      soldOut: true,
      featured: false
    },
    {
      id: 5,
      city: 'London',
      country: 'UK',
      venue: 'Electric Brixton',
      date: '2024-11-20',
      time: '19:00',
      price: '£42',
      status: 'available',
      capacity: 1800,
      soldOut: false,
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section id="tours" className="py-20 bg-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-2 h-2 bg-yellow-400 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-1 h-1 bg-white rounded-full"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-gray-500 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 1, 0.4]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Tours Header */}
          <motion.div
            variants={itemVariants}
            className="relative mb-16"
          >
            <motion.div
              animate={floatingAnimation}
              className="relative"
            >
              <ImageWithFallback 
                src={toursHeader}
                alt="Tours - Persontee"
                className="w-full h-auto"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 4
                }}
              />
            </motion.div>
          </motion.div>

          {/* Featured Tour Locations */}
          <motion.div
            variants={itemVariants}
            className="mb-20"
          >
            <div className="relative group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden"
              >
                <ImageWithFallback 
                  src={tourLocations}
                  alt="Amsterdam & Poland Tours"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
                
                {/* Animated Play Buttons Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-32 w-full max-w-4xl px-20">
                    {/* Amsterdam Play Button */}
                    <motion.div
                      className="flex justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.button
                        className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl hover:bg-white transition-all duration-300"
                        animate={{
                          boxShadow: [
                            '0 0 0 0 rgba(255, 255, 255, 0.4)',
                            '0 0 0 20px rgba(255, 255, 255, 0)',
                            '0 0 0 0 rgba(255, 255, 255, 0)'
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut"
                        }}
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        <motion.div
                          animate={{ x: isPlaying ? 0 : 2 }}
                          transition={{ duration: 0.2 }}
                        >
                          {isPlaying ? (
                            <div className="w-4 h-4 flex space-x-1">
                              <div className="w-1.5 h-4 bg-black"></div>
                              <div className="w-1.5 h-4 bg-black"></div>
                            </div>
                          ) : (
                            <div className="w-0 h-0 border-l-[8px] border-l-black border-y-[6px] border-y-transparent ml-1"></div>
                          )}
                        </motion.div>
                      </motion.button>
                    </motion.div>

                    {/* Poland Play Button */}
                    <motion.div
                      className="flex justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.button
                        className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl hover:bg-white transition-all duration-300"
                        animate={{
                          boxShadow: [
                            '0 0 0 0 rgba(255, 255, 255, 0.4)',
                            '0 0 0 20px rgba(255, 255, 255, 0)',
                            '0 0 0 0 rgba(255, 255, 255, 0)'
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: 1
                        }}
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        <motion.div
                          animate={{ x: isPlaying ? 0 : 2 }}
                          transition={{ duration: 0.2 }}
                        >
                          {isPlaying ? (
                            <div className="w-4 h-4 flex space-x-1">
                              <div className="w-1.5 h-4 bg-black"></div>
                              <div className="w-1.5 h-4 bg-black"></div>
                            </div>
                          ) : (
                            <div className="w-0 h-0 border-l-[8px] border-l-black border-y-[6px] border-y-transparent ml-1"></div>
                          )}
                        </motion.div>
                      </motion.button>
                    </motion.div>
                  </div>
                </div>

                {/* Floating Info Cards */}
                <motion.div
                  className="absolute bottom-8 left-8"
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 text-white">
                    <p className="text-sm font-bold uppercase tracking-wider">Amsterdam</p>
                    <p className="text-xs opacity-80">Oct 15 • Paradiso</p>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-8 right-8"
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                >
                  <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 text-white">
                    <p className="text-sm font-bold uppercase tracking-wider">Warsaw</p>
                    <p className="text-xs opacity-80">Oct 22 • Stodoła</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Tour Dates Grid */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <motion.h3
                className="text-4xl text-white mb-4 uppercase tracking-wider"
                animate={{
                  textShadow: [
                    '0 0 0 rgba(255, 255, 255, 0)',
                    '0 0 20px rgba(255, 255, 255, 0.3)',
                    '0 0 0 rgba(255, 255, 255, 0)'
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Upcoming Shows
              </motion.h3>
              <motion.div
                className="w-24 h-1 bg-yellow-400 mx-auto"
                animate={{
                  scaleX: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tourDates.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 5,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                  onHoverStart={() => setSelectedTour(tour.id)}
                  onHoverEnd={() => setSelectedTour(null)}
                >
                  <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-800 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden relative group">
                    {/* Animated Background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent"
                      animate={{
                        opacity: selectedTour === tour.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {tour.featured && (
                      <motion.div
                        className="absolute top-4 right-4"
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.5
                        }}
                      >
                        <Badge className="bg-yellow-500 text-black font-bold uppercase tracking-wider">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      </motion.div>
                    )}

                    <CardContent className="p-6 relative z-10">
                      <div className="mb-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <motion.h4
                              className="text-xl text-white uppercase tracking-wider"
                              animate={{
                                color: selectedTour === tour.id ? '#facc15' : '#ffffff'
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              {tour.city}
                            </motion.h4>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">{tour.country}</p>
                          </div>
                          {tour.soldOut && (
                            <motion.div
                              animate={{
                                scale: [1, 1.1, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <Badge variant="destructive" className="uppercase tracking-wider">
                                Sold Out
                              </Badge>
                            </motion.div>
                          )}
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center space-x-2 text-gray-300 text-sm">
                            <MapPin className="h-4 w-4 text-yellow-400" />
                            <span>{tour.venue}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-300 text-sm">
                            <Calendar className="h-4 w-4 text-yellow-400" />
                            <span>{new Date(tour.date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-300 text-sm">
                            <Clock className="h-4 w-4 text-yellow-400" />
                            <span>{tour.time}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-300 text-sm">
                            <Users className="h-4 w-4 text-yellow-400" />
                            <span>{tour.capacity} capacity</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <motion.div
                            className="text-2xl text-yellow-400"
                            animate={{
                              scale: selectedTour === tour.id ? 1.1 : 1,
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {tour.price}
                          </motion.div>
                          
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button
                              className={`uppercase tracking-wider ${
                                tour.soldOut
                                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                  : 'bg-yellow-500 text-black hover:bg-yellow-400'
                              }`}
                              disabled={tour.soldOut}
                            >
                              <Ticket className="h-4 w-4 mr-2" />
                              {tour.soldOut ? 'Sold Out' : 'Get Tickets'}
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>

                    {/* Hover Animation */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-orange-400"
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: selectedTour === tour.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ originX: 0 }}
                    />
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Music className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
                </motion.div>
                <h3 className="text-3xl text-white mb-4 uppercase tracking-wider">Join the Experience</h3>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  Don't miss Persontee's electrifying live performances. Get exclusive access to pre-sales and VIP packages.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="bg-yellow-500 text-black hover:bg-yellow-400 uppercase tracking-wider">
                      <Star className="h-4 w-4 mr-2" />
                      VIP Access
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button variant="outline" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500 hover:text-black uppercase tracking-wider">
                      <Calendar className="h-4 w-4 mr-2" />
                      View All Dates
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}