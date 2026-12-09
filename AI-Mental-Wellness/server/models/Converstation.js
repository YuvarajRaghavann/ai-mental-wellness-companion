import mongoose from "mongoose";


// =====================================================
// MESSAGE SCHEMA
// =====================================================

const messageSchema = new mongoose.Schema(

    {

        sender: {

            type: String,

            required: true,

        },


        text: {

            type: String,

            required: true,

        },

    },

    {

        timestamps: true,

    }

);


// =====================================================
// CONVERSATION SCHEMA
// =====================================================

const conversationSchema = new mongoose.Schema(

    {

        userEmail: {

            type: String,

            required: true,

        },


        title: {

            type: String,

            default: "New Conversation",

        },


        messages: [

            messageSchema

        ],

    },

    {

        timestamps: true,

    }

);


const Conversation =

    mongoose.model(

        "Conversation",

        conversationSchema

    );


export default Conversation;