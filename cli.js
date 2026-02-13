#!/usr/bin/env node
const { Calculator } = require('./calculator');

const calc = new Calculator();
const args = process.argv.slice(2);

if (args.length === 0) {
    console.log(`
Usage:
  node cli.js <operation> <arg1> [arg2]

Operations:
  add, subtract, multiply, divide, power, modulo, sqrt, percentage, history
    `);
    process.exit(0);
}

const operation = args[0].toLowerCase();
const params = args.slice(1).map(Number);

try {
    let result;
    switch (operation) {
        case 'add':
            result = calc.add(params[0], params[1]);
            break;
        case 'subtract':
            result = calc.subtract(params[0], params[1]);
            break;
        case 'multiply':
            result = calc.multiply(params[0], params[1]);
            break;
        case 'divide':
            result = calc.divide(params[0], params[1]);
            break;
        case 'power':
            result = calc.power(params[0], params[1]);
            break;
        case 'modulo':
            result = calc.modulo(params[0], params[1]);
            break;
        case 'sqrt':
            result = calc.sqrt(params[0]);
            break;
        case 'percentage':
            result = calc.percentage(params[0], params[1]);
            break;
        case 'history':
            console.log(JSON.stringify(calc.getHistory(), null, 2));
            process.exit(0);
        default:
            console.error(`Unknown operation: ${operation}`);
            process.exit(1);
    }
    console.log(result);
} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
}
