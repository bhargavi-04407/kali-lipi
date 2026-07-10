#!/bin/bash

# Exit on any error
set -e

# Load env variables if .env exists
if [ -f .env ]; then
  export $(cat .env | xargs)
fi

# Validate GITHUB_PAT
if [ -z "$GITHUB_PAT" ]; then
  echo "❌ Error: GITHUB_PAT (Personal Access Token) is not set."
  echo "--------------------------------------------------------"
  echo "To resolve this:"
  echo "1. Go to the Settings / Secrets panel in AI Studio."
  echo "2. Add a new secret named GITHUB_PAT with your GitHub Personal Access Token."
  echo "   (Make sure your token has 'repo' scopes so it can push code)."
  echo "3. Run this command again once the secret is saved."
  exit 1
elif [[ "$GITHUB_PAT" == http* ]]; then
  echo "❌ Error: Your GITHUB_PAT is set to a URL ('$GITHUB_PAT') instead of a Personal Access Token!"
  echo "----------------------------------------------------------------------------------------"
  echo "To resolve this:"
  echo "1. Go to the Settings / Secrets panel in AI Studio."
  echo "2. Update the GITHUB_PAT secret to be your actual GitHub Personal Access Token (starts with 'ghp_' or 'github_pat_')."
  echo "3. Run this command again once the secret is saved."
  exit 1
fi

echo "🔍 Fetching GitHub username using your GITHUB_PAT..."
# Get username using node for robust JSON parsing
GITHUB_USERNAME=$(node -e "
  const https = require('https');
  const options = {
    hostname: 'api.github.com',
    port: 443,
    path: '/user',
    method: 'GET',
    headers: {
      'User-Agent': 'AI-Studio-Coding-Agent',
      'Authorization': 'token ' + process.env.GITHUB_PAT
    }
  };
  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      try {
        const json = JSON.parse(data);
        if (json.login) {
          console.log(json.login);
        } else {
          console.error('Error: Could not retrieve username from token. Response was:', data);
          process.exit(1);
        }
      } catch (e) {
        console.error('JSON Parse Error');
        process.exit(1);
      }
    });
  });
  req.on('error', (e) => {
    console.error(e);
    process.exit(1);
  });
  req.end();
")

if [ -z "$GITHUB_USERNAME" ]; then
  echo "❌ Error: Could not determine GitHub username from GITHUB_PAT."
  exit 1
fi

echo "✅ Authenticated as GitHub user: $GITHUB_USERNAME"

# Define target repo details
TARGET_OWNER="bhargavi-04407"
TARGET_REPO="kali-lipi"

echo "🚀 Initializing Git repository locally..."
if [ ! -d .git ]; then
  git init
fi

git config --global user.name "AI Coding Assistant"
git config --global user.email "assistant@aistudio.google"

# Ensure we have a proper .gitignore
if [ ! -f .gitignore ]; then
  cat <<EOT > .gitignore
node_modules/
dist/
.env
.env.local
.DS_Store
EOT
fi

git add .
git commit -m "Full Kali-Lipi code push with PWA support and Indian accent" || echo "No new changes to commit"
git branch -M main

echo "📤 Pushing code to https://github.com/$TARGET_OWNER/$TARGET_REPO ..."
# Remove remote if already exists
git remote remove origin 2>/dev/null || true
# Add remote with credentials embedded safely for the push
git remote add origin "https://${GITHUB_USERNAME}:${GITHUB_PAT}@github.com/${TARGET_OWNER}/${TARGET_REPO}.git"

# Push to main branch
git push -u origin main --force

echo "🎉 Success! Code successfully pushed to https://github.com/${TARGET_OWNER}/${TARGET_REPO} !"
