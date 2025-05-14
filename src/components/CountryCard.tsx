
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CountryCardProps {
  id: string;
  name: string;
  imageUrl: string;
  price: string;
  processingTime: string;
  visaType: string;
}

const CountryCard = ({ id, name, imageUrl, price, processingTime, visaType }: CountryCardProps) => {
  return (
    <Link to={`/country/${id}`}>
      <Card className="country-card overflow-hidden h-full border border-gray-200 hover:border-brand-blue">
        <div className="relative h-48 w-full overflow-hidden">
          <img 
            src={imageUrl} 
            alt={`${name} visa`} 
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-3 right-3 bg-brand-blue hover:bg-brand-blue">{visaType}</Badge>
        </div>
        <CardContent className="p-5">
          <h3 className="text-lg font-semibold mb-2">{name} Visa</h3>
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <div>Price from</div>
            <div className="font-medium text-brand-blue">{price}</div>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <div>Processing time</div>
            <div className="font-medium">{processingTime}</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CountryCard;
