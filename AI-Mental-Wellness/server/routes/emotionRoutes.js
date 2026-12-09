import express from "express";

const router = express.Router();


// =====================================================
// EMOTION ANALYSIS
// =====================================================

router.post(

    "/",

    async (req, res) => {

        try {

            const {

                message,

                user

            } = req.body;


            // =====================================================
            // VALIDATION
            // =====================================================

            if (!message) {

                return res.status(400).json({

                    success: false,

                    message:

                        "Message is required"

                });

            }


            const lowerMessage =

                message.toLowerCase();


            // =====================================================
            // DEFAULT VALUES
            // =====================================================

            let emotion = "neutral";

            let reply = "";

            let redirect = "/dashboard";


            // =====================================================
            // STRESS
            // =====================================================

            if (

                lowerMessage.includes("stress") ||

                lowerMessage.includes("stressed") ||

                lowerMessage.includes("anxious") ||

                lowerMessage.includes("anxiety") ||

                lowerMessage.includes("tension") ||

                lowerMessage.includes("overwhelmed") ||

                lowerMessage.includes("pressure")

            ) {


                emotion = "stress";


                reply =

                    "🧘 I understand. You seem to be experiencing stress. A meditation session may help you relax and calm your mind.";


                redirect =

                    "/meditation";


            }


            // =====================================================
            // SAD / LONELY
            // =====================================================

            else if (

                lowerMessage.includes("sad") ||

                lowerMessage.includes("lonely") ||

                lowerMessage.includes("alone") ||

                lowerMessage.includes("depressed") ||

                lowerMessage.includes("cry") ||

                lowerMessage.includes("unhappy") ||

                lowerMessage.includes("heartbroken")

            ) {


                emotion = "sad";


                reply =

                    "💙 I'm sorry that you're feeling this way. Writing your thoughts down can help you understand and express your emotions.";


                redirect =

                    "/journal";


            }


            // =====================================================
            // ANGRY
            // =====================================================

            else if (

                lowerMessage.includes("angry") ||

                lowerMessage.includes("anger") ||

                lowerMessage.includes("furious") ||

                lowerMessage.includes("irritated") ||

                lowerMessage.includes("frustrated") ||

                lowerMessage.includes("frustration")

            ) {


                emotion = "anger";


                reply =

                    "🌿 It sounds like you are feeling angry or frustrated. Take a moment to pause and breathe before reacting.";


                redirect =

                    "/meditation";


            }


            // =====================================================
            // SLEEP PROBLEM
            // =====================================================

            else if (

                lowerMessage.includes("sleep") ||

                lowerMessage.includes("insomnia") ||

                lowerMessage.includes("can't sleep") ||

                lowerMessage.includes("cannot sleep") ||

                lowerMessage.includes("tired")

            ) {


                emotion = "sleep";


                reply =

                    "🌙 It sounds like you may need some rest. A calming meditation may help you prepare your mind for better sleep.";


                redirect =

                    "/meditation";


            }


            // =====================================================
            // HAPPY
            // =====================================================

            else if (

                lowerMessage.includes("happy") ||

                lowerMessage.includes("good") ||

                lowerMessage.includes("great") ||

                lowerMessage.includes("excited") ||

                lowerMessage.includes("joy") ||

                lowerMessage.includes("wonderful")

            ) {


                emotion = "happy";


                reply =

                    "😊 That's wonderful to hear! Keep enjoying this positive energy and take a moment to appreciate how you feel.";


                redirect =

                    "/mood";


            }


            // =====================================================
            // MOTIVATION
            // =====================================================

            else if (

                lowerMessage.includes("motivate") ||

                lowerMessage.includes("motivation") ||

                lowerMessage.includes("give up") ||

                lowerMessage.includes("failure") ||

                lowerMessage.includes("fail")

            ) {


                emotion = "motivation";


                reply =

                    "💪 Remember, progress does not need to be perfect. Even a small step forward is still progress.";


                redirect =

                    "/goals";


            }


            // =====================================================
            // GENERAL MESSAGE
            // =====================================================

            else {


                emotion = "neutral";


                reply =

                    "💙 Thank you for sharing your thoughts with me. Every feeling is important. I'm here to listen and support you.";


                redirect =

                    "/mood";


            }


            // =====================================================
            // RESPONSE
            // =====================================================

            res.status(200).json({

                success: true,

                user,

                emotion,

                reply,

                redirect

            });


        }


        catch (error) {


            console.error(

                "Emotion Analysis Error:",

                error

            );


            res.status(500).json({

                success: false,

                message:

                    "Emotion analysis failed"

            });

        }

    }

);


export default router;