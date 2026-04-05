require('dotenv').config()

const express = require('express')
const cors = require('cors');
const connectDB = require('./database/connectDB.js');
const logger = require('./middlewares/logger.js')
const errorhandler = require('./middlewares/errorHandler.js')
const ArticleRoutes = require('./routes/article.routes.js');

const app = express()
const PORT = process.env.PORT

connectDB();


app.use(express.json());

app.use(cors('*'));

app.use(logger);

app.use('/api',ArticleRoutes);

app.use(errorhandler);


app.listen(PORT,()=> {
    console.log(`Sever is listening on Port ${PORT}`);
});