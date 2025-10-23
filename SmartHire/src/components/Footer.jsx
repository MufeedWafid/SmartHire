import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4 mt-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-4">Smart Hire</h3>
          <p>Helping students find flexible part-time employment opportunities since 2023.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-300">For Students</a></li>
            <li><a href="#" className="hover:text-blue-300">For Employers</a></li>
            <li><a href="#" className="hover:text-blue-300">About Us</a></li>
            <li><a href="#" className="hover:text-blue-300">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p>Email: info@smarthire.com</p>
          <p>Phone: (555) 123-4567</p>
        </div>
      </div>
      <div className="container mx-auto mt-8 pt-4 border-t border-gray-700 text-center">
        <p>© 2025 Smart Hire. All rights reserved.</p>
      </div>
    </footer>
  );
}