import { Sequelize } from "sequelize-typescript";
const fs = require("fs");

let rawData = fs.readFileSync("./variable.json", "utf8");
let jsonData = JSON.parse(rawData);


const sequelize = new Sequelize({
    dialect: jsonData.dialect,
    host: jsonData.host,
    port: jsonData.port,
    username: jsonData.username,
    password: jsonData.password,
    database: jsonData.database,
    models: [__dirname + '/models'],
});

export default sequelize;
