// LingoLab English Test Reference & Band Rounding Helper
// Interactive tool: https://lingolab.pk/english-test-guide/

export function roundIeltsBand(averageScore) {
  const whole = Math.floor(averageScore);
  const fraction = averageScore - whole;
  if (fraction < 0.25) return whole;
  if (fraction < 0.75) return whole + 0.5;
  return whole + 1.0;
}

export const EXAM_CATALOG = [
  { exam: "IELTS Academic", scale: "0-9 (0.5 bands)", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "PTE Academic", scale: "10-90", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "TOEFL iBT", scale: "1-6 & 0-120", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "OET", scale: "Grades A-E / 0-500", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "Duolingo English Test", scale: "10-160", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "Oxford ELLT", scale: "CEFR / Band equivalent", toolUrl: "https://lingolab.pk/english-test-guide/" },
  { exam: "LanguageCert Academic", scale: "CEFR B1-C2", toolUrl: "https://lingolab.pk/english-test-guide/" }
];
