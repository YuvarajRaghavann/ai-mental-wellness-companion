import express from "express";

import bcrypt from "bcryptjs";

import User from "../models/User.js";

import nodemailer from "nodemailer";


const router = express.Router();


// =====================================================
// EMAIL TRANSPORTER
// =====================================================

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASSWORD

    }

});


// =====================================================
// SIGNUP
// =====================================================

router.post(

    "/signup",

    async (req, res) => {

        try {

            const {

                name,

                email,

                mobile,

                password

            } = req.body;


            // VALIDATION

            if (

                !name ||

                !email ||

                !mobile ||

                !password

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "All fields are required"

                });

            }


            // NORMALIZE EMAIL

            const normalizedEmail =

                email.trim().toLowerCase();


            // CHECK EXISTING USER

            const existingUser =

                await User.findOne({

                    email:

                        normalizedEmail

                });


            if (existingUser) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Email is already registered"

                });

            }


            // HASH PASSWORD

            const hashedPassword =

                await bcrypt.hash(

                    password,

                    10

                );


            // CREATE USER

            const newUser =

                new User({

                    name:

                        name.trim(),

                    email:

                        normalizedEmail,

                    mobile:

                        mobile.trim(),

                    password:

                        hashedPassword

                });


            // SAVE TO MONGODB

            await newUser.save();


            return res.status(201).json({

                success: true,

                message:

                    "Account created successfully"

            });

        }


        catch (error) {

            console.error(

                "SIGNUP ERROR:",

                error

            );


            return res.status(500).json({

                success: false,

                message:

                    "Server error"

            });

        }

    }

);


// =====================================================
// LOGIN
// =====================================================

router.post(

    "/login",

    async (req, res) => {

        try {

            const {

                email,

                password

            } = req.body;


            // VALIDATION

            if (

                !email ||

                !password

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Email and password are required"

                });

            }


            // FIND USER

            const user =

                await User.findOne({

                    email:

                        email.trim().toLowerCase()

                });


            if (!user) {

                return res.status(401).json({

                    success: false,

                    message:

                        "Invalid email or password"

                });

            }


            // CHECK PASSWORD

            const isPasswordValid =

                await bcrypt.compare(

                    password,

                    user.password

                );


            if (!isPasswordValid) {

                return res.status(401).json({

                    success: false,

                    message:

                        "Invalid email or password"

                });

            }


            // LOGIN SUCCESS

            return res.status(200).json({

                success: true,

                message:

                    "Login successful",

                user: {

                    id:

                        user._id,

                    name:

                        user.name,

                    email:

                        user.email,

                    mobile:

                        user.mobile

                }

            });

        }


        catch (error) {

            console.error(

                "LOGIN ERROR:",

                error

            );


            return res.status(500).json({

                success: false,

                message:

                    "Server error"

            });

        }

    }

);


// =====================================================
// FORGOT PASSWORD
// SEND 6-DIGIT OTP
// =====================================================

