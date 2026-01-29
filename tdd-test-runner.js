// TDD测试运行器 - RED阶段验证
const { Calculator } = require('./calculator');

let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✓ ${name}`);
        passed++;
    } catch (e) {
        console.log(`✗ ${name}`);
        console.log(`  Error: ${e.message}`);
        failed++;
    }
}

function expect(actual) {
    return {
        toBe: (expected) => {
            if (actual !== expected) {
                throw new Error(`Expected ${expected} but got ${actual}`);
            }
        },
        toThrow: (msg) => {
            let threw = false;
            try {
                actual();
            } catch (e) {
                threw = true;
                if (msg && !e.message.includes(msg)) {
                    throw new Error(`Expected error containing "${msg}" but got "${e.message}"`);
                }
            }
            if (!threw) throw new Error(`Expected function to throw but it didn't`);
        }
    };
}

console.log('=== TDD红色阶段 - 验证新功能测试失败 ===\n');

const calc = new Calculator();

console.log('--- 现有功能测试 (应该通过) ---');
test('加法: 2 + 3 = 5', () => expect(calc.add(2, 3)).toBe(5));
test('减法: 10 - 4 = 6', () => expect(calc.subtract(10, 4)).toBe(6));
test('乘法: 3 * 4 = 12', () => expect(calc.multiply(3, 4)).toBe(12));
test('除法: 20 / 4 = 5', () => expect(calc.divide(20, 4)).toBe(5));

console.log('\n--- 新功能测试 (应该失败 - RED阶段) ---');

console.log('\n[幂运算]');
test('power(2, 3) = 8', () => expect(calc.power(2, 3)).toBe(8));
test('power(5, 0) = 1', () => expect(calc.power(5, 0)).toBe(1));

console.log('\n[平方根]');
test('sqrt(9) = 3', () => expect(calc.sqrt(9)).toBe(3));
test('sqrt(-1)应该抛出错误', () => expect(() => calc.sqrt(-1)).toThrow());

console.log('\n[统计功能]');
test('average([1,2,3,4,5]) = 3', () => expect(calc.average([1,2,3,4,5])).toBe(3));
test('max([1,5,3,9,2]) = 9', () => expect(calc.max([1,5,3,9,2])).toBe(9));

console.log('\n[取模与百分比]');
test('modulo(10, 3) = 1', () => expect(calc.modulo(10, 3)).toBe(1));
test('percentage(50, 200) = 25', () => expect(calc.percentage(50, 200)).toBe(25));

console.log('\n=== 结果统计 ===');
console.log(`通过: ${passed}`);
console.log(`失败: ${failed}`);

if (failed > 0) {
    console.log('\n✅ TDD红色阶段成功 - 测试按预期失败');
    console.log('现在可以开始实现功能使测试变绿...');
} else {
    console.log('\n⚠️  所有测试通过，请检查是否正确');
}
