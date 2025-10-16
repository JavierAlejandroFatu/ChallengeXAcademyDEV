const express = require('express');
const bodyParser = require('body-parser');
const {PlayerRouter} = require('./routes');
const {initializeDB} = require('./config/dbConfig');
const cors = require('cors')

const PORT = 8080;
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use('/players', PlayerRouter);

(async () => {
    try {
        console.log('Initializing database...');
        await initializeDB();
        console.log('Starting server...');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.log('Error:');
        console.error('Unable to start the server:', error);
    }
})();