const Joi = require("joi")
const ArticleModel = require("../models/article.model.js")

const postArticle = async (req, res, next) => {
  const articleSchema = Joi.object({
    title: Joi.string().min(5).required(),
    content: Joi.string().min(20).required(),
  });

  const { error, value } = articleSchema.validate(req.body)

  if (error) {
    return res.status(400).json({ message: error.details[0].message })
  }

  try {
    const newArticle = new ArticleModel({
      title: req.body.title,
      content: req.body.content,
      author: req.user._id
    });
    await newArticle.save()

    return res.status(201).json({
      message: "Article created",
      data: newArticle,
    })
  } catch (error) {
    console.error(error)
    next(error);
  }
}

const getAllArticle = async (req, res, next) => {
  const { limit = 10, page = 1 } = req.query

  const skip = (page - 1) * limit;
  try {
    console.log(req.user);
    const articles = await ArticleModel.find({}).sort({ createdAt: -1 }).limit(limit).skip(skip).populate(
      'author', 
      'name _id email'
    );

    return res.status(200).json({
      message: "Article fetched",
      data: articles
    })

  } catch (error) {
    console.error(error);
    next(error)
  }
}

const getArticleById = async (req, res, next) => {
  try {
    const article = await ArticleModel.findById(req.params.id)

    if (!article) {
      return res.status(404).json({
        message: `article with ${req.params.id} not found`
      })
    }
    return res.status(200).json({
      message: "article found",
      data: article,
    })
  } catch (error) {
    console.error(error)
    next(error)
  }
}

const updateArticleById = async (req, res, next) => {
  const articleSchema = Joi.object({
    title: Joi.string().min(5).optional(),
    content: Joi.string().min(20).optional(),
  });

  const { error, value } = articleSchema.validate(req.body)

  if (error) {
    return res.status(400).json({ message: error.details[0].message })
  }

  if(article.author.toSring() !== req.user._id.toSring()){
    return res.status(403).json({message:'Unathorized, you can only update articles you created'})
  }

  try {
    const updatedArticle = await ArticleModel.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true
    });

    if (!updatedArticle) {
      return res.status(404).json({
        message: "article not found",
      })
    }

    return res.status(200).json({
      message: "article updated",
      data: updatedArticle,
    })
  } catch (error) {
    next(error)
  }
}

const deleteArticleById = async (req, res, next) => {
  try {
    const article = await ArticleModel.findByIdAndDelete(req.params.id)

    if (!article) {
      return res.status(404).json({
        message: "Article not found"
      })
    }

    if (article.author.toString() !== req.user._id.toSring()){
      return res.status(404).json({message:'Unauthorized, you can only delete articles you created'})
    }

    return res.status(200).json({
      message: "Article Deleted successfully"
    })
  } catch (error) {
    next(error)
  }
}

const searchArticle = async (req, res, next) => {
    const { q } = req.query

    if (!q) {
        return res.status(400).json({ message: "Please provide a search keyword" })
    }

    try {
        const articles = await ArticleModel.find({
            $text: { $search: q }
        })

        return res.status(200).json({
            message: "Search results",
            data: articles
        })
    } catch (error) {
        console.error(error)
        next(error)
    }
}

module.exports = {
  postArticle,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
  searchArticle,
}