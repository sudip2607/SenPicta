#!/bin/bash
# Photo Organization Script - Automatically organize photos from iCloud
# Usage: ./scripts/organize-photos.sh /path/to/icloud/photos

SOURCE_DIR="${1:-.}"
DEST_DIR="$(pwd)/photos"

echo "🎬 Photo Organization Script"
echo "=============================="
echo "Source: $SOURCE_DIR"
echo "Destination: $DEST_DIR"
echo ""

# Create destination directory structure
mkdir -p "$DEST_DIR"/landscape
mkdir -p "$DEST_DIR"/portrait
mkdir -p "$DEST_DIR"/macro
mkdir -p "$DEST_DIR"/nightscape
mkdir -p "$DEST_DIR"/street
mkdir -p "$DEST_DIR"/other

echo "✅ Created folder structure"
echo ""

# Function to organize photos
counter=0

echo "🔍 Finding and organizing photos..."
echo ""

find "$SOURCE_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.webp" \) | while read -r file; do
    filename=$(basename "$file")
    
    # Determine category based on filename
    if [[ "$filename" =~ landscape|wide|wideangle ]]; then
        category="landscape"
    elif [[ "$filename" =~ portrait|vertical ]]; then
        category="portrait"
    elif [[ "$filename" =~ macro|close ]]; then
        category="macro"
    elif [[ "$filename" =~ night|nightscape|dark ]]; then
        category="nightscape"
    elif [[ "$filename" =~ street|urban|city ]]; then
        category="street"
    else
        category="other"
    fi
    
    # Copy file
    cp "$file" "$DEST_DIR/$category/$filename" 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "📸 $filename → $category"
    fi
done

echo ""
echo "✅ Organization complete!"
echo ""
echo "📊 Final results:"
for category in landscape portrait macro nightscape street other; do
    count=$(ls "$DEST_DIR/$category" 2>/dev/null | wc -l)
    if [ $count -gt 0 ]; then
        echo "  📁 $category: $count photos"
    fi
done

echo ""
echo "✨ Done! Check: $DEST_DIR"
