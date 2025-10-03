import mongoose from "mongoose";
import { Sequelize, DataTypes } from "sequelize";
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.SQLite_DB_PATH
});

(async () => {
    sequelize.authenticate().catch(error => console.error(error));
    mongoose.connect(process.env.MONGO_DB_URL);
})();

export {
    sequelize,
    DataTypes,
    mongoose
}