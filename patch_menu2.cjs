const fs = require('fs');
let content = fs.readFileSync('src/components/MenuIdentification.tsx', 'utf-8');

const oldCheck = `    if (!item.name && (!item.images[0] && !item.images[1])) {`;
const newCheck = `    if (!item.name && item.images.every(img => !img)) {`;

content = content.replace(oldCheck, newCheck);
fs.writeFileSync('src/components/MenuIdentification.tsx', content);
