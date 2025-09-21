import { NextFunction, Request, Response } from 'express';
import User from '../models/userModel';
import { Op, Sequelize } from 'sequelize';
import { encryptDecryptPassword } from '../global';
import UserSession from '../models/userSessionModel';
import { generateAccessToken } from '../auth';
import se from '../db';
import { notEqual } from 'assert';



export async function userGet(req: Request, res: Response, next: NextFunction) {
    try {
        const { userId } = req.body

        var message = ""
        if (!userId) {
            message = 'userId is required'
        }

        if (message) {
            res.status(500).json({ message: message })
        } else {
            var users = await User.findAll({
                
                where: {
                    id: {[Op.ne]: userId}
                },
                
            })
            res.status(200).json({ message: "User got successfully", recordList: users })
        }
    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}


// Function to handle User creation (POST)
export async function userInsert(req: Request, res: Response, next: NextFunction) {
    try {
        const { firstName, lastName, password, email } = req.body.newUser
        req.body.isActive = true
        req.body.isDelete = false
        var message = ""
        if (!firstName) {
            message = 'firstName is required'
        } else if (!lastName) {
            message = 'lastName is required'
        } else if (!email) {
            message = 'email is required'
        } else if (!password) {
            message = 'password is required'
        }
        if (message) {
            res.status(500).json({ message: message })
        } else {
            var result: any;
            result = await User.findAll({
                where: {
                    [Op.or]: [
                        {
                            email: req.body.newUser.email
                        },

                    ],
                }
            });
            if ((req.body.newUser.email == '' && req.body.newUser.mobile == '') || (result && !result.length)) {
                if (req.body.newUser.password) {
                    req.body.newUser.password = encryptDecryptPassword(req.body.newUser.password, true)
                }
                var savedUser: any = await User.create(req.body.newUser)
                if (savedUser && savedUser.id) {
                    res.status(200).json({ message: "User inserted successfully", recordList: savedUser });
                }
            } else {
                var msg: string = ""
                if (result[0].email == req.body.newUser.email && req.body.newUser.email != '') {
                    msg = "Email is already exists"
                }
                res.status(400).json({ message: msg });
            }
        }
    } catch (error) {
        next(error);
    }
}

export async function userLogin(req: Request, res: Response, next: NextFunction) {
    try {
        const { username, password } = req.body
        var whereClause: any = {};
        if (username != null && password != null) {
            whereClause = {
                password: encryptDecryptPassword(password, true), email: username
            };
        }
        var userList: any = await User.findOne({
            where: whereClause,
        })
        if (userList && userList.id) {
            if (userList.password) {
                userList.password = encryptDecryptPassword(userList.password, false)
            }
            const tkn = await generateUserSession(req.headers, userList.id, next)
            res.status(200).json({ message: "User logged in successfully", recordList: { user: userList }, token: tkn, }); // Respond with created User and status code 201 (Created)
        } else {
            if (username != null && password != null) {
                res.status(402).json({ message: "Invalid credentials" });
            } else {
                res.status(400).json({ message: "User not found" });
            }
        }

    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}

export async function userLogout(req: Request, res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).send('Unauthorized');
        }

        const token = authHeader.split(' ')[1];
        if (token) {
            await se.query(`UPDATE usersessions SET expireAt = CURRENT_TIMESTAMP(), isLogout = true, updatedAt = CURRENT_TIMESTAMP() WHERE sessionToken = "${token}"`);
        }
        res.status(200).json({ message: "Users logged out" })
    } catch (error) {
        next(error); // Pass error to error handling middleware
    }
}

async function generateUserSession(headers: any, userId: any, next: NextFunction) {
    try {
        const tkn = generateAccessToken({ id: userId.toString() })
        if (tkn) {
            const jsonObject = JSON.parse(headers.deviceinfo as string);
            const daysToAdd = 30 * 24 * 60 * 60 * 1000; // adding 30 days in current date time
            const futureDate = new Date(new Date().getTime() + daysToAdd);

            var ses: any = {
                "userId": userId,
                "sessionToken": tkn,
                "expireAt": futureDate,
                "ipAddress": jsonObject.ipAddress,
                "isLogout": false,
            }
            await UserSession.create(ses)
            return tkn;
        }
    } catch (error) {
        console.log(error)
        next(error); // Pass error to error handling middleware
    }
}