import jsPDF from "jspdf";

// --- Helpers ---
function drawWrappedText(doc, text, x, y, maxWidth, lineHeight) {
  if (!text) return y;
  const split = doc.splitTextToSize(text, maxWidth);
  if (checkPageBreak(doc, y, split.length * lineHeight)) {
    y = 30; // reset after page break
  }
  doc.setFont("helvetica", "normal");
  doc.text(split, x, y);
  return y + split.length * lineHeight;
}

function drawSectionTitle(doc, text, x, y) {
  if (checkPageBreak(doc, y, 12)) {
    y = 30;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text((text || "").trim(), x, y);
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.3);
  doc.line(x, y + 2, x + 60, y + 2);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  return y + 10;
}

function checkPageBreak(doc, y, neededHeight = 10) {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + neededHeight >= pageHeight - 20) {
    doc.addPage();
    return true;
  }
  return false;
}

// --- Main Resume Generator ---
export function generateResumePDF(developer) {
  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;

  const leftX = margin;
  const rightX = pageWidth * 0.65; 
  const colWidthLeft = pageWidth * 0.6 - margin;
  const colWidthRight = pageWidth * 0.3 - margin;

  let leftY = 40;
  let rightY = 40;

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(developer.fullName || "", margin, 20);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(developer.role || "", margin, 28);

  // --- PERSONAL DETAILS (Right Top) ---
  rightY = drawSectionTitle(doc, "Personal Details", rightX, rightY);
  rightY = drawWrappedText(doc, `Phone: ${developer.phone || ""}`, rightX, rightY, colWidthRight, 6);
  rightY = drawWrappedText(doc, `Email: ${developer.email || ""}`, rightX, rightY, colWidthRight, 6);
  rightY = drawWrappedText(doc, `Location: ${developer.location || ""}`, rightX, rightY, colWidthRight, 6);
  rightY = drawWrappedText(doc, `LinkedIn: ${developer.linkedin || ""}`, rightX, rightY, colWidthRight, 6);
  rightY = drawWrappedText(doc, `GitHub: ${developer.github || ""}`, rightX, rightY, colWidthRight, 6) + 4;

  // --- SUMMARY (Left Column) ---
  leftY = drawSectionTitle(doc, "Summary", leftX, leftY);
  leftY = drawWrappedText(doc, developer.summary, leftX, leftY, colWidthLeft, 6);

  // --- EXPERIENCE (Left Column) ---
  leftY = drawSectionTitle(doc, "Experience", leftX, leftY + 5);
  (developer.experienceDetails || []).forEach((exp) => {
    doc.setFont("helvetica", "bold");
    leftY = drawWrappedText(doc, exp.role || "", leftX, leftY, colWidthLeft, 6);

    doc.setFont("helvetica", "normal");
    leftY = drawWrappedText(
      doc,
      `${exp.company || ""} | ${exp.startDate || ""} - ${exp.endDate || ""}`,
      leftX,
      leftY,
      colWidthLeft,
      6
    );
    leftY = drawWrappedText(doc, exp.description || "", leftX, leftY, colWidthLeft, 6) + 4;
  });

  // --- EDUCATION (Left Column) ---
  leftY = drawSectionTitle(doc, "Education", leftX, leftY + 5);
  (developer.qualifications || []).forEach((edu) => {
    doc.setFont("helvetica", "bold");
    leftY = drawWrappedText(doc, `${edu.degree || ""} - ${edu.institution || ""}`, leftX, leftY, colWidthLeft, 6);

    doc.setFont("helvetica", "normal");
    leftY = drawWrappedText(
      doc,
      `${edu.startYear || ""} - ${edu.endYear || ""}`,
      leftX,
      leftY,
      colWidthLeft,
      6
    ) + 4;
  });

  // --- CERTIFICATIONS (Left Bottom) ---
  leftY = pageHeight - 60; // position near bottom of left column
  leftY = drawSectionTitle(doc, "Certifications", leftX, leftY);
  (developer.certifications || []).forEach((cert) => {
    leftY = drawWrappedText(doc, cert, leftX, leftY, colWidthLeft, 5) + 2;
  });

  // --- ACHIEVEMENTS (Right Column) ---
  rightY = drawSectionTitle(doc, "Achievements", rightX, rightY + 5);
  (developer.achievements || []).forEach((ach) => {
    rightY = drawWrappedText(doc, ach, rightX, rightY, colWidthRight, 5) + 3;
  });

  // --- SKILLS (Right Column) ---
  rightY = drawSectionTitle(doc, "Skills", rightX, rightY + 5);
  const skillGroups = {
    "Frontend": developer.frontend,
    "Backend": developer.backend,
    "Database": developer.database,
    "Programming Languages": developer.programmingLanguages,
    "DevOps": developer.devops,
    // "Spoken Languages": developer.spokenLanguages
  };
  Object.entries(skillGroups).forEach(([title, items]) => {
    if (!items || items.length === 0) return;
    doc.setFont("helvetica", "bold");
    rightY = drawWrappedText(doc, `${title}:`, rightX, rightY, colWidthRight, 5);
    doc.setFont("helvetica", "normal");
    rightY = drawWrappedText(doc, (items || []).join(", "), rightX + 2, rightY, colWidthRight, 5) + 3;
  });

  // --- PROJECTS (Page 2, full-width) ---
  doc.addPage();
  let projY = 30;
  projY = drawSectionTitle(doc, "Projects", margin, projY);

  (developer.projects || []).forEach((proj, i) => {
    doc.setFont("helvetica", "bold");
    projY = drawWrappedText(doc, `${i + 1}. ${proj.title}`, margin, projY, pageWidth - 2 * margin, 6);

    doc.setFont("helvetica", "normal");
    projY = drawWrappedText(doc, proj.description || "", margin + 2, projY, pageWidth - 2 * margin - 2, 6);

    if (proj.tech && proj.tech.length > 0) {
      projY = drawWrappedText(
        doc,
        `Technologies: ${proj.tech.join(", ")}`,
        margin + 2,
        projY,
        pageWidth - 2 * margin - 2,
        5
      ) + 4;
    } else {
      projY += 4; // spacing if no tech
    }
  });

  doc.save(developer.name+"_resume.pdf");
}
