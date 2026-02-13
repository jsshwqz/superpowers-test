const { execSync } = require('child_process');
const path = require('path');

const cliPath = path.join(__dirname, 'cli.js');

function runCLI(args) {
    try {
        const output = execSync(`node "${cliPath}" ${args}`, { encoding: 'utf8' });
        return { output: output.trim(), status: 0 };
    } catch (error) {
        return { output: (error.stderr || error.stdout || '').trim(), status: error.status };
    }
}

console.log('=== CLI 验证测试 ===\n');

let passed = 0;
let total = 0;

function assert(name, args, expectedOutput, expectedStatus = 0) {
    total++;
    const result = runCLI(args);
    if (result.output.includes(expectedOutput) && result.status === expectedStatus) {
        console.log(`✓ ${name}`);
        passed++;
    } else {
        console.log(`✗ ${name}`);
        console.log(`  Expected: "${expectedOutput}" (status: ${expectedStatus})`);
        console.log(`  Actual:   "${result.output}" (status: ${result.status})`);
    }
}

// 功能测试
assert('加法测试', 'add 5 7', '12');
assert('减法测试', 'subtract 20 8', '12');
assert('乘法测试', 'multiply 3 4', '12');
assert('除法测试', 'divide 36 3', '12');
assert('幂运算测试', 'power 2 3', '8');
assert('取模测试', 'modulo 10 3', '1');
assert('平方根测试', 'sqrt 16', '4');
assert('百分比测试', 'percentage 20 100', '20');

// 错误处理测试
assert('未知操作测试', 'unknown 1 2', 'Unknown operation', 1);
assert('除零错误测试', 'divide 10 0', 'Cannot divide by zero', 1);
assert('负数平方根测试', 'sqrt -1', 'Cannot calculate square root of negative number', 1);

console.log(`\n测试结果: ${passed}/${total} 通过`);

if (passed === total) {
    console.log('\n✅ CLI 验证成功！');
    process.exit(0);
} else {
    console.log('\n❌ CLI 验证失败');
    process.exit(1);
}
