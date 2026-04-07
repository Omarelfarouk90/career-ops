import pdfParse from 'pdf-parse';
import fs from 'fs';
import path from 'path';

const pdfPath = path.resolve('./Omar_Elsherif_Resume_academic.pdf');
const dataBuffer = fs.readFileSync(pdfPath);

pdfParse(dataBuffer).then(data => {
  console.log(data.text);
}).catch(err => {
  console.error('Error parsing PDF:', err);
  process.exit(1);
});
