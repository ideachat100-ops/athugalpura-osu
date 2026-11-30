const fs = require("fs");
const imgData = JSON.parse(fs.readFileSync("figma_images_map.json", "utf8"));

console.log("Total image fills in Figma file:", Object.keys(imgData.meta.images).length);

const fullData = JSON.parse(fs.readFileSync("figma_full_data.json", "utf8"));

// Find node names associated with imageRef
const imageRefs = {};
function scanFills(node) {
  if (node.fills) {
    node.fills.forEach(f => {
      if (f.type === "IMAGE" && f.imageRef) {
        imageRefs[f.imageRef] = node.name || "unnamed";
      }
    });
  }
  if (node.children) {
    node.children.forEach(scanFills);
  }
}
scanFills(fullData.document);

Object.entries(imgData.meta.images).forEach(([ref, url]) => {
  console.log(`ImageRef: ${ref} -> Used in: "${imageRefs[ref] || 'unknown'}"`);
  console.log(`  URL: ${url}`);
});
