"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import Trending from '@/components/ui/trending'

const Hero = () => {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
          <div className="mb-8" style={{animation: 'fadeInDown 0.8s ease-out'}}>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg" style={{textShadow: '0 0 30px rgba(255, 255, 255, 0.3)'}}>
              Welcome to MA BLOGS
            </h1>
          </div>

          <div className="mb-8 max-w-2xl" style={{animation: 'fadeInUp 0.8s ease-out 0.2s both'}}>
            <p className="text-xl md:text-2xl text-gray-300">
              Discover a variety of topics and insights. Join me on this journey of exploration and learning!
            </p>
          </div>

          <div className="flex flex-row gap-4" style={{animation: 'fadeInUp 0.8s ease-out 0.4s both'}}>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/Blog'}
              className="px-8 py-3 text-lg border-white text-white hover:bg-white/10 hover:border-gray-300 transition-all duration-300 transform hover:scale-105"
            >
              My Blogs
            </Button>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/About'}
              className="px-8 py-3 text-lg border-white text-white hover:bg-white/10 hover:border-gray-300 transition-all duration-300 transform hover:scale-105"
            >
              About Us
            </Button>
          </div>
        </div>

        <style>{`
          @keyframes fadeInDown {
            from {
              opacity: 0;
              transform: translateY(-30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>

      <Trending />
    </>
  )
}

export default Hero