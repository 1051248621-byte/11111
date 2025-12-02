const fs = require('fs');
const path = require('path');

console.log('=== 检查Netlify项目结构 ===\n');

// 检查必需文件
const requiredFiles = [
    'index.html',
    'netlify.toml',
    '404.html',
    'styles/main.css',
    'scripts/main.js'
];

console.log('1. 检查必需文件:');
requiredFiles.forEach(file => {
    const exists = fs.existsSync(file);
    console.log(`   ${exists ? '✓' : '✗'} ${file} ${exists ? '' : '(缺失!)'}`);
});

// 检查课件目录
console.log('\n2. 检查课件目录:');
const coursesDir = './courses';
if (fs.existsSync(coursesDir)) {
    const courses = fs.readdirSync(coursesDir).filter(f => f.endsWith('.html'));
    console.log(`   ✓ 找到 ${courses.length} 个课件:`);
    courses.forEach(course => {
        console.log(`      • ${course}`);
    });
} else {
    console.log('   ✗ courses 目录不存在!');
}

// 检查路径问题
console.log('\n3. 检查路径引用:');
const indexHtml = fs.readFileSync('index.html', 'utf8');
const cssRef = indexHtml.includes('href="./styles/main.css"');
const jsRef = indexHtml.includes('src="./scripts/main.js"');

console.log(`   ${cssRef ? '✓' : '✗'} CSS引用正确`);
console.log(`   ${jsRef ? '✓' : '✗'} JavaScript引用正确`);

// 检查Netlify配置
console.log('\n4. 检查Netlify配置:');
if (fs.existsSync('netlify.toml')) {
    const netlifyConfig = fs.readFileSync('netlify.toml', 'utf8');
    const hasRedirects = netlifyConfig.includes('[[redirects]]');
    console.log(`   ${hasRedirects ? '✓' : '✗'} Netlify重定向配置`);
} else {
    console.log('   ✗ netlify.toml 文件缺失!');
}

console.log('\n=== 检查完成 ===');