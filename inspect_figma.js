const fs = require("fs");
const data = JSON.parse(fs.readFileSync("figma_full_data.json", "utf8"));

console.log("Document name:", data.name);
console.log("Last modified:", data.lastModified);
console.log("Pages count:", data.document.children.length);

data.document.children.forEach((page, i) => {
  console.log(`\nPage ${i + 1}: "${page.name}" (ID: ${page.id})`);
  console.log(`  Top-level frames count: ${page.children ? page.children.length : 0}`);
  if (page.children) {
    page.children.forEach((frame) => {
      console.log(`  - [${frame.type}] "${frame.name}" (ID: ${frame.id}, size: ${frame.absoluteBoundingBox ? `${frame.absoluteBoundingBox.width}x${frame.absoluteBoundingBox.height}` : 'N/A'})`);
    });
  }
});
