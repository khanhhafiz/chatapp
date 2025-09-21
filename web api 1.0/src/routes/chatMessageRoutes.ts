// routes/user.routes.ts
import { chatMessageGet } from '../controllers/chatMessageController'; // Adjust path as needed
import { Router } from 'express';


const router = Router();

router.post('/chatMessageGet', chatMessageGet);


export default router;
