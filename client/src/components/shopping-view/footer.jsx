import { Link } from "react-router-dom";
import { ShoppingBag, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Separator } from "../ui/separator";

function ShoppingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white mt-auto">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/shop/home" className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-white" />
              <span className="font-bold text-xl text-white">UrbanVibe</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop destination for the latest fashion trends and accessories. 
              Shop with confidence and style.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-singhal-514317256/"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/shop/home"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/listing"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/account"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/checkout"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Categories</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/shop/listing?category=men"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Men's Fashion
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/listing?category=women"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Women's Fashion
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/listing?category=kids"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Kids
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/listing?category=accessories"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/shop/listing?category=footwear"
                  className="text-gray-400 hover:text-white transition-colors text-sm block"
                >
                  Footwear
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  support@urbanvibe.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Fashion Street,<br />
                  Jaipur, Rajasthan, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>
            © {currentYear} UrbanVibe E-commerce. All rights reserved.
          </p>
          <p className="text-center md:text-right">
            Developed by{" "}
            <span className="font-semibold text-white">Ankit Kumar Singhal</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default ShoppingFooter;

