import { StatusCodes } from "http-status-codes";
import bcrypt from "bcrypt";
class userAuthService {
    constructor({commonHelpers, userSchema, jwtLibrary}) {
        this.commonHelpers = commonHelpers;
        this.userSchema = userSchema;
        this.jwtLibrary = jwtLibrary;
    }

    async signup(requestData){
        try {
            const { fullName, email, password } = requestData;

            const isExistEmail = await this.userSchema.findOne({email : email}).lean();
            if(isExistEmail) return await this.commonHelpers.prepareServiceResponse(StatusCodes.BAD_REQUEST, "EMAIL_ALREADY_EXIST");

            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            const userData = {
                fullName, 
                email,
                password : hashedPassword
            }

            const user = await this.userSchema.insertOne(userData);
            return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS")
            
        } catch (error) {
            throw error
        }
    }

    async login(requestData){
        try {
            const { email, password } = requestData;

            const isExistEmail = await this.userSchema.findOne({email : email}).lean();
            if(!isExistEmail) return await this.commonHelpers.prepareServiceResponse(StatusCodes.BAD_REQUEST, "USER_NOT_FOUND");

            const isMatch = await bcrypt.compare(password, isExistEmail.password);
            if (!isMatch) {
                return await this.commonHelpers.prepareServiceResponse(StatusCodes.BAD_REQUEST, "INVALID_PASSWORD")
            }

            const tokenData = {      
                userId : isExistEmail._id,          
                email: isExistEmail.email
            }

            const token = await this.jwtLibrary.generateJwtToken(tokenData)

            const response = {
                userId : isExistEmail._id,
                email: isExistEmail.email,
                token
            }
            return await this.commonHelpers.prepareServiceResponse(StatusCodes.OK, "SUCCESS", response)
            
        } catch (error) {
            throw error
        }
    }

}

export default userAuthService;