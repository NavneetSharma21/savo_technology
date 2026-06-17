class userAuthController {
    constructor({ userAuthService, commonHelpers}) {
        this.commonHelpers = commonHelpers;
        this.userAuthService = userAuthService;
    }

    async signup(req, res, next){
        const returnData = await this.userAuthService.signup(req.body);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }

    async login(req, res, next){
        const returnData = await this.userAuthService.login(req.body);
        return await this.commonHelpers.handleServiceResponse(req, res, returnData);
    }
}

export default userAuthController;

