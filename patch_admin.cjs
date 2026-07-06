const fs = require('fs');

// Fix AdminPanel.tsx
let adminContent = fs.readFileSync('src/AdminPanel.tsx', 'utf-8');
adminContent = adminContent.replace('RefreshCw, CheckCircle2 } from', 'RefreshCw, CheckCircle2, Settings } from');
fs.writeFileSync('src/AdminPanel.tsx', adminContent);

// Fix main.tsx
let mainContent = fs.readFileSync('src/main.tsx', 'utf-8');
mainContent = "import React from 'react';\n" + mainContent;
fs.writeFileSync('src/main.tsx', mainContent);
