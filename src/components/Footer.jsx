import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <hr />

      <footer className="py-12">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="flex flex-col items-center justify-center">
            
          
            <div className="flex space-x-6">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <FaFacebook className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <FaInstagram className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
              </a>
              <a href="https://www.twitter.com/" target="_blank" rel="noreferrer">
                <FaTwitter className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <FaLinkedin className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
              </a>
            </div>

            {/* for Copyright */}
            <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col items-center">
              <p className="text-sm">
                &copy;2024 Your company. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer;
