const fs = require("fs");
const https = require("https");
const path = require("path");

const imgMap = JSON.parse(fs.readFileSync("figma_images_map.json", "utf8")).meta.images;

const assetsDir = "downloaded_figma_assets";
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Important image refs found in the document
const targetAssets = {
  "logo_elephant.png": "333f9c544c5dbdad47e9041c86d3d3feb5f52c5e",
  "vajra_featured.png": "c85fc377f0a945d073443ab546c8825fa0e73659",
  "perahera_procession.png": "b022e0fba3bf03e8cebb639afeafeca3c2ecddfa",
  "gold_ornament_band.png": "edb06c89ae294562c9a3a27f37575ed7291ccacd",
  "logo_transparent_black.png": "b53a489d9c6007bb8b20c6fc0186d7275dc8c17c",
};

Object.entries(targetAssets).forEach(([filename, ref]) => {
  const url = imgMap[ref];
  if (!url) {
    console.log(`No URL found for ${filename} (ref: ${ref})`);
    return;
  }
  const dest = path.join(assetsDir, filename);
  const file = fs.createWriteStream(dest);
  https.get(url, (res) => {
    res.pipe(file);
    file.on("finish", () => {
      file.close();
      console.log(`Saved ${filename}`);
    });
  }).on("error", (err) => {
    console.error(`Error downloading ${filename}:`, err.message);
  });
});
