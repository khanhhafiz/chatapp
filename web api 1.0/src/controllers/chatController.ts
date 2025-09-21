import { NextFunction, Request, Response } from 'express';
import { Op, Sequelize } from 'sequelize';
import Chat from '../models/chatModel';
import User from '../models/userModel';



export async function chatGetApiCall(req: Request, res: Response, next: NextFunction) {
    try {
        var result: any = await chatGet(req.body, res)
        result
    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}
async function chatGet(req: any, res: Response) {
    try {
        const { userId, chatId } = req

        var message = ""
        if (!userId && !chatId) {
            message = 'userId or chatId is required'
        }

        if (message) {
            return res.status(500).json({ message: message })
        } else {
            var whereClause: any = {
                [Op.or]: [
                    { senderId: userId },
                    { receiverId: userId }
                ]
            };

            if (chatId) {
                whereClause = { id: { [Op.eq]: chatId } }
            }
            var chats = await Chat.findAll({
                attributes: [
                    [Sequelize.literal("CONCAT(senderName.firstName, ' ', senderName.lastName)"), 'sender'],
                    [Sequelize.literal("CONCAT(receiverName.firstName, ' ', receiverName.lastName)"), 'receiver'],
                    "id", "senderId", "receiverId", "createdAt", "updatedAt"
                ],
                where: whereClause,
                include: [
                    {
                        model: User,
                        as: 'senderName',
                        attributes: [],
                        where: { isActive: true, isDelete: false },
                        required: true,

                    },
                    {
                        model: User,
                        as: 'receiverName',
                        attributes: [],
                        where: { isActive: true, isDelete: false },
                        required: true,

                    },
                ],
                order: [['updatedAt', 'DESC']]
            })
            res.status(200).json({ message: "Chat got successfully", recordList: chats })
        }
    } catch (error) {
        console.log(error); // Pass error to error handling middleware
    }
}

export async function chatInsert(req: Request, res: Response, next: NextFunction) {
    try {
        const { senderId, receiverId } = req.body

        var message = ""
        if (!senderId) {
            message = 'senderId is required'
        } else if (!receiverId) {
            message = 'receiverId is required'
        }

        if (message) {
            res.status(500).json({ message: message })
        } else {
            var chat: any = await Chat.findOne({
                where: {
                    [Op.or]: [
                        { senderId: senderId, receiverId: receiverId },
                        { senderId: receiverId, receiverId: senderId }
                    ]
                }
            })

            if (chat && chat.id) {
                chat = await chatGet({ "chatId": chat.id }, res)
            } else {
                var newChat = await Chat.create(req.body);
                chat = await chatGet({ "chatId": newChat.id }, res)
            }
            chat
        }
    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}