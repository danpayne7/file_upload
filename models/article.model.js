
const mongoose = require('mongoose')

const articleSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        minLength: 5,
    },
    content :{
        type:String,
        required: true,
        minLength: 5,
    },
    author:{
        type:String,
        default:"Guest",
    },
    
},
{timestamps: true}
);

// Add text index on title and content
articleSchema.index({ title: 'text', content: 'text' })

const Article = mongoose.model("Article",articleSchema)

module.exports = Article