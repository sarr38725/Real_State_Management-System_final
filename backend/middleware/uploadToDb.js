const multer = require('multer');
const db = require('../config/database');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const mimetype = allowedTypes.test(file.mimetype);
  if (mimetype) cb(null, true);
  else cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter
});

const saveImageToDb = async (propertyId, imageBuffer, mimeType, isPrimary = false) => {
  const [result] = await db.query(
    'INSERT INTO property_images (property_id, image_data, mime_type, file_size, is_primary) VALUES (?, ?, ?, ?, ?)',
    [propertyId, imageBuffer, mimeType, imageBuffer.length, isPrimary]
  );
  return result.insertId;
};

module.exports = { upload, saveImageToDb };
