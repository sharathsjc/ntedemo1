import { AppointmentList } from '../features/patient/components/AppointmentList';
import { BookingForm } from '../features/patient/components/BookingForm';

export default function PatientDashboard() {
  const mockAppointments = [
    {
      id: '1',
      scheduledTime: new Date().toISOString(),
      doctorId: 'Dr. John Doe',
      type: 'CONSULTATION',
      status: 'CONFIRMED'
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">Patient Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AppointmentList appointments={mockAppointments} />
          </div>
          <div>
            <BookingForm />
          </div>
        </div>
      </div>
    </main>
  );
}
