import express from 'express';
import  {register,login,logout}   from  '../controllers/authentication.controllers.js';
import { verifyJWT } from '../Middleware/auth.Middleware.js';


const router = express.Router();

router.route('/register').post(register); 
router.route('/login').post(login);
router.route('/logout').post(verifyJWT,logout)


export default router;