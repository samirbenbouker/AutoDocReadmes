// generators/apiGenerator.js

const fs = require("fs");
const path = require("path");
const { generateWithClaude } = require("./llm");

async function generateApiReadme(extractPath) {
  const lines = ["# API Documentation\n"];
  let collectedCode = "";

  // Recursivamente encuentra archivos relevantes (routes, controllers, etc.)
  function collectApiCode(dir) {
    const entries = fs.readdirSync(dir);
    for (const entry of entries) {
      if (entry.startsWith("__MACOSX") || entry.startsWith(".") || entry.startsWith("node_modules")) continue;

      const fullPath = path.join(dir, entry);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        collectApiCode(fullPath);
      } else if (entry.match(/\.(js|ts|py)$/i)) {
        try {
          const content = fs.readFileSync(fullPath, "utf-8");
          if (content.match(/(app\.|router\.|express\.|flask|fastapi|route|@app\.route|@router\.get)/i)) {
            collectedCode += `\n===== ${entry} =====\n` + content.slice(0, 3000) + "\n";
          }
        } catch (err) {
          collectedCode += `\n===== ${entry} =====\n(No se pudo leer el archivo)`;
        }
      }
    }
  }

  collectApiCode(extractPath);

  if (!collectedCode) {
    lines.push("No se encontraron archivos relevantes para documentar la API.");
  } else {
    const prompt = `Actúa como un ingeniero de software. Basado en el siguiente código fuente, genera una documentación de endpoints en formato Markdown. Incluye método, path, descripción, parámetros y ejemplos de respuesta:\n\n${collectedCode}`;
    const result = await generateWithClaude(prompt, 1800);
    lines.push(result);
  }

  const outputPath = path.join(extractPath, "README.api.md");
  fs.writeFileSync(outputPath, lines.join("\n"));
  return outputPath;
}

module.exports = {
  generateApiReadme,
};