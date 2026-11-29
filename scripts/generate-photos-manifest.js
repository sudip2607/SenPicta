#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PHOTOS_PATH = path.join(__dirname, '../src/assets/photos');
const MANIFEST_PATH = path.join(__dirname, '../public/photos-manifest.json');

function scanPhotosInFolder(folderPath) {
  const photos = [];
  
  try {
    const files = fs.readdirSync(folderPath);
    
    files
      .filter(file => /\.(jpg|jpeg|png|gif|webp|heic)$/i.test(file))
      .sort()
      .forEach(file => {
        photos.push(file);
      });
  } catch (error) {
    // Silently continue
  }
  
  return photos;
}

function generateManifest() {
  console.log('🔍 Scanning photo folders...');
  
  const categories = {
    '2024': [],
    '2023': [],
    '2022': [],
    '2021': [],
    '2020': [],
    '2017': [],
    '2016': [],
    'misc': [],
  };
  
  try {
    const photoDir = fs.readdirSync(PHOTOS_PATH);
    
    photoDir.forEach(yearOrFolder => {
      const yearPath = path.join(PHOTOS_PATH, yearOrFolder);
      
      try {
        const stat = fs.lstatSync(yearPath);
        
        // Check if it's a directory (or symlink to directory)
        if (!stat.isDirectory() && !stat.isSymbolicLink()) return;
        
        // Determine category
        let category = 'misc';
        if (yearOrFolder === '2024') category = '2024';
        else if (yearOrFolder === '2023') category = '2023';
        else if (yearOrFolder === '2022') category = '2022';
        else if (yearOrFolder === '2021') category = '2021';
        else if (yearOrFolder === '2020') category = '2020';
        else if (yearOrFolder === '2017') category = '2017';
        else if (yearOrFolder === '2016') category = '2016';
        
        // If it's a year folder, scan event folders inside
        if (category !== 'misc' || ['2024', '2023', '2022', '2021', '2020', '2017', '2016'].includes(yearOrFolder)) {
          try {
            const events = fs.readdirSync(yearPath);
            
            events.forEach(eventFolder => {
              const eventPath = path.join(yearPath, eventFolder);
              const eventStat = fs.statSync(eventPath);
              
              if (!eventStat.isDirectory()) return;
              
              // Skip special folders
              if (eventFolder.startsWith('.') || eventFolder === 'psd' || eventFolder === 'Lightroom Downloaded') return;
              
              const photos = scanPhotosInFolder(eventPath);
              
              if (photos.length > 0) {
                categories[category].push({
                  event: eventFolder,
                  yearFolder: yearOrFolder,
                  count: photos.length,
                  photos: photos.map(photo => ({
                    filename: photo,
                    path: `/src/assets/photos/${yearOrFolder}/${eventFolder}/${photo}`,
                  })),
                });
              }
            });
          } catch (e) {
            // Silently continue
          }
        }
      } catch (error) {
        // Silently continue
      }
    });
  } catch (error) {
    console.error('❌ Error scanning photos:', error.message);
    process.exit(1);
  }
  
  const totalPhotos = Object.values(categories).reduce(
    (sum, cat) => sum + cat.reduce((s, evt) => s + evt.count, 0),
    0
  );
  
  const manifest = {
    generated: new Date().toISOString(),
    totalPhotos,
    categories,
  };
  
  // Write manifest
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  
  console.log(`✅ Manifest generated: ${MANIFEST_PATH}`);
  console.log(`📸 Total photos: ${totalPhotos}`);
  console.log('📊 By category:');
  Object.entries(categories).forEach(([cat, events]) => {
    const count = events.reduce((sum, evt) => sum + evt.count, 0);
    if (count > 0) console.log(`   ${cat}: ${count} photos (${events.length} events)`);
  });
}

generateManifest();
