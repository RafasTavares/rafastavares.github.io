---
title: "Untracked files from git"
description: "Comandos básicos para remover arquivos do versionamento do git sem apagá-los do disco."
pubDate: 2015-10-26T19:26:00
lang: pt
translationKey: untracked-files-from-git
tags: ["estudos", "git"]
---

Comandos básicos para "desversionar" arquivos do git.

```bash
echo "FILE_NAME" >> .gitignore
git rm --cached FILE_NAME
git add -u
git commit -m "removing files from version control"

# Sincronize com o servidor git: puxe e empurre para registrar sua mudança local
git pull origin BRANCH
git push origin BRANCH
```
