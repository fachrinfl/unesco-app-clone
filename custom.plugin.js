const { withGradleProperties } = require("expo/config-plugins");

function setGradlePropertiesValue(config, key, value) {
  return withGradleProperties(config, (exportedConfig) => {
    const keyIdx = exportedConfig.modResults.findIndex(
      (item) => item.type === "property" && item.key === key
    );
    if (keyIdx >= 0) {
      exportedConfig.modResults.splice(keyIdx, 1, {
        type: "property",
        key,
        value,
      });
    } else {
      exportedConfig.modResults.push({
        type: "property",
        key,
        value,
      });
    }

    return exportedConfig;
  });
}

module.exports = function withCustomPlugin(config) {
  config = setGradlePropertiesValue(
    config,
    "org.gradle.jvmargs",
    "-Xmx16384m -XX:MaxMetaspaceSize=4096m -XX:+UseG1GC -XX:MaxGCPauseMillis=200 -XX:+UseStringDeduplication"
  );

  // Ensure ProGuard generates mapping.txt
  config = setGradlePropertiesValue(
    config,
    "android.enableProguardInReleaseBuilds",
    "true"
  );

  // Additional ProGuard settings
  config = setGradlePropertiesValue(
    config,
    "android.enableShrinkResourcesInReleaseBuilds",
    "false"
  );

  return config;
};
