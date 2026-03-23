import Link from 'next/link';
import { IoLogoFacebook, IoLogoTwitter, IoLogoInstagram, IoLogoYoutube } from 'react-icons/io5';
import Logo from './Logo';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Get Help',
      links: ['Order Status', 'Shipping & Delivery', 'Returns', 'Payment Options', 'Contact Us'],
    },
    {
      title: 'About Nike',
      links: ['News', 'Careers', 'Investors', 'Sustainability'],
    },
  ];

  return (
    <footer className="bg-nike-black text-nike-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Main Links */}
          <div className="flex flex-col gap-4 font-inter font-bold uppercase text-xs tracking-widest">
            <Link href="#" className="hover:text-nike-grey transition-colors">Gift Cards</Link>
            <Link href="#" className="hover:text-nike-grey transition-colors">Promotions</Link>
            <Link href="#" className="hover:text-nike-grey transition-colors">Find a Store</Link>
            <Link href="#" className="hover:text-nike-grey transition-colors">Become a Member</Link>
            <Link href="#" className="hover:text-nike-grey transition-colors">Send Us Feedback</Link>
          </div>

          {/* Sub Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-inter font-bold uppercase text-xs tracking-widest mb-6">{section.title}</h4>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="font-outfit text-nike-grey text-sm hover:text-nike-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Icons */}
          <div className="flex gap-4">
            <Link href="#" className="bg-nike-grey/30 p-2 rounded-full hover:bg-nike-grey/50 transition-all">
              <IoLogoFacebook className="text-xl" />
            </Link>
            <Link href="#" className="bg-nike-grey/30 p-2 rounded-full hover:bg-nike-grey/50 transition-all">
              <IoLogoTwitter className="text-xl" />
            </Link>
            <Link href="#" className="bg-nike-grey/30 p-2 rounded-full hover:bg-nike-grey/50 transition-all">
              <IoLogoInstagram className="text-xl" />
            </Link>
            <Link href="#" className="bg-nike-grey/30 p-2 rounded-full hover:bg-nike-grey/50 transition-all">
              <IoLogoYoutube className="text-xl" />
            </Link>
          </div>
        </div>

        <div className="border-t border-nike-grey/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
            <div className="space-y-6 max-w-sm">
              <Logo className="w-16 h-16" forceWhite={true} />
              <p className="font-outfit text-sm leading-relaxed text-nike-grey">
                © 2024 Nike, Inc. All Rights Reserved
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 font-outfit text-[10px] text-nike-grey">
              <Link href="#" className="hover:text-nike-white transition-colors">Guides</Link>
              <Link href="#" className="hover:text-nike-white transition-colors">Terms of Sale</Link>
              <Link href="#" className="hover:text-nike-white transition-colors">Terms of Use</Link>
              <Link href="#" className="hover:text-nike-white transition-colors">Nike Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
