#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const folderPath = path.join(__dirname, 'files');

// Define both states
const originalNames = ['a.txt', 'b.txt'];
const customNames = ['dhoni.txt', 'britant.txt'];

// Helper to check if current state is original or custom
fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.error('Error reading folder:', err);
    return;
  }

  const hasOriginal = originalNames.every(name => files.includes(name));
  const hasCustom = customNames.every(name => files.includes(name));

  if (hasOriginal) {
    // Rename a.txt → dhoni.txt, b.txt → britant.txt
    for (let i = 0; i < 2; i++) {
      const oldPath = path.join(folderPath, originalNames[i]);
      const newPath = path.join(folderPath, customNames[i]);
      fs.renameSync(oldPath, newPath);
      console.log(`${originalNames[i]} ➜ ${customNames[i]}`);
    }
  } else if (hasCustom) {
    // Rename dhoni.txt → a.txt, britant.txt → b.txt
    for (let i = 0; i < 2; i++) {
      const oldPath = path.join(folderPath, customNames[i]);
      const newPath = path.join(folderPath, originalNames[i]);
      fs.renameSync(oldPath, newPath);
      console.log(`${customNames[i]} ➜ ${originalNames[i]}`);
    }
  } else {
    console.log('Files are in an unknown state. Nothing was renamed.');
  }
});
