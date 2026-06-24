import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from 'react-router-dom';
import { Phone, Shield } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-primary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">JAG Hausa</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              {t.tagline}
            </p>
            <div className="flex items-center gap-2 p-3 bg-white/10 rounded-lg text-sm italic">
              <Shield className="h-5 w-5 shrink-0" />
              <span>{t.disclaimer}</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">{t.nav.services}</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">NIN Registration</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Passport Application</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Business Registration (CAC)</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Voter's Card (PVC)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">{t.emergency.title}</h4>
            <ul className="space-y-2 text-primary-foreground/70 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-3 w-3" /> {t.emergency.police}: 112 / 999</li>
              <li className="flex items-center gap-2"><Phone className="h-3 w-3" /> {t.emergency.fire}: 112</li>
              <li className="flex items-center gap-2"><Phone className="h-3 w-3" /> {t.emergency.frsc}: 122</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-primary-foreground/50">
          <div className="flex flex-col items-center gap-4 mb-6">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 max-w-lg mx-auto">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/attachments/a75b6296-eb0b-4dde-893e-cf4691a9a1b5/1782255442588_CoEditor_VID_20260622_143408.jpeg" 
                alt="Mustapha Hashim Maigoro" 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
              />
              <div className="text-left">
                <p className="font-semibold text-white text-base">Design and Developed by Mustapha Hashim Maigoro</p>
                <p className="text-primary-foreground/70 text-sm mt-1">08060220688 | mmhashim.ug@atbu.edu.ng</p>
              </div>
            </div>
          </div>
          <p>© {new Date().getFullYear()} JAG Hausa. Built to empower Nigerians.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
