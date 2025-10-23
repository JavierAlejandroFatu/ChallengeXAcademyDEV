const {Sequelize} = require('sequelize');

const sequelize = new Sequelize ('fifa_local', 'fifauser', 'fifapass', {
    host: "localhost",
    port: 3306,
    dialect: "mysql",
});

const initializeDB = async () => {
    try {
        console.log('Initializing database connection...');
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        console.log('All models were synchronized successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = {sequelize, initializeDB};