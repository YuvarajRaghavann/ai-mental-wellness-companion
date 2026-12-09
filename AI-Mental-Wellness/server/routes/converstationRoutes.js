import express from "express";

import Conversation from "../models/Conversation.js";


const router = express.Router();


// =====================================================
// GET ALL USER CONVERSATIONS
// =====================================================

router.get(

    "/:userEmail",

    async (req, res) => {

        try {


            const userEmail =

                decodeURIComponent(

                    req.params.userEmail

                );


            const conversations =

                await Conversation.find({

                    userEmail:

                        userEmail,

                })

                .sort({

                    updatedAt: -1,

                });


            res.status(200).json(

                conversations

            );


        }


        catch (error) {


            console.error(

                "Load conversations error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to load conversations",

            });

        }

    }

);


// =====================================================
// CREATE NEW CONVERSATION
// =====================================================

router.post(

    "/",

    async (req, res) => {

        try {


            const {

                userEmail,

                title,

            } = req.body;


            if (!userEmail) {

                return res.status(400).json({

                    success: false,

                    message:

                        "User email is required",

                });

            }


            const conversation =

                await Conversation.create({

                    userEmail:

                        userEmail,


                    title:

                        title ||

                        "New Conversation",

                    messages: [],

                });


            res.status(201).json(

                conversation

            );


        }


        catch (error) {


            console.error(

                "Create conversation error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to create conversation",

            });

        }

    }

);


// =====================================================
// GET CONVERSATION MESSAGES
// =====================================================

router.get(

    "/:conversationId/messages",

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

                        "Conversation not found",

                });

            }


            res.status(200).json(

                conversation.messages

            );


        }


        catch (error) {


            console.error(

                "Load messages error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to load messages",

            });

        }

    }

);


// =====================================================
// ADD MESSAGE TO CONVERSATION
// =====================================================

router.post(

    "/message",

    async (req, res) => {

        try {


            const {

                conversationId,

                sender,

                text,

            } = req.body;


            if (

                !conversationId ||

                !sender ||

                !text

            ) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Conversation ID, sender and text are required",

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

                        "Conversation not found",

                });

            }


            conversation.messages.push({

                sender:

                    sender,


                text:

                    text,

            });


            await conversation.save();


            res.status(200).json({

                success: true,

                message:

                    "Message saved successfully",

            });


        }


        catch (error) {


            console.error(

                "Save message error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to save message",

            });

        }

    }

);


// =====================================================
// UPDATE CONVERSATION TITLE
// =====================================================

router.put(

    "/:conversationId",

    async (req, res) => {

        try {


            const {

                title,

            } = req.body;


            const conversation =

                await Conversation.findByIdAndUpdate(

                    req.params.conversationId,

                    {

                        title:

                            title,

                    },

                    {

                        new: true,

                    }

                );


            if (!conversation) {

                return res.status(404).json({

                    success: false,

                    message:

                        "Conversation not found",

                });

            }


            res.status(200).json(

                conversation

            );


        }


        catch (error) {


            console.error(

                "Update conversation error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to update conversation",

            });

        }

    }

);


// =====================================================
// DELETE CONVERSATION
// =====================================================

router.delete(

    "/:conversationId",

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

                        "Conversation not found",

                });

            }


            res.status(200).json({

                success: true,

                message:

                    "Conversation deleted successfully",

            });


        }


        catch (error) {


            console.error(

                "Delete conversation error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Unable to delete conversation",

            });

        }

    }

);


export default router;