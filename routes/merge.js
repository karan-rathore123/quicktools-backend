const express = require("express");
const ILovePDFFile = require("@ilovepdf/ilovepdf-nodejs/ILovePDFFile");

const router = express.Router();

module.exports = (instance, upload) => {
  router.post("/", upload.array("pdfs"), async (req, res) => {
    try {
      if (!req.files || req.files.length < 2) {
        return res.status(400).json({
          success: false,
          message: "Upload at least 2 PDFs",
        });
      }

      const task = instance.newTask("merge");

      await task.start();

      for (const uploadedFile of req.files) {
        const file = new ILovePDFFile(uploadedFile.path);
        await task.addFile(file);
      }

      await task.process();

      const data = await task.download();

      res.setHeader(
        "Content-Disposition",
        "attachment; filename=merged.pdf"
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