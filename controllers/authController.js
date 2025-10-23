const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');


exports.register = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        if (!username || !password) return res.status(400).json({ message: 'username and password required' });


        const existing = await userModel.findByUsername(username);
        if (existing) return res.status(409).json({ message: 'username already exists' });


        const hashed = await bcrypt.hash(password, 10);
        const id = await userModel.create(username, hashed, role);
        res.status(201).json({ id, username });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
}
};


exports.login = async (req, res) => {
    try {
    const { correo, password } = req.body;
    const user = await userModel.findByCorreo(correo);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });


    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });


    const token = jwt.sign({ id: user.id, username: user.correo }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
            res.json({ token });
        }catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
        }
    };