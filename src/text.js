// Joins short labels into one line of text: "Barcode, transfers, reorder
// alerts". Words written in capitals (OCR, KYC, AI) stay as they are.
export const inline = (items) =>
  items.map((t, i) => (i && /^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join(', ');
