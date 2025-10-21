import React from 'react';

// ইমেজের জন্য: আপনার পাথে 'productImage' যথেষ্ট, 'footerimg' অপ্রয়োজনীয়।
import productImage from '../assets/scooter.png'; // <--- এই পাথটি আপনার ফাইলের অবস্থান অনুযায়ী পরিবর্তন করুন

// আইকনগুলি গুছিয়ে শুধুমাত্র একটি লাইনে ইমপোর্ট করা হলো
// Note: আমি FaTwitter এবং FaInstagram ব্যবহার করছি, যা FaFacebookF এর সাথে একই লাইব্রেরি থেকে এসেছে।
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'; 


const Footer = () => {
  return (
    // Tailwind CSS ক্লাস React-এ className হিসেবে ব্যবহার করা হয়েছে
    <footer className="bg-[#42454A] text-white"> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center lg:items-end pt-12 lg:pt-0">
          
          <div className="w-full lg:w-1/2 relative h-96 lg:h-auto overflow-hidden">
            {/* productImage ভেরিয়েবলটি src-এ ব্যবহার করা হয়েছে */}
            <img 
              src={ productImage} 
              alt="Product Image" 
              className="
                w-full h-full 
                object-cover 
                transform 
                lg:scale-125 lg:translate-x-12 
                xl:scale-110 xl:translate-x-10 
                2xl:scale-100 
                lg:absolute lg:bottom-0 
                opacity-90 
                max-h-[500px]
              "
            />
          </div>

          <div className="w-full lg:w-1/2 flex justify-end py-12 lg:py-24 text-sm">
            <div className="grid grid-cols-3 gap-8 md:gap-16 w-full max-w-lg">

              {/* Column 1: About */}
              <div>
                <h4 className="font-bold text-lg mb-4">About</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Company</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Teams</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Profile</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Careers</a></li>
                </ul>
              </div>

              {/* Column 2: Resources */}
              <div>
                <h4 className="font-bold text-lg mb-4">Resources</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Contact</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Application</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">FQA Features</a></li>
                </ul>
              </div>

              {/* Column 3: Legals & Social */}
              <div>
                <h4 className="font-bold text-lg mb-4">Legals</h4>
                <ul className="space-y-2 mb-6">
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Copyright Privacy</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Policy Disclaimer</a></li>
                  <li><a href="#" className="hover:underline text-gray-300 hover:text-white">Terms</a></li>
                </ul>
                
                {/* আইকন ব্যবহার: FaTwitter এবং FaInstagram ব্যবহার করা হলো */}
                <div className="flex space-x-3 mt-4">
                  <a href="#" className="text-gray-300 hover:text-white"><FaFacebookF className="text-xl" /></a>
                  <a href="#" className="text-gray-300 hover:text-white"><FaTwitter className="text-xl" /></a>
                  <a href="#" className="text-gray-300 hover:text-white"><FaInstagram className="text-xl" /></a>
                </div>
              </div>
            </div>
          </div>

        </div>
        
        <div className="py-4 border-t border-gray-700 mt-4 text-center text-gray-500 text-xs">
          © Copyright 2021. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer;