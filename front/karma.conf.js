// Karma: o padrão é ChromeHeadlessCI (sem janela e sem sandbox do Chrome; o container da esteira já é o sandbox e o CHROME_BIN dele aponta para o Chromium da imagem).
// Para depurar com janela: `ng test --browsers=Chrome`.
module.exports = function (config) {
  // Os specs leem arquivos da raiz (package.json, vercel.json) como texto via raw-loader. O webpack 4 trata .json como módulo JSON
  // e rejeitaria a saída do loader; aqui o .json passa a ser um módulo JS comum, só no teste.
  const build = config.buildWebpack;
  if (build && build.webpackConfig && build.webpackConfig.module && build.webpackConfig.module.rules) {
    build.webpackConfig.module.rules.push({ test: /\.json$/, type: 'javascript/auto' });
  }
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma'),
    ],
    // Sem iframe: no Chrome headless o iframe do Karma não recebe o foco do navegador, `:focus-visible` nunca casa
    // e todo teste de contorno de foco falha mesmo com o CSS certo.
    client: { clearContext: false, useIframe: false },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/wl-moveis-sob-medida-front'),
      subdir: '.',
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
    },
    reporters: ['progress', 'kjhtml'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['ChromeHeadlessCI'],
    customLaunchers: {
      ChromeHeadlessCI: { base: 'ChromeHeadless', flags: ['--no-sandbox', '--disable-dev-shm-usage'] },
    },
    singleRun: false,
    restartOnFileChange: true,
  });
};
