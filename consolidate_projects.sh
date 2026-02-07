#!/bin/bash

# Configuration
SOURCE_ROOT="/Users/kannokouki/Library/CloudStorage/GoogleDrive-kouki19014@gmail.com/マイドライブ"
TARGET_DIR="/Users/kannokouki/.gemini/antigravity/scratch/portfolio_archive"

# Ensure target directory exists
mkdir -p "$TARGET_DIR"

echo "Searching for 'data-dl.fig' in $SOURCE_ROOT..."

# Find all data-dl.fig files (max depth 4 to avoid deep recursion)
find "$SOURCE_ROOT" -name "data-dl.fig" -maxdepth 4 -print0 | while IFS= read -r -d '' fig_file; do
    project_dir=$(dirname "$fig_file")
    project_name=$(basename "$project_dir")
    
    echo "--------------------------------------------------"
    echo "Processing project: $project_name"
    echo "  Location: $project_dir"

    # Search for a 'source' directory or a directory containing 'index.html'
    # Strategy 1: Look for 'source' directory directly inside
    source_candidate=$(find "$project_dir" -type d -name "source" -maxdepth 3 | head -n 1)

    if [ -z "$source_candidate" ]; then
        # Strategy 2: Look for 'index.html' and use its parent directory
        index_candidate=$(find "$project_dir" -name "index.html" -maxdepth 3 | head -n 1)
        if [ -n "$index_candidate" ]; then
            source_candidate=$(dirname "$index_candidate")
        fi
    fi

    if [ -n "$source_candidate" ]; then
        echo "  Found source directory: $source_candidate"
        target_path="$TARGET_DIR/$project_name"
        
        if [ -d "$target_path" ]; then
            echo "  Target directory already exists: $target_path (Skipping)"
        else
            echo "  Copying to: $target_path"
            cp -r "$source_candidate" "$target_path"
        fi
    else
        echo "  WARNING: No source directory or index.html found for $project_name"
    fi
done

echo "--------------------------------------------------"
echo "Consolidation complete."
ls -F "$TARGET_DIR"
