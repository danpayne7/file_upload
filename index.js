require('dotenv').config()

const app = require('./src/app.js');
const connectDB = require('./src/config/connectDB.js');


const PORT = process.env.PORT



app.listen(PORT,async()=> {
    await connectDB();
    console.log(`Sever is listening on Port ${PORT}`);
});