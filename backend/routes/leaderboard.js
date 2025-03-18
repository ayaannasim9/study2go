const express = require('express');
const router = express.Router();
const Timer = require('../models/Timer');
const User = require('../models/User');

// Route to get leaderboard data
router.get('/leaderboard-data', async (req, res) => {
    try {
        // Aggregate the total time for each user
        const leaderboardData = await Timer.aggregate([
            {
                $group: {
                    _id: '$userId',
                    totalTime: { $sum: { $sum: '$times' } }, // Sum all time values for each user
                },
            },
            {
                $sort: { totalTime: -1 }, // Sort by totalTime in descending order
            },
            {
                $limit: 10, // Optional: Limit to top 10 users
            },
            {
                $lookup: {
                    from: 'users', // Join with the User collection to get user details
                    localField: '_id',
                    foreignField: '_id',
                    as: 'userDetails',
                },
            },
            {
                $unwind: '$userDetails', // Unwind to get user details
            },
            {
                $project: {
                    username: '$userDetails.username', // Adjust according to your User model
                    totalTime: 1,
                },
            },
        ]);

        res.status(200).json(leaderboardData);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'An error occurred while fetching leaderboard data.' });
    }
});

module.exports = router;
