---
title: "Untracked files from git"
description: "Basic commands to stop tracking files in git without deleting them from disk."
pubDate: 2015-10-26T19:26:00
lang: en
translationKey: untracked-files-from-git
tags: ["studies", "git"]
---

Basic commands to stop version-controlling files in git.

```bash
echo "FILE_NAME" >> .gitignore
git rm --cached FILE_NAME
git add -u
git commit -m "removing files from version control"

# Sync with the git server: pull and push to record your local change
git pull origin BRANCH
git push origin BRANCH
```
