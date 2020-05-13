const path = require("path"),
    HtmlWebpackPlugin = require("html-webpack-plugin"),
    MiniCssExtractPlugin = require("mini-css-extract-plugin");
module.exports = {
    context: path.resolve(__dirname, "src"),

    entry: {
        app: ["babel-polyfill", "./index.tsx"],
        //vendor: ["react","react-dom"]
    },
    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "public"),
    },
    devServer: {
        hot: true,
        contentBase: "./",
        historyApiFallback: true,
    },
    module: {
        rules: [{
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.scss$/,
                use: [{
                        loader: MiniCssExtractPlugin.loader,
                        options: {
                            publicPath: "public/",
                            hmr: process.env.NODE_ENV === "development",
                        },
                    },
                    {
                        loader: "css-loader",
                        options: {
                            modules: true,
                            modules: {
                                localIdentName: "[name]_[local]_[hash:base64:5]",
                            },
                            importLoaders: 2,
                        },
                    },
                    "postcss-loader",
                    "sass-loader",
                ],
            },
            {
                test: /(?<!\.d)\.(ts|tsx)?$/,
                exclude: /node_modules/,
                use: ["babel-loader", "ts-loader"],
                exclude: /node_modules|\.d\.ts$/,
            },
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: ["babel-loader"],
            },
            {
                test: /\.(jpeg|ttf)$/,
                exclude: /node_modules/,
                use: "file-loader",
            },
        ],
    },
    resolve: {
        extensions: [".tsx", ".ts", ".js", ".jsx"],
        modules: [
            "node_modules",
            path.resolve('./src'),
        ]
    },
    plugins: [
        new HtmlWebpackPlugin(),
        new MiniCssExtractPlugin({
            filename: "[name].[contenthash].css",
            chunkFilename: "[id].[contenthash].css",
        }),
    ],
};