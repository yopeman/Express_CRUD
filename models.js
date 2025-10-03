import { DataTypes, sequelize, mongoose } from "./config.js";

const SqlUsers = sequelize.define('Users', {
    name: {
        type: DataTypes.STRING
    },
    age: {
        type: DataTypes.INTEGER
    }
});
sequelize.sync().catch(error => console.error(error));


const MongoUsers = mongoose.model('Users', new mongoose.Schema({
    name: String,
    age: Number
}));

export {
    SqlUsers,
    MongoUsers
}