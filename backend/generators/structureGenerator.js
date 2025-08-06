// generators/estructuraGenerator.js

const fs = require("fs");
const path = require("path");

function generateStructureReadme(extractPath) {
  const lines = ["# Estructura del proyecto\n"];

  function walk(dir, depth = 0) {
    const indent = "  ".repeat(depth);
    const entries = fs.readdirSync(dir);

    for (const entry of entries) {
      if (entry.startsWith("__MACOSX") || entry.startsWith("._") || entry.startsWith("node_modules")) continue;

      const fullPath = path.join(dir, entry);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        lines.push(`${indent}- 📁 ${entry}/`);
        walk(fullPath, depth + 1);
      } else {
        lines.push(`${indent}- 📄 ${entry}`);
      }
    }
  }

  walk(extractPath);

  const outputPath = path.join(extractPath, "README.estructura.md");
  fs.writeFileSync(outputPath, lines.join("\n"));
  return outputPath;
}

module.exports = {
  generateStructureReadme,
};
