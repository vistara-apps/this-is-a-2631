import React from 'react'
import { useClub } from '../contexts/ClubContext'
import { Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const { clubData } = useClub()

  return (
    <footer className="bg-dark-primary text-white py-8">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Club Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{clubData.name}</h3>
            <p className="text-gray-300 mb-4">{clubData.publicInfo}</p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>{clubData.contactEmail}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>{clubData.contactPhone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Sports Complex, Prague</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/" className="block hover:text-accent transition-colors duration-200">Home</a>
              <a href="/about" className="block hover:text-accent transition-colors duration-200">About</a>
              <a href="/membership" className="block hover:text-accent transition-colors duration-200">Membership</a>
              <a href="/contact" className="block hover:text-accent transition-colors duration-200">Contact</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">© 2024 ClubSync Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer