// Prints index.html to syllabus.pdf (A4). Run: node syllabus/build-pdf.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.pdf({ path: path.join(__dirname, 'syllabus.pdf'), format: 'A4', preferCSSPageSize: true, printBackground: true });
  await b.close(); console.log('wrote syllabus.pdf');
})();
