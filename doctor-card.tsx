'use client';

import { Doctor } from '@/types';
import { Star, MapPin, Badge } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DoctorCardProps {
  doctor: Doctor;
  onSelectDoctor: (doctor: Doctor) => void;
}

export function DoctorCard({ doctor, onSelectDoctor }: DoctorCardProps) {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-32 bg-gradient-to-r from-primary/10 to-secondary/10 flex items-center justify-center">
        <span className="text-6xl">{doctor.avatar}</span>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground">{doctor.name}</h3>
        <p className="text-sm font-medium text-primary mb-3">{doctor.specialty}</p>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{doctor.bio}</p>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="font-semibold">{doctor.rating}</span>
            <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge className="w-4 h-4" />
            <span>{doctor.experience} years experience</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{doctor.clinic}</span>
          </div>
        </div>

        <Button
          onClick={() => onSelectDoctor(doctor)}
          disabled={!doctor.available}
          className={`w-full font-semibold py-2 rounded-lg transition-colors ${
            doctor.available
              ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {doctor.available ? 'Book Appointment' : 'Unavailable'}
        </Button>
      </div>
    </div>
  );
}
