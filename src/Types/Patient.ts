export type BookingType = 'Scheduled' | 'Direct' | 'Emergency';
export type PatientStatus = 'upcoming' | 'waiting' | 'treating' | 'finished';

export interface Patient {
  id: string;
  name: string;
  phone: string;
  bloodType: string;
  bookingType: BookingType;
  bookingDate: string;
  status: PatientStatus;
}