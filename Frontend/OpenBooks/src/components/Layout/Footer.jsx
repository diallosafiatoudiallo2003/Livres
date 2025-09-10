import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, Mail, Phone, MapPin, 
  Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowUp 
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: "Liens rapides",
      links: [
        { name: "Accueil", href: "/" },
        { name: "Catalogue", href: "/search" },
        { name: "Ma Bibliothèque", href: "/library" },
        { name: "Mon Profil", href: "/profile" },
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Centre d'aide", href: "/help" },
        { name: "Contact", href: "/contact" },
        { name: "FAQ", href: "/faq" },
        { name: "Statut", href: "/status" },
      ]
    },
    {
      title: "Légal",
      links: [
        { name: "Conditions d'utilisation", href: "/terms" },
        { name: "Politique de confidentialité", href: "/privacy" },
        { name: "Cookies", href: "/cookies" },
        { name: "Mentions légales", href: "/legal" },
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } })
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent-500/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        {/* Section principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">

          {/* Logo + description + social */}
          <div className="lg:col-span-4">
            <motion.div 
              className="flex items-center space-x-3 mb-6"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                OpenBooks
              </span>
            </motion.div>
            
            <motion.p 
              className="text-gray-300 mb-8 text-base leading-relaxed max-w-md"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.2}
              viewport={{ once: true }}
            >
              Découvrez des milliers de livres numériques et profitez d'une expérience de lecture exceptionnelle avec des fonctionnalités modernes.
            </motion.p>
            
            <motion.div 
              className="flex space-x-4 flex-wrap"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.3}
              viewport={{ once: true }}
            >
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Liens */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {footerLinks.map((section, i) => (
              <motion.div
                key={section.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={0.1 * i}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-6 text-white">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, j) => (
                    <motion.li
                      key={link.name}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="show"
                      custom={0.2 + 0.05 * j}
                      viewport={{ once: true }}
                    >
                      <Link 
                        to={link.href} 
                        className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section contact */}
        <motion.div 
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {[ 
            { icon: Mail, label: "Email", value: "contact@openbooks.com", color: "bg-primary-600" },
            { icon: Phone, label: "Téléphone", value: "+224 622027700", color: "bg-accent-600" },
            { icon: MapPin, label: "Adresse", value: "Conakry, Guinée", color: "bg-green-600" }
          ].map((info, i) => (
            <div key={info.label} className="flex items-center space-x-4">
              <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center`}>
                <info.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">{info.label}</p>
                <p className="text-white font-medium">{info.value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bas du footer */}
        <div className="border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <motion.p 
            className="text-gray-400 text-sm"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            © 2024 OpenBooks. Tous droits réservés.
          </motion.p>
          
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            custom={0.2}
            viewport={{ once: true }}
          >
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-xl flex items-center justify-center text-white transition-all duration-200"
              title="Retour en haut"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