router.post(

    "/forgot-password",

    async (req, res) => {

        try {

            const {

                email

            } = req.body;


            // VALIDATE EMAIL

            if (!email) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Email is required"

                });

            }


            const normalizedEmail =

                email.trim().toLowerCase();


            // FIND USER

            const user =

                await User.findOne({

                    email:

                        normalizedEmail

                });


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:

                        "No account found with this email"

                });

            }


            // =====================================================
            // GENERATE 6-DIGIT OTP
            // =====================================================

            const otp =

                Math.floor(

                    100000 +

                    Math.random() *

                    900000

                ).toString();


            // =====================================================
            // OTP VALID FOR 10 MINUTES
            // =====================================================

            const otpExpiry =

                new Date(

                    Date.now() +

                    10 *

                    60 *

                    1000

                );


            // =====================================================
            // SAVE OTP TO MONGODB
            // =====================================================

            user.resetOTP = otp;

            user.resetOTPExpires = otpExpiry;

            user.isOTPVerified = false;


            await user.save();


            // =====================================================
            // CHECK EMAIL CONFIGURATION
            // =====================================================

            await transporter.verify();


            // =====================================================
            // SEND OTP EMAIL
            // =====================================================

            await transporter.sendMail({

                from:

                    `"Neuro AI" <${process.env.EMAIL_USER}>`,

                to:

                    user.email,

                subject:

                    "Neuro AI - Password Reset OTP",

                html: `

                    <div style="

                        font-family: Arial, sans-serif;

                        max-width: 600px;

                        margin: auto;

                        padding: 30px;

                        border: 1px solid #ddd;

                        border-radius: 12px;

                        background: #ffffff;

                    ">

                        <h2 style="

                            color: #4f46e5;

                            text-align: center;

                        ">

                            🧠 Neuro AI

                        </h2>


                        <h3>

                            Password Reset Request

                        </h3>


                        <p>

                            Hello

                            <strong>

                                ${user.name}

                            </strong>,

                        </p>


                        <p>

                            We received a request to reset

                            your Neuro AI account password.

                        </p>


                        <p>

                            Your 6-digit OTP is:

                        </p>


                        <div style="

                            font-size: 36px;

                            font-weight: bold;

                            letter-spacing: 10px;

                            color: #4f46e5;

                            text-align: center;

                            padding: 20px;

                            margin: 20px 0;

                            background: #f3f4f6;

                            border-radius: 10px;

                        ">

                            ${otp}

                        </div>


                        <p>

                            This OTP will expire in

                            <strong>

                                10 minutes

                            </strong>.

                        </p>


                        <p>

                            If you did not request this,

                            please ignore this email.

                        </p>


                        <hr>


                        <p style="

                            color: #777;

                            font-size: 13px;

                            text-align: center;

                        ">

                            Neuro AI - Intelligent Mental Wellness Companion

                        </p>

                    </div>

                `

            });


            // SUCCESS

            return res.status(200).json({

                success: true,

                message:

                    "6-digit OTP sent successfully to your email"

            });

        }


        catch (error) {

            console.error(

                "SEND OTP ERROR:",

                error

            );


            // IMPORTANT FOR DEVELOPMENT

            console.error(

                "ERROR MESSAGE:",

                error.message

            );


            return res.status(500).json({

                success: false,

                message:

                    "Unable to send OTP"

            });

        }

    }

);


// =====================================================
// VERIFY OTP
// =====================================================

router.post(

    "/verify-otp",

    async (req, res) => {

        try {

            const {

                email,

                otp

            } = req.body;


            // VALIDATION

            if (

                !email ||

                !otp

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Email and OTP are required"

                });

            }


            const normalizedEmail =

                email.trim().toLowerCase();


            // FIND USER

            const user =

                await User.findOne({

                    email:

                        normalizedEmail

                });


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:

                        "User not found"

                });

            }


            // CHECK OTP

            if (

                !user.resetOTP ||

                user.resetOTP !== otp

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Invalid OTP"

                });

            }


            // CHECK EXPIRATION

            if (

                !user.resetOTPExpires ||

                new Date() >

                user.resetOTPExpires

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "OTP expired. Please request a new OTP."

                });

            }


            // OTP VERIFIED

            user.isOTPVerified = true;


            await user.save();


            return res.status(200).json({

                success: true,

                message:

                    "OTP verified successfully"

            });

        }


        catch (error) {

            console.error(

                "VERIFY OTP ERROR:",

                error

            );


            return res.status(500).json({

                success: false,

                message:

                    "Unable to verify OTP"

            });

        }

    }

);


// =====================================================
// RESET PASSWORD
// =====================================================

router.post(

    "/reset-password",

    async (req, res) => {

        try {

            const {

                email,

                newPassword

            } = req.body;


            // VALIDATION

            if (

                !email ||

                !newPassword

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Email and new password are required"

                });

            }


            const normalizedEmail =

                email.trim().toLowerCase();


            // FIND USER

            const user =

                await User.findOne({

                    email:

                        normalizedEmail

                });


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:

                        "User not found"

                });

            }


            // OTP MUST BE VERIFIED

            if (

                user.isOTPVerified !== true

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Please verify OTP first"

                });

            }


            // HASH NEW PASSWORD

            const hashedPassword =

                await bcrypt.hash(

                    newPassword,

                    10

                );


            user.password =

                hashedPassword;


            // CLEAR OTP DATA

            user.resetOTP = null;

            user.resetOTPExpires = null;

            user.isOTPVerified = false;


            // SAVE PASSWORD

            await user.save();


            return res.status(200).json({

                success: true,

                message:

                    "Password changed successfully"

            });

        }


        catch (error) {

            console.error(

                "RESET PASSWORD ERROR:",

                error

            );


            return res.status(500).json({

                success: false,

                message:

                    "Unable to reset password"

            });

        }

    }

);


// =====================================================
// EXPORT ROUTER
// =====================================================

export default router;