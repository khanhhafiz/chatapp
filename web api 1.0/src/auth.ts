import * as jwt from 'jsonwebtoken';

export const generateAccessToken = (payload: any) => {
  return jwt.sign(payload, "P94DIUA3KQ0CL1ZOW6RHFG2MV5JNB8Y7", { expiresIn: '720h' }); // 30 days
};

export const verifyAccessToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, "P94DIUA3KQ0CL1ZOW6RHFG2MV5JNB8Y7");
    return decoded;
  } catch (error) {
    return null; // Handle invalid or expired tokens (replace with appropriate error handling)
  }
};