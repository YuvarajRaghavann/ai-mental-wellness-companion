import mongoose from "mongoose";


const journalSchema = new mongoose.Schema(

    {

        userId: {

            type: String,

            required: true

        },

        title: {

            type: String,

            required: true

        },

        content: {

            type: String,

            required: true

        },

        emotion: {

            type: String,

            default: "🙂"

        },

        tags: {

            type: [String],

            default: []

        },

        wellnessScore: {

            type: Number,

            default: 50

        }

    },

    {

        timestamps: true

    }

);


const Journal = mongoose.model(

    "Journal",

    journalSchema

);


export default Journal;