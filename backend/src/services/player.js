const playerProvider = require('../providers/playerProvider');

const getPlayerByName = async (long_name) => {
    return await playerProvider.getPlayersByLongName(long_name);
};

module.exports = {getPlayerByName};