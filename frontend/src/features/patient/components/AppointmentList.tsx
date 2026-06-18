import React from 'react';
import { Button, Card, Table } from '../../../components/ui/shared';

export const AppointmentList: React.FC<{ appointments: any[] }> = ({ appointments }) => {
  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Your Appointments</h2>
      <Table headers={['Date', 'Doctor', 'Type', 'Status', 'Actions']}>
        {appointments.map((appt) => (
          <tr key={appt.id}>
            <td className="px-6 py-4 whitespace-nowrap">{new Date(appt.scheduledTime).toLocaleString()}</td>
            <td className="px-6 py-4 whitespace-nowrap">{appt.doctorId}</td>
            <td className="px-6 py-4 whitespace-nowrap">{appt.type}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className={`px-2 py-1 text-xs rounded-full ${
                appt.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {appt.status}
              </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Button variant="outline" size="sm">Details</Button>
            </td>
          </tr>
        ))}
      </Table>
    </Card>
  );
};
