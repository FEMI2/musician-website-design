import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, Youtube, Music, Play, Heart, Share2, MessageCircle, TrendingUp, Users, Music2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import socialsHeader from 'figma:asset/5da1f2fe5b6f03a488e5753a3350cacaf18e4f6a.png';

export function Socials() {
  const [activePost, setActivePost] = useState<number | null>(null);
  const [likes, setLikes] = useState<{ [key: number]: number }>({
    1: 1247,
    2: 892,
    3: 2156,
    4: 634
  });
  const [liked, setLiked] = useState<{ [key: number]: boolean }>({});

  const socialPlatforms = [
    {
      id: 1,
      name: 'Instagram',
      icon: Instagram,
      handle: '@persontee_official',
      followers: '24.5K',
      color: 'from-purple-500 to-pink-500',
      description: 'Behind the scenes, studio sessions, and exclusive content',
      engagement: '12.8%',
      posts: 234
    },
    {
      id: 2,
      name: 'Spotify',
      icon: Music,
      handle: 'Persontee',
      followers: '18.2K',
      color: 'from-green-500 to-green-400',
      description: 'Latest releases and curated playlists',
      engagement: '89.3%',
      posts: 45
    },
    {
      id: 3,
      name: 'YouTube',
      icon: Youtube,
      handle: '@PersonteeMusic',
      followers: '12.7K',
      color: 'from-red-500 to-red-400',
      description: 'Music videos, live performances, and vlogs',
      engagement: '15.4%',
      posts: 67
    },
    {
      id: 4,
      name: 'Twitter',
      icon: Twitter,
      handle: '@persontee_music',
      followers: '8.9K',
      color: 'from-blue-500 to-blue-400',
      description: 'Real-time updates and fan interactions',
      engagement: '7.2%',
      posts: 456
    }
  ];

  const recentPosts = [
    {
      id: 1,
      platform: 'Instagram',
      content: 'Studio vibes with the Afrosonance EP 🎵 Can\'t wait for you to hear what we\'ve been cooking! 🔥',
      time: '2 hours ago',
      likes: 1247,
      comments: 89,
      shares: 34,
      image: true
    },
    {
      id: 2,
      platform: 'Twitter',
      content: 'Amsterdam show was absolutely incredible! Thank you to everyone who came out 🙏 Next stop: Warsaw! 🇵🇱',
      time: '6 hours ago',
      likes: 892,
      comments: 156,
      shares: 78,
      image: false
    },
    {
      id: 3,
      platform: 'YouTube',
      content: 'NEW VIDEO: Behind the Scenes of "Wetin Concern Me" music video is now live! 🎬',
      time: '1 day ago',
      likes: 2156,
      comments: 298,
      shares: 145,
      image: true
    },
    {
      id: 4,
      platform: 'Spotify',
      content: 'Weekend vibes playlist featuring all your favorite Afrobeat hits 🎧 Perfect for your Saturday!',
      time: '2 days ago',
      likes: 634,
      comments: 67,
      shares: 89,
      image: false
    }
  ];

  const handleLike = (postId: number) => {
    setLiked(prev => ({ ...prev, [postId]: !prev[postId] }));
    setLikes(prev => ({
      ...prev,
      [postId]: liked[postId] ? prev[postId] - 1 : prev[postId] + 1
    }));
  };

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingAnimation = {
    y: [0, -8, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section id="socials" className="py-20 bg-black relative overflow-hidden">
      {/* Animated Social Icons Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-32 left-20"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Instagram className="h-8 w-8 text-pink-500/20" />
        </motion.div>
        <motion.div
          className="absolute top-64 right-32"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Youtube className="h-6 w-6 text-red-500/20" />
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-40"
          animate={{
            rotate: [0, -360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Music className="h-7 w-7 text-green-500/20" />
        </motion.div>
        <motion.div
          className="absolute bottom-80 right-20"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Twitter className="h-5 w-5 text-blue-500/20" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Socials Header */}
          <motion.div
            variants={itemVariants}
            className="relative mb-16"
          >
            <motion.div
              animate={floatingAnimation}
              className="relative"
            >
              <ImageWithFallback 
                src={socialsHeader}
                alt="Socials - Persontee"
                className="w-full h-auto"
              />
              
              {/* Animated Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 3
                }}
              />

              {/* Floating Social Icons */}
              <motion.div
                className="absolute top-20 right-20"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <Instagram className="h-6 w-6 text-white" />
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-20 left-20"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-400 rounded-full flex items-center justify-center shadow-lg">
                  <Music className="h-5 w-5 text-white" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Social Platform Stats */}
          <motion.div
            variants={itemVariants}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <motion.h3
                className="text-4xl text-white mb-4 uppercase tracking-wider"
                animate={{
                  textShadow: [
                    '0 0 0 rgba(59, 130, 246, 0)',
                    '0 0 30px rgba(59, 130, 246, 0.5)',
                    '0 0 0 rgba(59, 130, 246, 0)'
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Connect & Follow
              </motion.h3>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"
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
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {socialPlatforms.map((platform, index) => (
                <motion.div
                  key={platform.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 10,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-800 hover:border-gray-600 transition-all duration-500 overflow-hidden relative">
                    {/* Animated Background Gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                      animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center space-x-4 mb-4">
                        <motion.div
                          className={`w-12 h-12 bg-gradient-to-r ${platform.color} rounded-xl flex items-center justify-center`}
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
                          <platform.icon className="h-6 w-6 text-white" />
                        </motion.div>
                        <div>
                          <h4 className="text-white text-lg uppercase tracking-wider">{platform.name}</h4>
                          <p className="text-gray-400 text-sm">{platform.handle}</p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-sm uppercase tracking-wider">Followers</span>
                          <motion.span
                            className="text-white text-lg"
                            animate={{
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.3
                            }}
                          >
                            {platform.followers}
                          </motion.span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-sm uppercase tracking-wider">Engagement</span>
                          <span className="text-green-400 text-sm">{platform.engagement}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-sm uppercase tracking-wider">Posts</span>
                          <span className="text-gray-400 text-sm">{platform.posts}</span>
                        </div>
                      </div>

                      <p className="text-gray-400 text-xs mb-4">{platform.description}</p>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          className={`w-full bg-gradient-to-r ${platform.color} text-white hover:opacity-90 uppercase tracking-wider text-sm`}
                        >
                          <Users className="h-4 w-4 mr-2" />
                          Follow
                        </Button>
                      </motion.div>
                    </CardContent>

                    {/* Hover Glow Effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${platform.color} opacity-0 group-hover:opacity-20 blur-xl`}
                      animate={{
                        scale: [1, 1.2, 1],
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
            </div>
          </motion.div>

          {/* Recent Posts Feed */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl text-white mb-4 uppercase tracking-wider">Latest Updates</h3>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Stay connected with real-time updates across all platforms
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {recentPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="relative"
                  onHoverStart={() => setActivePost(post.id)}
                  onHoverEnd={() => setActivePost(null)}
                >
                  <Card className="bg-gray-900/90 backdrop-blur-sm border-gray-800 hover:border-gray-600 transition-all duration-300 relative overflow-hidden">
                    {/* Platform Badge */}
                    <div className="absolute top-4 right-4 z-20">
                      <Badge className={`${
                        post.platform === 'Instagram' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                        post.platform === 'Twitter' ? 'bg-blue-500' :
                        post.platform === 'YouTube' ? 'bg-red-500' :
                        'bg-green-500'
                      } text-white text-xs uppercase tracking-wider`}>
                        {post.platform}
                      </Badge>
                    </div>

                    {/* Animated Background Pulse */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"
                      animate={{
                        opacity: activePost === post.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    <CardContent className="p-6 relative z-10">
                      <div className="mb-4">
                        <p className="text-gray-300 leading-relaxed">{post.content}</p>
                        <p className="text-gray-500 text-sm mt-2">{post.time}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <motion.button
                            className="flex items-center space-x-2 text-gray-400 hover:text-red-400 transition-colors"
                            onClick={() => handleLike(post.id)}
                            whileTap={{ scale: 0.9 }}
                          >
                            <motion.div
                              animate={{
                                scale: liked[post.id] ? [1, 1.3, 1] : 1,
                                color: liked[post.id] ? '#ef4444' : '#9ca3af'
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              <Heart className={`h-4 w-4 ${liked[post.id] ? 'fill-current' : ''}`} />
                            </motion.div>
                            <span className="text-sm">{likes[post.id]}</span>
                          </motion.button>

                          <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition-colors">
                            <MessageCircle className="h-4 w-4" />
                            <span className="text-sm">{post.comments}</span>
                          </button>

                          <button className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors">
                            <Share2 className="h-4 w-4" />
                            <span className="text-sm">{post.shares}</span>
                          </button>
                        </div>

                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-gray-400 hover:text-white uppercase tracking-wider text-xs"
                          >
                            View Post
                          </Button>
                        </motion.div>
                      </div>
                    </CardContent>

                    {/* Animated Border */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: activePost === post.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      style={{ originX: 0 }}
                    />
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social Media Hub CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border-purple-500/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="mb-6"
                >
                  <TrendingUp className="h-16 w-16 text-purple-400 mx-auto" />
                </motion.div>
                <h3 className="text-3xl text-white mb-4 uppercase tracking-wider">Join the Community</h3>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  Be part of the Persontee family across all platforms. Get exclusive content, early releases, and direct interactions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 uppercase tracking-wider">
                      <Music2 className="h-4 w-4 mr-2" />
                      Follow All Platforms
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500 hover:text-white uppercase tracking-wider">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      View Analytics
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