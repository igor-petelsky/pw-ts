import { APIResponse } from '@playwright/test';
import { BaseApiService } from './base-api.service';
import { BookingData } from '../types/booking.types';

export class BookingService extends BaseApiService {
  async createBooking(booking: BookingData): Promise<APIResponse> {
    return this.request.post('/booking', {
      data: booking,
    });
  }

  async getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`/booking/${bookingId}`);
  }

  async updateBooking(
    bookingId: number,
    booking: BookingData,
    token: string,
  ): Promise<APIResponse> {
    return this.request.put(`/booking/${bookingId}`, {
      data: booking,
      headers: this.getAuthHeaders(token),
    });
  }

  async deleteBooking(
    bookingId: number,
    token: string,
  ): Promise<APIResponse> {
    return this.request.delete(`/booking/${bookingId}`, {
      headers: this.getAuthHeaders(token),
    });
  }
}
