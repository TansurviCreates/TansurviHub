import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { BookOpen, Wrench, Calendar, FileText, GraduationCap, Users, ClipboardList, HelpCircle, BookA, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDynamicContent } from '@/hooks/useDynamicContent';
import { motion } from 'framer-motion';
import heroImage from '@assets/stock_images/modern_students_stud_4ef6afba.jpg';
import heroVideo from '@assets/2340-157269921_small_1758829758503.mp4';

const Home: React.FC = () => {
  const { data: homeTitle, isLoading: titleLoading } = useDynamicContent('home_title', 'Welcome to Tansurvi\'s Hub');
  const { data: homeSubtitle, isLoading: subtitleLoading } = useDynamicContent('home_subtitle', 'Your comprehensive educational platform for MSBTE students. Access previous year papers, explore DTE electronic projects, stay updated with events, and enhance your learning journey.');
  
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => 
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Animation variants (respecting reduced motion)
  const buttonHover = !prefersReducedMotion ? {
    scale: 1.05,
    y: -2,
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    transition: { 
      type: "spring", 
      stiffness: 400, 
      damping: 10 
    }
  } : {};

  const buttonTap = !prefersReducedMotion ? {
    scale: 0.95,
    transition: { duration: 0.1 }
  } : {};

  const containerVariants = !prefersReducedMotion ? {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  } : {
    hidden: { opacity: 1 },
    visible: { opacity: 1 }
  };

  const itemVariants = !prefersReducedMotion ? {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  } : {
    hidden: { opacity: 1 },
    visible: { opacity: 1 }
  };

  const cardVariants = !prefersReducedMotion ? {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  } : {
    hidden: { opacity: 1 },
    visible: { opacity: 1 },
    hover: {}
  };

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPaused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      setIsVideoPaused(!isVideoPaused);
    }
  };

  const handleVideoError = () => {
    setVideoError(true);
  };
  
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section with Video Background */}
      <div className="relative overflow-hidden min-h-screen text-white">
        {/* Video Background (only if motion is allowed and no error) */}
        {!prefersReducedMotion && !videoError && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={handleVideoError}
            poster={heroImage}
            aria-label="Background video"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        
        {/* Static Background Fallback */}
        {(prefersReducedMotion || videoError) && (
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${heroImage})` 
            }}
          />
        )}
        
        {/* Video Controls (only shown when video is playing) */}
        {!prefersReducedMotion && !videoError && (
          <button
            onClick={toggleVideo}
            className="absolute top-6 right-6 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label={isVideoPaused ? "Play background video" : "Pause background video"}
          >
            {isVideoPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
        )}
        
        {/* Hero Content */}
        <motion.div 
          className="relative z-10 container mx-auto px-4 py-24 min-h-screen flex flex-col justify-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl" 
            data-testid="text-hero-title" 
            style={{textShadow: '3px 3px 6px rgba(0,0,0,0.9), 1px 1px 2px rgba(0,0,0,0.8)'}}
            variants={itemVariants}
          >
            {titleLoading ? 'Loading...' : homeTitle}
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-white drop-shadow-xl" 
            data-testid="text-hero-description" 
            style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.6)'}}
            variants={itemVariants}
          >
            {subtitleLoading ? 'Loading...' : homeSubtitle}
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              <Button asChild size="lg" variant="secondary" className="backdrop-blur-md bg-black/40 hover:bg-black/50 text-white border-2 border-black/60 hover:border-black/70 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-white/20">
                <Link href="/papers" data-testid="button-model-answer-papers">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Model Answer Papers
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              <Button asChild size="lg" variant="outline" className="backdrop-blur-md bg-purple-700/70 hover:bg-purple-800/80 text-white border-2 border-purple-900/80 hover:border-purple-900 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-400/30">
                <Link href="/projects" data-testid="button-microprojects">
                  <Wrench className="w-5 h-5 mr-2" />
                  Microprojects
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              <Button asChild size="lg" variant="outline" className="backdrop-blur-md bg-blue-700/70 hover:bg-blue-800/80 text-white border-2 border-blue-900/80 hover:border-blue-900 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-400/30">
                <Link href="/assignments" data-testid="button-assignments">
                  <ClipboardList className="w-5 h-5 mr-2" />
                  Assignments
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              <Button asChild size="lg" variant="outline" className="backdrop-blur-md bg-yellow-600/80 hover:bg-yellow-700/90 text-black border-2 border-yellow-800/90 hover:border-yellow-900 font-medium shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-400/30">
                <Link href="/msbte-imp" data-testid="button-msbte-imp">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  MSBTE IMP
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={buttonHover}
              whileTap={buttonTap}
            >
              <Button asChild size="lg" variant="outline" className="backdrop-blur-md bg-pink-700/70 hover:bg-pink-800/80 text-white border-2 border-pink-900/80 hover:border-pink-900 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-pink-400/30">
                <Link href="/syllabus" data-testid="button-syllabus">
                  <BookA className="w-5 h-5 mr-2" />
                  Syllabus
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Features Section */}
      <motion.div 
        className="container mx-auto px-4 py-16"
        initial={!prefersReducedMotion ? { opacity: 0 } : { opacity: 1 }}
        whileInView={!prefersReducedMotion ? { opacity: 1 } : { opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="text-center mb-12"
          initial={!prefersReducedMotion ? { opacity: 0, y: 30 } : { opacity: 1 }}
          whileInView={!prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-4" data-testid="text-features-title">
            Everything You Need for Academic Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive suite of educational resources designed specifically for MSBTE students.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: 5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <BookOpen className="w-10 h-10 text-blue-600 mb-2" />
                </motion.div>
                <CardTitle>Model Answer Papers</CardTitle>
                <CardDescription>
                  Previous Semester Papers - Access question papers organized by subjects, streams, and examination periods from Summer 2024 to Winter 2021.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700">
                    <Link href="/papers" data-testid="button-view-papers">
                      View Papers
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: -5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Wrench className="w-10 h-10 text-green-600 mb-2" />
                </motion.div>
                <CardTitle>Microprojects</CardTitle>
                <CardDescription>
                  Explore 19 innovative electronic microprojects with detailed components, pricing, and implementation guides.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-green-50 hover:border-green-300 hover:text-green-700">
                    <Link href="/projects" data-testid="button-view-projects">
                      View Projects
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: 5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <FileText className="w-10 h-10 text-purple-600 mb-2" />
                </motion.div>
                <CardTitle>Assignments</CardTitle>
                <CardDescription>
                  Download and submit assignments for all subjects with clear instructions and deadlines.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700">
                    <Link href="/assignments" data-testid="button-view-assignments">
                      View Assignments
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: -5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Calendar className="w-10 h-10 text-red-600 mb-2" />
                </motion.div>
                <CardTitle>Events</CardTitle>
                <CardDescription>
                  Stay updated with college events, workshops, seminars, and important academic announcements.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-red-50 hover:border-red-300 hover:text-red-700">
                    <Link href="/events" data-testid="button-view-events">
                      View Events
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: 5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <GraduationCap className="w-10 h-10 text-orange-600 mb-2" />
                </motion.div>
                <CardTitle>Stream-Specific Content</CardTitle>
                <CardDescription>
                  Content organized by streams: Computer, Civil, Mechanical, and ENTC for targeted learning.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700">
                    <Link href="/dashboard" data-testid="button-view-dashboard">
                      View Dashboard
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div 
            variants={cardVariants}
            whileHover={!prefersReducedMotion ? "hover" : {}}
          >
            <Card className="transition-all duration-300 cursor-pointer border-0 shadow-md">
              <CardHeader>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.1, rotate: -5 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Users className="w-10 h-10 text-teal-600 mb-2" />
                </motion.div>
                <CardTitle>Community Support</CardTitle>
                <CardDescription>
                  Connect with fellow students, share resources, and collaborate on projects and studies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div 
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}} 
                  whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                >
                  <Button asChild variant="outline" className="w-full transition-all duration-300 hover:bg-teal-50 hover:border-teal-300 hover:text-teal-700">
                    <Link href="/donate" data-testid="button-support-community">
                      Support Community
                    </Link>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subjects Section */}
      <motion.div 
        className="bg-gray-50 dark:bg-gray-900 py-16"
        initial={!prefersReducedMotion ? { opacity: 0 } : { opacity: 1 }}
        whileInView={!prefersReducedMotion ? { opacity: 1 } : { opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={!prefersReducedMotion ? { opacity: 0, y: 30 } : { opacity: 1 }}
            whileInView={!prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-4" data-testid="text-subjects-title">
              Available Subjects
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive resources available for all major subjects in the MSBTE curriculum.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              'Data Structure Using C',
              'Database Management System',
              'Digital Techniques',
              'Object Oriented Programming Using C++',
              'Computer Graphics',
              'Essence of Indian Constitution'
            ].map((subject, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={!prefersReducedMotion ? { 
                  scale: 1.05, 
                  y: -4,
                  boxShadow: "0 10px 20px rgba(0,0,0,0.1)" 
                } : {}}
                className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border text-center cursor-pointer transition-all duration-300 hover:border-blue-300"
                data-testid={`subject-${subject.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <h3 className="font-semibold text-sm">{subject}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 text-white py-16"
        initial={!prefersReducedMotion ? { opacity: 0 } : { opacity: 1 }}
        whileInView={!prefersReducedMotion ? { opacity: 1 } : { opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="container mx-auto px-4 text-center"
          initial={!prefersReducedMotion ? { opacity: 0, y: 40 } : { opacity: 1 }}
          whileInView={!prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.h2 
            className="text-3xl font-bold mb-4" 
            data-testid="text-cta-title"
            initial={!prefersReducedMotion ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
            whileInView={!prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Ready to Start Your Learning Journey?
          </motion.h2>
          <motion.p 
            className="text-lg mb-8 opacity-90"
            initial={!prefersReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
            whileInView={!prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Join thousands of MSBTE students who trust Tansurvi's Hub for their academic success.
          </motion.p>
          <motion.div
            initial={!prefersReducedMotion ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
            whileInView={!prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={!prefersReducedMotion ? { scale: 1.05, y: -2 } : {}}
            whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
          >
            <Button asChild size="lg" variant="secondary" className="transition-all duration-300 hover:shadow-lg hover:shadow-white/20">
              <Link href="/register" data-testid="button-get-started">
                Get Started - It's Free!
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;