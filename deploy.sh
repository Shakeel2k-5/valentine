#!/bin/bash

# Deployment script for GitHub Pages
# This script helps you deploy the "To My Future Wife" website to GitHub Pages

echo "🚀 GitHub Pages Deployment Script"
echo "=================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git repository already initialized"
fi

# Check if .gitignore exists
if [ ! -f .gitignore ]; then
    echo "⚠️  Warning: .gitignore not found"
else
    echo "✅ .gitignore found"
fi

# Add all files
echo ""
echo "📝 Adding files to git..."
git add .

# Commit changes
echo ""
echo "💾 Committing changes..."
read -p "Enter commit message (or press Enter for default): " commit_message
if [ -z "$commit_message" ]; then
    commit_message="Update: To My Future Wife website"
fi
git commit -m "$commit_message"

# Check if remote exists
if git remote | grep -q "origin"; then
    echo "✅ Remote 'origin' already exists"
    echo ""
    echo "🔄 Pushing to GitHub..."
    git push origin main
else
    echo ""
    echo "⚠️  No remote repository configured"
    echo ""
    echo "Please follow these steps:"
    echo "1. Create a new repository on GitHub"
    echo "2. Copy the repository URL"
    echo "3. Run: git remote add origin YOUR-REPO-URL"
    echo "4. Run: git branch -M main"
    echo "5. Run: git push -u origin main"
    echo ""
    echo "Then go to your repository Settings > Pages and enable GitHub Pages"
fi

echo ""
echo "✨ Done!"
