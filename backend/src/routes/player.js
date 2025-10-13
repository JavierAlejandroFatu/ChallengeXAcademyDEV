const express = require('express');
const router = express.Router();
const {playerService} = require('../services');

router.get('/', async (req, res) => {
    try {
        const { long_name , club_name , player_positions , fifa_version } = req.query;

        if (long_name) {
            const player = await playerService.getPlayerByName(long_name);
            res.status(200).json(player);
        }
        if (player_positions) {
            const playerPosition = await playerService.getPlayerByPosition(player_positions);
            res.status(200).json(playerPosition);
        }
        if (club_name) {
            const playerClub = await playerService.getPlayerByClubName(club_name);
            res.status(200).json(playerClub);
        }
        if(fifa_version){
            const playerFifaVersion = await playerService.getPlayerByFifaVersion(fifa_version);
            res.status(200).json(playerFifaVersion);
        }

    } catch (error) {
        console.log('Error in GET /players/:long_name:', error);
        res.status(500).json({mesage: error.message});
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const playerId = await playerService.getPlayerById(id);
        if(!playerId) return res.status(404).json({ message: 'Jugador no encontrado' });
        res.status(201).json(playerId);       
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const {
        long_name,
        player_positions,
        club_name,
        nationality_name,
        overall,
        skill_dribbling,
        skill_curve,
        skill_fk_accuracy,
        skill_long_passing,
        skill_ball_control,
        skill_moves,

    } = req.body;
    try {
        const newPlayer = await playerService.updatePlayer(id, {
            long_name,
            player_positions,
            club_name,
            nationality_name,
            overall,
            skill_dribbling,
            skill_curve,
            skill_fk_accuracy,
            skill_long_passing,
            skill_ball_control,
            skill_moves,
        });
        res.status(200).json(newPlayer);
    } catch (error) {
        res.status(500).json({message: error.message})
    }    
});

module.exports = router;


