import { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Youtube, Music, Verified, Users, Heart, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import socialsPlatforms from 'figma:asset/d4c7ca49cb84b95670338cde0fbffa345b585d26.png';

export function PremiumSocials() {
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);

  const platforms = [
    {
      id: 'instagram',
      name: 'Instagram',
      icon: Instagram,
      handle: '@persontee',
      followers: '8,342',
      following: '1,913',
      posts: '88',
      verified: true,
      color: 'from-purple-500 via-pink-500 to-orange-500',
      description: 'Recording Artist | Song Writer | Afrosonance EP, Vol. 1',
      engagement: '94.2%',
      recentActivity: 'Posted 2 hours ago'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: Youtube,
      handle: 'Persontee',
      followers: '1.7K',
      following: '6',
      posts: 'Videos',
      verified: true,
      color: 'from-red-600 to-red-400',
      description: 'More about this channel',
      engagement: '87.3%',
      recentActivity: 'New video uploaded'
    },
    {
      id: 'spotify',
      name: 'Spotify',
      icon: Music,
      handle: 'Persontee',
      followers: 'Verified',
      following: 'Artist',
      posts: 'Profile',
      verified: true,
      color: 'from-green-500 to-green-400',
      description: 'Verified Artist Profile',
      engagement: '92.8%',
      recentActivity: 'New release available'
    }
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Social Platforms Display */}
          <div className="relative mb-20">
            <div className="text-center mb-12">
              <h2 className="text-5xl text-white mb-6 uppercase tracking-wider">
                Social Universe
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Connect with Persontee across all major platforms for exclusive content, behind-the-scenes access, and direct interactions
              </p>
            </div>

            {/* Premium Social Platforms Image with Interactive Overlays */}
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden">
                <ImageWithFallback 
                  src={socialsPlatforms}
                  alt="Persontee Social Media Platforms"
                  className="w-full h-auto"
                />
                
                {/* Interactive Overlay Elements */}
                <div className="absolute inset-0">
                  {/* Instagram Overlay */}
                  <motion.div
                    className="absolute top-[15%] left-[8%] w-[28%] h-[25%]"
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setHoveredPlatform('instagram')}
                    onHoverEnd={() => setHoveredPlatform(null)}
                  >
                    <motion.div
                      className="w-full h-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl backdrop-blur-sm border border-white/10"
                      animate={{
                        opacity: hoveredPlatform === 'instagram' ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {hoveredPlatform === 'instagram' && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <div className="text-center text-white">
                          <Instagram className="h-8 w-8 mx-auto mb-2" />
                          <p className="text-sm font-bold">8.3K Followers</p>
                          <p className="text-xs opacity-80">Daily Stories</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* YouTube Overlay */}
                  <motion.div
                    className="absolute top-[45%] left-[8%] w-[28%] h-[25%]"
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setHoveredPlatform('youtube')}
                    onHoverEnd={() => setHoveredPlatform(null)}
                  >
                    <motion.div
                      className="w-full h-full bg-red-500/20 rounded-xl backdrop-blur-sm border border-white/10"
                      animate={{
                        opacity: hoveredPlatform === 'youtube' ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {hoveredPlatform === 'youtube' && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <div className="text-center text-white">
                          <Youtube className="h-8 w-8 mx-auto mb-2" />
                          <p className="text-sm font-bold">1.7K Subscribers</p>
                          <p className="text-xs opacity-80">Music Videos</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Spotify Overlay */}
                  <motion.div
                    className="absolute top-[75%] left-[8%] w-[28%] h-[20%]"
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setHoveredPlatform('spotify')}
                    onHoverEnd={() => setHoveredPlatform(null)}
                  >
                    <motion.div
                      className="w-full h-full bg-green-500/20 rounded-xl backdrop-blur-sm border border-white/10"
                      animate={{
                        opacity: hoveredPlatform === 'spotify' ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {hoveredPlatform === 'spotify' && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <div className="text-center text-white">
                          <Music className="h-8 w-8 mx-auto mb-2" />
                          <p className="text-sm font-bold">Verified Artist</p>
                          <p className="text-xs opacity-80">Monthly Listeners</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Statistics Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {platforms.map((platform, index) => (
              <Card key={platform.id} className="bg-gray-900/80 backdrop-blur-sm border-gray-700 overflow-hidden relative group hover:scale-105 transition-all duration-300">
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${platform.color} rounded-2xl flex items-center justify-center`}>
                      <platform.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-xl text-white uppercase tracking-wider">{platform.name}</h3>
                        {platform.verified && (
                          <Verified className="h-5 w-5 text-blue-400" />
                        )}
                      </div>
                      <p className="text-gray-400">{platform.handle}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <p className="text-2xl text-white">{platform.followers}</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl text-white">{platform.following}</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Following</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl text-white">{platform.posts}</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Posts</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-300 text-sm mb-2">{platform.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-green-400">Engagement: {platform.engagement}</span>
                      <span className="text-gray-500">{platform.recentActivity}</span>
                    </div>
                  </div>

                  <Button 
                    className={`w-full bg-gradient-to-r ${platform.color} text-white hover:opacity-90 uppercase tracking-wider`}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Follow on {platform.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Exclusive Content CTA */}
          <div className="text-center">
            <Card className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border-purple-500/20 backdrop-blur-sm">
              <CardContent className="p-12">
                <div className="mb-8">
                  <div className="flex items-center justify-center space-x-4 mb-6">
                    <Instagram className="h-8 w-8 text-purple-400" />
                    <Youtube className="h-8 w-8 text-red-400" />
                    <Music className="h-8 w-8 text-green-400" />
                  </div>
                </div>

                <h3 className="text-4xl text-white mb-6 uppercase tracking-wider">Join the Movement</h3>
                <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
                  Get exclusive access to behind-the-scenes content, early releases, live sessions, and direct interactions with Persontee across all platforms.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center">
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 text-lg uppercase tracking-wider">
                    <Heart className="h-5 w-5 mr-2" />
                    Follow All Platforms
                  </Button>
                  <Button variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500 hover:text-white px-8 py-3 text-lg uppercase tracking-wider">
                    <Eye className="h-5 w-5 mr-2" />
                    Exclusive Content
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