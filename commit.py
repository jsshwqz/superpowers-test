import subprocess
import os

def run_command(cmd):
    print(f"Executing: {cmd}")
    result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"Error: {result.stderr}")
    else:
        print(result.stdout)
    return result.returncode

project_dir = "C:/superpowers-test"
os.chdir(project_dir)

run_command('git config --global --add safe.directory "C:/superpowers-test"')
run_command('git init')
run_command('git add .')
run_command('git commit -m "feat: add CLI interface and update oh-my-opencode configuration"')

print("Git setup and commit complete.")
