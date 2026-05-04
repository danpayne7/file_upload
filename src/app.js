

const express = require('express')
const cors = require('cors');
const bcrypt = require("bcrypt");
const logger = require('./middlewares/logger.js')
const errorhandler = require('./middlewares/errorHandler.js')
const ArticleRoutes = require('./routes/article.routes.js');
const UserRoutes = require('./routes/user.route.js');

const app = express()

app.use(express.json());

app.use(cors('*'));

app.use(logger);
app.use("/api/users/", UserRoutes)

app.use('/api',ArticleRoutes);

app.use(errorhandler);

module.exports= app;