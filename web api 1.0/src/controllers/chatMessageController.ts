import { NextFunction, Request, Response } from 'express';
import { Op, Sequelize } from 'sequelize';
import Chat from '../models/chatModel';
import ChatMessage from '../models/chatMessageModel';

export async function chatMessageGet(req: Request, res: Response, next: NextFunction) {
    try {
        const { chatId } = req.body

        var message = ""
        if (!chatId) {
            message = 'chatId is required'
        }

        if (message) {
            res.status(500).json({ message: message })
        } else {
            var chatMessages = await ChatMessage.findAll({
                where: {
                    chatId: chatId,
                },
                order: [['createdAt', 'ASC']]
            })
            res.status(200).json({ message: "Chat messages got successfully", recordList: chatMessages })
        }
    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}

export async function chatMessageUpdate(da: any) {
    try {
        const { chatMessageId, message } = da

        var msg = ""
        if (!chatMessageId) {
            msg = 'id is required'
        }
        else if (!message) {
            msg = 'msg is required'
        }

        if (msg) {
            // res.status(500).json({ message: message })
        } else {
            var chatMessage = await ChatMessage.findOne({
                where: {
                    id: { [Op.eq]: chatMessageId }
                }
            })
            if (chatMessage && chatMessage.id) {
                chatMessage.message = message;
                await chatMessage.save();
                return await ChatMessage.findOne({
                where: {
                    id: { [Op.eq]: chatMessageId }
                }
            })
            }
            // res.status(200).json({ message: "Chat message created successfully", recordList: chatMessage })
        }
    } catch (error) {
        // next(error); // Pass error to error handling middleware
        console.log(error)
    }
}

export async function chatMessageInsert(da: any) {
    try {
        const { chatId, senderId, message } = da

        var msg = ""
        if (!chatId) {
            msg = 'chatId is required'
        } else if (!senderId) {
            msg = 'senderId is required'
        } else if (!message) {
            msg = 'msg is required'
        }

        if (msg) {
            // res.status(500).json({ message: message })
        } else {
            // var chatMessage =
            var data: any = await ChatMessage.create(da)
            return data
            // res.status(200).json({ message: "Chat message created successfully", recordList: chatMessage })
        }
    } catch (error) {
        // next(error); // Pass error to error handling middleware
        console.log(error)
    }
}
