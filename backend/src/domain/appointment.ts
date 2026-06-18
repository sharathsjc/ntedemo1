export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum AppointmentType {
  CONSULTATION = 'CONSULTATION',
  FOLLOW_UP = 'FOLLOW_UP',
  EMERGENCY = 'EMERGENCY'
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  scheduledTime: Date;
  status: AppointmentStatus;
  type: AppointmentType;
  reason: string;
  queueNumber?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAppointmentRepository {
  create(appointment: Partial<Appointment>): Promise<Appointment>;
  findById(id: string): Promise<Appointment | null>;
  findByPatientId(patientId: string): Promise<Appointment[]>;
  findByDoctorIdAndDate(doctorId: string, date: Date): Promise<Appointment[]>;
  updateStatus(id: string, status: AppointmentStatus): Promise<Appointment>;
}
