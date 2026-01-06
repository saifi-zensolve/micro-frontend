const HtmlWebpackPlugin = require("html-webpack-plugin")
const { ModuleFederationPlugin } = require("webpack").container

module.exports = {
    entry: "./src/index.js",
    mode: "development",
    devServer: {
        port: 3001,
        historyApiFallback: true
    },
    output: { publicPath: "auto" },
    plugins: [
        new ModuleFederationPlugin({
            name: "nextgenNotifications",
            filename: "remoteEntry.js",
            exposes: {
                "./NotificationsApp": "./src/bootstrap"
            },
            // shared: {
            //     "react": { singleton: true },
            //     "react-dom": { singleton: true }
            // }
            shared: {}
        }),
        new HtmlWebpackPlugin({ template: "./public/index.html" })
    ],
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: "babel-loader"
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"]
            }
        ]
    },
    resolve: {
        extensions: [".js", ".jsx"]
    }
}