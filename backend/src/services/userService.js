const userProvider = require('../providers/userProvider');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'claveSecretaQueSoloElServerConoce';

const register = async (username, password) => {
    const User = await userProvider.getUserByUsername(username);
    if(User){
        throw new Error("El usuario ya existe");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userProvider.createUser({ username, password: hashedPassword });
    return newUser;
};

const login = async (username, password) => {
    const user = await userProvider.getUserByUsername(username);
    if (!user) {
        throw new Error('Usuario no encontrado');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Contraseña incorrecta');
    }

    const payload = { id: user.id, username: user.username, role: user.role };
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });

    return { token };
};

const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return decoded;
    } catch (error) {
        throw new Error("Token inválido");
        
    }
};

module.exports = {
    register,
    login,
    verifyToken
};