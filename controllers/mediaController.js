const Media = require("../models/Media");

exports.uploadMedia = async (req, res) => {
  const { title, type, price } = req.body;
  const filePath = req.file.path;  
  try {
    const media = await Media.create({ title, type, price, filePath });
    res.status(201).json({ message: "Media uploaded", media });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
