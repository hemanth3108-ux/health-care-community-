'use client';

import { User, Appointment } from '@/types';
import { Button } from '@/components/ui/button';
import { mockDoctors, mockAppointments } from '@/lib/mock-data';
import { Users, Calendar, Stethoscope, TrendingUp } from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
  appointments: Appointment[];
}

export function AdminDashboard({ user, onLogout, appointments }: AdminDashboardProps) {
  const totalAppointments = appointments.length;
  const confirmedAppointments = appointments.filter((apt) => apt.status === 'confirmed').length;
  const pendingAppointments = appointments.filter((apt) => apt.status === 'pending').length;
  const completedAppointments = appointments.filter((apt) => apt.status === 'completed').length;

  const appointmentsByDoctor = mockDoctors.map((doctor) => ({
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    total: appointments.filter((apt) => apt.doctorId === doctor.id).length,
  }));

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
              <p className="text-xs text-muted-foreground">Administration Panel</p>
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
        {/* Key Statistics */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Dashboard Overview</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Appointments</p>
                  <p className="text-4xl font-bold text-primary mt-2">{totalAppointments}</p>
                </div>
                <Calendar className="w-10 h-10 text-primary/30" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmed</p>
                  <p className="text-4xl font-bold text-green-600 mt-2">{confirmedAppointments}</p>
                </div>
                <div className="text-4xl">✓</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-4xl font-bold text-yellow-600 mt-2">{pendingAppointments}</p>
                </div>
                <div className="text-4xl">⏳</div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-4xl font-bold text-blue-600 mt-2">{completedAppointments}</p>
                </div>
                <div className="text-4xl">✅</div>
              </div>
            </div>
          </div>
        </section>

        {/* Doctor Performance */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Doctor Performance</h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Doctor Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Specialty</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Appointments</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsByDoctor.map((item) => (
                    <tr key={item.doctorId} className="border-b border-border hover:bg-muted/20">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">
                            {mockDoctors.find((d) => d.id === item.doctorId)?.avatar}
                          </span>
                          <span className="font-medium text-foreground">{item.doctorName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{item.specialty}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-foreground">{item.total}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.total > 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {item.total > 0 ? 'Active' : 'No Appointments'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* All Appointments */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">All Appointments</h2>
          <div className="space-y-3">
            {appointments.map((apt, index) => (
              <div
                key={apt.id}
                className="bg-card border border-border rounded-xl p-6 flex items-center justify-between hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="font-semibold text-foreground">
                      {mockDoctors.find((d) => d.id === apt.doctorId)?.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({mockDoctors.find((d) => d.id === apt.doctorId)?.specialty})
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span>📅 {apt.date}</span>
                    <span>🕐 {apt.time}</span>
                    <span>ID: {apt.id}</span>
                  </div>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-xs font-semibold capitalize ${getStatusColor(apt.status)}`}
                >
                  {apt.status}
                </span>
              </div>
            ))}
          </div>

          {appointments.length === 0 && (
            <div className="bg-card border border-border rounded-2xl p-8 text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No appointments in the system yet.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
