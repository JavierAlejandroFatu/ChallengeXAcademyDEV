const {Player} = require('../models');

const getPlayersByLongName = async (long_name) => {
    try {
        const BuscarPlayer = await Player.findAll({where: {long_name}});
        return BuscarPlayer;
    } catch (error) {
        console.log('Error in getPlayersByLongName:', error);
        throw error;
    }
};

const getPlayerByClubName = async (club_name) => {
    try {
        const BuscarPlayerClub = await Player.findAll({where: {club_name}});
        return BuscarPlayerClub;
    } catch (error) {
        console.log('Error in getPlayerByClubName:', error);
        throw error;
    }
};

const getPlayerByPosition = async (player_position) => {
    try {
        const BuscarPlayerPosition = await Player.findAll({where: {player_position}});
        return BuscarPlayerPosition;
    } catch (error) {
        console.log('Error in getPlayerByPosition:', error);
        throw error;
    }
};

const getPlayerByFifaVersion = async (fifa_version) => {
    try {
        const BuscarPlayersFifaVersion = await Player.findAll({where: {fifa_version}})
        return BuscarPlayersFifaVersion;
    } catch (error) {
        throw error;
    }
};

module.exports = {getPlayersByLongName, getPlayerByClubName, getPlayerByPosition, getPlayerByFifaVersion};