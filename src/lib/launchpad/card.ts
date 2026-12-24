import { readFile } from "fs/promises";
import path from "path";
import QRCode from "qrcode";
import sharp from "sharp";
import { PDFDocument } from "pdf-lib";
import { LAUNCHPAD } from "@/data/launchpadData";
import { fitText, getCardFonts, measureText, textToPath, truncateText, wrapText } from "@/lib/launchpad/cardText";

export interface ParticipantCardInput {
  fullName: string;
  participantId: string;
  verificationUrl: string;
  photo?: Buffer | null;
  registrationType?: "solo" | "team";
  teamName?: string;
  teamMembers?: string[];
}

export interface GeneratedParticipantCard {
  png: Buffer;
  pdf: Buffer;
  fileNameBase: string;
}

const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;

let cachedLogo: Buffer | null = null;

async function getLogoBuffer() {
  if (cachedLogo) return cachedLogo;
  cachedLogo = await readFile(path.join(process.cwd(), "public", "logo", "logo.png"));
  return cachedLogo;
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AV";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("").toUpperCase();
  return `${Array.from(words[0])[0] ?? ""}${Array.from(words[words.length - 1])[0] ?? ""}`.toUpperCase();
}

function getNameFontSize(name: string) {
  const length = name.trim().length;
  if (length <= 16) return 88;
  if (length <= 26) return 74;
  if (length <= 40) return 60;
  if (length <= 55) return 50;
  return 44;
}

async function preparePhoto(photo: Buffer) {
  return sharp(photo)
    .rotate()
    .resize(560, 560, { fit: "cover", position: "attention" })
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}

