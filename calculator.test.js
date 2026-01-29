// 计算器测试用例
const { Calculator } = require('./calculator');

describe('Calculator', () => {
    let calc;

    beforeEach(() => {
        calc = new Calculator();
    });

    test('应该正确执行加法', () => {
        expect(calc.add(2, 3)).toBe(5);
        expect(calc.add(-1, 1)).toBe(0);
    });

    test('应该正确执行减法', () => {
        expect(calc.subtract(10, 4)).toBe(6);
        expect(calc.subtract(0, 5)).toBe(-5);
    });

    test('应该正确执行乘法', () => {
        expect(calc.multiply(3, 4)).toBe(12);
        expect(calc.multiply(-2, 3)).toBe(-6);
    });

    test('应该正确执行除法', () => {
        expect(calc.divide(20, 4)).toBe(5);
        expect(calc.divide(10, 2)).toBe(5);
    });

    test('除以零应该抛出错误', () => {
        expect(() => calc.divide(10, 0)).toThrow('Cannot divide by zero');
    });

    test('应该记录操作历史', () => {
        calc.add(1, 2);
        calc.subtract(5, 3);
        
        const history = calc.getHistory();
        expect(history.length).toBe(2);
        expect(history[0].result).toBe(3);
        expect(history[1].result).toBe(2);
    });

    test('应该清空历史记录', () => {
        calc.add(1, 2);
        calc.clearHistory();
        expect(calc.getHistory().length).toBe(0);
    });

    // TDD模式：新功能测试用例准备
    describe('扩展功能 - 幂运算与根运算', () => {
        test('应该正确计算幂运算', () => {
            expect(calc.power(2, 3)).toBe(8);
            expect(calc.power(5, 0)).toBe(1);
            expect(calc.power(3, 2)).toBe(9);
        });

        test('应该正确计算平方根', () => {
            expect(calc.sqrt(9)).toBe(3);
            expect(calc.sqrt(16)).toBe(4);
            expect(calc.sqrt(0)).toBe(0);
        });

        test('平方根不支持负数', () => {
            expect(() => calc.sqrt(-1)).toThrow('Cannot calculate square root of negative number');
        });
    });

    describe('扩展功能 - 统计操作', () => {
        test('应该计算平均值', () => {
            expect(calc.average([1, 2, 3, 4, 5])).toBe(3);
            expect(calc.average([10, 20])).toBe(15);
        });

        test('空数组平均值应抛出错误', () => {
            expect(() => calc.average([])).toThrow('Cannot calculate average of empty array');
        });

        test('应该计算最大值', () => {
            expect(calc.max([1, 5, 3, 9, 2])).toBe(9);
        });

        test('应该计算最小值', () => {
            expect(calc.min([1, 5, 3, 9, 2])).toBe(1);
        });
    });

    describe('扩展功能 - 取模与百分比', () => {
        test('应该正确计算取模', () => {
            expect(calc.modulo(10, 3)).toBe(1);
            expect(calc.modulo(17, 5)).toBe(2);
        });

        test('除数不能为零', () => {
            expect(() => calc.modulo(10, 0)).toThrow('Modulo by zero is not allowed');
        });

        test('应该正确计算百分比', () => {
            expect(calc.percentage(50, 200)).toBe(25);
            expect(calc.percentage(30, 100)).toBe(30);
        });
    });
});
