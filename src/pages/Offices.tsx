import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MapPin, Search, Phone, ExternalLink } from 'lucide-react';

const Offices = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const offices = [
    { id: 1, name: 'NIMC State Office', type: 'NIMC', city: 'Abuja', state: 'FCT', address: 'Plot 23, Aminu Kano Crescent, Wuse 2' },
    { id: 2, name: 'Nigeria Immigration Service HQ', type: 'Immigration', city: 'Suleja', state: 'Niger', address: 'Herbert Macaulay Way' },
    { id: 3, name: 'CAC Zonal Office', type: 'CAC', city: 'Kano', state: 'Kano', address: 'No. 12, Ibrahim Taiwo Road' },
    { id: 4, name: 'FRSC Command', type: 'FRSC', city: 'Kaduna', state: 'Kaduna', address: 'Ahmadu Bello Way' },
    { id: 5, name: 'INEC State HQ', type: 'INEC', city: 'Enugu', state: 'Enugu', address: 'Independence Layout' },
  ];

  const filteredOffices = offices.filter(o => 
    o.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{t.nav.offices}</h1>
        <p className="text-muted-foreground text-lg">{t.offices.searchBy}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input 
            className="pl-10" 
            placeholder="Search by name or city..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder={t.offices.state} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="abuja">Abuja</SelectItem>
            <SelectItem value="kano">Kano</SelectItem>
            <SelectItem value="kaduna">Kaduna</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder={t.offices.serviceType} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nimc">NIMC</SelectItem>
            <SelectItem value="immigration">Immigration</SelectItem>
            <SelectItem value="cac">CAC</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOffices.map((office) => (
          <Card key={office.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{office.name}</CardTitle>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2 py-1 rounded">
                  {office.type}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary mt-1" />
                  <p>{office.address}, {office.city}, {office.state}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Phone className="h-3 w-3" /> Call
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <ExternalLink className="h-3 w-3" /> Website
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Offices;
