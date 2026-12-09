import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    sender:{
        type:String,
        enum:["AI","You"]
    },

    message:{
        type:String
    }

},
{
    timestamps:true
});

export default mongoose.model("Chat",chatSchema);