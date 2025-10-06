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

module.exports = {getPlayersByLongName};