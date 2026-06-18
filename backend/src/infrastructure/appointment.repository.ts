import { Appointment, AppointmentStatus, AppointmentType, IAppointmentRepository } from '../domain/appointment';

/**
 * Mock implementation of IAppointmentRepository for demonstration and testing.
 */
export class InMemoryAppointmentRepository implements IAppointmentRepository {
  private appointments: Appointment[] = [];

  async create(appointment: Partial<Appointment>): Promise<Appointment> {
    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      ...appointment,
    } as Appointment;
    this.appointments.push(newAppointment);
    return newAppointment;
  }

  async findById(id: string): Promise<Appointment | null> {
    return this.appointments.find((a) => a.id === id) || null;
  }

  async findByPatientId(patientId: string): Promise<Appointment[]> {
    return this.appointments.filter((a) => a.patientId === patientId);
  }

  async findByDoctorIdAndDate(doctorId: string, date: Date): Promise<Appointment[]> {
    return this.appointments.filter(
      (a) =>
        a.doctorId === doctorId &&
        a.scheduledTime.toDateString() === date.toDateString()
    );
  }

  async updateStatus(id: string, status: AppointmentStatus): Promise<Appointment> {
    const index = this.appointments.findIndex((a) => a.id === id);
    if (index === -1) throw new Error('Appointment not found');
    this.appointments[index].status = status;
    this.appointments[index].updatedAt = new Date();
    return this.appointments[index];
  }
}
