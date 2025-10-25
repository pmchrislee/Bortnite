# 🚀 Deployment Guide

This guide will help you deploy the Stitch Game UI Demo to GitHub Pages.

## 📋 Prerequisites

1. **GitHub Account**: Create one at [github.com](https://github.com)
2. **Git Installed**: Download from [git-scm.com](https://git-scm.com)
3. **Command Line Access**: Terminal or Command Prompt

## 🔧 Step-by-Step Deployment

### 1. Install Xcode Command Line Tools (macOS)

If you see the "no developer tools" error, run:
```bash
xcode-select --install
```
Follow the prompts to install the command line tools.

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** button in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `stitch-game-ui-demo`
   - **Description**: `Interactive showcase of Stitch game UI screens`
   - **Visibility**: Public (for GitHub Pages)
   - **Initialize**: Don't check any boxes
5. Click **"Create repository"**

### 3. Initialize Git Repository

Open Terminal and navigate to your project:
```bash
cd /Users/a12345/Downloads/stitch_main_menu
```

Initialize git repository:
```bash
git init
```

Add all files:
```bash
git add .
```

Make first commit:
```bash
git commit -m "Initial commit: Stitch Game UI Demo"
```

### 4. Connect to GitHub

Add your GitHub repository as remote:
```bash
git remote add origin https://github.com/YOUR_USERNAME/stitch-game-ui-demo.git
```

Replace `YOUR_USERNAME` with your actual GitHub username.

Push to GitHub:
```bash
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Scroll down to **"Pages"** section
4. Under **"Source"**, select **"Deploy from a branch"**
5. Select **"main"** branch
6. Select **"/ (root)"** folder
7. Click **"Save"**

### 6. Access Your Live Demo

After a few minutes, your demo will be available at:
```
https://YOUR_USERNAME.github.io/stitch-game-ui-demo/
```

## 🔄 Updating the Demo

When you make changes:

1. **Add changes**:
   ```bash
   git add .
   ```

2. **Commit changes**:
   ```bash
   git commit -m "Update: Add new features"
   ```

3. **Push to GitHub**:
   ```bash
   git push origin main
   ```

GitHub Pages will automatically update your live demo!

## 🛠 Alternative Deployment Methods

### Method 1: GitHub Desktop
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Clone your repository
3. Copy files to the cloned folder
4. Commit and push through the GUI

### Method 2: VS Code
1. Install the [GitHub extension](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github)
2. Open the project in VS Code
3. Use the Source Control panel to commit and push

### Method 3: Direct Upload
1. Go to your GitHub repository
2. Click **"uploading an existing file"**
3. Drag and drop your files
4. Commit the changes

## 🎯 Custom Domain (Optional)

To use a custom domain:

1. **Add CNAME file**:
   ```bash
   echo "yourdomain.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push origin main
   ```

2. **Configure DNS**:
   - Add CNAME record pointing to `YOUR_USERNAME.github.io`
   - Wait for DNS propagation

## 🔍 Troubleshooting

### Common Issues

**"Repository not found"**
- Check your GitHub username and repository name
- Ensure the repository is public

**"Permission denied"**
- Make sure you're logged into GitHub
- Check your SSH keys or use HTTPS

**"Pages not updating"**
- Wait 5-10 minutes for GitHub Pages to rebuild
- Check the Actions tab for build status

**"404 Error"**
- Ensure `demo/index.html` exists
- Check the Pages settings in repository settings

### Getting Help

1. **GitHub Documentation**: [docs.github.com](https://docs.github.com)
2. **GitHub Pages Guide**: [pages.github.com](https://pages.github.com)
3. **GitHub Community**: [github.community](https://github.community)

## 📊 Analytics (Optional)

Add Google Analytics to track usage:

1. **Get tracking code** from [Google Analytics](https://analytics.google.com)
2. **Add to demo/index.html**:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_TRACKING_ID');
   </script>
   ```

## 🎉 Success!

Your Stitch Game UI Demo is now live and accessible to the world! Share the link with others to showcase your work.

**Live Demo URL**: `https://YOUR_USERNAME.github.io/stitch-game-ui-demo/`
