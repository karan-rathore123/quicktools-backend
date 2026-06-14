const fs = require("fs");
require("dotenv").config();
const compressRoute = require("./routes/compress");
const mergeRoute = require("./routes/merge");
const wordToPdfRoute = require("./routes/wordToPdf");
const jpgToPdfRoute = require("./routes/jpgToPdf");

const path = require("path");
const ILovePDFApi = require("@ilovepdf/ilovepdf-nodejs");
const ILovePDFFile = require("@ilovepdf/ilovepdf-nodejs/ILovePDFFile");

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const router = express.Router();

const app = express();

const instance = new ILovePDFApi(
  process.env.PUBLIC_KEY,
  process.env.SECRET_KEY,
);

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

app.use(cors());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

app.get("/", (req, res) => {
  res.send("QuickTools Backend Running");
});

app.get("/test-keys", (req, res) => {
  res.json({
    publicKeyExists: !!process.env.PUBLIC_KEY,
    secretKeyExists: !!process.env.SECRET_KEY,
  });
});

app.post("/upload", upload.single("pdf"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded",
    });
  }

  res.json({
    success: true,
    filename: req.file.filename,
    originalname: req.file.originalname,
  });
});

app.use("/compress", compressRoute(instance, upload));
app.use("/merge", mergeRoute(instance, upload));
app.use("/word-to-pdf", wordToPdfRoute(instance, upload));
app.use("/jpg-to-pdf", jpgToPdfRoute(instance, upload));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
