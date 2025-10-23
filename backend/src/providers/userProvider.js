const { Users } = require('../models');

const createUser = async ({ username, password }) => {
  try {
    const newUser = await Users.create({
      username,
      password
    });
    return newUser;
  } catch (error) {
    console.error('Error en createUser:', error);
    throw error;
  }
};

const getUserByUsername = async (username) => {
    try {
        const BuscarUser = await Users.findOne({where: {username}});
        return BuscarUser;
    } catch (error) {
        throw error;
    }
};

module.exports = { createUser, getUserByUsername, };