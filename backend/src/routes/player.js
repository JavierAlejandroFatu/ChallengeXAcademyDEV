const express = require('express');
const { Parser } = require('json2csv');
const axios = require('axios');
const router = express.Router();
const playerService = require('../services/player');
const authenticateToken = require('../middleware/userMiddleware');
const { validationResult } = require('express-validator');
const { createPlayerValidation, updatePlayerValidation } = require('../validators/playerValidators');


router.get('/proxy-image', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send('Falta parámetro url');

  try {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    res.set('Content-Type', 'image/png'); 
    res.send(response.data);
  } catch (err) {
    console.error('Error al obtener imagen:', err.message);
    res.status(500).send('Error al obtener imagen');
  }
});

router.get('/', authenticateToken , async (req, res) => {
    try {
        const { long_name , club_name , player_positions , fifa_version } = req.query;

        let players = [];

        if (long_name) {
        players = await playerService.getPlayerByName(long_name);
        } else if (player_positions) {
        players = await playerService.getPlayerByPosition(player_positions);
        } else if (club_name) {
        players = await playerService.getPlayerByClubName(club_name);
        } else if (fifa_version) {
        players = await playerService.getPlayerByFifaVersion(fifa_version);
        } else {
        players = await playerService.getFirstPlayers();
        }

        res.status(200).json(players);

    } catch (error) {
        console.log('Error in GET /players/:long_name:', error);
        res.status(500).json({mesage: error.message});
    }
});

router.get('/:id', authenticateToken ,async (req, res) => {
    try {
        const { id } = req.params;
        const playerId = await playerService.getPlayerById(id);
        if(!playerId) return res.status(404).json({ message: 'Jugador no encontrado' });
        res.status(201).json(playerId);       
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.put('/:id', authenticateToken, updatePlayerValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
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

router.post('/', authenticateToken, createPlayerValidation, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
        const newPlayer = await playerService.createPlayer(req.body);
        res.status(201).json(newPlayer);
    } catch (error) {
        console.error('Error al crear jugador:', error);
        res.status(500).json({ message: error.message });
    }
});

router.get('/export/csv', authenticateToken, async (req, res) => {
    try {
        const { long_name, club_name, player_positions, fifa_version } = req.query;

        let players = [];

        if (long_name) {
            players = await playerService.getPlayerByName(long_name);
        } else if (player_positions) {
            players = await playerService.getPlayerByPosition(player_positions);
        } else if (club_name) {
            players = await playerService.getPlayerByClubName(club_name);
        } else if (fifa_version) {
            players = await playerService.getPlayerByFifaVersion(fifa_version);
        } else {
            players = await playerService.getFirstPlayers();
        }

        const fields = [
            'long_name',
            'player_positions', 
            'club_name',
            'nationality_name',
            'overall',
            'potential',
            'age',
            'skill_dribbling',
            'skill_curve',
            'skill_fk_accuracy',
            'skill_long_passing',
            'skill_ball_control',
            'skill_moves'
        ];
        
        const parser = new Parser({ fields });
        const csv = parser.parse(players);
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename=players_${Date.now()}.csv`);
        
        res.status(200).send(csv);
        
    } catch (error) {
        console.log('Error in GET /players/export/csv:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
