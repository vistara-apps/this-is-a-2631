import React from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { Trophy, Users, Target, Award } from 'lucide-react'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About Our Club</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded with passion for nohejbal, our club has been fostering talent and building community for over a decade.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="card">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide a welcoming environment where players of all skill levels can develop their nohejbal abilities, 
                compete at the highest level, and build lasting friendships through our shared love of the sport.
              </p>
            </div>
            <div className="card">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the premier nohejbal club in the region, known for excellence in training, sportsmanship, 
                and community involvement while promoting the growth of nohejbal across all age groups.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-900">150+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-900">25</div>
              <div className="text-gray-600">Championships</div>
            </div>
            <div className="text-center">
              <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-900">12</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-900">5</div>
              <div className="text-gray-600">Professional Coaches</div>
            </div>
          </div>

          {/* History */}
          <div className="card mb-16">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Our History</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-gray-900">2012 - Club Founded</h3>
                <p className="text-gray-600">
                  Started by a group of passionate nohejbal players with the goal of creating a professional training environment.
                </p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-xl font-semibold text-gray-900">2015 - First Championship</h3>
                <p className="text-gray-600">
                  Won our first regional championship, establishing ourselves as a competitive force in the sport.
                </p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-gray-900">2018 - Youth Program Launch</h3>
                <p className="text-gray-600">
                  Expanded to include youth training programs, helping develop the next generation of players.
                </p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h3 className="text-xl font-semibold text-gray-900">2024 - ClubSync Pro Integration</h3>
                <p className="text-gray-600">
                  Modernized our operations with the ClubSync Pro management system for better member experience.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Our Coaching Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-900">John Doe</h3>
                <p className="text-primary font-medium">Head Coach</p>
                <p className="text-gray-600 mt-2">15 years of professional experience</p>
              </div>
              <div className="card text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-900">Jane Smith</h3>
                <p className="text-primary font-medium">Assistant Coach</p>
                <p className="text-gray-600 mt-2">Former national team player</p>
              </div>
              <div className="card text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold text-gray-900">Mike Johnson</h3>
                <p className="text-primary font-medium">Youth Coach</p>
                <p className="text-gray-600 mt-2">Specializes in player development</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AboutPage