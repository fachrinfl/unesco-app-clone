import { ConfigContext, ExpoConfig } from "expo/config";

const APP_NAME = "Unesco App";
const BUNDLE_IDENTIFIER = "com.fachrinfl.unescoapp";
const PACKAGE_NAME = "com.fachrinfl.unescoapp";
const IOS_GOOGLE_SERVICES_FILE =
  "./firebase/production/GoogleService-Info.plist";
const ANDROID_GOOGLE_SERVICES_FILE =
  "./firebase/production/google-services.json";
const UNIVERSAL_LINK = "unesco.fachrinfl.com";
const SCHEME = "unesco-app";
const APP_VERSION = "1.0.0";
const IOS_BUILD_NUMBER = "2";
const APPLE_TEAM_ID = "H69U22D7B5";
const ANDROID_VERSION_CODE = 1;

export default ({ config }: ConfigContext): ExpoConfig => {
  const environment = process.env.EXPO_PUBLIC_APP_VARIANT || "production";
  console.log("Using environment:", environment);

  const {
    bundleIdentifier,
    name,
    packageName,
    iosGoogleServicesFile,
    universalLinks,
    scheme,
  } = getDynamicAppConfig(
    environment as "development" | "preview" | "production"
  );

  return {
    ...config,
    name,
    slug: "unesco-app",
    version: APP_VERSION,
    orientation: "portrait",
    icon: "./assets/app-icons/icon.png",
    scheme,
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./assets/app-icons/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#0177D3",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: bundleIdentifier,
      buildNumber: IOS_BUILD_NUMBER,
      googleServicesFile: iosGoogleServicesFile,
      appleTeamId: APPLE_TEAM_ID,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/app-icons/adaptive-icon.png",
        backgroundColor: "#0177D3",
      },
      edgeToEdgeEnabled: true,
      package: packageName,
      versionCode: ANDROID_VERSION_CODE,
      allowBackup: true,
      softwareKeyboardLayoutMode: "pan",
      backgroundColor: "#FFFFFF",
      intentFilters: [
        {
          action: "VIEW",
          autoVerify: true,
          data: [
            {
              scheme: "https",
              host: universalLinks,
            },
          ],
          category: ["BROWSABLE", "DEFAULT"],
        },
        {
          action: "VIEW",
          data: [
            {
              scheme: scheme,
            },
          ],
          category: ["BROWSABLE", "DEFAULT"],
        },
      ],
      googleServicesFile: ANDROID_GOOGLE_SERVICES_FILE,
    },
    web: {
      bundler: "metro",
    },
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: "fb0eb9c7-860d-488a-b125-3277e2d84058",
      },
    },
    plugins: [
      "./custom.plugin",
      [
        "expo-splash-screen",
        {
          backgroundColor: "#0177D3",
          image: "./assets/app-icons/splash-icon.png",
          imageWidth: 200,
          imageResizeMode: "contain",
        },
      ],
      "expo-font",
      "expo-router",
      [
        "@react-native-firebase/app",
        {
          android_package_name: packageName,
        },
      ],
      [
        "expo-build-properties",
        {
          ios: {
            deploymentTarget: "15.1",
            useFrameworks: "static",
          },
          android: {
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            minSdkVersion: 24,
            enableProguardInReleaseBuilds: true,
          },
        },
      ],
    ],
  };
};

export const getDynamicAppConfig = (
  environment: "development" | "preview" | "production"
) => {
  if (environment === "development") {
    return {
      name: `${APP_NAME} (Dev)`,
      bundleIdentifier: `${BUNDLE_IDENTIFIER}.development`,
      packageName: `${PACKAGE_NAME}.development`,
      iosGoogleServicesFile: "./firebase/development/GoogleService-Info.plist",
      universalLinks: "unesco-dev.fachrinfl.com",
      scheme: `${SCHEME}-dev`,
    };
  }

  if (environment === "preview") {
    return {
      name: `${APP_NAME} (Prev)`,
      bundleIdentifier: `${BUNDLE_IDENTIFIER}.preview`,
      packageName: `${PACKAGE_NAME}.preview`,
      iosGoogleServicesFile: "./firebase/preview/GoogleService-Info.plist",
      universalLinks: "unesco-staging.fachrinfl.com",
      scheme: `${SCHEME}-preview`,
    };
  }

  return {
    name: APP_NAME,
    bundleIdentifier: BUNDLE_IDENTIFIER,
    packageName: PACKAGE_NAME,
    iosGoogleServicesFile: IOS_GOOGLE_SERVICES_FILE,
    universalLinks: UNIVERSAL_LINK,
    scheme: SCHEME,
  };
};
