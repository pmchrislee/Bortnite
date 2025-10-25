#!/bin/bash

# Stitch Game UI Demo - Deployment Script
# This script helps deploy the demo to GitHub Pages

echo "🎮 Stitch Game UI Demo - Deployment Script"
echo "=========================================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    echo "   Download from: https://git-scm.com"
    exit 1
fi

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
fi

# Add all files
echo "📁 Adding files to Git..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "ℹ️  No changes to commit"
else
    echo "💾 Committing changes..."
    git commit -m "Update Stitch Game UI Demo"
    echo "✅ Changes committed"
fi

# Check if remote origin exists
if git remote get-url origin &> /dev/null; then
    echo "🚀 Pushing to GitHub..."
    git push origin main
    echo "✅ Pushed to GitHub successfully!"
    echo ""
    echo "🌐 Your demo should be available at:"
    echo "   https://$(git remote get-url origin | sed 's/.*github.com[:/]\([^/]*\)\/\([^.]*\).*/\1.github.io\/\2/')"
else
    echo "⚠️  No remote origin found. Please add your GitHub repository:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/stitch-game-ui-demo.git"
    echo ""
    echo "📋 Manual steps:"
    echo "   1. Create repository on GitHub"
    echo "   2. Add remote: git remote add origin https://github.com/YOUR_USERNAME/stitch-game-ui-demo.git"
    echo "   3. Push: git push -u origin main"
    echo "   4. Enable GitHub Pages in repository settings"
fi

echo ""
echo "🎉 Deployment process complete!"
echo "📖 For detailed instructions, see DEPLOYMENT.md"