export async function generateParticipantCard({
  fullName,
  participantId,
  verificationUrl,
  photo,
  registrationType = "solo",
  teamName = "",
  teamMembers = [],
}: ParticipantCardInput): Promise<GeneratedParticipantCard> {
  const isTeam = registrationType === "team" && Boolean(teamName.trim());
  const memberNames = teamMembers.map((name) => name.trim()).filter(Boolean);
  const teamSize = memberNames.length + 1;

  const [logo, qrDataUrl, processedPhoto, fonts] = await Promise.all([
    getLogoBuffer(),
    QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 480,
      color: { dark: "#112B24", light: "#FFFFFF" },
    }),
    photo ? preparePhoto(photo) : Promise.resolve(null),
    getCardFonts(),
  ]);

  const logoDataUrl = `data:image/png;base64,${logo.toString("base64")}`;

  const centerX = CARD_WIDTH / 2;
  const nameFontSize = getNameFontSize(fullName);
  const nameLines = wrapText(fonts.display, fullName, nameFontSize, 920, 3);
  const nameLineHeight = Math.round(nameFontSize * 1.1);
  const nameStartY = 570;
  const nameText = nameLines
    .map((line, index) =>
      textToPath(fonts.display, line, {
        x: centerX,
        y: nameStartY + index * nameLineHeight,
        fontSize: nameFontSize,
        fill: "#F8F3EA",
        anchor: "middle",
      }),
    )
    .join("");

  const programLabel = fitText(fonts.display, "AIVIZED LAUNCHPAD 2027", 88, 880);
  const cardLabel = isTeam ? "TEAM OWNER · PARTICIPANT CARD" : "SOLO PARTICIPANT CARD";
  const roleLabel = isTeam ? "TEAM OWNER" : "SOLO PARTICIPANT";

  let teamText = "";
  if (isTeam) {
    const lastBaseline = nameStartY + Math.max(0, nameLines.length - 1) * nameLineHeight;
    const teamBaseline = lastBaseline + (nameLines.length === 1 ? 76 : 58);
    const summary = truncateText(fonts.semibold, `Team: ${teamName} · ${teamSize} members`, 30, 920);
    teamText += textToPath(fonts.semibold, summary, {
      x: centerX,
      y: teamBaseline,
      fontSize: 30,
      fill: "#F0B59C",
      anchor: "middle",
    });
    if (memberNames.length > 0) {
      const membersLine = truncateText(fonts.regular, `Members: ${memberNames.join(", ")}`, 19, 920);
      teamText += textToPath(fonts.regular, membersLine, {
        x: centerX,
        y: teamBaseline + 42,
        fontSize: 19,
        fill: "#C8B8A7",
        anchor: "middle",
      });
    }
  }

  const avatar = processedPhoto
    ? `<image x="772" y="76" width="240" height="240" href="data:image/jpeg;base64,${processedPhoto.toString("base64")}" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" />`
    : `<circle cx="892" cy="196" r="120" fill="#BE5A38" />
       ${textToPath(fonts.bold, getInitials(fullName), {
         x: 892,
         y: 230,
         fontSize: 88,
         fill: "#F8F3EA",
         anchor: "middle",
       })}`;

  const darkTagline = fitText(fonts.semibold, LAUNCHPAD.tagline, 16, 880);
  const rolePillWidth = Math.ceil(measureText(fonts.bold, roleLabel, 12.5, 2.2)) + 38;
  const registeredPillX = 72;
  const registeredPillWidth = 188;
  const rolePillX = registeredPillX + registeredPillWidth + 12;

  const qrBoxX = 788;
  const qrBoxY = 1048;
  const qrBoxSize = 220;
  const qrSize = 188;
  const qrX = qrBoxX + (qrBoxSize - qrSize) / 2;
  const qrY = qrBoxY + (qrBoxSize - qrSize) / 2;
  const qrCenterX = qrBoxX + qrBoxSize / 2;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}">
      <defs>
        <clipPath id="photoClip">
          <circle cx="892" cy="196" r="120" />
        </clipPath>
      </defs>

      <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="#112B24" />

      <circle cx="930" cy="130" r="280" fill="#BE5A38" opacity="0.13" />
      <circle cx="60" cy="980" r="320" fill="#79A58D" opacity="0.11" />
      <circle cx="1040" cy="760" r="170" fill="#BE5A38" opacity="0.08" />
      <circle cx="890" cy="196" r="242" fill="none" stroke="#F8F3EA" stroke-opacity="0.05" stroke-width="1.5" />
      <circle cx="890" cy="196" r="198" fill="none" stroke="#F8F3EA" stroke-opacity="0.06" stroke-width="1.5" />
      <circle cx="84" cy="610" r="150" fill="none" stroke="#F8F3EA" stroke-opacity="0.045" stroke-width="1.5" />
      <circle cx="84" cy="610" r="205" fill="none" stroke="#F8F3EA" stroke-opacity="0.035" stroke-width="1.5" />

      <path d="M0 1042 Q0 1000 42 1000 L1038 1000 Q1080 1000 1080 1042 L1080 1350 L0 1350 Z" fill="#F3EBDD" />

      <rect x="72" y="72" width="300" height="104" rx="24" fill="#F5EFE4" />
      <image x="96" y="82" width="252" height="84" href="${logoDataUrl}" />

      <circle cx="892" cy="196" r="148" fill="none" stroke="#F8F3EA" stroke-opacity="0.12" stroke-width="1.5" />
      <circle cx="892" cy="196" r="138" fill="none" stroke="#BE5A38" stroke-opacity="0.7" stroke-width="3" />
      ${avatar}
      <circle cx="892" cy="196" r="120" fill="none" stroke="#F8F3EA" stroke-opacity="0.34" stroke-width="2" />

      ${textToPath(fonts.display, programLabel.text, {
        x: centerX,
        y: 402,
        fontSize: programLabel.fontSize,
        fill: "#F8F3EA",
        anchor: "middle",
      })}
      <line x1="512" y1="438" x2="568" y2="438" stroke="#BE5A38" stroke-width="3" stroke-linecap="round" />
      ${textToPath(fonts.semibold, cardLabel, {
        x: centerX,
        y: 474,
        fontSize: 19,
        fill: "#F0B59C",
        anchor: "middle",
        letterSpacing: 2.4,
      })}
      ${nameText}
      ${teamText}

      ${textToPath(fonts.semibold, darkTagline.text, {
        x: centerX,
        y: 930,
        fontSize: darkTagline.fontSize,
        fill: "#D9C9B7",
        anchor: "middle",
        opacity: 0.88,
      })}

      ${textToPath(fonts.bold, "PARTICIPANT ID", {
        x: 72,
        y: 1078,
        fontSize: 13,
        fill: "#68766E",
        letterSpacing: 3.2,
      })}
      ${textToPath(fonts.mono, participantId, {
        x: 72,
        y: 1140,
        fontSize: 38,
        fill: "#112B24",
        letterSpacing: 1.6,
      })}

      <rect x="${registeredPillX}" y="1174" width="${registeredPillWidth}" height="48" rx="24" fill="#BE5A38" />
      <circle cx="98" cy="1198" r="4.5" fill="#F8F3EA" />
      ${textToPath(fonts.bold, "REGISTERED", {
        x: 116,
        y: 1202.5,
        fontSize: 12.5,
        fill: "#F8F3EA",
        letterSpacing: 2.2,
      })}
      <rect x="${rolePillX}" y="1174" width="${rolePillWidth}" height="48" rx="24" fill="#112B24" />
      ${textToPath(fonts.bold, roleLabel, {
        x: rolePillX + rolePillWidth / 2,
        y: 1202.5,
        fontSize: 12.5,
        fill: "#F8F3EA",
        anchor: "middle",
        letterSpacing: 2.2,
      })}

      <line x1="72" y1="1262" x2="720" y2="1262" stroke="#112B24" stroke-opacity="0.14" stroke-width="1.5" />
      ${textToPath(fonts.bold, "launchpad.aivized.com", {
        x: 72,
        y: 1302,
        fontSize: 17,
        fill: "#112B24",
        letterSpacing: 0.4,
      })}
      ${textToPath(fonts.semibold, "AIVIZED · AI LAUNCHPAD 2027", {
        x: 72,
        y: 1328,
        fontSize: 11.5,
        fill: "#68766E",
        letterSpacing: 1.8,
      })}

      <rect x="${qrBoxX}" y="${qrBoxY}" width="${qrBoxSize}" height="${qrBoxSize}" rx="22" fill="#FFFFFF" stroke="#112B24" stroke-opacity="0.08" stroke-width="1.5" />
      <image x="${qrX}" y="${qrY}" width="${qrSize}" height="${qrSize}" href="${qrDataUrl}" />
      ${textToPath(fonts.bold, "SCAN TO VERIFY", {
        x: qrCenterX,
        y: 1298,
        fontSize: 13,
        fill: "#112B24",
        anchor: "middle",
        letterSpacing: 2.4,
      })}
      ${textToPath(fonts.regular, LAUNCHPAD.cardTagline, {
        x: qrCenterX,
        y: 1323,
        fontSize: 14,
        fill: "#5D6F67",
        anchor: "middle",
      })}
    </svg>
  `;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${LAUNCHPAD.name} — Participant Card (${participantId})`);
  pdfDoc.setAuthor("AIVIZED");
  pdfDoc.setSubject("Participant card for AIVIZED AI Launchpad 2027");
  pdfDoc.setKeywords(["AIVIZED", "AI Launchpad 2027", "participant card", participantId]);
  pdfDoc.setCreator("AIVIZED");
  pdfDoc.setProducer("AIVIZED");
  const page = pdfDoc.addPage([720, 900]);
  const embeddedPng = await pdfDoc.embedPng(png);
  page.drawImage(embeddedPng, { x: 0, y: 0, width: 720, height: 900 });
  const pdf = Buffer.from(await pdfDoc.save());

  return {
    png,
    pdf,
    fileNameBase: `AIVIZED-AI-Launchpad-2027-${participantId}`,
  };
}
