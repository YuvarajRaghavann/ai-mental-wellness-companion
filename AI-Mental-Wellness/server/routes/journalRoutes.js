import express from "express";

import {
    createJournal,
    getUserJournals,
    getSingleJournal,
    updateJournal,
    deleteJournal,
    getJournalStats
} from "../controllers/journalController.js";


const router = express.Router();


// ===============================
// CREATE JOURNAL
// POST /api/journals
// ===============================

router.post(
    "/",
    createJournal
);


// ===============================
// GET USER JOURNALS
// GET /api/journals/user/:userId
// ===============================

router.get(
    "/user/:userId",
    getUserJournals
);


// ===============================
// GET JOURNAL STATISTICS
// GET /api/journals/stats/:userId
// ===============================

router.get(
    "/stats/:userId",
    getJournalStats
);


// ===============================
// GET SINGLE JOURNAL
// GET /api/journals/:id
// ===============================

router.get(
    "/:id",
    getSingleJournal
);


// ===============================
// UPDATE JOURNAL
// PUT /api/journals/:id
// ===============================

router.put(
    "/:id",
    updateJournal
);


// ===============================
// DELETE JOURNAL
// DELETE /api/journals/:id
// ===============================

router.delete(
    "/:id",
    deleteJournal
);


export default router;