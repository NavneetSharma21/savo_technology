import { asClass, asValue, createContainer } from "awilix";
import { responseCode } from "./src/constants/responseCodeConstants.js";
import { tableConstants } from "./src/constants/tableContants.js";
import commonHelpers from "./src/helpers/commonHelpers.js";
import jwtLibrary from "./src/libraries/jwtLibrary.js";
import { jwtVerifyToken } from "./src/middlewares/jwtVerifyMiddleWare.js";
import fileUpload from "./src/libraries/fileUpload.js";
import userAuthController from "./src/module/auth/controller/authController.js";
import userAuthService from "./src/module/auth/services/authService.js";
import userSchema from "./src/schema/userSchema.js";
import eventSchema from "./src/schema/eventSchema.js";
import bookingSchema from "./src/schema/bookingSchema.js";
import seatSchema from "./src/schema/seatSchema.js";
import eventController from "./src/module/events/controller/eventController.js";
import eventService from "./src/module/events/services/eventService.js";

// awilix dependency injection
const container = createContainer();

// common module related function
container.register({
    responseCode : asValue(responseCode),
    tableConstants : asValue(tableConstants),
    commonHelpers : asClass(commonHelpers).singleton(),  
    jwtLibrary : asClass(jwtLibrary).singleton(),
    jwtVerifyTokenMiddleWare : asValue(jwtVerifyToken),
    fileUpload : asClass(fileUpload).singleton(),

    userSchema : asValue(userSchema),
    eventSchema : asValue(eventSchema),
    bookingSchema : asValue(bookingSchema),
    seatSchema : asValue(seatSchema),
})

// implemented module related classes
container.register({
    userAuthController : asClass(userAuthController).singleton(), 
    userAuthService : asClass(userAuthService).singleton(), 

    eventController : asClass(eventController).singleton(), 
    eventService : asClass(eventService).singleton(), 


})

export default container;