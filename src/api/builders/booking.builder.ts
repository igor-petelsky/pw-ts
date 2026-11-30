import { BookingData } from '../types/booking.types';

export class BookingBuilder {
  constructor(private booking: BookingData) {}

  withFirstName(firstname: string): this {
    this.booking.firstname = firstname;
    return this;
  }

  withLastName(lastname: string): this {
    this.booking.lastname = lastname;
    return this;
  }

  withTotalPrice(totalprice: number): this {
    this.booking.totalprice = totalprice;
    return this;
  }

  withDepositPaid(depositpaid: boolean): this {
    this.booking.depositpaid = depositpaid;
    return this;
  }

  withCheckIn(checkin: string): this {
    this.booking.bookingdates.checkin = checkin;
    return this;
  }

  withCheckOut(checkout: string): this {
    this.booking.bookingdates.checkout = checkout;
    return this;
  }

  withAdditionalNeeds(additionalneeds: string): this {
    this.booking.additionalneeds = additionalneeds;
    return this;
  }

  build(): BookingData {
    return this.booking;
  }
}