import { Request, Response } from 'express';
import { BookingService, CreateAppointmentDto } from '../application/booking.service';
import { InMemoryAppointmentRepository } from '../infrastructure/appointment.repository';

export class AppointmentController {
  constructor(private bookingService: BookingService) {}

  async bookAppointment(req: Request, res: Response) {
    try {
      const dto: CreateAppointmentDto = {
        ...req.body,
        scheduledTime: new Date(req.body.scheduledTime),
      };
      const result = await this.bookingService.createAppointment(dto);
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }

  async listPatientAppointments(req: Request, res: Response) {
    // In a real app, patientId would come from a verified JWT in req.user
    const patientId = (req as any).user?.id || 'mock-patient-id';
    const result = await this.bookingService.getPatientAppointments(patientId);
    return res.status(200).json(result);
  }
}
