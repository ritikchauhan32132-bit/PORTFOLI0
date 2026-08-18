/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

// Simple valid standard PDF 1.4 generator for Ritik Kumar's Resume
const pdfContent = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj

2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj

3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 612 792]
  /Resources <<
    /Font <<
      /F1 4 0 R
      /F2 5 0 R
    >>
  >>
  /Contents 6 0 R
>>
endobj

4 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica-Bold
>>
endobj

5 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica
>>
endobj

6 0 obj
<<
  /Length 1200
>>
stream
BT
/F1 22 Tf
50 740 Td
(RITIK KUMAR) Tj
ET

BT
/F2 12 Tf
50 722 Td
(Data Science Student | Aspiring Data Scientist | Developer) Tj
ET

BT
/F2 10 Tf
50 705 Td
(Email: ritikchauhan32132@gmail.com | GitHub: github.com/ritikchauhan32132-bit | Raipur, India) Tj
ET

BT
/F1 14 Tf
50 670 Td
(EDUCATION) Tj
ET

BT
/F1 11 Tf
50 650 Td
(Bachelor of Computer Applications (BCA)) Tj
/F2 11 Tf
270 0 Td
(MATS University, Raipur) Tj
ET

BT
/F2 10 Tf
50 635 Td
(Expected Graduation: 2026 | Coursework: Python, Data Structures, DBMS, SQL, Statistics, Web Tech) Tj
ET

BT
/F1 14 Tf
50 600 Td
(TECHNICAL SKILLS) Tj
ET

BT
/F1 10 Tf
50 580 Td
(Programming Languages: ) Tj
/F2 10 Tf
125 0 Td
(Python, Java, C++, JavaScript) Tj
ET

BT
/F1 10 Tf
50 562 Td
(Data & Databases: ) Tj
/F2 10 Tf
95 0 Td
(Data Science, Data Analysis, Machine Learning, SQL, DBMS) Tj
ET

BT
/F1 10 Tf
50 544 Td
(Web Development: ) Tj
/F2 10 Tf
105 0 Td
(HTML5, CSS3, JavaScript, React, Next.js, Tailwind CSS) Tj
ET

BT
/F1 10 Tf
50 526 Td
(Tools & Platforms: ) Tj
/F2 10 Tf
100 0 Td
(Git, GitHub, VS Code, Jupyter Notebook) Tj
ET

BT
/F1 14 Tf
50 490 Td
(PROJECTS) Tj
ET

BT
/F1 11 Tf
50 470 Td
(1. Exploratory Data Analysis & Visualization Suite) Tj
ET
BT
/F2 10 Tf
50 455 Td
(- Processed statistical distributions, computed correlation metrics and outlier analysis with Python/Pandas.) Tj
ET

BT
/F1 11 Tf
50 430 Td
(2. Student Academic Performance Predictor) Tj
ET
BT
/F2 10 Tf
50 415 Td
(- Machine Learning regression & classification models evaluating study indicators and exam outcomes.) Tj
ET

BT
/F1 11 Tf
50 390 Td
(3. Full-Stack DevNotes & Resource Hub) Tj
ET
BT
/F2 10 Tf
50 375 Td
(- Built responsive documentation and snippet management web app using React, Next.js, and SQL.) Tj
ET

BT
/F1 11 Tf
50 350 Td
(4. Relational Store & Inventory DBMS) Tj
ET
BT
/F2 10 Tf
50 335 Td
(- Designed 3NF normalized SQL schema, complex analytical queries, transactions, and ER diagrams.) Tj
ET

BT
/F1 14 Tf
50 300 Td
(PROFILE & PHILOSOPHY) Tj
ET

BT
/F2 10 Tf
50 280 Td
(A dedicated BCA student passionate about solving real-world problems with data and code.) Tj
ET
BT
/F2 10 Tf
50 265 Td
(Continuously building practical technology projects and expanding machine learning knowledge.) Tj
ET
endstream
endobj

xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000266 00000 n 
0000000344 00000 n 
0000000417 00000 n 
trailer
<<
  /Size 7
  /Root 1 0 R
>>
startxref
1670
%%EOF
`;

fs.writeFileSync(path.join(__dirname, '..', 'public', 'resume.pdf'), pdfContent.trim());
console.log('Resume PDF generated successfully.');
