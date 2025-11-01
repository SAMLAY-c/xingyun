const fs = require('fs');
const content = fs.readFileSync('index-mvGQ0C8k.js', 'utf8');

// Add section comments for better readability
let withComments = content
  .replace(/^(function \w+)/gm, '\n// === FUNCTION ===\n$1')
  .replace(/^(const \w+ = )/gm, '\n// === CONST ===\n$1')
  .replace(/^(var \w+ = )/gm, '\n// === VAR ===\n$1')
  .replace(/^(let \w+ = )/gm, '\n// === LET ===\n$1')
  .replace(/^(export\s+)/gm, '\n// === EXPORT ===\n$1')
  .replace(/^(import\s+.*from)/gm, '\n// === IMPORT ===\n$1');

fs.writeFileSync('index-readable.js', withComments);
console.log('Created readable version with section comments');