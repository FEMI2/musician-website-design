import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Star, Users, Music, Award, Crown, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import thankYouImage from 'figma:asset/4771467ab959eda04c2b1b6f7f3a8475a8da77d8.png';

export function ThankYou() {
  const [appreciation, setAppreciation] = useState(0);

  const appreciationMessages = [
    "You're Amazing!",
    "Music Lives Through You!",
    "Keep Vibing!",
    "Stay Connected!",
    "Afrosonance Forever!"
  ];

  const fanStats = [
    { icon: Users, count: "50K+", label: "Global Fans", color: "text-blue-400" },
    { icon: Heart, count: "2M+", label: "Stream Hearts", color: "text-red-400" },
    { icon: Music, count: "100+", label: "Shows Played", color: "text-green-400" },
    { icon: Award, count: "15", label: "Awards Won", color: "text-yellow-400" }
  ];

  return (
    <section id="thankyou" className="py-20 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Thank You Display */}
          <div className="relative mb-20">
            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl">
                <ImageWithFallback 
                  src={thankYouImage}
                  alt="Thank You - Persontee"
                  className="w-full h-auto"
                />

                {/* Simple Overlay Elements */}
                <div className="absolute inset-0">
                  {/* Gratitude Counter */}
                  <div className="absolute top-8 left-8 bg-black/80 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <div className="text-center">
                      <Crown className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                      <h3 className="text-2xl text-white mb-2 uppercase tracking-wider">Gratitude</h3>
                      <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-4"></div>
                      <p className="text-yellow-400 text-lg font-bold">{appreciation.toLocaleString()}+</p>
                      <p className="text-gray-300 text-sm">Hearts Received</p>
                    </div>
                  </div>

                  {/* Thank You Message */}
                  <div className="absolute bottom-12 right-12 text-right">
                    <h2 className="text-6xl md:text-8xl text-white mb-4 uppercase tracking-wider">
                      THANK YOU
                    </h2>
                    <p className="text-gray-300 text-xl">
                      For Being Part of the Journey
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fan Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {fanStats.map((stat, index) => (
              <Card key={index} className="bg-gray-900/80 backdrop-blur-sm border-gray-700 transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <stat.icon className={`h-12 w-12 mx-auto ${stat.color}`} />
                  </div>
                  <h3 className="text-4xl text-white mb-2">{stat.count}</h3>
                  <p className="text-gray-400 uppercase tracking-wider text-sm">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Appreciation Messages */}
          <div className="text-center mb-20">
            <h3 className="text-4xl text-white mb-8 uppercase tracking-wider">
              Your Support Means Everything
            </h3>

            <div className="grid md:grid-cols-5 gap-4 max-w-4xl mx-auto">
              {appreciationMessages.map((message, index) => (
                <motion.div
                  key={index}
                  className="cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setAppreciation(prev => prev + 1)}
                >
                  <Card className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Heart className="h-8 w-8 text-red-400 mx-auto mb-3 fill-current" />
                      <p className="text-white text-sm uppercase tracking-wider">{message}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Card className="bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border-yellow-500/20 backdrop-blur-sm">
              <CardContent className="p-12">
                <div className="mb-8">
                  <Gift className="h-16 w-16 text-yellow-400 mx-auto" />
                </div>

                <h3 className="text-4xl text-white mb-6 uppercase tracking-wider">
                  Join the Afrosonance Family
                </h3>
                
                <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto">
                  Your energy, your love, your support - it all comes back in the music. 
                  Thank you for making every beat, every melody, every moment possible.
                </p>

                <div className="flex flex-col md:flex-row gap-6 justify-center">
                  <Button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-8 py-4 text-lg uppercase tracking-wider">
                    <Star className="h-5 w-5 mr-2" />
                    Exclusive Access
                  </Button>
                  <Button variant="outline" className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 text-lg uppercase tracking-wider">
                    <Heart className="h-5 w-5 mr-2" />
                    Stay Connected
                  </Button>
                </div>

                {appreciation > 0 && (
                  <div className="mt-8 text-center">
                    <Badge className="bg-yellow-500 text-black text-lg px-6 py-2 uppercase tracking-wider">
                      <Heart className="h-4 w-4 mr-2 fill-current" />
                      {appreciation} Hearts Shared Today
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}