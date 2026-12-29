const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env, argv) => {
    const isProduction = argv.mode === 'production';

    return {
        // Отладочный проект живёт в ./dev, точка входа рендерит компоненты из ../jsx
        entry: path.resolve(__dirname, 'dev/index.jsx'),

        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: isProduction ? 'bundle.[contenthash].js' : 'bundle.js',
            // важно для роутинга по подпапкам: ассеты от корня
            publicPath: '/',
            clean: true,
        },

        resolve: {
            extensions: ['.js', '.jsx'],
        },

        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    exclude: /node_modules/,
                    use: 'babel-loader',
                },
                {
                    test: /\.s[ac]ss$/i,
                    use: [
                        'style-loader',
                        'css-loader',
                        'sass-loader',
                    ],
                },
            ],
        },

        plugins: [
            new HtmlWebpackPlugin({
                template: path.resolve(__dirname, 'dev/index.html'),
                filename: 'index.html',
            }),
        ],

        devtool: isProduction ? 'source-map' : 'eval-source-map',

        devServer: {
            port: 3000,
            open: true,
            hot: true,
            // поддержка подпапок в URL для SPA роутинга
            historyApiFallback: true,
            static: {
                directory: path.resolve(__dirname, 'dist'),
            },
            client: {
                overlay: true,
            },
        },
    };
};
