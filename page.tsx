'use client';

import { useState, useEffect } from 'react';
import { LoginForm } from '@/components/login-form';
import { PatientDashboard } from '@/components/patient-dashboard';
import { DoctorDashboard } from '@/components/doctor-dashboard';
import { AdminDashboard } from '@/components/admin-dashboard';
import { User, UserRole, Appointment } from '@/types';
import { mockUsers, mockAppointments } from '@/lib/mock-data';

export default function Home() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  useEffect(() => {
    // Load from localStorage on mount
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  // Save appointments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  const handleLogin = (email: string, role: UserRole) => {
    const user: User = {
      id: `user_${Date.now()}`,
      name: mockUsers.find((u) => u.email === email)?.name || email.split('@')[0],
      email,
      role,
      phone: mockUsers.find((u) => u.email === email)?.phone,
    };
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleBookAppointment = (appointmentData: Omit<Appointment, 'id' | 'patientId' | 'createdAt'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: `apt_${Date.now()}`,
      patientId: currentUser?.id || 'pat1',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAppointments([...appointments, newAppointment]);
  };

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (currentUser.role === 'patient') {
    return (
      <PatientDashboard
        user={currentUser}
        onLogout={handleLogout}
        appointments={appointments.filter((apt) => apt.patientId === currentUser.id)}
        onBookAppointment={handleBookAppointment}
      />
    );
  }

  if (currentUser.role === 'doctor') {
    return (
      <DoctorDashboard user={currentUser} onLogout={handleLogout} appointments={appointments} />
    );
  }

  if (currentUser.role === 'admin') {
    return (
      <AdminDashboard user={currentUser} onLogout={handleLogout} appointments={appointments} />
    );
  }

  return null;
}
