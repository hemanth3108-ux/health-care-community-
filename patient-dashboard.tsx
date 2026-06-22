'use client';

import { useState } from 'react';
import { User, Appointment, Doctor } from '@/types';
import { DoctorCard } from './doctor-card';
import { AppointmentModal } from './appointment-modal';
import { Button } from '@/components/ui/button';
import { mockDoctors, mockAppointments } from '@/lib/mock-data';
import { Calendar, Clock, CheckCircle, AlertCircle, Search } from 'lucide-react';

interface PatientDashboardProps {
  user: User;
  onLogout: () => void;
  appointments: Appointment[];
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'patientId' | 'createdAt'>) => void;
}

export function PatientDashboard({
  user,
  onLogout,
  appointments,
  onBookAppointment,
}: PatientDashboardProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('');

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = !filterSpecialty || doctor.specialty === filterSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const specialties = Array.from(new Set(mockDoctors.map((d) => d.specialty)));

  const getDoctorName = (doctorId: string) => {
    return mockDoctors.find((d) => d.id === doctorId)?.name || 'Unknown Doctor';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🏥</span>
            <div>
              <h1 className="text-2xl font-bold text-foreground">MediBook</h1>
              <p className="text-xs text-muted-foreground">Patient Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <Button onClick={onLogout} className="bg-muted text-muted-foreground hover:bg-muted/80">
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upcoming Appointments */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Your Appointments</h2>

          {appointments.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No appointments booked yet. Schedule one below!</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {appointments.map((apt) => (
                <div key={apt.id} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-foreground">{getDoctorName(apt.doctorId)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {mockDoctors.find((d) => d.id === apt.doctorId)?.specialty}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(apt.status)}`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{apt.time}</span>
                    </div>
                  </div>

                  {apt.notes && (
                    <p className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
                      {apt.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Search and Filter */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Find a Doctor</h2>

          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <Search className="inline-block w-4 h-4 mr-2" />
                Search by Name
              </label>
              <input
                type="text"
                placeholder="Dr. Sarah, Dr. James..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Filter by Specialty
              </label>
              <select
                value={filterSpecialty}
                onChange={(e) => setFilterSpecialty(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Specialties</option>
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onSelectDoctor={setSelectedDoctor}
              />
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No doctors found matching your criteria.</p>
            </div>
          )}
        </section>
      </main>

      <AppointmentModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBook={onBookAppointment}
      />
    </div>
  );
}
