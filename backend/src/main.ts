import express, { Request, Response } from 'express';
import cors from 'cors';
import { AppointmentController } from './interfaces/appointment.controller';

import { BookingService } from './application/booking.service';
import { InMemoryAppointmentRepository } from './infrastructure/appointment.repository';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Composition Root
const appointmentRepo = new InMemoryAppointmentRepository();
const bookingService = new BookingService(appointmentRepo);
const appointmentController = new AppointmentController(bookingService);

// Routes
app.post('/api/v1/appointments', (req: Request, res: Response) => appointmentController.bookAppointment(req, res));
app.get('/api/v1/appointments/me', (req: Request, res: Response) => appointmentController.listPatientAppointments(req, res));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(port, () => {
  console.log(`SmartHospital Backend listening at http://localhost:${port}`);
});
