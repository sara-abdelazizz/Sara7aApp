import { Router } from "express";
import * as messageService from "../Messages/message.service.js"
import { validation } from "../../Middlewares/validation.middleware.js";
import { sendmessageSchema } from "./message.validation.js";
const router = Router();

router.post("/send-message/:receiverId",validation(sendmessageSchema) ,  messageService.sendMessage);
router.get("/get-message", messageService.getMessage);

export default router;