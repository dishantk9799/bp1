import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js'
import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { generateTokenAndCookie } from '../utils/generateTokenAndCookie.js';
import { asyncHandler } from '../utils/asyncHandler.js';



// register
export const register = asyncHandler(async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        throw new ApiError(400, "All field is required", [
            { field: "register", message: "Field required" }
        ]);
    }

    const user = await User.findOne({ email });

    if (user) {
        throw new ApiError(400, "Already Exists", [
            { field: "register", message: "User already exists" }
        ]);
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email,
        password: hashpassword
    });

    res.status(201).json(
        new ApiResponse(201, "User created successfully", {
            ...newUser._doc,
            password: undefined
        })
    );

});


// login
export const login = asyncHandler(async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password is required", [
            { field: "login", message: "Field required" }
        ]);
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(400, "Invalid credentails", [
            { field: "login", message: "Provide correct email" }
        ]);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new ApiError(400, "Invalid credentails", [
            { field: "login", message: "Provide correct password" }
        ]);
    }

    const token = generateTokenAndCookie(res, user._id);

    res.status(200).json(
        new ApiResponse(200, "User login successfully", {
            ...user._doc,
            password: undefined,
            token
        })
    )

});

//logout
export const logout = asyncHandler(async (req, res) => {

    res.clearCookie("token");

    res.status(200).json(new ApiResponse(200, "Logout successfull"));
});

// profile
export const profile = asyncHandler(async (req, res) => {

    const { userId } = req.user;

    const user = await User.findById(userId);

    res.status(200).json(new ApiResponse(200, "Welcome to profile", { 
        ...user._doc ,
        password:undefined
    }));
});
