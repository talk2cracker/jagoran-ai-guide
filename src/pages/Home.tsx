import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageSquare, Search, FileText, Info } from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();

  const services = [
    { id: 'nin', name: t.popularServices.nin, icon: <Info className="h-8 w-8 text-primary" />, image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/nin-enrollment-center-4609efcd-1782272194012.webp' },
    { id: 'passport', name: t.popularServices.passport, icon: <FileText className="h-8 w-8 text-primary" />, image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/passport-service-60929652-1782254515931.webp' },
    { id: 'drivers', name: t.popularServices.driversLicense, icon: <CheckCircle2 className="h-8 w-8 text-primary" />, image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/driver-s-license-service-5366c1a5-1782272192835.webp' },
    { id: 'cac', name: t.popularServices.cac, icon: <FileText className="h-8 w-8 text-primary" />, image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/cac-service-44b685f0-1782254516091.webp' },
    { id: 'pvc', name: t.popularServices.pvc, icon: <CheckCircle2 className="h-8 w-8 text-primary" />, image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/permanent-voter-card--pvc-1e041c79-1782272192604.webp' },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/c2b77793-cd67-4dfe-9a57-1426dd5ffb47/hero-image-92c9f871-1782254516322.webp"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6 max-w-4xl mx-auto leading-tight"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-200"
          >
            {t.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-primary/20 transition-all">
                {t.hero.cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/ai-assistant">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 px-8 py-6 text-lg rounded-full">
                <MessageSquare className="mr-2 h-5 w-5" />
                {t.nav.aiAssistant}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">{t.popularServices.title}</h2>
          <Link to="/services" className="text-primary font-medium hover:underline flex items-center gap-1">
            {t.nav.services} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer group border-primary/10">
                <CardHeader className="p-0 overflow-hidden h-32 relative">
                  {service.image ? (
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                      {service.icon}
                    </div>
                  )}
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-base font-semibold group-hover:text-primary transition-colors">
                    {service.name}
                  </CardTitle>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why JAG Hausa */}
      <section className="bg-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t.whyUs.title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.description.substring(0, 150)}...
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {t.whyUs.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 flex flex-col items-center text-center hover:border-primary transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Callout */}
      <section className="container mx-auto px-4">
        <div className="bg-secondary rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full -ml-20 -mb-20 blur-3xl" />
          
          <div className="flex-1 z-10">
            <h2 className="text-3xl font-bold mb-4">{t.nav.aiAssistant}</h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              {t.ai.exampleAnswer}
            </p>
            <Link to="/ai-assistant">
              <Button size="lg" className="bg-white text-secondary hover:bg-gray-100 px-8 py-6 rounded-full font-bold">
                {t.ai.hausaChat}
              </Button>
            </Link>
          </div>
          <div className="flex-1 z-10 flex justify-center">
            <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center border border-white/20 animate-pulse">
              <MessageSquare className="h-24 w-24 text-white" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
