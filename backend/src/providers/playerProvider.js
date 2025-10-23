const {Op} = require("sequelize")
const {Player} = require('../models');

const getPlayersByLongName = async (long_name) => {
    try {
        const BuscarPlayer = await Player.findAll({where: {long_name: {[Op.like]: `%${long_name}%`}}});
        return BuscarPlayer;
    } catch (error) {
        console.log('Error in getPlayersByLongName:', error);
        throw error;
    }
};

const getPlayerByClubName = async (club_name) => {
    try {
        const BuscarPlayerClub = await Player.findAll({where: {club_name: {[Op.like]: `%${club_name}%`}}});
        return BuscarPlayerClub;
    } catch (error) {
        console.log('Error in getPlayerByClubName:', error);
        throw error;
    }
};

const getPlayerByPosition = async (player_positions) => {
    try {
        const BuscarPlayerPosition = await Player.findAll({where: {player_positions}});
        return BuscarPlayerPosition;
    } catch (error) {
        console.log('Error in getPlayerByPosition:', error);
        throw error;
    }
};

const getPlayerByFifaVersion = async (fifa_version) => {
    try {
        const BuscarPlayersFifaVersion = await Player.findAll({where: {fifa_version}});
        return BuscarPlayersFifaVersion;
    } catch (error) {
        throw error;
    }
};

const getFirstPlayers = async () => {
    try {
        const BuscarPlayers = await Player.findAll({limit: 10});
        return BuscarPlayers;
    } catch (error) {
        throw error;
    }
};

const getPlayerById = async (id) => {
    try {
        const BuscarPlayerId = await Player.findByPk(id);
        return BuscarPlayerId;
    } catch (error) {
        throw error;
    }
};

const updatePlayer = async (playerId, player) => {
    try {
        const [numRowsUpdated] = await Player.update(player, {
            where:{id:playerId}, 
            returning: true
        });
        console.log(`Se actualizaron ${numRowsUpdated} filas en la base de datos`);
        return Player.findByPk(playerId);
    } catch (error) {
        throw error;
    }
};

const createPlayer = async (playerData) => {
    try {
        const newPlayer = await Player.create(playerData);
        return newPlayer;
    } catch (error) {
        throw error;
    }
};

const getPlayersWithFilters = async (filters = {}) => {
    try {
        const { long_name, club_name, player_positions, fifa_version } = filters;
        const whereClause = {};
        
        if (long_name) {
            whereClause.long_name = { [Op.like]: `%${long_name}%` };
        }
        if (club_name) {
            whereClause.club_name = { [Op.like]: `%${club_name}%` };
        }
        if (player_positions) {
            whereClause.player_positions = player_positions;
        }
        if (fifa_version) {
            whereClause.fifa_version = fifa_version;
        }
        
        const players = await Player.findAll({ where: whereClause });
        return players;
    } catch (error) {
        console.log('Error in getPlayersWithFilters:', error);
        throw error;
    }
};

module.exports = {
    getPlayerById, 
    getPlayersByLongName, 
    getPlayerByClubName, 
    getPlayerByPosition,
    getPlayerByFifaVersion,
    updatePlayer,
    getFirstPlayers,
    getPlayersWithFilters,
    createPlayer
};