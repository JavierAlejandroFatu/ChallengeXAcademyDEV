const express = require('express');
const passport = require('../config/passport');
const router = express.Router();
const userServices = require('../services/userService');

router.post('/register', async (req, res) => {
    try {
        const user = await userServices.register(req.body.username, req.body.password);
        res.status(201).json({ message: 'Usuario registrado con éxito', user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { token } = await userServices.login(req.body.username, req.body.password);
        res.status(200).json({ message: 'Inicio de sesión exitoso', token });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
});

module.exports = router;