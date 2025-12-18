# GitHub Setup Instructions

## Step 1: Create the Repository on GitHub

1. Go to [github.com](https://github.com) and sign in as **nsiguer**
2. Click the "+" icon in the top right → "New repository"
3. Repository name: `escape-2025`
4. Description: "Interactive torch game with dark mode detection"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

## Step 2: Push Your Code

### Option A: Using SSH (Recommended if you have SSH keys set up)

```bash
# Change remote to SSH
git remote set-url origin git@github.com:nsiguer/escape-2025.git

# Push to GitHub
git push -u origin main
```

### Option B: Using HTTPS with Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate a new token with `repo` permissions
3. Use the token as password when pushing:

```bash
git push -u origin main
# Username: nsiguer
# Password: [paste your personal access token]
```

### Option C: Using GitHub CLI (if installed)

```bash
gh auth login
gh repo create nsiguer/escape-2025 --public --source=. --remote=origin --push
```

## Step 3: Verify

After pushing, visit: https://github.com/nsiguer/escape-2025

Your code should now be on GitHub!

