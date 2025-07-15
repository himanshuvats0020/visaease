
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';

interface CountryCardProps {
  id: string;
  name: string;
  imageUrl: string;
  processingTime: string;
  visaType: string;
}

const CountryCard = ({ id, name, imageUrl, processingTime, visaType }: CountryCardProps) => {
  return (
    <Link to={`/country/${id}`}>
      <Card className="country-card group overflow-hidden h-full border-0 bg-white shadow-md hover:shadow-lg">
        <div className="relative h-56 w-full overflow-hidden">
          <img 
            src={imageUrl} 
            alt={`${name} visa`} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground shadow-lg">
            {visaType}
          </Badge>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-xl font-bold mb-1">{name} Visa</h3>
            <p className="text-white/90 text-sm flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {processingTime}
            </p>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Popular destination</span>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Apply Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CountryCard;
