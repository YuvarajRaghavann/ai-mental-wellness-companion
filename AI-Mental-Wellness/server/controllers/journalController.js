import Journal from "../models/Journal.js";


// =====================================
// CREATE JOURNAL
// =====================================

export const createJournal = async (req, res) => {

    try {

        const {
            userId,
            title,
            content,
            emotion,
            tags
        } = req.body;


        if (!userId) {

            return res.status(400).json({

                message: "User ID is required"

            });

        }


        if (!title || !content) {

            return res.status(400).json({

                message: "Title and content are required"

            });

        }


        const journal = await Journal.create({

            userId,
            title,
            content,
            emotion,
            tags

        });


        res.status(201).json({

            success: true,

            message: "Journal saved successfully",

            journal

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// =====================================
// GET USER JOURNALS
// =====================================

export const getUserJournals = async (req, res) => {

    try {

        const { userId } = req.params;


        const journals = await Journal.find({

            userId

        }).sort({

            createdAt: -1

        });


        res.json(journals);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// =====================================
// GET SINGLE JOURNAL
// =====================================

export const getSingleJournal = async (req, res) => {

    try {

        const journal = await Journal.findById(

            req.params.id

        );


        if (!journal) {

            return res.status(404).json({

                message: "Journal not found"

            });

        }


        res.json(journal);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// =====================================
// UPDATE JOURNAL
// =====================================

export const updateJournal = async (req, res) => {

    try {

        const journal = await Journal.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );


        res.json({

            success: true,

            journal

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// =====================================
// DELETE JOURNAL
// =====================================

export const deleteJournal = async (req, res) => {

    try {

        await Journal.findByIdAndDelete(

            req.params.id

        );


        res.json({

            success: true,

            message: "Journal deleted successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// =====================================
// JOURNAL STATISTICS
// =====================================

export const getJournalStats = async (req, res) => {

    try {

        const { userId } = req.params;


        const journals = await Journal.find({

            userId

        });


        const totalJournals = journals.length;


        let wellnessScore = 0;


        if (totalJournals > 0) {

            wellnessScore = Math.round(

                journals.reduce(

                    (sum, journal) =>

                        sum + (journal.wellnessScore || 50),

                    0

                ) / totalJournals

            );

        }


        res.json({

            totalJournals,

            wellnessScore,

            streak: totalJournals

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};