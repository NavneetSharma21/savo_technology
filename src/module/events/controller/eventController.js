class eventController {
    constructor({ eventService, commonHelpers}) {
        this.commonHelpers = commonHelpers;
        this.eventService = eventService;
    }

    async createEvent(req, res, next){
        const returnData = await this.eventService.createEvent(req.body);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async getEvents(req, res, next){
        const returnData = await this.eventService.getEvents(req.body);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async getEventsDetails(req, res, next){
        const returnData = await this.eventService.getEventsDetails(req.query);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async createBooking(req, res, next){
        const returnData = await this.eventService.createBooking(req.user, req.body);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async bookingHistory(req, res, next){
        const returnData = await this.eventService.bookingHistory(req.user, req.query);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async cancelBooking(req, res, next){
        const returnData = await this.eventService.cancelBooking(req.user, req.query);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }
}

export default eventController;

