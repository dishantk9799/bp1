import express from 'express';
import { login, register, profile, logout } from '../controllers/auth.controller.js';
import { authCheck } from '../middleware/auth.middleware.js';

const route = express.Router();

route.post('/register', register);
route.post('/login', login);
route.post('/logout', logout);
route.get('/profile', authCheck, profile);


export default route;