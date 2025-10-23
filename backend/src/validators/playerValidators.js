const { body } = require('express-validator');

const createPlayerValidation = [
    body('long_name').notEmpty().withMessage('El nombre del jugador es obligatorio'),
    body('player_positions').notEmpty().withMessage('La posición es obligatoria'),
    body('overall').isInt({ min: 0 }).withMessage('El overall debe ser un número'),
    body('potential').isInt({ min: 0 }).withMessage('El potential debe ser un número'),
    body('age').isInt({ min: 0 }).withMessage('La edad debe ser un número')
];

const updatePlayerValidation = [
    body('overall').optional().isInt({ min: 0 }).withMessage('El overall debe ser un número'),
    body('potential').optional().isInt({ min: 0 }).withMessage('El potential debe ser un número'),
    body('age').optional().isInt({ min: 0 }).withMessage('La edad debe ser un número'),
];

module.exports = { createPlayerValidation, updatePlayerValidation };