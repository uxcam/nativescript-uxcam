import { NativeScriptConfig } from '@nativescript/core';

/**
 * UXCam iOS native dependency is integrated via Swift Package Manager (SPM).
 *
 * The NativeScript CLI merges this plugin-level `SPMPackages` config into the
 * consuming app at build time. Plugin-level SPM merging requires NativeScript
 * CLI 8.9.0 or newer; the plugin no longer ships a CocoaPods fallback.
 *
 * SPM package: https://github.com/uxcam/uxcam-ios
 */
export default {
  ios: {
    SPMPackages: [
      {
        name: 'UXCam',
        libs: ['UXCam'],
        repositoryURL: 'https://github.com/uxcam/uxcam-ios',
        version: '3.12.0',
      },
    ],
  },
} as NativeScriptConfig;
