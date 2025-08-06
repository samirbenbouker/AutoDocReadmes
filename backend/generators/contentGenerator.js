// generators/contentGenerator.js

const fs = require("fs");
const path = require("path");
const { generateWithClaude } = require("./llm");

async function generateContentReadme(extractPath) {
  const lines = ["# File Content Summary\n"];

  const validExtensions = [
    ".js", ".ts", ".jsx", ".tsx", ".py", ".java", ".rb", ".go",
    ".php", ".cs", ".cpp", ".c", ".swift", ".kt", ".scala", ".rs"
  ];

  async function walk(dir) {
    const entries = fs.readdirSync(dir);

    for (const entry of entries) {
      if (entry.startsWith("__MACOSX") || entry.startsWith(".") || entry.startsWith("node_modules")) continue;

      const fullPath = path.join(dir, entry);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        await walk(fullPath);
      } else {
        const ext = path.extname(entry).toLowerCase();
        if (!validExtensions.includes(ext)) continue;
        if (stats.size > 40 * 1024) continue; // Skip files > 40 KB

        const relPath = path.relative(extractPath, fullPath);

        let content = "";
        try {
          content = fs.readFileSync(fullPath, "utf-8").slice(0, 4000);
        } catch (err) {
          content = "(No se pudo leer el archivo)";
        }

        let summary = "*Resumen pendiente de análisis por IA.*";

        if (content && content.length > 10) {
          const prompt = `Resume brevemente el propósito del siguiente archivo de código y qué hace. No repitas el nombre. Usa una frase clara, precisa y técnica:\n\n\`\`\`${content}\`\`\``;
          summary = await generateWithClaude(prompt);
        }

        lines.push(`## \`${relPath}\``);
        lines.push(summary);
        lines.push("");
      }
    }
  }

  await walk(extractPath);

  lines.push("---\n⚠️ Este resumen solo cubre archivos de código fuente relevantes y de tamaño moderado (<= 40 KB). Para un análisis completo, considere habilitar modo extendido.");

  const outputPath = path.join(extractPath, "README.content.md");
  fs.writeFileSync(outputPath, lines.join("\n"));
  return outputPath;
}

module.exports = {
  generateContentReadme,
};
