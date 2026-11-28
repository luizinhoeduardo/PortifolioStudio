import { Sequelize } from "sequelize"

export const conn = new Sequelize('portifolio', 'root', '123456789', {
    host: 'localhost',
    dialect: 'mysql'
});
