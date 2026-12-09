import { detectEmotion } from "../utils/emotionDetector.js";

export const analyzeEmotion = (req, res) => {

    const { message } = req.body;

    const emotion = detectEmotion(message);

    let reply = "";

    let redirect = "";

    switch (emotion) {

        case "happy":

            reply = "😊 I'm happy that you're feeling good today.";

            redirect = "/positive";

            break;

        case "sad":

            reply = "💙 I understand you're feeling sad. Writing your thoughts may help.";

            redirect = "/journal";

            break;

        case "angry":

            reply = "💪 Let's calm down together. Here is some motivation.";

            redirect = "/motivation";

            break;

        case "stress":

            reply = "🧘 You seem stressed. Let's do a short meditation.";

            redirect = "/meditation";

            break;

        case "anxiety":

            reply = "🌿 Let's practice breathing together.";

            redirect = "/breathing";

            break;

        case "tired":

            reply = "😴 Your body may need some rest.";

            redirect = "/sleep";

            break;

        default:

            reply = "💙 Thank you for sharing your thoughts.";

    }

    res.json({

        success: true,

        emotion,

        reply,

        redirect

    });

};