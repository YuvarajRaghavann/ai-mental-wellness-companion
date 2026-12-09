// =====================================================
// LOAD ENVIRONMENT VARIABLES FIRST
// =====================================================

import "dotenv/config";


// =====================================================
// IMPORTS
// =====================================================

import express from "express";

import cors from "cors";

import mongoose from "mongoose";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";

import emotionRoutes from "./routes/emotionRoutes.js";

import journalRoutes from "./routes/journalRoutes.js";


// =====================================================
// DEBUG ENVIRONMENT VARIABLES
// =====================================================

console.log(

    "EMAIL_USER:",

    process.env.EMAIL_USER

);

console.log(

    "EMAIL_PASSWORD EXISTS:",

    Boolean(

        process.env.EMAIL_PASSWORD

    )

);


// =====================================================
// CONNECT DATABASE
// =====================================================

connectDB();


// =====================================================
// CREATE EXPRESS APP
// =====================================================

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());

app.use(express.json());


// =====================================================
// AUTHENTICATION ROUTES
// =====================================================

app.use(

    "/api/auth",

    authRoutes

);


// =====================================================
// EMOTION ROUTES
// =====================================================

app.use(

    "/api/emotion",

    emotionRoutes

);


// =====================================================
// JOURNAL ROUTES
// =====================================================

app.use(

    "/api/journals",

    journalRoutes

);


// =====================================================
// DASHBOARD MODEL
// =====================================================

const dashboardSchema = new mongoose.Schema(

    {

        userEmail: {

            type: String,

            required: true,

            unique: true,

            lowercase: true

        },


        currentMood: {

            type: String,

            default: "Not Set"

        },


        wellnessScore: {

            type: Number,

            default: 0

        },


        aiChats: {

            type: Number,

            default: 0

        },


        journalEntries: {

            type: Number,

            default: 0

        },


        meditationHours: {

            type: Number,

            default: 0

        },


        motivation: {

            type: String,

            default: "Keep Going"

        },


        goals: [

            {

                title: {

                    type: String,

                    required: true

                },


                completed: {

                    type: Boolean,

                    default: false

                }

            }

        ],


        weeklyProgress: {

            mood: {

                type: Number,

                default: 0

            },


            meditation: {

                type: Number,

                default: 0

            },


            journal: {

                type: Number,

                default: 0

            }

        },


        moodHistory: [

            {

                mood: String,

                date: {

                    type: Date,

                    default: Date.now

                }

            }

        ]

    },


    {

        timestamps: true

    }

);


const Dashboard =

    mongoose.models.Dashboard ||

    mongoose.model(

        "Dashboard",

        dashboardSchema

    );


// =====================================================
// GET DASHBOARD DATA
// =====================================================

app.get(

    "/api/dashboard/:userEmail",

    async (req, res) => {

        try {

            const userEmail =

                decodeURIComponent(

                    req.params.userEmail

                ).toLowerCase();


            let dashboard =

                await Dashboard.findOne({

                    userEmail

                });


            if (!dashboard) {

                dashboard =

                    await Dashboard.create({

                        userEmail,

                        currentMood: "Not Set",

                        wellnessScore: 0,

                        aiChats: 0,

                        journalEntries: 0,

                        meditationHours: 0,

                        motivation: "Keep Going",

                        goals: [

                            {

                                title:

                                    "Drink 8 glasses of water",

                                completed: false

                            },


                            {

                                title:

                                    "Write Journal",

                                completed: false

                            },


                            {

                                title:

                                    "15 Minutes Meditation",

                                completed: false

                            },


                            {

                                title:

                                    "Evening Walk",

                                completed: false

                            }

                        ]

                    });

            }


            res.status(200).json({

                success: true,

                dashboard

            });

        }


        catch (error) {

            console.error(

                "Dashboard Loading Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to load dashboard data"

            });

        }

    }

);


// =====================================================
// SAVE TODAY'S MOOD
// =====================================================

app.post(

    "/api/dashboard/mood",

    async (req, res) => {

        try {

            const {

                userEmail,

                mood

            } = req.body;


            if (

                !userEmail ||

                !mood

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "User email and mood are required"

                });

            }


            const dashboard =

                await Dashboard.findOneAndUpdate(

                    {

                        userEmail:

                            userEmail.toLowerCase()

                    },


                    {

                        currentMood: mood,


                        $push: {

                            moodHistory: {

                                mood,

                                date: new Date()

                            }

                        }

                    },


                    {

                        new: true,

                        upsert: true

                    }

                );


            res.status(200).json({

                success: true,

                message:

                    "Mood saved successfully",

                dashboard

            });

        }


        catch (error) {

            console.error(

                "Mood Save Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to save mood"

            });

        }

    }

);


