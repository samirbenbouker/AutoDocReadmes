// generators/onboardingGenerator.js

const fs = require("fs");
const path = require("path");
const { generateWithClaude } = require("./llm");

async function generateOnboardingReadme(extractPath) {
  const lines = ["# Onboarding Guide\n"];

  // Buscar los archivos clave que pueden indicar el stack o los comandos
  const candidates = ["package.json", "requirements.txt", "pyproject.toml", "Pipfile", "pom.xml", "build.gradle", "composer.json"];
  let foundContent = "";

  function findFileRecursive(startDir, target) {
    const entries = fs.readdirSync(startDir);
    for (const entry of entries) {
      const fullPath = path.join(startDir, entry);
      const stats = fs.statSync(fullPath);
      if (stats.isDirectory()) {
        const result = findFileRecursive(fullPath, target);
        if (result) return result;
      } else if (entry === target) {
        return fullPath;
      }
    }
    return null;
  }

  for (const filename of candidates) {
    const foundPath = findFileRecursive(extractPath, filename);
    if (foundPath) {
      try {
        const content = fs.readFileSync(foundPath, "utf-8");
        foundContent += `\n===== ${filename} =====\n${content.slice(0, 4000)}`;
      } catch (err) {
        foundContent += `\n===== ${filename} =====\n(No se pudo leer el archivo)`;
      }
    }
  }

  if (!foundContent) {
    lines.push("No se encontraron archivos comunes para generar una guía de desarrollo.");
  } else {
    const prompt = `Actúa como un ingeniero de software. Basado en los siguientes archivos de configuración y dependencias, genera una guía de desarrollo para nuevos integrantes del equipo. Describe qué tecnologías usa el proyecto, cómo instalarlo, cómo ejecutarlo en desarrollo, y cualquier detalle importante para empezar a trabajar. Sé claro y técnico:\n\n${foundContent}`;

    const result = await generateWithClaude(prompt, 1200);
    lines.push(result);
  }

  const outputPath = path.join(extractPath, "README.onboarding.md");
  fs.writeFileSync(outputPath, lines.join("\n"));
  return outputPath;
}

module.exports = {
  generateOnboardingReadme,
};
