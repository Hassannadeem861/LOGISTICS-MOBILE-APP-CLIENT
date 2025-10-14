module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',              // <-- preset not plugin
    ],
    plugins: [
      'react-native-reanimated/plugin', // agar aap reanimated use karte ho
      // "nativewind/babel"
      // any other needed plugin
    ],
  };
};
