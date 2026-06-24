import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Search, ChevronRight, BookOpen, Info, CreditCard, CheckCircle, FileCheck } from 'lucide-react';
import { Input } from '../components/ui/input';

const Services = () => {
  const { t } = useLanguage();

  const serviceCategories = [
    {
      id: 'nin',
      title: t.popularServices.nin,
      desc: 'National Identity Number Registration',
      requirements: ['Birth Certificate', 'Proof of Address', 'Passport Photos'],
      steps: ['Visit NIMC Center', 'Submit Biometrics', 'Collect NIN Slip'],
      fees: 'Free for first-time applicants',
    },
    {
      id: 'passport',
      title: t.popularServices.passport,
      desc: 'International Passport Application',
      requirements: ['NIN', 'Birth Certificate', 'Guarantor Form', 'Payment Receipt'],
      steps: ['Apply Online', 'Book Appointment', 'Visit Immigration Office'],
      fees: 'Varies by booklet type',
    },
    {
      id: 'cac',
      title: t.popularServices.cac,
      desc: 'Corporate Affairs Commission - Business Registration',
      requirements: ['Proposed Names', 'Director Details', 'Address Proof'],
      steps: ['Name Search', 'Reserve Name', 'Complete Registration'],
      fees: 'Based on company type',
    },
    {
      id: 'pvc',
      title: t.popularServices.pvc,
      desc: "Permanent Voter's Card Registration",
      requirements: ['Proof of Age', 'Address Proof'],
      steps: ['Online Pre-registration', 'Biometric Capture', 'Card Collection'],
      fees: 'Free',
    },
    {
      id: 'tin',
      title: t.popularServices.tin,
      desc: 'Tax Identification Number',
      requirements: ['NIN/ID', 'Business Name (if applicable)'],
      steps: ['FIRS Portal Application', 'Email Verification', 'TIN Issuance'],
      fees: 'Free',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{t.nav.services}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">{t.description.substring(0, 150)}...</p>
      </div>

      <div className="relative mb-12">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input 
          className="pl-10 py-6 text-lg rounded-2xl border-primary/20 focus:ring-primary shadow-sm" 
          placeholder="Search for a service (e.g., NIN, Passport)..." 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {serviceCategories.map((service) => (
          <Card key={service.id} className="flex flex-col border-primary/5 hover:border-primary transition-colors">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-xl">{service.title}</CardTitle>
              <CardDescription>{service.desc}</CardDescription>
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-primary mb-3">
                    <BookOpen className="h-4 w-4" />
                    {t.services.requirements}
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {service.requirements.map((req, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-primary mb-3">
                    <FileCheck className="h-4 w-4" />
                    {t.services.steps}
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {service.steps.map((step, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="bg-primary/10 text-primary w-5 h-5 rounded-full text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-semibold text-primary mb-3">
                    <CreditCard className="h-4 w-4" />
                    {t.services.fees}
                  </h4>
                  <p className="text-sm font-medium bg-muted p-2 rounded-md">{service.fees}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t">
                <Button className="w-full gap-2">
                  View Full Guide <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;
