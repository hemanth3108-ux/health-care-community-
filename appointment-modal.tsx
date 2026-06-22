'use client';

import { useState } from 'react';
import { Doctor, Appointment } from '@/types';
import { Button } from '@/components/ui/button';
import { X, Calendar, Clock } from 'lucide-react';

interface AppointmentModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  onBook: (appointment: Omit<Appointment, 'id' | 'patientId' | 'createdAt'>) => void;
}

const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
];

export function AppointmentModal({ doctor, onClose, onBook }: AppointmentModalProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');

  if (!doctor) return null;

  const handleBook = () => {
    if (selectedDate && selectedTime) {
      onBook({
        doctorId: doctor.id,
        date: selectedDate,
        time: selectedTime,
        status: 'pending',
        notes: notes || undefined,
      });
      setSelectedDate('');
      setSelectedTime('');
      setNotes('');
      onClose();
    }
  };

  // Get min date (today) and max date (30 days ahead)
  const today = new Date();
  const minDate = today.toISOString().split('T')[0];
  const maxDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Book Appointment</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-lg">
            <span className="text-4xl">{doctor.avatar}</span>
            <div>
              <p className="font-semibold text-foreground">{doctor.name}</p>
              <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Calendar className="inline-block w-4 h-4 mr-2" />
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={minDate}
              max={maxDate}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Clock className="inline-block w-4 h-4 mr-2" />
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 px-2 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === time
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any specific symptoms or concerns?"
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            onClick={onClose}
            className="flex-1 bg-muted text-muted-foreground hover:bg-muted/80"
          >
            Cancel
          </Button>
          <Button
            onClick={handleBook}
            disabled={!selectedDate || !selectedTime}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:bg-muted disabled:text-muted-foreground"
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  );
}
