require("dotenv").config();

const ILovePDFApi = require("@ilovepdf/ilovepdf-nodejs");

const instance = new ILovePDFApi(
  process.env.PUBLIC_KEY,
  process.env.SECRET_KEY
);

async function test() {
  try {
    const task = instance.newTask("imagepdf");

    await task.start();

    console.log("✅ pdfoffice supported");
  } catch (err) {
    console.log("Full Error:");
    console.log(err);
  }
}

test();