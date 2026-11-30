import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

// The site uses real editorial photos in /public/images, so the only generated
// starter file left is the temporary media kit PDF. Replace it with your own PDF.
const stream = [
  "BT",
  "/F1 18 Tf 72 700 Td (Tiny Mujtaba Media Kit placeholder) Tj",
  "/F1 12 Tf 0 -30 Td (Replace public/media-kit.pdf with your real PDF.) Tj",
  "ET",
].join(" ");

const pdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length ${Buffer.byteLength(stream, "utf8")} >> stream
${stream}
endstream endobj
trailer << /Root 1 0 R >>
`;

fs.mkdirSync(path.join(root, "public"), { recursive: true });
fs.writeFileSync(path.join(root, "public", "media-kit.pdf"), pdf, "utf8");

console.log("Starter media kit PDF created.");
