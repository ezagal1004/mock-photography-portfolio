// refactorStructure.js
const fs = require('fs');
const path = require('path');

const moves = [
  // Create new directories
  { type: 'mkdir', path: './app/components/navbar' },
  { type: 'mkdir', path: './app/components/photographer' },
  { type: 'mkdir', path: './app/styles' },
  
  // Move Navbar
  { type: 'move', from: './app/components/Navbar.tsx', to: './app/components/navbar/Navbar.tsx' },
  
  // Move Photographer files
  { type: 'move', from: './app/components/PhotographerBio.tsx', to: './app/components/photographer/PhotographerBio.tsx' },
  { type: 'move', from: './app/components/PhotographerContacts.tsx', to: './app/components/photographer/PhotographerContacts.tsx' },
  { type: 'move', from: './app/components/PortfolioStats.tsx', to: './app/components/photographer/PortfolioStats.tsx' },
  { type: 'move', from: './app/components/Photographer.css', to: './app/components/photographer/Photographer.css' },
  
  // Combine shutter CSS files
  { type: 'combine', 
    files: ['./app/components/shutter/ShutterCircle.css', './app/components/shutter/ShutterHero.css'],
    output: './app/components/shutter/Shutter.css'
  },
  
  // Move globals
  { type: 'move', from: './app/globals.css', to: './app/styles/globals.css' },
  
  // Delete old CameraBody (assuming not used)
  { type: 'delete', path: './app/components/CameraBody.tsx' },
];

function executeRefactor() {
  moves.forEach(action => {
    try {
      if (action.type === 'mkdir') {
        if (!fs.existsSync(action.path)) {
          fs.mkdirSync(action.path, { recursive: true });
          console.log(`✓ Created: ${action.path}`);
        }
      } else if (action.type === 'move') {
        if (fs.existsSync(action.from)) {
          fs.renameSync(action.from, action.to);
          console.log(`✓ Moved: ${action.from} → ${action.to}`);
        }
      } else if (action.type === 'combine') {
        let combined = '';
        action.files.forEach(file => {
          if (fs.existsSync(file)) {
            combined += fs.readFileSync(file, 'utf8') + '\n\n';
          }
        });
        fs.writeFileSync(action.output, combined);
        console.log(`✓ Combined CSS into: ${action.output}`);
        
        // Delete old files
        action.files.forEach(file => {
          if (fs.existsSync(file)) {
            fs.unlinkSync(file);
            console.log(`✓ Deleted: ${file}`);
          }
        });
      } else if (action.type === 'delete') {
        if (fs.existsSync(action.path)) {
          fs.unlinkSync(action.path);
          console.log(`✓ Deleted: ${action.path}`);
        }
      }
    } catch (error) {
      console.error(`✗ Error with ${action.type}:`, error.message);
    }
  });
  
  console.log('\n✅ Refactoring complete!');
  console.log('⚠️  Remember to update your imports in:');
  console.log('   - page.tsx');
  console.log('   - layout.tsx (for globals.css)');
  console.log('   - All component files');
}

executeRefactor();