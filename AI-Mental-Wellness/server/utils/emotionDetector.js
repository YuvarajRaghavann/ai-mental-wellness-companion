const emotions = {

    happy: [
        "happy",
        "great",
        "good",
        "excited",
        "awesome",
        "joy",
        "fantastic",
        "wonderful",
        "smile"
    ],

    sad: [
        "sad",
        "cry",
        "depressed",
        "lonely",
        "upset",
        "hurt",
        "down"
    ],

    angry: [
        "angry",
        "mad",
        "annoyed",
        "hate",
        "furious",
        "irritated"
    ],

    stress: [
        "stress",
        "stressed",
        "pressure",
        "exam",
        "workload",
        "tension"
    ],

    anxiety: [
        "anxiety",
        "anxious",
        "fear",
        "panic",
        "worried",
        "nervous"
    ],

    tired: [
        "tired",
        "sleepy",
        "fatigue",
        "exhausted",
        "lazy"
    ]

};

export const detectEmotion = (message) => {

    const text = message.toLowerCase();

    for (const emotion in emotions) {

        for (const word of emotions[emotion]) {

            if (text.includes(word)) {

                return emotion;

            }

        }

    }

    return "normal";

};