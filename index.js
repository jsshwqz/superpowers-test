// 测试主入口
const { Calculator, runTests } = require('./calculator');

console.log('Superpowers测试程序运行中...\n');

const success = runTests();

if (success) {
    console.log('\n✅ Superpowers安装验证成功！');
    console.log('测试程序功能正常，Superpowers框架已正确加载。');
} else {
    console.log('\n❌ 测试失败');
    process.exit(1);
}
