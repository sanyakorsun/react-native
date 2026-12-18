import { ConfigContext, ExpoConfig } from "expo/config";

type Env = "development" | "preview" | "production";

const variants = {
  development: { name: "Todo App Dev", suffix: ".dev", scheme: "rntodolist-dev", badge: "-dev" },
  preview: { name: "Todo App Preview", suffix: ".preview", scheme: "rntodolist-preview", badge: "-preview" },
  production: { name: "Todo App", suffix: "", scheme: "rntodolist", badge: "" },
};

// app.json залишається: owner, slug і projectId (їх додає `eas init`) беруться з нього
export default ({ config }: ConfigContext): ExpoConfig => {
  const env = (process.env.APP_ENV as Env) || "development";
  const v = variants[env] ?? variants.development;

  // у package name не можна використовувати дефіси та інші спецсимволи
  const owner = (config.owner ?? "student").replace(/[^a-zA-Z0-9]/g, "").replace(/^(\d)/, "u$1");
  const id = `com.${owner}.rntodolist${v.suffix}`;
  const projectId = config.extra?.eas?.projectId;

  const images = "./assets/images";
  const icon = v.badge ? `${images}/icons/icon${v.badge}.png` : `${images}/icon.png`;
  const foreground = v.badge
    ? `${images}/icons/android-icon-foreground${v.badge}.png`
    : `${images}/android-icon-foreground.png`;

  return {
    ...config,
    name: v.name,
    slug: config.slug ?? "rn-todo-list-hw06",
    scheme: v.scheme,
    icon,
    ios: { ...config.ios, bundleIdentifier: id },
    android: {
      ...config.android,
      package: id,
      adaptiveIcon: { ...config.android?.adaptiveIcon, foregroundImage: foreground },
    },
    runtimeVersion: { policy: "appVersion" },
    updates: projectId ? { ...config.updates, url: `https://u.expo.dev/${projectId}` } : config.updates,
  };
};
