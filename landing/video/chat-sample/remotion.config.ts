import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
// Phiên cloud: dùng Chromium cài sẵn. Trên máy Windows của anh, đổi sang đường dẫn Chrome như landing/video/remotion.config.ts.
if (process.platform === "linux") Config.setBrowserExecutable("/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell");
