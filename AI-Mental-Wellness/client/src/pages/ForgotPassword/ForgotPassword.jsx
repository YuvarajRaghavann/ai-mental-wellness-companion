const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import axios from "axios";

import "./ForgotPassword.css";


function ForgotPassword() {


    const navigate = useNavigate();


    const API_URL =

        `${API_BASE_URL}/api/auth`;


    // =====================================================
    // STEP
    // =====================================================

    const [step, setStep] = useState(1);


    // =====================================================
    // FORM DATA
    // =====================================================

    const [email, setEmail] = useState("");

    const [otp, setOtp] = useState("");

    const [newPassword, setNewPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");


    // =====================================================
    // UI STATES
    // =====================================================

    const [loading, setLoading] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");

    const [errorMessage, setErrorMessage] = useState("");

    const [showPassword, setShowPassword] = useState(false);


    // =====================================================
    // CLEAR MESSAGES
    // =====================================================

    const clearMessages = () => {

        setSuccessMessage("");

        setErrorMessage("");

    };


    // =====================================================
    // PASSWORD VALIDATION
    // =====================================================

    const validatePassword = () => {


        if (

            newPassword.length < 8

        ) {

            return "Password must contain at least 8 characters";

        }


        if (

            !/[A-Z]/.test(newPassword)

        ) {

            return "Add at least one uppercase letter";

        }


        if (

            !/[a-z]/.test(newPassword)

        ) {

            return "Add at least one lowercase letter";

        }


        if (

            !/[0-9]/.test(newPassword)

        ) {

            return "Add at least one number";

        }


        if (

            !/[!@#$%^&*]/.test(newPassword)

        ) {

            return "Add at least one special character";

        }


        return "";

    };


    // =====================================================
    // STEP 1
    // SEND OTP
    // =====================================================

    const handleSendOTP = async (e) => {


        e.preventDefault();


        clearMessages();


        if (

            !email.trim()

        ) {

            setErrorMessage(

                "Please enter your email address"

            );

            return;

        }


        try {


            setLoading(true);


            const response =

                await axios.post(

                    `${API_URL}/forgot-password`,

                    {

                        email:

                            email.trim().toLowerCase()

                    }

                );


            if (

                response.data.success

            ) {

                setSuccessMessage(

                    "6-digit OTP sent to your email."

                );


                setStep(2);

            }

        }


        catch (error) {

            console.error(

                "SEND OTP ERROR:",

                error

            );


            setErrorMessage(

                error.response?.data?.message ||

                "Unable to send OTP"

            );

        }


        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // STEP 2
    // VERIFY OTP
    // =====================================================

    const handleVerifyOTP = async (e) => {


        e.preventDefault();


        clearMessages();


        if (

            otp.length !== 6

        ) {

            setErrorMessage(

                "Please enter a valid 6-digit OTP"

            );

            return;

        }


        try {


            setLoading(true);


            const response =

                await axios.post(

                    `${API_URL}/verify-otp`,

                    {

                        email:

                            email.trim().toLowerCase(),

                        otp

                    }

                );


            if (

                response.data.success

            ) {

                setSuccessMessage(

                    "OTP verified successfully."

                );


                setStep(3);

            }

        }


        catch (error) {

            console.error(

                "VERIFY OTP ERROR:",

                error

            );


            setErrorMessage(

                error.response?.data?.message ||

                "Invalid or expired OTP"

            );

        }


        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // STEP 3
    // CHANGE PASSWORD
    // =====================================================

    const handleChangePassword = async (e) => {


        e.preventDefault();


        clearMessages();


        if (

            newPassword !==

            confirmPassword

        ) {

            setErrorMessage(

                "Passwords do not match"

            );

            return;

        }


        const passwordError =

            validatePassword();


        if (

            passwordError

        ) {

            setErrorMessage(

                passwordError

            );

            return;

        }


        try {


            setLoading(true);


            const response =

                await axios.post(

                    `${API_URL}/reset-password`,

                    {

                        email:

                            email.trim().toLowerCase(),

                        newPassword

                    }

                );


            if (

                response.data.success

            ) {

                setSuccessMessage(

                    "Password changed successfully. Redirecting..."

                );


                setTimeout(() => {

                    navigate("/login");

                }, 2000);

            }

        }


        catch (error) {

            console.error(

                "RESET PASSWORD ERROR:",

                error

            );


            setErrorMessage(

                error.response?.data?.message ||

                "Unable to change password"

            );

        }


        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // CHANGE EMAIL
    // =====================================================

    const handleChangeEmail = () => {


        setStep(1);

        setOtp("");

        setNewPassword("");

        setConfirmPassword("");

        clearMessages();

    };


    return (

        <div className="forgot-page">


            <div className="forgot-circle forgot-one"></div>

            <div className="forgot-circle forgot-two"></div>

            <div className="forgot-circle forgot-three"></div>


            <div className="forgot-card">


                {/* LOGO */}

                <div className="forgot-logo">

                    {step === 1 && "🔑"}

                    {step === 2 && "🔐"}

                    {step === 3 && "🔒"}

                </div>


                {/* TITLE */}

                <h1>

                    {step === 1 && "Forgot Password"}

                    {step === 2 && "Verify OTP"}

                    {step === 3 && "Create New Password"}

                </h1>


                {/* DESCRIPTION */}

                <p>

                    {step === 1 &&

                        "Enter your registered email to receive a 6-digit OTP."

                    }


                    {step === 2 &&

                        `Enter the 6-digit OTP sent to ${email}`

                    }


                    {step === 3 &&

                        "Create a strong new password for your account."

                    }

                </p>


                {/* SUCCESS */}

                {successMessage && (

                    <div className="success-message">

                        ✅ {successMessage}

                    </div>

                )}


                {/* ERROR */}

                {errorMessage && (

                    <div className="error-message">

                        ❌ {errorMessage}

                    </div>

                )}


                {/* =====================================================
                    STEP 1
                ===================================================== */}

                {step === 1 && (

                    <form

                        onSubmit={handleSendOTP}

                    >


                        <div className="forgot-input-box">

                            <span>📧</span>


                            <input

                                type="email"

                                placeholder="Enter Email Address"

                                value={email}

                                onChange={(e) => {

                                    setEmail(

                                        e.target.value

                                    );

                                    clearMessages();

                                }}

                                required

                            />

                        </div>


                        <button

                            type="submit"

                            className="forgot-btn"

                            disabled={loading}

                        >

                            {loading

                                ? "Sending OTP..."

                                : "Send OTP"

                            }

                        </button>


                    </form>

                )}


                {/* =====================================================
                    STEP 2
                ===================================================== */}

                {step === 2 && (

                    <form

                        onSubmit={handleVerifyOTP}

                    >


                        <div className="forgot-input-box">

                            <span>🔢</span>


                            <input

                                type="text"

                                placeholder="Enter 6-Digit OTP"

                                value={otp}

                                onChange={(e) => {

                                    const value =

                                        e.target.value

                                            .replace(

                                                /\D/g,

                                                ""

                                            )

                                            .slice(

                                                0,

                                                6

                                            );


                                    setOtp(value);

                                }}

                                maxLength="6"

                                inputMode="numeric"

                                required

                            />

                        </div>


                        <button

                            type="submit"

                            className="forgot-btn"

                            disabled={

                                loading ||

                                otp.length !== 6

                            }

                        >

                            {loading

                                ? "Verifying..."

                                : "Verify OTP"

                            }

                        </button>


                        <button

                            type="button"

                            className="forgot-secondary-btn"

                            onClick={handleChangeEmail}

                        >

                            Change Email

                        </button>


                    </form>

                )}


                {/* =====================================================
                    STEP 3
                ===================================================== */}

                {step === 3 && (

                    <form

                        onSubmit={handleChangePassword}

                    >


                        <div className="forgot-input-box">

                            <span>🔒</span>


                            <input

                                type={

                                    showPassword

                                        ? "text"

                                        : "password"

                                }

                                placeholder="New Password"

                                value={newPassword}

                                onChange={(e) =>

                                    setNewPassword(

                                        e.target.value

                                    )

                                }

                                required

                            />

                        </div>


                        <div className="forgot-input-box">

                            <span>🔐</span>


                            <input

                                type={

                                    showPassword

                                        ? "text"

                                        : "password"

                                }

                                placeholder="Confirm New Password"

                                value={confirmPassword}

                                onChange={(e) =>

                                    setConfirmPassword(

                                        e.target.value

                                    )

                                }

                                required

                            />

                        </div>


                        <div className="forgot-show-password">

                            <input

                                type="checkbox"

                                checked={showPassword}

                                onChange={() =>

                                    setShowPassword(

                                        !showPassword

                                    )

                                }

                            />

                            <span>

                                Show Password

                            </span>

                        </div>


                        <button

                            type="submit"

                            className="forgot-btn"

                            disabled={loading}

                        >

                            {loading

                                ? "Changing Password..."

                                : "Change Password"

                            }

                        </button>


                    </form>

                )}


                {/* BACK TO LOGIN */}

                <Link

                    className="forgot-back"

                    to="/login"

                >

                    ← Back to Login

                </Link>


            </div>

        </div>

    );

}


export default ForgotPassword;