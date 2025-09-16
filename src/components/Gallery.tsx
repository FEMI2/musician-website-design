import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Play, Maximize2, Download, Share2, Heart, Eye, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import galleryCollage from 'figma:asset/81871c915c3345ad8d069b8f2b2b9a71aa884bc2.png';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<{ [key: string]: boolean }>({});

  const galleryData = [
    {
      id: 1,
      title: 'Studio Sessions',
      type: 'Behind the Scenes',
      description: 'Exclusive glimpse into the creative process behind Afrosonance EP',
      category: 'studio',
      views: '12.4K',
      likes: '892',
      exclusive: true
    },
    {
      id: 2,
      title: 'Performance Vibes',
      type: 'Live Performance',
      description: 'Capturing the energy and passion during live performances',
      category: 'performance',
      views: '8.7K',
      likes: '634',
      exclusive: false
    },
    {
      id: 3,
      title: 'Artistic Expression',
      type: 'Portrait Session',
      description: 'Professional artistic portraits showcasing Persontee\'s versatility',
      category: 'portrait',
      views: '15.2K',
      likes: '1.1K',
      exclusive: true
    }
  ];

  const imageRegions = [
    { left: '0%', top: '0%', width: '33%', height: '100%', id: 'studio' },
    { left: '33%', top: '0%', width: '34%', height: '100%', id: 'performance' },
    { left: '67%', top: '0%', width: '33%', height: '100%', id: 'portrait' }
  ];

  const handlePlayToggle = (category: string) => {
    setIsPlaying(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="gallery" className="py-20 bg-black relative overflow-hidden">
      {/* Animated Camera Icons Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [0.5, 1, 0.5],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          >
            <Camera className="h-4 w-4 text-white/10" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Gallery Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <motion.div
              variants={floatingVariants}
              animate="float"
              className="mb-8"
            >
              <Camera className="h-16 w-16 text-yellow-400 mx-auto" />
            </motion.div>
            
            <motion.h2
              className="text-5xl text-white mb-6 uppercase tracking-wider"
              animate={{
                textShadow: [
                  '0 0 0 rgba(251, 191, 36, 0)',
                  '0 0 50px rgba(251, 191, 36, 0.4)',
                  '0 0 0 rgba(251, 191, 36, 0)'
                ]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Visual Stories
            </motion.h2>
            
            <motion.p
              className="text-gray-400 text-lg max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Explore exclusive visual content capturing Persontee's artistic journey, from intimate studio sessions to electrifying performances
            </motion.p>

            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mt-6"
              animate={{
                scaleX: [1, 1.5, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Main Gallery Display */}
          <motion.div
            variants={itemVariants}
            className="relative mb-20"
          >
            <motion.div
              className="relative group rounded-3xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 0 rgba(251, 191, 36, 0)',
                    '0 30px 80px rgba(251, 191, 36, 0.25)',
                    '0 0 0 rgba(251, 191, 36, 0)'
                  ]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ImageWithFallback 
                  src={galleryCollage}
                  alt="Persontee Gallery Collage"
                  className="w-full h-auto"
                />
              </motion.div>

              {/* Interactive Overlay Regions */}
              <div className="absolute inset-0">
                {imageRegions.map((region, index) => (
                  <motion.div
                    key={region.id}
                    className="absolute cursor-pointer"
                    style={{
                      left: region.left,
                      top: region.top,
                      width: region.width,
                      height: region.height
                    }}
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setHoveredSection(region.id)}
                    onHoverEnd={() => setHoveredSection(null)}
                  >
                    {/* Hover Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                      animate={{
                        opacity: hoveredSection === region.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Content Overlay */}
                    <AnimatePresence>
                      {hoveredSection === region.id && (
                        <motion.div
                          className="absolute inset-0 flex flex-col justify-end p-8"
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 30 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="text-white">
                            <motion.div
                              className="mb-4"
                              animate={{
                                scale: [1, 1.1, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              {galleryData[index]?.exclusive && (
                                <Badge className="bg-yellow-500 text-black mb-2 uppercase tracking-wider">
                                  <Star className="h-3 w-3 mr-1" />
                                  Exclusive
                                </Badge>
                              )}
                            </motion.div>
                            
                            <h3 className="text-2xl mb-2 uppercase tracking-wider">
                              {galleryData[index]?.title}
                            </h3>
                            <p className="text-gray-300 text-sm mb-4">
                              {galleryData[index]?.description}
                            </p>
                            
                            <div className="flex items-center space-x-4 mb-4">
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span className="text-sm">{galleryData[index]?.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Heart className="h-4 w-4" />
                                <span className="text-sm">{galleryData[index]?.likes}</span>
                              </div>
                            </div>

                            <div className="flex space-x-3">
                              <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Button
                                  size="sm"
                                  className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0"
                                  onClick={() => handlePlayToggle(region.id)}
                                >
                                  {isPlaying[region.id] ? (
                                    <div className="w-3 h-3 flex space-x-0.5">
                                      <div className="w-1 h-3 bg-current"></div>
                                      <div className="w-1 h-3 bg-current"></div>
                                    </div>
                                  ) : (
                                    <Play className="h-3 w-3" />
                                  )}
                                  <span className="ml-2 text-xs uppercase tracking-wider">
                                    {isPlaying[region.id] ? 'Pause' : 'View'}
                                  </span>
                                </Button>
                              </motion.div>
                              
                              <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-white hover:bg-white/20"
                                >
                                  <Maximize2 className="h-3 w-3" />
                                </Button>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Animated Border */}
                    <motion.div
                      className="absolute inset-0 border-2 border-yellow-400 rounded-lg"
                      animate={{
                        opacity: hoveredSection === region.id ? 1 : 0,
                        scale: hoveredSection === region.id ? 1 : 0.95
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Floating Action Buttons */}
              <div className="absolute top-6 right-6 flex space-x-3">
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
                  <Button
                    size="icon"
                    className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-0 rounded-full"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </motion.div>
                
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <Button
                    size="icon"
                    className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-0 rounded-full"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Gallery Categories */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {galleryData.map((item, index) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative"
              >
                <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700 hover:border-yellow-400/50 transition-all duration-500 overflow-hidden relative group">
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-orange-400/5 opacity-0 group-hover:opacity-100"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />

                  {item.exclusive && (
                    <motion.div
                      className="absolute top-4 right-4 z-10"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                    >
                      <Badge className="bg-yellow-500 text-black uppercase tracking-wider">
                        <Star className="h-3 w-3 mr-1" />
                        Exclusive
                      </Badge>
                    </motion.div>
                  )}

                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center space-x-4 mb-4">
                      <motion.div
                        className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center"
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.3
                        }}
                      >
                        <Camera className="h-6 w-6 text-black" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl text-white uppercase tracking-wider">{item.title}</h3>
                        <p className="text-gray-400 text-sm">{item.type}</p>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm mb-6">{item.description}</p>

                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-400">{item.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-400">{item.likes}</span>
                        </div>
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-black hover:opacity-90 uppercase tracking-wider">
                        <Play className="h-4 w-4 mr-2" />
                        Explore Gallery
                      </Button>
                    </motion.div>
                  </CardContent>

                  {/* Hover Glow */}
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-20 blur-lg"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Premium Gallery CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border-yellow-500/20 backdrop-blur-sm relative overflow-hidden">
              {/* Animated Background Grid */}
              <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,0.1) 25%, transparent 25%)',
                  backgroundSize: '60px 60px'
                }}
              />

              <CardContent className="p-12 relative z-10">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="mb-8"
                >
                  <div className="flex items-center justify-center space-x-4">
                    <Camera className="h-12 w-12 text-yellow-400" />
                    <Star className="h-8 w-8 text-orange-400" />
                    <Play className="h-10 w-10 text-red-400" />
                  </div>
                </motion.div>

                <h3 className="text-4xl text-white mb-6 uppercase tracking-wider">Exclusive Access</h3>
                <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
                  Unlock premium gallery content with behind-the-scenes footage, high-resolution photos, and exclusive video content from Persontee's artistic journey.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-8 py-3 text-lg uppercase tracking-wider">
                      <Star className="h-5 w-5 mr-2" />
                      Premium Gallery
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button variant="outline" className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 text-lg uppercase tracking-wider">
                      <Download className="h-5 w-5 mr-2" />
                      Download Media Kit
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