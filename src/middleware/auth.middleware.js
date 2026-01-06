import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authCheck = asyncHandler(async (req, res, next) => {

    const token = req.cookies?.token;

    if (!token) {
        throw new ApiError(400, "Unauthorized: Token missing");
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decode

    next();
});