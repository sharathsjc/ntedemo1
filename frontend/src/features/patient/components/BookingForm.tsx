import React from 'react';
import { Button, Card } from '../../../components/ui/shared';

export const BookingForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Implementation for booking
    console.log('Booking appointment...');
  };

  return (
    <Card className="max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Book New Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Select Doctor</label>
          <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm">
            <option>Dr. John Doe (Cardiology)</option>
            <option>Dr. Jane Smith (General)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Date & Time</label>
          <input type="datetime-local" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Reason for Visit</label>
          <textarea className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" rows={3}></textarea>
        </div>
        <Button type="submit" className="w-full">Confirm Booking</Button>
      </form>
    </Card>
  );
};
