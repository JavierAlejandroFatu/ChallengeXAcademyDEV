const express = require('express');
const router = express.Router();
const {playerService} = require('../services');

router.get('/', async (req, res) => {
    try {
        const name = req.query.long_name;
        const player = await playerService.getPlayerByName(name);
        res.status(201).json(player);
    } catch (error) {
        console.log('Error in GET /players/:long_name:', error);
        res.status(500).json({mesage: error.message});
    }
});

module.exports = router;


