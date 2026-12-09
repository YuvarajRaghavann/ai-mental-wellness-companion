const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";


function Login() {


    const navigate = useNavigate();


    // =====================================================
    // STATES
    // =====================================================

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);


    // =====================================================
    // LOGIN FUNCTION
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            setLoading(true);


            // =====================================================
            // SEND LOGIN REQUEST TO BACKEND
            // =====================================================

            const response = await axios.post(

                `${API_BASE_URL}/api/auth/login`,

                {

                    email: email.toLowerCase(),

                    password: password

                }

            );


            // =====================================================
            // CHECK LOGIN RESPONSE
            // =====================================================

            if (

                response.data.success

            ) {


                // =====================================================
                // GET USER DATA FROM BACKEND
                // =====================================================

                const user =

                    response.data.user;


                // =====================================================
                // SAVE USER DATA IN LOCAL STORAGE
                // =====================================================

                localStorage.setItem(

                    "user",

                    JSON.stringify(user)

                );


                // =====================================================
                // SUCCESS MESSAGE
                // =====================================================

                alert(

                    "Login Successful"

                );


                // =====================================================
                // NAVIGATE TO DASHBOARD
                // =====================================================

                navigate(

                    "/dashboard"

                );

            }

        }


        catch (error) {


            console.error(

                "Login Error:",

                error

            );


            // =====================================================
            // BACKEND ERROR
            // =====================================================

            if (

                error.response

            ) {


                alert(

                    error.response.data.message ||

                    "Invalid Email or Password"

                );

            }


            else {


                alert(

                    "Unable to connect to server. Please make sure the backend is running."

                );

            }

        }


        finally {


            setLoading(

                false

            );

        }

    };


    return (


        <div className="login-page">


            {/* =====================================================
                DECORATIVE CIRCLES
            ===================================================== */}


            <div className="login-circle login-one"></div>

            <div className="login-circle login-two"></div>

            <div className="login-circle login-three"></div>


            {/* =====================================================
                LOGIN CARD
            ===================================================== */}


            <div className="login-card">


                {/* =====================================================
                    LOGO
                ===================================================== */}


                <div className="login-logo">

                    🧠

                </div>


                {/* =====================================================
                    TITLE
                ===================================================== */}


                <h1>

                    Welcome Back

                </h1>


                <p>

                    Login to continue your Neuro AI journey

                </p>


                {/* =====================================================
                    LOGIN FORM
                ===================================================== */}


                <form

                    onSubmit={handleSubmit}

                >


                    {/* =====================================================
                        EMAIL INPUT
                    ===================================================== */}


                    <div className="login-input-box">


                        <span>

                            📧

                        </span>


                        <input

                            type="email"

                            placeholder="Email Address"

                            value={email}

                            onChange={(e) =>

                                setEmail(

                                    e.target.value

                                )

                            }

                            required

                        />


                    </div>


                    {/* =====================================================
                        PASSWORD INPUT
                    ===================================================== */}


                    <div className="login-input-box">


                        <span>

                            🔒

                        </span>


                        <input

                            type={

                                showPassword

                                    ? "text"

                                    : "password"

                            }

                            placeholder="Password"

                            value={password}

                            onChange={(e) =>

                                setPassword(

                                    e.target.value

                                )

                            }

                            required

                        />


                        {/* =====================================================
                            SHOW / HIDE PASSWORD
                        ===================================================== */}


                        <button

                            type="button"

                            className="login-eye-btn"

                            onClick={() =>

                                setShowPassword(

                                    !showPassword

                                )

                            }

                        >

                            {

                                showPassword

                                    ? "🙈"

                                    : "👁"

                            }


                        </button>


                    </div>


                    {/* =====================================================
                        FORGOT PASSWORD
                    ===================================================== */}


                    <div className="login-forgot">


                        <Link

                            to="/forgot-password"

                        >

                            Forgot Password?


                        </Link>


                    </div>


                    {/* =====================================================
                        LOGIN BUTTON
                    ===================================================== */}


                    <button

                        className="login-btn"

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                                ? "Logging in..."

                                : "Login"

                        }


                    </button>


                </form>


                {/* =====================================================
                    SIGNUP LINK
                ===================================================== */}


                <div className="login-signup">


                    Don't have an account?


                    <Link

                        to="/signup"

                    >

                        {" "}

                        Sign Up


                    </Link>


                </div>


            </div>


        </div>

    );

}


export default Login;