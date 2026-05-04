const multer = require("multer");

const errorhandler = (err, req, res, next) => {
    console.error(err.message);
    const status = err.status || 500;

    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_UNEXPECTED_FILE") {
            return res.status(400).json({ message: "Only one file is allowed" });
        }
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({ message: "File too large. Max size is 3MB" });
        }
        return res.status(400).json({ message: err.message });
    }

    return res.status(status).json({ error: err.message });
};

module.exports = errorhandler;