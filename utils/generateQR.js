import QRCode from 'qrcode';
import qrcodeTerminal from 'qrcode-terminal';
import fs from 'fs';
import path from 'path';

/**
 * Generates QR for a URL:
 * 1. Prints ASCII QR in terminal (for testing)
 * 2. Saves PNG file to ./qrs/ and returns URL
 */
export const generateQR = async (storeSlug, storeUrl) => {
  // 1️⃣ Print ASCII QR in terminal
  qrcodeTerminal.generate(storeUrl, { small: true });

  // 2️⃣ Save PNG
  const qrDir = path.join('./qrs');
  if (!fs.existsSync(qrDir)) fs.mkdirSync(qrDir);

  const qrPath = path.join(qrDir, `${storeSlug}.png`);
  await QRCode.toFile(qrPath, storeUrl);

  // Return "URL" (adjust BASE_URL later)
  return `${process.env.BASE_URL}/qrs/${storeSlug}.png`;
};