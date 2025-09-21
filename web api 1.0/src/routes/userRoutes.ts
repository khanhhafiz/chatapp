// routes/user.routes.ts
import { userGet, userInsert, userLogin, userLogout } from '../controllers/userController'; // Adjust path as needed
import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post('/userInsert', userInsert); // Create user
router.post('/userLogin', userLogin); // Create user
router.post('/userLogout', asyncHandler(userLogout)); // Create user
router.post('/userGet', userGet); // Create user


export default router;
