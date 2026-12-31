const path = require('path');

module.exports = {
  mode: 'production',
  entry: './js/dashboard_main.js',
  output: {
    path: path.resolve(__dirname, 'public'),
    filename: 'bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', { loader: 'css-loader', options: { esModule: false } }],
      },
      {
        test: /\.(gif|png|jpe?g|svg)$/i,
        type: 'javascript/auto',
        use: [
          { loader: 'file-loader', options: { esModule: false } },
          { loader: 'image-webpack-loader', options: { mozjpeg: { quality: 40 } } },
        ],
      },
    ],
  },
};