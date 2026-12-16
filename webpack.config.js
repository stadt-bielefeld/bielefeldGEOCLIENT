const path = require('path');
const webpack = require('webpack');
const CopyPlugin = require("copy-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { WebpackManifestPlugin } = require("webpack-manifest-plugin");
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const { randomBytes } = require('crypto');

const salt = randomBytes(8).toString('hex');

module.exports = (env, argv) => ({
    devtool: argv.mode === 'production' ? false : 'eval-source-map',
    entry: {
        app: {
            import: './munimap/frontend/js/app.js',
            dependOn: 'vendor',
        },
        transport: {
            import: './munimap/frontend/js/munimap_transport/app.js',
            dependOn: 'vendor'
        },
        admin: {
            import: './munimap/frontend/js/admin/admin.js',
            dependOn: 'vendor'
        },
        static_app: {
            import: './munimap/frontend/js/static-app.js',
            dependOn: 'vendor'
        },
        vendor: ['angular', 'jquery', 'angular-ui-bootstrap'],
        appStyle: {
            import: './munimap/frontend/sass/appStyle.sass'
        }
    },
    output: {
        filename: 'js/[name].[contenthash].bundle.js',
        path: path.resolve(__dirname, './munimap/static'),
        chunkFilename: 'js/[name].[contenthash].bundle.js',
        publicPath: '/',
    },
    resolve: {
      alias: {
        'ol': path.resolve('./node_modules/ol'),
        'ol-ext': path.resolve('./node_modules/ol-ext'),
        'bootstrap': path.resolve('./node_modules/bootstrap'),
        'angular-ui-bootstrap': path.resolve('./node_modules/angular-ui-bootstrap'),
        'jquery': path.resolve('./node_modules/jquery/src/jquery'),
        'sortablejs': path.resolve('./node_modules/anol/node_modules/sortablejs/Sortable.js')
      }
    },
    module: {
        rules: [
            // Small workaround for ace-builds to work.
            // For some reason, the worker-javascript.js will be requested by ace under
            // js/ace-builds/worker-javascript.js
            // whereas the worker-yaml will be requested by ace under
            // js/worker-yaml.js.
            // So we handle the two files separately here and put them under different
            // locations respectively.
            {
                test: /ace-builds.*worker-yaml\.js$/,
                type: 'asset/resource',
                generator: {
                 filename: 'js/[name].js'
               }
            },
            {
                test: /ace-builds.*worker-javascript\.js$/,
                type: 'asset/resource',
                generator: {
                 filename: 'js/ace-builds/[name].js'
               }
            },
            {
                test: /\.html$/,
                use: ['html-loader']
            },
            {
                test: /\.js$/,
                exclude: /ace-builds.*worker-.*\.js$/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/env'],
                        plugins: ['angularjs-annotate']
                    }
                }
            },
            {
                test: /\.s[ac]ss$/i,
                use: [
                    // Extract CSS into own files
                    MiniCssExtractPlugin.loader,
                    // Translates CSS into CommonJS
                    {
                        loader: "css-loader",
                        options: {
                            url: false
                        }
                    },
                    {
                        loader: 'resolve-url-loader'
                    },
                    // Compiles Sass to CSS
                    {
                        loader: 'sass-loader',
                        options: {
                            sourceMap: true // important for resolve-url-loader
                        }
                    },
                ],
            }
        ]
    },
    optimization: {
        // '...' keeps the default JS minimizer (Terser); CSS is only minified in production
        minimizer: ['...', new CssMinimizerPlugin()],
        splitChunks: {
            cacheGroups: {
                defaultVendors: {
                    chunks: 'initial',
                    name: 'vendor',
                    test: 'vendor',
                    enforce: true
                }
            }
        },
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: 'css/[name].[contenthash].css'
        }),
        new webpack.ProvidePlugin({
          'window.jQuery': 'jquery',
          $: 'jquery',
          jQuery: 'jquery',
        }),
        new CopyPlugin({
            patterns: [
                {
                  from: "./munimap/frontend/css",
                  to: path.resolve(__dirname, './munimap/static/css/[path][name].[contenthash][ext]'),
                  globOptions: {
                    // variables.css will be processed separately
                    ignore: ['**/variables.css']
                  }
                },
                // Create new salt for variables.css in every build process, in order
                // to prevent caching for variables.css overwrite mechanism
                { from: "./munimap/frontend/css/variables.css", to: path.resolve(__dirname, `./munimap/static/css/[path][name].${salt}[ext]`) },
                { from: "./munimap/frontend/img", to: path.resolve(__dirname, './munimap/static/img') },
                { from: "./munimap/frontend/fonts", to: path.resolve(__dirname, './munimap/static/fonts') },
                { from: "./munimap/frontend/translations", to: path.resolve(__dirname, './munimap/static/translations/[path][name].[contenthash][ext]') }
            ],
        }),
        new WebpackManifestPlugin({
            publicPath: ''
        }),
        new CleanWebpackPlugin({
            cleanOnceBeforeBuildPatterns: [
                '**/*',
                '!\.gitkeep'
            ],
        })
    ]
});
