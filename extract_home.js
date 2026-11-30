const fs = require("fs");
const data = JSON.parse(fs.readFileSync("figma_full_data.json", "utf8"));

function findNode(root, id) {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
}

const home = findNode(data.document, "4:5");
console.log("Found Home frame:", home ? home.name : "Not found");

if (home && home.children) {
  console.log(`\nHome sections count: ${home.children.length}`);
  home.children.forEach((section, i) => {
    const box = section.absoluteBoundingBox;
    console.log(`\nSection ${i + 1}: "${section.name}" [${section.type}] (ID: ${section.id}, size: ${box ? `${box.width}x${box.height}` : 'N/A'}, y: ${box ? box.y : 'N/A'})`);
    
    // Print immediate children
    if (section.children) {
      console.log(`  Sub-elements (${section.children.length}):`);
      section.children.forEach((c) => {
        const textContent = c.characters ? ` -> "${c.characters.replace(/\n/g, ' ')}"` : '';
        console.log(`    - [${c.type}] "${c.name}"${textContent}`);
      });
    }
  });
}
