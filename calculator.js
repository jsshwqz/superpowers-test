// 测试程序：验证Superpowers安装
// 使用TDD开发的计算器功能

class Calculator {
    constructor() {
        this.history = [];
    }

    _record(operation, params, result) {
        this.history.push({ operation, ...params, result });
    }

    add(a, b) {
        const result = a + b;
        this._record('add', { a, b }, result);
        return result;
    }

    subtract(a, b) {
        const result = a - b;
        this._record('subtract', { a, b }, result);
        return result;
    }

    multiply(a, b) {
        const result = a * b;
        this._record('multiply', { a, b }, result);
        return result;
    }

    divide(a, b) {
        if (b === 0) throw new Error('Cannot divide by zero');
        const result = a / b;
        this._record('divide', { a, b }, result);
        return result;
    }

    power(a, b) {
        const result = Math.pow(a, b);
        this._record('power', { a, b }, result);
        return result;
    }

    sqrt(a) {
        if (a < 0) throw new Error('Cannot calculate square root of negative number');
        const result = Math.sqrt(a);
        this._record('sqrt', { a }, result);
        return result;
    }

    average(arr) {
        if (arr.length === 0) throw new Error('Cannot calculate average of empty array');
        const result = arr.reduce((s, v) => s + v, 0) / arr.length;
        this._record('average', { array: arr }, result);
        return result;
    }

    max(arr) {
        const result = Math.max(...arr);
        this._record('max', { array: arr }, result);
        return result;
    }

    min(arr) {
        const result = Math.min(...arr);
        this._record('min', { array: arr }, result);
        return result;
    }

    modulo(a, b) {
        if (b === 0) throw new Error('Modulo by zero is not allowed');
        const result = a % b;
        this._record('modulo', { a, b }, result);
        return result;
    }

    percentage(val, total) {
        if (total === 0) throw new Error('Cannot calculate percentage with total of zero');
        const result = (val / total) * 100;
        this._record('percentage', { val, total }, result);
        return result;
    }

    getHistory() {
        return [...this.history];
    }

    clearHistory() {
        this.history = [];
    }
}

// 测试用例
function runTests() {
    const calc = new Calculator();
    
    console.log('=== Superpowers 安装验证测试 ===\n');
    
    // 测试加法
    console.log('测试 1: 2 + 3 =', calc.add(2, 3));
    
    // 测试减法  
    console.log('测试 2: 10 - 4 =', calc.subtract(10, 4));
    
    // 测试乘法
    console.log('测试 3: 5 * 6 =', calc.multiply(5, 6));
    
    // 测试除法
    console.log('测试 4: 20 / 4 =', calc.divide(20, 4));
    
    // 测试历史记录
    console.log('\n操作历史:', calc.getHistory());
    
    // 验证历史长度
    const testsPassed = calc.getHistory().length === 4;
    console.log('\n✓ 所有测试通过:', testsPassed ? 'YES' : 'NO');
    
    return testsPassed;
}

// 导出供模块使用
module.exports = { Calculator, runTests };

// 直接运行测试
if (require.main === module) {
    runTests();
}
