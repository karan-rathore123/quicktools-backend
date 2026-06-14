const express = require("express");
const ILovePDFFile = require("@ilovepdf/ilovepdf-nodejs/ILovePDFFile");

const router = express.Router();

module.exports = (instance, upload) => {
  router.post("/", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image uploaded",
        });
      }

      const task = instance.newTask("imagepdf");

      await task.start();

      const file = new ILovePDFFile(req.file.path);

      await task.addFile(file);

      await task.process();

      const data = await task.download();

      res.setHeader(
        "Content-Disposition",
        "attachment; filename=converted.pdf"
      );

      res.setHeader("Content-Type", "application/pdf");

      res.send(data);

    } catch (err) {
      console.error(err);

      res.status(500).json({
        success: false,
        error: err.message,
      });
    }
  });

  return router;
};