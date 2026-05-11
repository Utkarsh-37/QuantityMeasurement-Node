const app = require('./src/app');
const sequelize = require('./src/config/db.config');

const PORT = process.env.PORT || 8080;

// Sync database and start server
sequelize.sync({ alter: true }) // alter: true updates schema without dropping tables (like ddl-auto=update)
    .then(() => {
        console.log("Database synchronized successfully.");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}.`);
        });
    })
    .catch(err => {
        console.error("Failed to sync database: ", err);
    });