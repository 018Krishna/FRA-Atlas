const { Worker } = require("bullmq");
const FRAClaim = require("../models/FRAClaim");
const axios = require("axios");

const worker = new Worker("ocrQueue", async job => {
  const { claimId, filePath } = job.data;
  const formData = new (require("form-data"))();
  const fs = require("fs");
  formData.append("file", fs.createReadStream(filePath));

  const response = await axios.post("http://ocr_service:8000/extract", formData, {
    headers: formData.getHeaders(),
  });

  const { text, entities } = response.data;
  await FRAClaim.findByIdAndUpdate(claimId, {
    extractedText: text,
    entities
  });
  console.log("OCR done for claim", claimId);
}, { connection: { host: "redis", port: 6379 } });
