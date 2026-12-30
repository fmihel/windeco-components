const path = require('path');

module.exports = {
    env: {
        browser: true,
        commonjs: true,
        es6: true,
    },
    // "extends": "eslint:recommended",
    extends: 'airbnb/base',
    parser: '@babel/eslint-parser',
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        ecmaVersion: 2018,
        sourceType: 'module',
        babelOptions: {
            configFile: './.babelrc', // или абсолютный путь, если относительный не сработает
        },
    },
    plugins: [
        'react',
        'import',
    ],
    settings: {
        'import/resolver': {
            webpack: {
                config: path.resolve('webpack.config.js'),
            },
        },
    },
    globals: {
        $: true,
        CSS_ROOT_PATH: true,
        CSS_HASH: true,
        CSS_LAZY_LOAD_ENABLE: true,
        WEBPACK_MODE: true,
        ROOT_PATH: true,
        PHP_SERVER_URL: true,
        WEB_VERSION: true,
        GIT_BRANCH: true,
        GIT_COMMIT: true,
        APK_VERSION: true,
        ICON_EMPTY: true,
        NOCACHE: true,
    },
    rules: {
        'no-console': 'off',
        'no-bitwise': 'off',
        'react/jsx-uses-react': 'error',
        'react/jsx-uses-vars': 'error',
        'no-useless-constructor': 'off',
        'no-unused-vars': 'warn',
        'class-methods-use-this': 'off',
        'no-plusplus': 'off',
        'max-classes-per-file': 'off',
        'import/prefer-default-export': 'off',
        'import/extensions': 'off',
        'import/no-unresolved': 'off',
        'no-underscore-dangle': 'off',
        'max-len': 'off',
        'import/no-default-export': 'error',
        camelcase: 'off',
        indent: [
            'error',
            4,
        ],
        'linebreak-style': 'off',
        quotes: [
            'error',
            'single',
        ],
        semi: [
            'error',
            'always',
        ],
    },
};