// =====================================================
// UPDATE DASHBOARD ACTIVITY
// =====================================================

app.post(

    "/api/dashboard/activity",

    async (req, res) => {

        try {

            const {

                userEmail,

                activityType,

                value

            } = req.body;


            if (

                !userEmail ||

                !activityType

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "User email and activity type are required"

                });

            }


            let update = {};


            if (

                activityType === "chat"

            ) {

                update = {

                    $inc: {

                        aiChats: 1

                    }

                };

            }


            else if (

                activityType === "journal"

            ) {

                update = {

                    $inc: {

                        journalEntries: 1

                    }

                };

            }


            else if (

                activityType === "meditation"

            ) {

                update = {

                    $inc: {

                        meditationHours:

                            Number(value) || 0

                    }

                };

            }


            else {

                return res.status(400).json({

                    success: false,

                    message:

                        "Invalid activity type"

                });

            }


            const dashboard =

                await Dashboard.findOneAndUpdate(

                    {

                        userEmail:

                            userEmail.toLowerCase()

                    },


                    update,


                    {

                        new: true,

                        upsert: true

                    }

                );


            res.status(200).json({

                success: true,

                message:

                    "Activity updated successfully",

                dashboard

            });

        }


        catch (error) {

            console.error(

                "Activity Update Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to update activity"

            });

        }

    }

);


// =====================================================
// UPDATE GOAL
// =====================================================

app.put(

    "/api/dashboard/goals/:userEmail",

    async (req, res) => {

        try {

            const userEmail =

                decodeURIComponent(

                    req.params.userEmail

                ).toLowerCase();


            const {

                goalIndex,

                completed

            } = req.body;


            if (

                goalIndex === undefined ||

                completed === undefined

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Goal index and completed status are required"

                });

            }


            const dashboard =

                await Dashboard.findOne({

                    userEmail

                });


            if (!dashboard) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Dashboard not found"

                });

            }


            if (

                !dashboard.goals[goalIndex]

            ) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Goal not found"

                });

            }


            dashboard.goals[goalIndex].completed =

                completed;


            await dashboard.save();


            res.status(200).json({

                success: true,

                message:

                    "Goal updated successfully",

                dashboard

            });

        }


        catch (error) {

            console.error(

                "Goal Update Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to update goal"

            });

        }

    }

);


// =====================================================
// CONVERSATION MODEL
// =====================================================

const messageSchema = new mongoose.Schema(

    {

        sender: {

            type: String,

            required: true

        },


        text: {

            type: String,

            required: true

        }

    },


    {

        timestamps: true

    }

);


const conversationSchema = new mongoose.Schema(

    {

        userEmail: {

            type: String,

            required: true

        },


        title: {

            type: String,

            default: "New Conversation"

        },


        messages: [

            messageSchema

        ]

    },


    {

        timestamps: true

    }

);


const Conversation =

    mongoose.models.Conversation ||

    mongoose.model(

        "Conversation",

        conversationSchema

    );


// =====================================================
// GET ALL USER CONVERSATIONS
// =====================================================

app.get(

    "/api/conversations/:userEmail",

    async (req, res) => {

        try {

            const userEmail =

                decodeURIComponent(

                    req.params.userEmail

                ).toLowerCase();


            const conversations =

                await Conversation.find({

                    userEmail

                })

                .sort({

                    updatedAt: -1

                });


            res.status(200).json(

                conversations

            );

        }


        catch (error) {

            console.error(

                "Conversation Loading Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to load conversations"

            });

        }

    }

);


// =====================================================
// CREATE NEW CONVERSATION
// =====================================================

app.post(

    "/api/conversations",

    async (req, res) => {

        try {

            const {

                userEmail,

                title

            } = req.body;


            if (!userEmail) {

                return res.status(400).json({

                    success: false,

                    message:

                        "User email is required"

                });

            }


            const conversation =

                await Conversation.create({

                    userEmail:

                        userEmail.toLowerCase(),


                    title:

                        title ||

                        "New Conversation",


                    messages: []

                });


            res.status(201).json(

                conversation

            );

        }


        catch (error) {

            console.error(

                "Create Conversation Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to create conversation"

            });

        }

    }

);


// =====================================================
// GET CONVERSATION MESSAGES
// =====================================================

app.get(

    "/api/conversations/:conversationId/messages",

    async (req, res) => {

        try {

            const conversation =

                await Conversation.findById(

                    req.params.conversationId

                );


            if (!conversation) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Conversation not found"

                });

            }


            res.status(200).json(

                conversation.messages

            );

        }


        catch (error) {

            console.error(

                "Load Messages Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to load messages"

            });

        }

    }

);


