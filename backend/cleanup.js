const fs = require("fs");
const path = require("path");

const RESOURCE_DIR = path.join(__dirname, "tmp");
const AGE_LIMIT_MINUTES = 2;

function isOlderThan(filePath, cutoffTimestamp) {
  try {
    const stats = fs.statSync(filePath);
    return stats.birthtimeMs < cutoffTimestamp;
  } catch {
    return false;
  }
}

function cleanupFolder(folderPath, cutoffTimestamp) {
  if (!fs.existsSync(folderPath)) return;

  const items = fs.readdirSync(folderPath);
  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    try {
      const stats = fs.statSync(fullPath);
      
      if (stats.isDirectory()) {
        if (isOlderThan(fullPath, cutoffTimestamp)) {
          fs.rmSync(fullPath, { recursive: true, force: true });
          console.log(`🧹 Carpeta eliminada: ${fullPath}`);
        }
      } else {
        if (isOlderThan(fullPath, cutoffTimestamp)) {
          fs.unlinkSync(fullPath);
          console.log(`🧽 Archivo eliminado: ${fullPath}`);
        }
      }
    } catch (err) {
      console.warn(`⚠️ No se pudo eliminar: ${fullPath}`);
    }
  }
}

function runCleanup() {
  const cutoff = Date.now() - AGE_LIMIT_MINUTES * 60 * 1000;
  const now = new Date().toLocaleString();
  console.log(`🔁 Cron ejecutado: limpieza de archivos > ${AGE_LIMIT_MINUTES} min (${now})`);
  cleanupFolder(path.join(RESOURCE_DIR, "uploads"), cutoff);
  cleanupFolder(path.join(RESOURCE_DIR, "output"), cutoff);
}

module.exports = {
  runCleanup,
};
