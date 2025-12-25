const esbuild = require('esbuild');

const isWatch = process.argv.includes('--watch');

const buildOptions = {
    entryPoints: ['src/index.js'],
    outfile: 'dist/ai-search.js',
    bundle: true,
    minify: true,
    sourcemap: true,
    target: ['es2020'],
    format: 'iife', // Immediately Invoked Function Expression for browser
    globalName: 'AISearchWidgetBundle',
};

if (isWatch) {
    esbuild.context(buildOptions).then(ctx => {
        console.log('Watching for changes...');
        ctx.watch();
    }).catch(() => process.exit(1));
} else {
    esbuild.build(buildOptions).then(() => {
        console.log('Build complete');
    }).catch(() => process.exit(1));
}
