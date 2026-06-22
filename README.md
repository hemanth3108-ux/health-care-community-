# MediBook - Healthcare Appointment Booking System

A modern, community-focused healthcare appointment booking platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

### For Patients
- 🔍 **Search & Filter Doctors** - Find doctors by name or specialty
- 📅 **Book Appointments** - Schedule appointments with available doctors
- 💬 **Add Notes** - Include symptoms or concerns when booking
- 📋 **Appointment History** - Track all past and upcoming appointments
- ⭐ **Doctor Ratings** - View ratings and reviews for healthcare providers

### For Doctors
- 👥 **View Profile** - Display professional information and credentials
- 📊 **Appointment Dashboard** - See all scheduled and completed appointments
- 📈 **Statistics** - Track appointment confirmations and completions
- 📱 **Patient Details** - View patient information for each appointment

### For Administrators
- 🏥 **System Overview** - Dashboard with key metrics
- 👨‍⚕️ **Doctor Management** - Monitor doctor performance and appointment loads
- 📊 **Analytics** - View all appointments across the clinic
- 🔍 **Status Tracking** - Filter appointments by status

## Technology Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Icons**: Lucide React, react-icons
- **State Management**: React hooks, localStorage for persistence
- **Build Tool**: Turbopack (Next.js 16 default)

## Getting Started

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Demo Accounts

The app includes pre-configured demo accounts for testing:

- **Patient Demo**: `john@example.com`
- **Doctor Demo**: `sarah@clinic.com`
- **Admin Demo**: `admin@clinic.com`

Simply click on any demo account button on the login page to get started immediately.

## Project Structure

```
app/
├── page.tsx                 # Main application entry point
├── layout.tsx              # Root layout with theme setup
└── globals.css             # Global styles and design tokens

components/
├── login-form.tsx          # Authentication form
├── patient-dashboard.tsx   # Patient interface
├── doctor-dashboard.tsx    # Doctor interface
├── admin-dashboard.tsx     # Administration panel
├── doctor-card.tsx         # Doctor profile card component
└── appointment-modal.tsx   # Appointment booking modal

types/
└── index.ts                # TypeScript type definitions

lib/
├── mock-data.ts            # Sample data for demo
└── utils.ts                # Utility functions
```

## Key Components

### LoginForm
Multi-role authentication with quick demo account access.

### PatientDashboard
- View upcoming and past appointments
- Search and filter available doctors
- Book new appointments with date/time selection
- Add notes to appointments

### DoctorDashboard
- Professional profile display
- Appointment statistics and status breakdown
- Complete list of scheduled appointments
- Patient information display

### AdminDashboard
- System-wide metrics and analytics
- Doctor performance tracking
- All appointments management
- Status reporting

## Design System

The app uses a healthcare-focused color scheme:
- **Primary**: Professional blue (#2B8FD1)
- **Secondary**: Teal/Cyan (#22C88C)
- **Accent**: Coral (#E85D4A)
- **Neutrals**: Grays for text and backgrounds

All components follow accessibility best practices with semantic HTML, ARIA labels, and keyboard navigation support.

## Features Highlights

✨ **Modern UI** - Clean, professional design with smooth interactions
🔐 **Role-Based Access** - Different interfaces for patients, doctors, and admins
💾 **Data Persistence** - Appointments saved in localStorage
📱 **Responsive Design** - Works on desktop, tablet, and mobile
🎨 **Customizable Theme** - Easy to modify colors and branding
♿ **Accessible** - WCAG compliant components and patterns

## Mock Data

The application includes 8 pre-configured doctors across different specialties:
- General Practitioner
- Cardiologist
- Pediatrician
- Orthopedic Surgeon
- Dermatologist
- Neurologist
- Gynecologist
- Dentist

Sample appointments are loaded by default and can be managed through the patient interface.

## Customization

### Changing Colors
Edit `/app/globals.css` to modify the CSS theme variables:
```css
:root {
  --primary: oklch(0.52 0.22 198);
  --secondary: oklch(0.55 0.18 165);
  --accent: oklch(0.60 0.20 20);
}
```

### Adding New Doctors
Update `/lib/mock-data.ts` and add to the `mockDoctors` array:
```typescript
{
  id: '9',
  name: 'Dr. New Doctor',
  specialty: 'New Specialty',
  // ... other properties
}
```

### Extending Functionality
The component structure makes it easy to add features:
- Connect to a real backend API
- Add email notifications
- Implement payment processing
- Add video consultation support

## Development

### Building for Production
```bash
pnpm build
```

### Linting
```bash
pnpm lint
```

## Future Enhancements

- Real database integration (Neon/Supabase)
- Email notifications
- SMS reminders
- Video consultation support
- Payment processing
- Telemedicine capabilities
- Patient medical records management
- Insurance integration

## License

This project is part of the v0 community healthcare template collection.

---

**Built with ❤️ for community healthcare access**
