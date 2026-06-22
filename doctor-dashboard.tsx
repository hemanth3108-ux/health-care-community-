'use client';

import { User, Appointment } from '@/types';
import { Button } from '@/components/ui/button';
import { mockDoctors, mockAppointments } from '@/lib/mock-data';
import { Calendar, Clock, User as UserIcon, Phone, MapPin } from 'lucide-react';

interface DoctorDashboardProps {
  user: User;
  onLogout: () => void;
  appointments: Appointment[];
}

export function DoctorDashboard({ user, onLogout, appointments }: DoctorDashboardProps) {
  const doctor = mockDoctors.find((d) => d.name === user.name);
  const myAppointments = appointments.filter((apt) => apt.doctorId === doctor?.id);

  const getPatientName = (index: number) => `Patient ${index + 1}`;

  const confirmedApts = myAppointments.filter((apt) => apt.status === 'confirmed').length;
  const pendingApts = myAppointments.filter((apt) => apt.status === 'pending').length;
  const completedApts = myAppointments.filter((apt) => apt.status === 'completed').length;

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
              <p className="text-xs text-muted-foreground">Doctor Portal</p>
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
        {/* Profile Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-border">
            <div className="flex items-start gap-6">
              <span className="text-7xl">{doctor?.avatar}</span>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-foreground">{doctor?.name}</h2>
                <p className="text-lg text-primary font-semibold mt-1">{doctor?.specialty}</p>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>{doctor?.clinic}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-5 h-5" />
                    <span>{user.phone || '+1 (555) 000-0000'}</span>
                  </div>
                </div>

                <p className="text-foreground mt-4">{doctor?.bio}</p>

                <div className="flex gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{doctor?.experience}</div>
                    <div className="text-xs text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{doctor?.rating}</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{doctor?.reviews}</div>
                    <div className="text-xs text-muted-foreground">Reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Appointment Statistics</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmed Appointments</p>
                  <p className="text-4xl font-bold text-green-600 mt-2">{confirmedApts}</p>
                </div>
                <div className="text-4xl">✓</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Approvals</p>
                  <p className="text-4xl font-bold text-yellow-600 mt-2">{pendingApts}</p>
                </div>
                <div className="text-4xl">⏳</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed Appointments</p>
                  <p className="text-4xl font-bold text-blue-600 mt-2">{completedApts}</p>
                </div>
                <div className="text-4xl">✅</div>
              </div>
            </div>
          </div>
        </section>

        {/* Appointments */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">Scheduled Appointments</h2>

          {myAppointments.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No appointments scheduled yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {myAppointments.map((apt, index) => (
                <div
                  key={apt.id}
                  className="bg-card border border-border rounded-xl p-6 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                      👤
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{getPatientName(index)}</h3>
                      <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {apt.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {apt.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {apt.notes && (
                      <div className="text-xs text-muted-foreground bg-muted/30 px-3 py-2 rounded-lg max-w-xs">
                        {apt.notes}
                      </div>
                    )}
                    <span
                      className={`px-4 py-2 rounded-full text-xs font-semibold capitalize whitespace-nowrap ${getStatusColor(apt.status)}`}
                    >
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
