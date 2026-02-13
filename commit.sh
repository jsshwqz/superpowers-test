#!/bin/bash
# Setup git safely and commit all project files
cd "C:/superpowers-test"
git config --global --add safe.directory "C:/superpowers-test"
git init
git add .
git commit -m "feat: add CLI interface and update oh-my-opencode configuration"
echo "Git setup and commit complete."
