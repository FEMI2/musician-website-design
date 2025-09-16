import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, User, MessageSquare, Instagram, Youtube, Music, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import contactImage from 'figma:asset/44541e1c5de27b346df9f190804b352fef53e2ba.png';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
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
      y: [0, -10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0.5, 1.5, 0.5],
              opacity: [0.1, 0.6, 0.1],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          />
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
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <motion.div
              variants={floatingVariants}
              animate="float"
              className="mb-8"
            >
              <Mail className="h-16 w-16 text-white mx-auto" />
            </motion.div>
            
            <motion.h2
              className="text-6xl text-white mb-6 uppercase tracking-wider"
              animate={{
                textShadow: [
                  '0 0 0 rgba(255, 255, 255, 0)',
                  '0 0 50px rgba(255, 255, 255, 0.3)',
                  '0 0 0 rgba(255, 255, 255, 0)'
                ]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Contact Us
            </motion.h2>
            
            <motion.div
              className="w-32 h-1 bg-white mx-auto mb-6"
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
            
            <motion.p
              className="text-gray-400 text-lg max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Ready to collaborate or just want to say hello? Let's create something amazing together.
            </motion.p>
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Visual Section with Torn Paper Effect */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <motion.div
                className="relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                {/* Main Contact Image */}
                <motion.div
                  className="relative"
                  animate={{
                    boxShadow: [
                      '0 0 0 rgba(255, 255, 255, 0)',
                      '0 25px 70px rgba(255, 255, 255, 0.1)',
                      '0 0 0 rgba(255, 255, 255, 0)'
                    ]
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ImageWithFallback 
                    src={contactImage}
                    alt="Contact Persontee - Studio Session"
                    className="w-full h-auto rounded-lg"
                  />
                </motion.div>

                {/* Floating Contact Info */}
                <motion.div
                  className="absolute top-8 right-8 bg-black/80 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.div
                    className="text-center"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Mail className="h-8 w-8 text-white mx-auto mb-3" />
                    <h3 className="text-2xl text-white mb-2 uppercase tracking-wider">Contact Us</h3>
                    <div className="w-16 h-0.5 bg-white mx-auto mb-4"></div>
                    <p className="text-gray-300 text-sm">Persontee@gmail.com</p>
                  </motion.div>
                </motion.div>

                {/* Floating Social Icons */}
                <div className="absolute bottom-8 left-8 flex space-x-4">
                  {[
                    { icon: Instagram, color: 'from-purple-500 to-pink-500' },
                    { icon: Youtube, color: 'from-red-500 to-red-400' },
                    { icon: Music, color: 'from-green-500 to-green-400' }
                  ].map((social, index) => (
                    <motion.div
                      key={index}
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer`}>
                        <social.icon className="h-6 w-6 text-white" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Contact Information Cards */}
              <motion.div
                variants={itemVariants}
                className="mt-12 space-y-6"
              >
                {[
                  { icon: Mail, title: 'Email', value: 'persontee@gmail.com', color: 'text-blue-400' },
                  { icon: Phone, title: 'Phone', value: '+31 20 123 4567', color: 'text-green-400' },
                  { icon: MapPin, title: 'Location', value: 'Amsterdam, Netherlands', color: 'text-yellow-400' }
                ].map((contact, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-6 p-6 bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 group"
                    whileHover={{ scale: 1.05, x: 10 }}
                    onHoverStart={() => setHoveredElement(contact.title)}
                    onHoverEnd={() => setHoveredElement(null)}
                  >
                    <motion.div
                      className={`w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center ${contact.color} group-hover:bg-gray-700 transition-colors`}
                      animate={{
                        rotate: hoveredElement === contact.title ? [0, 10, -10, 0] : 0,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "easeInOut"
                      }}
                    >
                      <contact.icon className="h-7 w-7" />
                    </motion.div>
                    <div>
                      <h4 className="text-white text-lg uppercase tracking-wider mb-1">{contact.title}</h4>
                      <p className="text-gray-400">{contact.value}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={itemVariants}
            >
              <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700 relative overflow-hidden">
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />

                <CardHeader className="relative z-10">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    >
                      <MessageSquare className="h-8 w-8 text-white" />
                    </motion.div>
                    <CardTitle className="text-2xl text-white uppercase tracking-wider">Send a Message</CardTitle>
                  </div>
                  <p className="text-gray-400 mt-2">Let's start a conversation about your next project</p>
                </CardHeader>

                <CardContent className="relative z-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <label htmlFor="name" className="block text-white text-sm uppercase tracking-wider mb-3">
                          <User className="inline h-4 w-4 mr-2" />
                          Name
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white placeholder-gray-400 focus:border-white transition-colors"
                          placeholder="Your full name"
                        />
                      </motion.div>

                      <motion.div
                        whileFocus={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <label htmlFor="email" className="block text-white text-sm uppercase tracking-wider mb-3">
                          <Mail className="inline h-4 w-4 mr-2" />
                          Email
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white placeholder-gray-400 focus:border-white transition-colors"
                          placeholder="your@email.com"
                        />
                      </motion.div>
                    </div>

                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label htmlFor="subject" className="block text-white text-sm uppercase tracking-wider mb-3">
                        <Star className="inline h-4 w-4 mr-2" />
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white placeholder-gray-400 focus:border-white transition-colors"
                        placeholder="What's this about?"
                      />
                    </motion.div>

                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label htmlFor="message" className="block text-white text-sm uppercase tracking-wider mb-3">
                        <MessageSquare className="inline h-4 w-4 mr-2" />
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white placeholder-gray-400 focus:border-white transition-colors resize-none"
                        placeholder="Tell me about your project, collaboration ideas, or just say hello..."
                      />
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full bg-white text-black hover:bg-gray-200 uppercase tracking-wider py-4 text-lg relative overflow-hidden group"
                      >
                        <AnimatePresence mode="wait">
                          {isSubmitting ? (
                            <motion.div
                              key="loading"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center"
                            >
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="h-5 w-5 border-2 border-black border-t-transparent rounded-full mr-3"
                              />
                              Sending...
                            </motion.div>
                          ) : (
                            <motion.div
                              key="send"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center"
                            >
                              <Send className="h-5 w-5 mr-3" />
                              Send Message
                            </motion.div>
                          )}
                        </AnimatePresence>
                        
                        {/* Hover Effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>

              {/* Additional Contact Options */}
              <motion.div
                variants={itemVariants}
                className="mt-8"
              >
                <Card className="bg-gradient-to-r from-gray-900/40 to-gray-800/40 backdrop-blur-sm border-gray-600">
                  <CardContent className="p-6">
                    <h4 className="text-white text-lg uppercase tracking-wider mb-4">Quick Connect</h4>
                    <div className="flex flex-wrap gap-4">
                      {[
                        { name: 'Collaboration', color: 'bg-blue-500' },
                        { name: 'Booking', color: 'bg-green-500' },
                        { name: 'Interview', color: 'bg-purple-500' },
                        { name: 'General', color: 'bg-gray-500' }
                      ].map((tag, index) => (
                        <motion.div
                          key={tag.name}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Badge 
                            className={`${tag.color} text-white cursor-pointer hover:opacity-80 transition-opacity uppercase tracking-wider`}
                            onClick={() => setFormData(prev => ({ ...prev, subject: tag.name }))}
                          >
                            {tag.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}