// =====================================================
// SAVE MESSAGE
// =====================================================

app.post(

    "/api/conversations/message",

    async (req, res) => {

        try {

            const {

                conversationId,

                sender,

                text

            } = req.body;


            if (

                !conversationId ||

                !sender ||

                !text

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Conversation ID, sender and text are required"

                });

            }


            const conversation =

                await Conversation.findById(

                    conversationId

                );


            if (!conversation) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Conversation not found"

                });

            }


            conversation.messages.push({

                sender,

                text

            });


            await conversation.save();


            res.status(200).json({

                success: true,

                message:

                    "Message saved successfully"

            });

        }


        catch (error) {

            console.error(

                "Save Message Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to save message"

            });

        }

    }

);


// =====================================================
// UPDATE CONVERSATION TITLE
// =====================================================

app.put(

    "/api/conversations/:conversationId",

    async (req, res) => {

        try {

            const {

                title

            } = req.body;


            const conversation =

                await Conversation.findByIdAndUpdate(

                    req.params.conversationId,

                    {

                        title

                    },

                    {

                        new: true

                    }

                );


            if (!conversation) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Conversation not found"

                });

            }


            res.status(200).json(

                conversation

            );

        }


        catch (error) {

            console.error(

                "Update Conversation Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to update conversation"

            });

        }

    }

);


// =====================================================
// DELETE CONVERSATION
// =====================================================

app.delete(

    "/api/conversations/:conversationId",

    async (req, res) => {

        try {

            const conversation =

                await Conversation.findByIdAndDelete(

                    req.params.conversationId

                );


            if (!conversation) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Conversation not found"

                });

            }


            res.status(200).json({

                success: true,

                message:

                    "Conversation deleted successfully"

            });

        }


        catch (error) {

            console.error(

                "Delete Conversation Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to delete conversation"

            });

        }

    }

);


// =====================================================
// HOME ROUTE
// =====================================================

app.get(

    "/",

    (req, res) => {

        res.json({

            success: true,

            message:

                "🚀 Neuro AI Backend Running Successfully"

        });

    }

);


// =====================================================
// JOURNAL TEST ROUTE
// =====================================================

app.get(

    "/api/journals-test",

    (req, res) => {

        res.json({

            success: true,

            message:

                "📖 Journal API is working successfully"

        });

    }

);


// =====================================================
// AI CHAT
// =====================================================

app.post(

    "/api/chat",

    async (req, res) => {

        try {

            const {

                message

            } = req.body;


            if (!message) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Message is required"

                });

            }


            let reply = "";

            const lowerMessage =

                message.toLowerCase();


            if (

                lowerMessage.includes("sad")

            ) {

                reply =

                    "😔 I'm sorry you're feeling sad. Would you like to write your feelings in your journal?";

            }


            else if (

                lowerMessage.includes("stress")

            ) {

                reply =

                    "🧘 You seem stressed. I recommend a 5-minute meditation session.";

            }


            else if (

                lowerMessage.includes("happy")

            ) {

                reply =

                    "😊 That's wonderful! Keep enjoying your positive energy.";

            }


            else {

                reply =

                    "💙 Thank you for sharing. Every emotion is important. I'm here to support you.";

            }


            res.status(200).json({

                success: true,

                reply

            });

        }


        catch (error) {

            console.error(

                "Chat Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Something went wrong"

            });

        }

    }

);


// =====================================================
// 404 ROUTE
// =====================================================

app.use(

    (req, res) => {

        res.status(404).json({

            success: false,

            message:

                `Route not found: ${req.method} ${req.originalUrl}`

        });

    }

);


// =====================================================
// GLOBAL ERROR HANDLER
// =====================================================

app.use(

    (error, req, res, next) => {

        console.error(

            "Server Error:",

            error

        );


        res.status(500).json({

            success: false,

            message:

                "Internal server error"

        });

    }

);


// =====================================================
// START SERVER
// =====================================================

const PORT = process.env.PORT || 5000;

// Start server only in local environment
if (!process.env.VERCEL) {

    app.listen(PORT, () => {

        console.log(
            `🚀 Server Running on Port ${PORT}`
        );

        console.log(
            `🔐 Auth API: http://localhost:${PORT}/api/auth`
        );

        console.log(
            `📊 Dashboard API: http://localhost:${PORT}/api/dashboard/:userEmail`
        );

        console.log(
            `📖 Journal API: http://localhost:${PORT}/api/journals`
        );

        console.log(
            `💬 Conversation API: http://localhost:${PORT}/api/conversations`
        );

    });

}

// Export Express application for Vercel
export default app;
