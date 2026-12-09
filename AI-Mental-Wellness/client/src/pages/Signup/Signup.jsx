const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css";


function Signup() {


    const navigate = useNavigate();


    // =====================================================
    // FORM DATA
    // =====================================================

    const [form, setForm] = useState({

        name: "",

        email: "",

        mobile: "",

        password: "",

        confirmPassword: ""

    });


    // =====================================================
    // ERROR DATA
    // =====================================================

    const [errors, setErrors] = useState({});


    // =====================================================
    // SHOW PASSWORD
    // =====================================================

    const [showPassword, setShowPassword] = useState(false);


    // =====================================================
    // SUCCESS MESSAGE
    // =====================================================

    const [successMessage, setSuccessMessage] = useState("");


    // =====================================================
    // SUBMITTING STATE
    // =====================================================

    const [isSubmitting, setIsSubmitting] = useState(false);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {


        const {

            name,

            value

        } = e.target;


        // =====================================================
        // MOBILE NUMBER
        // =====================================================

        if (

            name === "mobile"

        ) {


            const onlyNumbers =

                value.replace(

                    /\D/g,

                    ""

                );


            if (

                onlyNumbers.length <= 10

            ) {


                setForm({

                    ...form,

                    mobile:

                        onlyNumbers

                });


                setErrors({

                    ...errors,

                    mobile: ""

                });

            }


            return;

        }


        // =====================================================
        // NAME
        // =====================================================

        if (

            name === "name"

        ) {


            const onlyLetters =

                value.replace(

                    /[^a-zA-Z\s]/g,

                    ""

                );


            setForm({

                ...form,

                name:

                    onlyLetters

            });


            setErrors({

                ...errors,

                name: ""

            });


            return;

        }


        // =====================================================
        // EMAIL
        // =====================================================

        if (

            name === "email"

        ) {


            setForm({

                ...form,

                email:

                    value

            });


            setErrors({

                ...errors,

                email: ""

            });


            return;

        }


        // =====================================================
        // PASSWORD
        // =====================================================

        if (

            name === "password"

        ) {


            setForm({

                ...form,

                password:

                    value

            });


            setErrors({

                ...errors,

                password: "",

                confirmPassword: ""

            });


            return;

        }


        // =====================================================
        // CONFIRM PASSWORD
        // =====================================================

        if (

            name === "confirmPassword"

        ) {


            setForm({

                ...form,

                confirmPassword:

                    value

            });


            setErrors({

                ...errors,

                confirmPassword: ""

            });


            return;

        }


        // =====================================================
        // OTHER INPUTS
        // =====================================================

        setForm({

            ...form,

            [name]:

                value

        });


        setErrors({

            ...errors,

            [name]: ""

        });

    };


    // =====================================================
    // EMAIL VALIDATION
    // =====================================================

    const isValidEmail = (email) => {


        const trimmedEmail =

            email.trim().toLowerCase();


        if (

            /\s/.test(

                trimmedEmail

            )

        ) {

            return false;

        }


        if (

            trimmedEmail.includes(

                ".."

            )

        ) {

            return false;

        }


        const emailPattern =

            /^[a-z0-9](?:[a-z0-9._%+-]*[a-z0-9])?@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.[a-z]{2,}$/;


        if (

            !emailPattern.test(

                trimmedEmail

            )

        ) {

            return false;

        }


        const [

            username,

            domain

        ] =

            trimmedEmail.split(

                "@"

            );


        if (

            username.length < 2 ||

            username.length > 64

        ) {

            return false;

        }


        if (

            domain.length < 4 ||

            domain.length > 253

        ) {

            return false;

        }


        const validExtensions = [

            "com",

            "in",

            "org",

            "net",

            "edu",

            "gov",

            "co",

            "io",

            "ai",

            "me",

            "info",

            "biz",

            "tech",

            "app",

            "dev"

        ];


        const extension =

            domain.split(

                "."

            ).pop();


        if (

            !validExtensions.includes(

                extension

            )

        ) {

            return false;

        }


        return true;

    };


    // =====================================================
    // VALIDATE FORM
    // =====================================================

    const validateForm = () => {


        const newErrors = {};


        // =====================================================
        // NAME
        // =====================================================

        if (

            !form.name.trim()

        ) {


            newErrors.name =

                "Full name is required";

        }


        else if (

            form.name.trim().length < 3

        ) {


            newErrors.name =

                "Name must contain at least 3 characters";

        }


        // =====================================================
        // EMAIL
        // =====================================================

        if (

            !form.email.trim()

        ) {


            newErrors.email =

                "Email address is required";

        }


        else if (

            !isValidEmail(

                form.email

            )

        ) {


            newErrors.email =

                "Enter a valid email address";

        }


        // =====================================================
        // MOBILE
        // =====================================================

        if (

            !form.mobile

        ) {


            newErrors.mobile =

                "Mobile number is required";

        }


        else if (

            form.mobile.length !== 10

        ) {


            newErrors.mobile =

                "Enter exactly 10 digits";

        }


        else if (

            !/^[6-9]\d{9}$/.test(

                form.mobile

            )

        ) {


            newErrors.mobile =

                "Enter a valid Indian mobile number";

        }


        // =====================================================
        // PASSWORD
        // =====================================================

        if (

            !form.password

        ) {


            newErrors.password =

                "Password is required";

        }


        else if (

            form.password.length < 8

        ) {


            newErrors.password =

                "Minimum 8 characters required";

        }


        else if (

            !/[A-Z]/.test(

                form.password

            )

        ) {


            newErrors.password =

                "Add at least one uppercase letter";

        }


        else if (

            !/[a-z]/.test(

                form.password

            )

        ) {


            newErrors.password =

                "Add at least one lowercase letter";

        }


        else if (

            !/[0-9]/.test(

                form.password

            )

        ) {


            newErrors.password =

                "Add at least one number";

        }


        else if (

            !/[!@#$%^&*]/.test(

                form.password

            )

        ) {


            newErrors.password =

                "Add at least one special character";

        }


        // =====================================================
        // CONFIRM PASSWORD
        // =====================================================

        if (

            !form.confirmPassword

        ) {


            newErrors.confirmPassword =

                "Please confirm your password";

        }


        else if (

            form.password !==

            form.confirmPassword

        ) {


            newErrors.confirmPassword =

                "Passwords do not match";

        }


        setErrors(

            newErrors

        );


        return (

            Object.keys(

                newErrors

            ).length === 0

        );

    };


    // =====================================================
    // PASSWORD STRENGTH
    // =====================================================

    const getPasswordStrength = () => {


        const password =

            form.password;


        if (

            !password

        ) {

            return "";

        }


        let strength = 0;


        if (

            password.length >= 8

        ) {

            strength++;

        }


        if (

            /[A-Z]/.test(

                password

            )

        ) {

            strength++;

        }


        if (

            /[a-z]/.test(

                password

            )

        ) {

            strength++;

        }


        if (

            /[0-9]/.test(

                password

            )

        ) {

            strength++;

        }


        if (

            /[!@#$%^&*]/.test(

                password

            )

        ) {

            strength++;

        }


        if (

            strength <= 2

        ) {

            return "Weak";

        }


        if (

            strength <= 4

        ) {

            return "Medium";

        }


        return "Strong";

    };


    // =====================================================
    // PASSWORD MATCH STATUS
    // =====================================================

    const passwordMatches =

        form.confirmPassword.length > 0 &&

        form.password ===

        form.confirmPassword;


    const passwordDoesNotMatch =

        form.confirmPassword.length > 0 &&

        form.password !==

        form.confirmPassword;


    // =====================================================
    // SUBMIT FORM
    // =====================================================

    const handleSubmit = async (e) => {


        e.preventDefault();


        setSuccessMessage("");


        const isValid =

            validateForm();


        if (

            !isValid

        ) {

            return;

        }


        setIsSubmitting(

            true

        );


        try {


            // =====================================================
            // SEND DATA TO BACKEND
            // =====================================================

            const response =

                await axios.post(

                    `${API_BASE_URL}/api/auth/signup`,

                    {

                        name:

                            form.name.trim(),

                        email:

                            form.email.trim().toLowerCase(),

                        mobile:

                            form.mobile,

                        password:

                            form.password

                    }

                );


            // =====================================================
            // SUCCESS
            // =====================================================

            if (

                response.data.success

            ) {


                setSuccessMessage(

                    "Account created successfully! Redirecting..."

                );


                setTimeout(

                    () => {

                        navigate(

                            "/login"

                        );

                    },

                    1500

                );

            }

        }


        catch (error) {


            console.error(

                "Signup Error:",

                error

            );


            if (

                error.response

            ) {


                setErrors({

                    email:

                        error.response.data.message ||

                        "Signup failed"

                });

            }


            else {


                setErrors({

                    email:

                        "Unable to connect to server. Make sure the backend is running."

                });

            }

        }


        finally {


            setIsSubmitting(

                false

            );

        }

    };


    return (


        <div className="signup-page">


            {/* =====================================================
                BACKGROUND EFFECTS
            ===================================================== */}


            <div className="signup-circle signup-one"></div>

            <div className="signup-circle signup-two"></div>

            <div className="signup-circle signup-three"></div>


            {/* =====================================================
                SIGNUP CARD
            ===================================================== */}


            <div className="signup-card">


                {/* =====================================================
                    LOGO
                ===================================================== */}


                <div className="signup-logo">

                    🧠

                </div>


                <h1>

                    Create Account

                </h1>


                <p>

                    Join Neuro AI and start your wellness journey

                </p>


                {/* =====================================================
                    SUCCESS MESSAGE
                ===================================================== */}


                {successMessage && (


                    <div className="success-message">


                        ✅ {successMessage}


                    </div>


                )}


                <form

                    onSubmit={handleSubmit}

                >


                    {/* =====================================================
                        NAME
                    ===================================================== */}


                    <div

                        className={`signup-field ${

                            errors.name

                                ? "input-error"

                                : ""

                        }`}

                    >


                        <div className="signup-input-box">


                            <span>

                                👤

                            </span>


                            <input

                                type="text"

                                name="name"

                                placeholder="Full Name"

                                value={form.name}

                                onChange={handleChange}

                                required

                            />


                            {errors.name && (


                                <span className="error-icon">

                                    ⚠️

                                </span>


                            )}


                        </div>


                        {errors.name && (


                            <div className="inline-error">


                                {errors.name}


                            </div>


                        )}


                    </div>


                    {/* =====================================================
                        EMAIL
                    ===================================================== */}


                    <div

                        className={`signup-field ${

                            errors.email

                                ? "input-error"

                                : ""

                        }`}

                    >


                        <div className="signup-input-box">


                            <span>

                                📧

                            </span>


                            <input

                                type="email"

                                name="email"

                                placeholder="Email Address"

                                value={form.email}

                                onChange={handleChange}

                                required

                            />


                            {errors.email && (


                                <span className="error-icon">

                                    ⚠️

                                </span>


                            )}


                        </div>


                        {errors.email && (


                            <div className="inline-error">


                                {errors.email}


                            </div>


                        )}


                    </div>


                    {/* =====================================================
                        MOBILE
                    ===================================================== */}


                    <div

                        className={`signup-field ${

                            errors.mobile

                                ? "input-error"

                                : ""

                        }`}

                    >


                        <div className="signup-input-box">


                            <span>

                                📱

                            </span>


                            <input

                                type="tel"

                                name="mobile"

                                placeholder="Mobile Number"

                                value={form.mobile}

                                onChange={handleChange}

                                maxLength="10"

                                inputMode="numeric"

                                required

                            />


                            <small className="digit-count">


                                {form.mobile.length}/10


                            </small>


                            {errors.mobile && (


                                <span className="error-icon">

                                    ⚠️

                                </span>


                            )}


                        </div>


                        {errors.mobile && (


                            <div className="inline-error">


                                {errors.mobile}


                            </div>


                        )}


                    </div>


                    {/* =====================================================
                        PASSWORD
                    ===================================================== */}


                    <div

                        className={`signup-field ${

                            errors.password

                                ? "input-error"

                                : ""

                        }`}

                    >


                        <div className="signup-input-box">


                            <span>

                                🔒

                            </span>


                            <input

                                type={

                                    showPassword

                                        ? "text"

                                        : "password"

                                }

                                name="password"

                                placeholder="Password"

                                value={form.password}

                                onChange={handleChange}

                                required

                            />


                            {errors.password && (


                                <span className="error-icon">

                                    ⚠️

                                </span>


                            )}


                        </div>


                        {form.password && (


                            <div className="password-strength">


                                <span>

                                    Password strength:

                                </span>


                                <strong

                                    className={

                                        getPasswordStrength()

                                            .toLowerCase()

                                    }

                                >


                                    {getPasswordStrength()}


                                </strong>


                            </div>


                        )}


                        {errors.password && (


                            <div className="inline-error">


                                {errors.password}


                            </div>


                        )}


                    </div>


                    {/* =====================================================
                        CONFIRM PASSWORD
                    ===================================================== */}


                    <div className="signup-field">


                        <div

                            className={`signup-input-box password-match-box ${

                                passwordMatches

                                    ? "password-match"

                                    : ""

                            } ${

                                passwordDoesNotMatch

                                    ? "password-not-match"

                                    : ""

                            }`}

                        >


                            <span>

                                🔑

                            </span>


                            <input

                                type={

                                    showPassword

                                        ? "text"

                                        : "password"

                                }

                                name="confirmPassword"

                                placeholder="Confirm Password"

                                value={

                                    form.confirmPassword

                                }

                                onChange={handleChange}

                                required

                            />


                            {passwordMatches && (


                                <span className="match-icon">

                                    ✅

                                </span>


                            )}


                            {passwordDoesNotMatch && (


                                <span className="match-icon">

                                    ❌

                                </span>


                            )}


                        </div>


                        {passwordMatches && (


                            <div className="password-match-message">


                                Passwords match


                            </div>


                        )}


                        {passwordDoesNotMatch && (


                            <div className="password-not-match-message">


                                Passwords do not match


                            </div>


                        )}


                    </div>


                    {/* =====================================================
                        SHOW PASSWORD
                    ===================================================== */}


                    <div className="signup-checkbox">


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


                    {/* =====================================================
                        SUBMIT BUTTON
                    ===================================================== */}


                    <button

                        type="submit"

                        className="signup-btn"

                        disabled={isSubmitting}

                    >


                        {isSubmitting

                            ? "Creating Account..."

                            : "Create Account"

                        }


                    </button>


                </form>


                {/* =====================================================
                    LOGIN LINK
                ===================================================== */}


                <div className="signup-login-link">


                    Already have an account?


                    <Link

                        to="/login"

                    >

                        {" "}

                        Login


                    </Link>


                </div>


            </div>


        </div>

    );

}


export default Signup;