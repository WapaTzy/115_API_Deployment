const { sequelize } = require("../models");

const connectDatabase = async () => {
    await sequelize.authenticate();

    console.log("Database connected successfully");

    await sequelize.sync();

    console.log("Database synchronized successfully");
};

module.exports = connectDatabase;