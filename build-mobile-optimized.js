#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting optimized mobile build...');

// Backup original package.json
const originalPackage = 'package.json';
const backupPackage = 'package.json.backup';
const mobilePackage = 'package-mobile.json';

try {
  // Create backup
  console.log('📦 Backing up original package.json...');
  fs.copyFileSync(originalPackage, backupPackage);
  
  // Use mobile-optimized package.json
  console.log('🔄 Switching to mobile-optimized dependencies...');
  fs.copyFileSync(mobilePackage, originalPackage);
  
  // Clean install with mobile dependencies
  console.log('🧹 Installing optimized dependencies...');
  execSync('npm install --production', { stdio: 'inherit' });
  
  // Build with mobile-optimized config
  console.log('🏗️ Building with mobile-optimized configuration...');
  execSync('npx vite build --config vite.config.mobile.ts', { stdio: 'inherit' });
  
  // Sync with Capacitor
  console.log('📱 Syncing with Capacitor...');
  execSync('npx cap sync', { stdio: 'inherit' });
  
  // Build optimized release APK
  console.log('🔨 Building optimized release APK...');
  process.chdir('android');
  execSync('./gradlew assembleRelease', { stdio: 'inherit' });
  process.chdir('..');
  
  // Copy optimized APK
  const releaseApk = 'android/app/build/outputs/apk/release/app-release.apk';
  const optimizedApk = 'InsightFlow-mobile-ultra-optimized.apk';
  
  if (fs.existsSync(releaseApk)) {
    fs.copyFileSync(releaseApk, optimizedApk);
    console.log(`✅ Optimized APK created: ${optimizedApk}`);
    
    // Show file size
    const stats = fs.statSync(optimizedApk);
    const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`📊 APK Size: ${fileSizeInMB} MB`);
  } else {
    console.error('❌ Release APK not found!');
  }
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
} finally {
  // Restore original package.json
  console.log('🔄 Restoring original package.json...');
  if (fs.existsSync(backupPackage)) {
    fs.copyFileSync(backupPackage, originalPackage);
    fs.unlinkSync(backupPackage);
  }
  
  console.log('✨ Build process completed!');
}