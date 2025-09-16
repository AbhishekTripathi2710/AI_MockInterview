const pool = require('../db/db');

const saveInterviewQA = async (user_id, question, answer) => {
    const [result] = await pool.query(
        "INSERT INTO interviews (user_id, question, answer) VALUES (?, ?, ?)",
        [user_id, question, answer]
    );
    return result.insertId;
};

const getUserInterviews = async (userId) => {
    const [rows] = await pool.query(
        "SELECT * FROM interviews WHERE user_id = ?",
        [userId]
    );
    return rows;
};

module.exports = { saveInterviewQA, getUserInterviews };
