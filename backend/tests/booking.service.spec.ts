import { describe, it, expect, beforeEach, vi } from 'vitest';
import { BookingService, CreateAppointmentDto } from '../src/application/booking.service';
import { InMemoryAppointmentRepository } from '../src/infrastructure/appointment.repository';
import { AppointmentType } from '../src/domain/appointment';

describe('BookingService', () => {
  let bookingService: BookingService;
  let repo: InMemoryAppointmentRepository;

  beforeEach(() => {
    repo = new InMemoryAppointmentRepository();
    bookingService = new BookingService(repo);
  });

  it('should successfully book an appointment when slot is available', async () => {
    const dto: CreateAppointmentDto = {
      patientId: 'p1',
      doctorId: 'd1',
      scheduledTime: new Date('2024-01-01T10:00:00Z'),
      type: AppointmentType.CONSULTATION,
      reason: 'Checkup'
    };

    const result = await bookingService.createAppointment(dto);

    expect(result).toBeDefined();
    expect(result.patientId).toBe('p1');
    expect(result.queueNumber).toBe(1);
  });

  it('should throw an error if doctor is already booked at that time', async () => {
    const time = new Date('2024-01-01T10:00:00Z');
    const dto: CreateAppointmentDto = {
      patientId: 'p1',
      doctorId: 'd1',
      scheduledTime: time,
      type: AppointmentType.CONSULTATION,
      reason: 'Checkup'
    };

    await bookingService.createAppointment(dto);

    const dto2: CreateAppointmentDto = {
      patientId: 'p2',
      doctorId: 'd1',
      scheduledTime: time,
      type: AppointmentType.FOLLOW_UP,
      reason: 'Second visit'
    };

    await expect(bookingService.createAppointment(dto2)).rejects.toThrow('Doctor is not available at the selected time.');
  });

  it('should correctly increment queue number for the same doctor on the same day', async () => {
    const dto1: CreateAppointmentDto = {
      patientId: 'p1',
      doctorId: 'd1',
      scheduledTime: new Date('2024-01-01T10:00:00Z'),
      type: AppointmentType.CONSULTATION,
      reason: 'Checkup 1'
    };

    const dto2: CreateAppointmentDto = {
      patientId: 'p2',
      doctorId: 'd1',
      scheduledTime: new Date('2024-01-01T11:00:00Z'),
      type: AppointmentType.CONSULTATION,
      reason: 'Checkup 2'
    };

    const res1 = await bookingService.createAppointment(dto1);
    const res2 = await bookingService.createAppointment(dto2);

    expect(res1.queueNumber).toBe(1);
    expect(res2.queueNumber).toBe(2);
  });
});
