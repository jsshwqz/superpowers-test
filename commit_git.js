const { execSync } = require('child_process');
const os = require('os');

function run(cmd) {
    console.log(`Executing: ${cmd}`);
    try {
        const out = execSync(cmd, { stdio: 'inherit', cwd: 'C:/superpowers-test' });
    } catch (e) {
        console.error(`Error executing ${cmd}: ${e.message}`);
    }
}

run('git config --global --add safe.directory "C:/superpowers-test"');
run('git init');
run('git add .');
run('git commit -m "feat: add CLI interface and update oh-my-opencode configuration"');

console.log("Git operations finished.");
