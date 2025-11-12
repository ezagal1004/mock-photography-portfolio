// printFileStructure.js
const fs = require('fs');
const path = require('path');

function printDirectory(dirPath, prefix = '', isLast = true) {
  const items = fs.readdirSync(dirPath, { withFileTypes: true });
  
  // Filter out node_modules and hidden files
  const filteredItems = items.filter(item => 
    !item.name.startsWith('.') && 
    item.name !== 'node_modules'
  );

  filteredItems.forEach((item, index) => {
    const isLastItem = index === filteredItems.length - 1;
    const connector = isLastItem ? '└── ' : '├── ';
    const newPrefix = prefix + (isLast ? '    ' : '│   ');
    
    console.log(prefix + connector + item.name);
    
    if (item.isDirectory()) {
      const newPath = path.join(dirPath, item.name);
      printDirectory(newPath, newPrefix, isLastItem);
    }
  });
}

console.log('app/');
printDirectory('./app', '', true);
