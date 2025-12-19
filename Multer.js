import multer from "multer";
import path from "path";

const fileFilter = (req, file, cb) => {
  const allowed = ["audio/mpeg", "audio/mp3"];

  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .mp3 files are allowed"), false);
  }
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderPath = path.join(process.cwd(), "Uploads/");
    cb(null, folderPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage, fileFilter })

export default upload

