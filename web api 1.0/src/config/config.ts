import * as fs from 'fs';
import sequelize from '../db';

let rawData = fs.readFileSync('variable.json', 'utf8');
let jsonData = JSON.parse(rawData);
// console.log(jsonData)

const SERVER_HOSTNAME = process.env.SERVER_HOSTNAME || 'localhost';
const SERVER_PORT = process.env.PORT || 8083;//8083 //process.env.PORT;
const SERVER_TOKEN_EXPIRETIME = process.env.SERVER_TOKEN_EXPIRETIME || 3600;
const SERVER_REFRESH_TOKEN_EXPIRETIME = process.env.SERVER_REFRESH_TOKEN_EXPIRETIME || 86400;
const SERVER_TOKEN_ISSUER = process.env.SERVER_TOKEN_ISSUER || 'coolIssuer';
const SERVER_TOKEN_SECRET = process.env.SERVER_TOKEN_SECRET || 'superencryptedsecret';

const SERVER = {
    hostname: SERVER_HOSTNAME,
    port: SERVER_PORT,
    token: {
        expireTime: SERVER_TOKEN_EXPIRETIME,
        issuer: SERVER_TOKEN_ISSUER,
        secret: SERVER_TOKEN_SECRET,
        refreshExpirationTime: SERVER_REFRESH_TOKEN_EXPIRETIME,
    }
};

// db.ts
// sequelize.sync({ force: true }) // If it is true, Then it will regenerate entire database again while starting/retarting web api server
//     .then(() => {
//         console.log('Database synchronized');
//     })s
//     .catch((error) => {
//         console.error('Error synchronizing database:', error);
//     });
const BASEREQUST = [
    ''
];

// const sequelize = new Sequelize({
//     dialect: 'mysql',
//     host: process.env.MYSQL_HOST ?? jsonData.MYSQL_HOST, // Replace with your MySQL host
//     port: 3306, // Replace with your MySQL port (default)
//     username: process.env.MYSQL_USER ?? jsonData.MYSQL_USER, // Replace with your MySQL username
//     password: process.env.MYSQL_PASS ?? jsonData.MYSQL_PASSWORD, // Replace with your MySQL password
//     database: process.env.MYSQL_DATABASE ?? jsonData.MYSQL_DATABASE, // Replace with your database name
//     models: [__dirname + '/models'] // Path to model files
// });

// const sequelize = new Sequelize({
//     dialect: 'mysql',
//     // logging: false,
//     host: process.env.MYSQL_HOST ?? '192.168.29.101', // Replace with your MySQL host
//     port: 3306, // Replace with your MySQL port (default)
//     username: process.env.MYSQL_USER ?? 'root', // Replace with your MySQL username
//     password: process.env.MYSQL_PASS ?? 'Native#2021', // Replace with your MySQL password
//     database: process.env.MYSQL_DATABASE ?? 'easykhata', // Replace with your database name
//     models: [__dirname + '/models'], // Path to model files
//     // pool: {
//     //     max: 5,
//     //     min: 0,
//     //     acquire: 30000, // max time (ms) to try to connect
//     //     idle: 10000     // time (ms) a connection can be idle before being released
//     // }
// });

// console.log(sequelize)

const config = {
    sequelize: sequelize,
    server: SERVER,
    baseRequests: BASEREQUST
};
export default config;