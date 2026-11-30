const fs = require("fs");
const https = require("https");

const images = {
  "hero": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/cb27f8bc-788c-4f6a-9160-c2e03e59b2e0",
  "nav": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6870e412-8d0d-4b08-9798-370d38bbeb4d",
  "featured_arch": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3e202be8-b72c-42ad-b8d5-49fad9fd6374",
  "services": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/9966b8ab-2f77-449d-9c46-8e04ebf41a68",
  "products": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/bee5d559-6af4-4dcf-aa17-c7405f2f25db",
  "gallery": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4b24d9d5-e85d-4933-9ebe-9fcad6cc5ec9",
  "testimonials": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/903483d1-4c09-466f-873b-2fc29f40b3bf",
  "cta": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0f03a3b9-9bcf-40cf-83f1-0f04f796c576",
  "footer": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/30ca4d0b-0dc8-4d70-9346-5b3f05614324",
  "design_system": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5c57e1e4-b13d-4589-acf3-8737e68f2008"
};

if (!fs.existsSync("figma_renders")) {
  fs.mkdirSync("figma_renders");
}

Object.entries(images).forEach(([name, url]) => {
  const dest = `figma_renders/${name}.png`;
  const file = fs.createWriteStream(dest);
  https.get(url, (res) => {
    res.pipe(file);
    file.on("finish", () => {
      file.close();
      console.log(`Saved ${dest}`);
    });
  }).on("error", (err) => {
    console.error(`Error downloading ${name}:`, err.message);
  });
});
