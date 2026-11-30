import { BookingBuilder } from "../builders/booking.builder";

export class BookingFactory {
  static createDefaultBooking(): BookingBuilder {
    return new BookingBuilder({
      firstname: "John",
      lastname: "Doe",
      totalprice: 100,
      depositpaid: true,
      bookingdates: {
        checkin: "2026-12-10",
        checkout: "2026-12-15",
      },
      additionalneeds: "Breakfast",
    });
  }
}