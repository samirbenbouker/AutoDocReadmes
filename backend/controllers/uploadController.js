const fs = require("fs");
const path = require("path");
const unzipper = require("unzipper");
const { v4: uuidv4 } = require("uuid");
const simpleGit = require("simple-git");

// Generadores de README
const { generateStructureReadme } = require("../generators/structureGenerator");
const { generateContentReadme } = require("../generators/contentGenerator");
const { generateOnboardingReadme } = require("../generators/onboardingGenerator");
const { generateApiReadme } = require("../generators/apiGenerator");

const TMP_UPLOADS = path.join(__dirname, "../tmp/uploads");
const TMP_OUTPUT = path.join(__dirname, "../tmp/output");

fs.mkdirSync(TMP_UPLOADS, { recursive: true });
fs.mkdirSync(TMP_OUTPUT, { recursive: true });

// Utilidad para leer los readmes generados
const prepareReadmes = async (paths) => {
  const map = {};
  for (const p of paths) {
    const name = path.basename(p);
    const content = fs.readFileSync(p, "utf-8");
    map[name] = content;
  }
  return map;
};

async function handleUpload(req, res) {
  const file = req.file;
  const jobId = uuidv4();

  const extractPath = path.join(TMP_UPLOADS, jobId);
  fs.mkdirSync(extractPath, { recursive: true });

  try {
    await fs.createReadStream(file.path)
      .pipe(unzipper.Extract({ path: extractPath }))
      .promise();

    const readmes = [];
    readmes.push(generateStructureReadme(extractPath));
    readmes.push(await generateContentReadme(extractPath));
    readmes.push(await generateOnboardingReadme(extractPath));
    readmes.push(await generateApiReadme(extractPath));

    const result = await prepareReadmes(readmes);
    res.json({ readmes: result });

    fs.unlink(file.path, () => {});
  } catch (err) {
    console.error("❌ Error en handleUpload:", err);
    res.status(500).json({ error: "Error al procesar el archivo ZIP" });
  }
}

async function handleRepoUpload(req, res) {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "Falta la URL del repositorio" });

  const jobId = uuidv4();
  const repoPath = path.join(TMP_UPLOADS, jobId);
  fs.mkdirSync(repoPath, { recursive: true });

  try {
    await simpleGit().clone(url, repoPath);

    const readmes = [];
    readmes.push(generateStructureReadme(repoPath));
    readmes.push(await generateContentReadme(repoPath));
    readmes.push(await generateOnboardingReadme(repoPath));
    readmes.push(await generateApiReadme(repoPath));

    const result = await prepareReadmes(readmes);
    res.json({ readmes: result });

  } catch (err) {
    console.error("❌ Error en handleRepoUpload:", err);
    res.status(500).json({ error: "Error al clonar y procesar el repositorio" });
  }
}

module.exports = {
  handleUpload,
  handleRepoUpload,
};
