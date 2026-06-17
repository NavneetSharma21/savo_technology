import { StatusCodes } from "http-status-codes";
class eventService {
    constructor({commonHelpers, eventSchema, jwtLibrary, bookingSchema, seatSchema}) {
        this.commonHelpers = commonHelpers;
        this.eventSchema = eventSchema;
        this.bookingSchema = bookingSchema;
        this.seatSchema = seatSchema;
    }

    async createEvent(requestData){
        try {
            await this.eventSchema.insertOne(requestData);
            return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS")
            
        } catch (error) {
            throw error
        }
    }

    async getEvents(requestData){
        try {          
            const isExist = await this.eventSchema.find().lean();
            // if(isExist) return await this.commonHelpers.prepareServiceResponse(StatusCodes.BAD_REQUEST, "NO_EVENT_DATA_FOUND");

            return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS", isExist)
            
        } catch (error) {
            throw error
        }
    }

async getEventsDetails(requestQuery) {
  try {
    const { eventId } = requestQuery;

    const event = await this.eventSchema
      .findById(eventId)
      .lean();

    if (!event) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "NO_EVENT_DATA_FOUND"
      );
    }

    const bookings = await this.bookingSchema.find(
      { eventId },
      { seats: 1, _id: 0 }
    );

    const bookedSeats = bookings.flatMap(
      (booking) => booking.seats
    );

    return await this.commonHelpers.prepareServiceResponse(
      StatusCodes.OK,
      "SUCCESS",
      {
        ...event,
        bookedSeats,
      }
    );
  } catch (error) {
    throw error;
  }
}
 async createBooking(reqUser, requestBody) {
  try {
    const { eventId, seats, totalAmount } = requestBody;

    // Basic validations
    if (!eventId) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "EVENT_ID_REQUIRED"
      );
    }

    if (!Array.isArray(seats) || seats.length === 0) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "PLEASE_SELECT_AT_LEAST_ONE_SEAT"
      );
    }

    // Check event exists
    const event = await this.eventSchema.findById(eventId);

    if (!event) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.NOT_FOUND,
        "NO_EVENT_DATA_FOUND"
      );
    }

    // Check seat duplicates in request
    const uniqueSeats = [...new Set(seats)];

    if (uniqueSeats.length !== seats.length) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "DUPLICATE_SEATS_SELECTED"
      );
    }

    // Get already booked seats
    const bookings = await this.bookingSchema.find(
      { eventId },
      { seats: 1 }
    );

    const bookedSeats = bookings.flatMap(
      (booking) => booking.seats
    );

    // Check seat availability
    const unavailableSeats = seats.filter(
      (seat) => bookedSeats.includes(seat)
    );

    if (unavailableSeats.length > 0) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        `SEATS_ALREADY_BOOKED`
      );
    }

    // Validate seat count against event capacity
    if (
      bookedSeats.length + seats.length >
      event.totalSeats
    ) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "NO_SEATS_AVAILABLE"
      );
    }

    // Calculate amount on server
    const calculatedAmount =
      seats.length * event.price;

    // Prevent amount tampering
    if (Number(totalAmount) !== calculatedAmount) {
      return await this.commonHelpers.prepareServiceResponse(
        StatusCodes.BAD_REQUEST,
        "INVALID_TOTAL_AMOUNT"
      );
    }

    // Create booking
    const booking =
      await this.bookingSchema.create({
        userId: reqUser.userId,
        eventId,
        seats,
        ticketCount: seats.length,
        totalAmount: calculatedAmount,
      });

    return await this.commonHelpers.prepareServiceResponse(
      StatusCodes.CREATED,
      "SUCCESS",
      booking
    );
  } catch (error) {
    throw error;
  }
}

async bookingHistory(reqUser, reqQuery) {
    const bookings =
      await this.bookingSchema.find({
        userId: reqUser.userId,
      })
        .populate("eventId")
        .sort({
          createdAt: -1,
        });

    return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS", bookings)
  };

async cancelBooking(reqUser, userQuery) {
    const booking =
        await this.bookingSchema.findById(
        userQuery.bookingId
    );

    booking.status = "cancelled";

    await booking.save();

    await this.seatSchema.updateMany(
        {
        eventId: booking.eventId,
        seatNumber: {
            $in: booking.seats,
        },
        },
        {
        status: "available",
        }
    );

    return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS")
};

}

export default eventService;