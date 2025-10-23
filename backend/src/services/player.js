const playerProvider = require('../providers/playerProvider');

const getPlayerByName = async (long_name) => {
    return await playerProvider.getPlayersByLongName(long_name);
};

const getPlayerByClubName = async (club_name) => {
    return await playerProvider.getPlayerByClubName(club_name);
};

const getPlayerByPosition = async (player_position) => {
    return await playerProvider.getPlayerByPosition(player_position);
};

const getPlayerByFifaVersion = async (fifa_version) => {
    return await playerProvider.getPlayerByFifaVersion(fifa_version);
};

const getPlayerById = async (id) => {
    return await playerProvider.getPlayerById(id);
};
const getFirstPlayers = async () => {
    return await playerProvider.getFirstPlayers();
};
const updatePlayer = async (id , player) => {
    return await playerProvider.updatePlayer(id , player);
};
const createPlayer = async (playerData) => {
    return await playerProvider.createPlayer(playerData);
};

module.exports = {
    getPlayerByName,
    getPlayerByClubName, 
    getPlayerByPosition,
    getPlayerByFifaVersion,
    getFirstPlayers, 
    getPlayerById, 
    updatePlayer,
    createPlayer
};