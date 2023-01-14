module.exports = {
  plugins: [
    require('css-declaration-sorter')({ order: 'smacss' }),
    require('autoprefixer')({ grid: true }),
    require('cssnano')({
      preset: 'default',
      autoprefixer: false,
    }),
  ],
};
