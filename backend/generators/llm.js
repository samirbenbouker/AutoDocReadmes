// generators/llm.js

const axios = require("axios");

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-3-haiku-20240307"; // Puedes cambiar por opus o sonnet si quieres más potencia

/**
 * Llama a Claude con un prompt y devuelve la respuesta.
 * @param {string} prompt - El texto que quieres enviar al modelo.
 * @param {number} maxTokens - Máximo de tokens en la respuesta.
 * @returns {Promise<string>} - La respuesta del modelo.
 */
async function generateWithClaude(prompt, maxTokens = 1024) {
  try {
    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: CLAUDE_MODEL,
        max_tokens: maxTokens,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          "x-api-key": process.env.CLAUDE_API_KEY,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
      }
    );

    return response.data?.content?.[0]?.text?.trim() || "";
  } catch (err) {
    console.error("❌ Error llamando a Claude:", err?.response?.data || err);
    return "(Error al generar el resumen)";
  }
}

module.exports = {
  generateWithClaude,
};
