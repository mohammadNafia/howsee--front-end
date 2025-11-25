#!/bin/bash

# Script to initialize Git repository and push to GitHub
# Repository: https://github.com/mohammadNafia/Ai-agent-call-center-
# Branch: front end

set -e  # Exit on error

echo "Initializing Git repository..."

# Initialize Git repository (if not already initialized)
if [ ! -d ".git" ]; then
    git init
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already exists"
fi

# Add remote (update if exists)
if git remote get-url origin > /dev/null 2>&1; then
    git remote set-url origin https://github.com/mohammadNafia/Ai-agent-call-center-.git
    echo "✓ Remote 'origin' updated"
else
    git remote add origin https://github.com/mohammadNafia/Ai-agent-call-center-.git
    echo "✓ Remote 'origin' added"
fi

# Add all files
echo "Adding all files..."
git add .
echo "✓ All files added"

# Commit with message
echo "Committing changes..."
git commit -m "Initial commit" || {
    echo "⚠ No changes to commit (repository might already be up to date)"
}

# Create and checkout branch 'front end' if it doesn't exist
echo "Setting up branch 'front end'..."
if git show-ref --verify --quiet refs/heads/"front end"; then
    echo "✓ Branch 'front end' already exists"
    git checkout "front end"
else
    git checkout -b "front end"
    echo "✓ Branch 'front end' created and checked out"
fi

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin "front end" || {
    echo "⚠ Push failed. You may need to:"
    echo "  1. Set up authentication (SSH key or personal access token)"
    echo "  2. Or run: git push -u origin 'front end' manually"
    exit 1
}

echo ""
echo "✓ Successfully pushed to https://github.com/mohammadNafia/Ai-agent-call-center-"
echo "✓ Branch: front end"
echo ""
echo "Done!"

