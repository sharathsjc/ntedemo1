import { Appointment, AppointmentStatus, AppointmentType, IAppointmentRepository } from '../domain/appointment';

export interface CreateAppointmentDto {
  patientId: string;
  doctorId: string;
  scheduledTime: Date;
  type: AppointmentType;
  reason: string;
}

export class BookingService {
  constructor(private appointmentRepository: IAppointmentRepository) {}

  async createAppointment(dto: CreateAppointmentDto): Promise<Appointment> {
    // 1. Validate if doctor is available at that time
    const existingAppointments = await this.appointmentRepository.findByDoctorIdAndDate(
      dto.doctorId,
      dto.scheduledTime
    );

    // Simple validation logic: only one appointment per slot
    const isSlotTaken = existingAppointments.some(
      (appt) => appt.scheduledTime.getTime() === dto.scheduledTime.getTime()
    );

    if (isSlotTaken) {
      throw new Error('Doctor is not available at the selected time.');
    }

    // 2. Generate queue number based on existing appointments for the day
    const queueNumber = existingAppointments.length + 1;

    // 3. Create appointment
    const appointment: Partial<Appointment> = {
      ...dto,
      status: AppointmentStatus.PENDING,
      queueNumber,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return this.appointmentRepository.create(appointment);
  }

  async getPatientAppointments(patientId: string): Promise<Appointment[]> {
    return this.appointmentRepository.findByPatientId(patientId);
  }
}
