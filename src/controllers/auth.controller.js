import authService from "../services/auth.service.js";

import {
    successResponse,
    errorResponse
} from "../utils/response.js";

class AuthController {

    async login(req, res) {

        try {

            const { email, password } = req.body;

            const data = await authService.login(email, password);

            return successResponse(
                res,
                "Login Successful",
                data
            );

        }
        catch (error) {

            return errorResponse(
                res,
                error.message,
                401
            );

        }

    }

    async me(req, res) {

    try {

        const user = await authService.me(req.user.id);

        return successResponse(
            res,
            "User Profile",
            user
        );

    } catch (error) {

        return errorResponse(
            res,
            error.message,
            404
        );

    }

}
}

export default new AuthController();