import { Router } from "express";
import container from "../../../../dependency.js"
import { jwtVerifyToken } from "../../../middlewares/jwtVerifyMiddleWare.js";
const event = Router();

const { eventController } = container.cradle;

event.post("/createEvent", (req, res, next) => {
    eventController.createEvent(req, res, next);
})

event.get("/getEvents", (req, res, next) => {
    eventController.getEvents(req, res, next);
})

event.get("/getEventDetails", (req, res, next) => {
    eventController.getEventsDetails(req, res, next);
})

event.post("/createBooking", jwtVerifyToken, (req, res, next) => {
    eventController.createBooking(req, res, next);
});

event.get("/bookingHistory", jwtVerifyToken,  (req, res, next) => {
    eventController.bookingHistory(req, res, next);
});

event.patch("/bookingCancel", (req, res, next) => {
    eventController.cancelBooking(req, res, next);
});

export { event }; 