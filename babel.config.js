module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins:[
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@domain':'./src/domain',
          '@data':'./src/data',
          '@core':'./src/core',
          '@infrastructure':'./src/infrastructure',
          '@presentation':'./src/presentation',
          '@di':'./src/di',
        }
      }
      ]
  ]
};
