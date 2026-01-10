import React from 'react'
import Image from 'next/image'
import Logo from '/public/assets/logo.png'
import {  FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from 'next/link';

const Footer = () => {
  return (
    <div>
      <footer className="bg-black   text-white p-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4">
            <Image src={Logo} alt="Logo" height={190} width={100} className="w-24 h-auto" />
            <span className="text-2xl md:text-4xl">MA BLOGS</span>
          </div>

          <div className="text-center mt-4">
            <p className="text-xs md:text-sm">© MA BLOGS | All rights reserved.</p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end space-x-4 mt-4 md:mt-0">
            <Link href="https://www.linkedin.com/in/mudassir-ali-6399702b7" target="_blank" className="hover:text-blue-500 transition duration-300">
              <FaLinkedin size={25} />
            </Link>
            <Link href="https://github.com/MudassirAli1" target="_blank" className="hover:text-gray-400 transition duration-300">
              <FaGithub size={25} />
            </Link>
            {/* <Link href="/" target="Facebook" className="hover:text-blue-600 transition duration-300">
              <FaFacebookF size={25} />
            </Link> */}
            {/* <Link href="/" target="_blank" className="hover:text-blue-400 transition duration-300">
              <FaTwitter size={25} />
            </Link> */}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer