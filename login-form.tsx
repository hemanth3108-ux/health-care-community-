'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types';
import { Lock, Mail, User } from 'lucide-react';

interface LoginFormProps {
  onLogin: (email: string, role: UserRole) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin(email, selectedRole);
      setEmail('');
    }
  };

  const demoAccounts = [
    { email: 'john@example.com', role: 'patient' as UserRole, label: 'Patient Demo' },
    { email: 'sarah@clinic.com', role: 'doctor' as UserRole, label: 'Doctor Demo' },
    { email: 'admin@clinic.com', role: 'admin' as UserRole, label: 'Admin Demo' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🏥</div>
            <h1 className="text-3xl font-bold text-foreground">MediBook</h1>
            <p className="text-muted-foreground mt-2">Healthcare Appointment Booking</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <User className="inline-block mr-2 w-4 h-4" />
                Select Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['patient', 'doctor', 'admin'] as UserRole[]).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`py-2 px-3 rounded-lg font-medium transition-all capitalize ${
                      selectedRole === role
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'bg-muted text-muted-foreground hover:bg-primary/10'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                <Mail className="inline-block mr-2 w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email or use demo account"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <Button
              type="submit"
              disabled={!email}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg transition-colors"
            >
              <Lock className="inline-block mr-2 w-4 h-4" />
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground text-center mb-3 font-medium">
              Quick Demo Accounts
            </p>
            <div className="space-y-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  onClick={() => {
                    setEmail(account.email);
                    setSelectedRole(account.role);
                    setTimeout(() => onLogin(account.email, account.role), 100);
                  }}
                  className="w-full text-left px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-sm"
                >
                  <span className="font-medium text-foreground">{account.label}</span>
                  <span className="text-muted-foreground text-xs block">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Demo app • No real credentials needed
        </p>
      </div>
    </div>
  );
}
