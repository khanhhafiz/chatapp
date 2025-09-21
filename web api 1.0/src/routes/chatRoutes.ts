// routes/user.routes.ts
import { chatGetApiCall, chatInsert } from '../controllers/chatController'; // Adjust path as needed
import { Router } from 'express';


const router = Router();

router.post('/chatGet', chatGetApiCall);
router.post('/chatInsert', chatInsert);


export default router;
