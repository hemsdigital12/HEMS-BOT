const digits = value => String(value || "").replace(/\D/g, "");

const configuredOwnerNumber = digits(process.env.OWNER_NUMBER);
const ownerNumber = configuredOwnerNumber || "2348060663128";
const configuredPrefix = process.env.PREFIX;
const prefix = configuredPrefix === undefined || configuredPrefix === "" ? "." : String(configuredPrefix);

// Optional: set CHANNEL_JID to your own WhatsApp channel (ends with @newsletter).
const channel = Object.freeze({
  name: String(process.env.CHANNEL_NAME || "Hems Digital").trim() || "Hems Digital",
  jid: String(process.env.CHANNEL_JID || "").trim()
});

export default Object.freeze({
  name: String(process.env.BOT_NAME || "HEMS-BOT").trim() || "HEMS-BOT",
  version: String(process.env.BOT_VERSION || "1.0.0").trim() || "1.0.0",
  prefix,
  ownerName: String(process.env.OWNER_NAME || "Hems Digital").trim() || "Hems Digital",
  ownerNumber,
  ownerNumbers: Object.freeze([ownerNumber]),
  defaultMode: String(process.env.BOT_MODE || "public").toLowerCase() === "private" ? "private" : "public",
  sessionDirectory: String(process.env.FEI_SESSION_DIR || "./auth_info_baileys").trim() || "./auth_info_baileys",
  dataDirectory: String(process.env.FEI_DATA_DIR || "./data").trim() || "./data",
  logLevel: String(process.env.LOG_LEVEL || "info").trim().toLowerCase(),
  browser: "Chrome",
  channel,
  // Set BOT_IMAGE_URL to a direct link to your blue menu image (PNG/JPG).
  // When empty, the menu is sent as text only.
  imageUrl: String(process.env.BOT_IMAGE_URL || "").trim(),
  botUrl: String(process.env.BOT_URL || "https://hemsdigital.com.ng").trim()
});
