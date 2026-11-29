#!/bin/bash

##############################################################################
# 📸 SenPicta Photo Symlink Creator
# 
# PURPOSE: Create symbolic links from your iCloud photo library to the 
#          website's photos folder so you can drag-drop new photos without
#          code changes or rebuilds.
#
# USAGE: bash scripts/create-symlinks.sh
#
##############################################################################

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}        📸 SenPicta Photo Symlink Creator v1.0${NC}              ${BLUE}║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Define source and destination paths
SOURCE_DIR="/Users/sudipsen/Library/Mobile Documents/com~apple~CloudDocs/Macbook Pictures"
DEST_DIR="src/assets/photos"

echo -e "${YELLOW}📋 Configuration:${NC}"
echo -e "  Source:      ${SOURCE_DIR}"
echo -e "  Destination: ${DEST_DIR}"
echo ""

# Check if source directory exists
if [ ! -d "$SOURCE_DIR" ]; then
    echo -e "${RED}❌ ERROR: Source directory not found!${NC}"
    echo -e "   Path: ${SOURCE_DIR}"
    exit 1
fi

echo -e "${GREEN}✅ Source directory found${NC}"
echo -e "   Contains: $(find "$SOURCE_DIR" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.heic' \) | wc -l) photos"
echo ""

# Create destination directory if it doesn't exist
if [ ! -d "$DEST_DIR" ]; then
    echo -e "${YELLOW}📁 Creating destination directory: ${DEST_DIR}${NC}"
    mkdir -p "$DEST_DIR"
    echo -e "${GREEN}✅ Created${NC}"
else
    echo -e "${YELLOW}📁 Destination directory already exists${NC}"
    echo -e "   Current contents: $(ls -1 "$DEST_DIR" 2>/dev/null | wc -l) items"
fi

echo ""
echo -e "${YELLOW}🔗 Creating symlinks...${NC}"

# Counter for tracking
TOTAL=0
SUCCESS=0
FAILED=0

# Create symlinks for all subdirectories from iCloud
for dir in "$SOURCE_DIR"/*; do
    if [ -d "$dir" ]; then
        dirname=$(basename "$dir")
        symlink_path="$DEST_DIR/$dirname"
        
        # Remove existing symlink if it exists
        if [ -L "$symlink_path" ]; then
            rm "$symlink_path"
            echo -e "   ${YELLOW}↻ Replaced${NC} symlink: $dirname"
        elif [ -d "$symlink_path" ]; then
            echo -e "   ${YELLOW}⚠️  Skipped${NC} (directory exists): $dirname"
            ((TOTAL++))
            continue
        fi
        
        # Create new symlink
        ln -s "$dir" "$symlink_path"
        echo -e "   ${GREEN}✅ Created${NC} symlink: $dirname"
        ((TOTAL++))
        ((SUCCESS++))
    fi
done

echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}                      📊 Summary${NC}                              ${BLUE}║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo -e "  Total folders linked: ${GREEN}${SUCCESS}${NC}"
echo -e "  Symlink location:     ${DEST_DIR}/"
echo ""

# Display created symlinks
echo -e "${YELLOW}🎞️  Photo folders now available:${NC}"
ls -1 "$DEST_DIR" | while read folder; do
    photo_count=$(find "$DEST_DIR/$folder" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.heic' \) 2>/dev/null | wc -l)
    if [ "$photo_count" -gt 0 ]; then
        echo -e "  ${GREEN}📁${NC} $folder ($photo_count photos)"
    fi
done

echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}                    ✨ Next Steps${NC}                            ${BLUE}║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}1. Photos are now accessible to your website!${NC}"
echo "   • Start your dev server: npm run dev"
echo "   • Photos will load from: http://localhost:5173/assets/photos/"
echo ""
echo -e "${GREEN}2. To add new photos:${NC}"
echo "   • Add them to your iCloud Macbook Pictures folders"
echo "   • Refresh your browser (Cmd+R)"
echo "   • New photos appear instantly ✨"
echo ""
echo -e "${GREEN}3. No code changes needed!${NC}"
echo "   • No git commits required"
echo "   • No npm rebuilds needed"
echo "   • No deployments needed"
echo "   • 30-second photo updates! ⚡"
echo ""
echo -e "${YELLOW}📝 Important:${NC}"
echo "   • Symlinks are in .gitignore (won't be committed)"
echo "   • Each refresh loads the latest photos"
echo "   • Subdirectories in iCloud become subfolder URLs"
echo ""
echo -e "${GREEN}✅ Symlink setup complete! Enjoy drag-drop photos! 🎉${NC}"
echo ""
