const fs = require("fs");
const data = JSON.parse(fs.readFileSync("figma_full_data.json", "utf8"));

function printTextNodes(node, depth = 0) {
  const indent = "  ".repeat(depth);
  if (node.type === "TEXT") {
    const style = node.style || {};
    console.log(`${indent}TEXT: "${node.characters}" [Font: ${style.fontFamily} ${style.fontWeight}, Size: ${style.fontSize}px, Fill: ${JSON.stringify(node.fills)}]`);
  }
  if (node.children) {
    node.children.forEach((c) => printTextNodes(c, depth + 1));
  }
}

// Let's inspect Nav (4:6)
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

console.log("=== NAV TEXTS ===");
printTextNodes(findNode(data.document, "4:6"));

console.log("\n=== HERO TEXTS ===");
printTextNodes(findNode(data.document, "4:44"));

console.log("\n=== FEATURED PRODUCT (ARCH) TEXTS ===");
printTextNodes(findNode(data.document, "4:206"));

console.log("\n=== SERVICES INTRO TEXTS ===");
printTextNodes(findNode(data.document, "4:323"));

console.log("\n=== FEATURED PRODUCTS TEXTS ===");
printTextNodes(findNode(data.document, "5:191"));

console.log("\n=== TESTIMONIALS TEXTS ===");
printTextNodes(findNode(data.document, "5:389"));

console.log("\n=== CTA BAND TEXTS ===");
printTextNodes(findNode(data.document, "5:427"));

console.log("\n=== FOOTER TEXTS ===");
printTextNodes(findNode(data.document, "5:433"));
