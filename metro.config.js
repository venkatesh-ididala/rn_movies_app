const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Ensure Metro handles TypeScript files (.ts, .tsx)
config.resolver.sourceExts.push("ts", "tsx");

module.exports = withNativeWind(config, { input: "./app/global.css" });
