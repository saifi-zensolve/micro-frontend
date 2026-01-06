const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");

module.exports = {
    entry: "./src/index.js",
    mode: "development",

    devServer: {
        port: 4000,
    },

    output: {
        publicPath: "auto",
        path: path.resolve(__dirname, "dist"),
    },

    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: "babel-loader",
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
        ],
    },

    resolve: {
        extensions: [".js", ".jsx"],
    },

    plugins: [
        new ModuleFederationPlugin({
            name: "legacyDashboard",

            remotes: {
                nextgenNotifications: "nextgenNotifications@http://localhost:3001/remoteEntry.js",
            },

            // IMPORTANT 🚨
            shared: {},
        }),

        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
    ],
};