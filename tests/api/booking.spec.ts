import { expect, test } from "@playwright/test";

import { BookingFactory } from "../../src/api/factories/booking.factory";
import { AuthService } from "../../src/api/services/auth.service";
import { BookingService } from "../../src/api/services/booking.service";
import { ADMIN_AUTH_CREDENTIALS } from "../../src/api/data/auth.data";
import type {
  BookingData,
  CreateBookingResponse,
} from "../../src/api/types/booking.types";

test.describe("Auth API", () => {
  let authService: AuthService;

  test.beforeEach(async ({ request }) => {
    authService = new AuthService(request);
  });

  test("Rejects invalid authentication credentials", async () => {
    const response = await authService.createToken({
      username: "invalid-user",
      password: "invalid-password",
    });

    expect(response.status()).toBe(401);
    expect(await response.json()).toEqual({
      reason: "Bad credentials",
    });
  });
});

test.describe("Booking API", () => {
  let authService: AuthService;
  let bookingService: BookingService;

  test.beforeEach(async ({ request }) => {
    authService = new AuthService(request);
    bookingService = new BookingService(request);
  });

  test("Authenticates, creates, updates, and deletes a booking", async () => {
    const token = await authService.authenticate(ADMIN_AUTH_CREDENTIALS);

    const bookingBody = BookingFactory.createDefaultBooking()
      .withFirstName("API")
      .withLastName("Booking")
      .build();

    const { bookingId } = await createBookingAndGetId(bookingBody);

    const updatedBookingBody = BookingFactory.createDefaultBooking()
      .withFirstName("Updated")
      .withLastName("Reservation")
      .withTotalPrice(250)
      .withDepositPaid(false)
      .withCheckIn("2026-12-10")
      .withCheckOut("2026-12-15")
      .withAdditionalNeeds("Late checkout")
      .build();

    const updateResponse = await bookingService.updateBooking(
      bookingId,
      updatedBookingBody,
      token,
    );

    expect(updateResponse.status()).toBe(200);
    expect(await updateResponse.json()).toEqual(updatedBookingBody);

    const getUpdatedResponse = await bookingService.getBooking(bookingId);

    expect(getUpdatedResponse.status()).toBe(200);
    expect(await getUpdatedResponse.json()).toEqual(updatedBookingBody);

    const deleteResponse = await bookingService.deleteBooking(bookingId, token);

    expect(deleteResponse.status()).toBe(201);

    const getDeletedResponse = await bookingService.getBooking(bookingId);

    expect(getDeletedResponse.status()).toBe(404);
  });

  test("Rejects booking update without authentication", async () => {
    const bookingBody = BookingFactory.createDefaultBooking().build();

    const { bookingId } = await createBookingAndGetId(bookingBody);

    const updatedBookingBody = BookingFactory.createDefaultBooking()
      .withFirstName("Unauthorized")
      .build();

    const updateResponse = await bookingService.updateBooking(
      bookingId,
      updatedBookingBody,
      "",
    );

    expect(updateResponse.status()).toBe(403);

    const getResponse = await bookingService.getBooking(bookingId);

    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toEqual(bookingBody);
  });

  test("Rejects booking deletion without authentication", async () => {
    const bookingBody = BookingFactory.createDefaultBooking().build();

    const { bookingId } = await createBookingAndGetId(bookingBody);

    const deleteResponse = await bookingService.deleteBooking(bookingId, "");

    expect(deleteResponse.status()).toBe(403);

    const getResponse = await bookingService.getBooking(bookingId);

    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toEqual(bookingBody);
  });

  async function createBookingAndGetId(bookingBody: BookingData) {
    const response = await bookingService.createBooking(bookingBody);

    expect(response.status()).toBe(200);

    const createdBooking = (await response.json()) as CreateBookingResponse;

    expect(createdBooking.bookingid).toBeGreaterThan(0);
    expect(createdBooking.booking).toEqual(bookingBody);

    return {
      bookingId: createdBooking.bookingid,
    };
  }
});