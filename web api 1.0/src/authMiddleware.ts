import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken'; // Assuming a JWT library
import { Op } from 'sequelize';
import { verifyAccessToken } from './auth';
import User from './models/userModel';
import UserSession from './models/userSessionModel';

const whitelistedRoutes = [
    '/api/users/validateSession',
    '/api/users/userInsert',
    '/api/users/userLogin',
];

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    try {
        if (req.path.startsWith('/content/') || req.path.startsWith('/assets/') || req.path.startsWith('/api-docs')) { // by pass checks for images and docs
            return next();
        }
        const authHeader = req.headers.authorization;

        if (!whitelistedRoutes.includes(req.path) && (!authHeader || !authHeader.startsWith('Bearer '))) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        if (!whitelistedRoutes.includes(req.path)) {
            const token = authHeader?.split(' ')[1];
            // we are checking that the token is exist with future expiry date in userSessions table. if not statisfied the check then give unauthorize error
            var whereClause: any = { isLogout: false };
            whereClause.sessionToken = token;
            whereClause.expireAt = { [Op.gt]: new Date() };
            const result = await UserSession.findAll({ where: whereClause })
            if (result && !result.length) {
                return res.status(401).json({ message: 'Unauthorized' });
            } else {
                // we are checking that the user is active and not delete from users table. if not statisfied the check then give unauthorize error
                var decoded = verifyAccessToken(token!) as jwt.JwtPayload;
                if (decoded.id) {
                    whereClause = {};
                    whereClause.isActive = true;
                    whereClause.isDelete = false;
                    whereClause.id = parseInt(decoded.id);
                    const resultUser = await User.findAll({ where: whereClause })
                    if (resultUser && !resultUser.length) {
                        return res.status(401).json({ message: 'Unauthorized' });
                    }
                } else {
                    return res.status(401).json({ message: 'Unauthorized' });
                }
            }

        }
        next();
    } catch (error) {
        // Handle invalid token or other errors
        return res.status(401).json({ message: 'Unauthorized' });
    }
}