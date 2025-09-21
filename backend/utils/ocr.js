import Tesseract from "tesseract.js";

export async function doOCR(filePath) {
  const result = await Tesseract.recognize(filePath, "eng", { logger: m => console.log(m) });
  return result.data.text;
}
