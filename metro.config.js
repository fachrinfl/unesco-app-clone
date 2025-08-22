const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Add resolver configuration to fix ES module import issues
config.resolver = {
  ...config.resolver,
  alias: {
    ...config.resolver.alias,
  },
  resolverMainFields: ["react-native", "browser", "main"],
  platforms: ["ios", "android", "native", "web"],
};

module.exports = withNativeWind(config, { input: "./global.css" });
