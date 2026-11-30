# Changelog

## Release Notes ##

Version   | Date |Changes
---------- | ---------- |  ----------
2.0.0		 | 2026-11-30 | **Breaking:** iOS UXCam SDK is now integrated via Swift Package Manager (SPM) only; CocoaPods support is removed (`1.0.8` is the last version that uses CocoaPods) <br/> **Breaking:** Requires NativeScript CLI 8.9.0 or newer <br/> **Breaking:** Minimum iOS version raised to 15.0 <br/> Uses iOS SDK 3.12.0 and Android SDK 3.13.0 <br/> `startWithConfiguration` now throws a descriptive error if the UXCam iOS SDK is not linked <br/> Upgrading: remove any `pod 'UXCam'` from your app's Podfile and run `ns clean`
1.0.8		 | 2026-11-30 | Updated iOS SDK to 3.12.0 and Android SDK to 3.13.0
1.0.7		 | 2026-10-15 | Updated iOS SDK to 3.11.1 and Android SDK to 3.11.3 <br/> Added `optIntoVideoRecordings`, `optOutOfVideoRecordings` and `optInVideoRecordingStatus` for both platforms <br/> Deprecated `optIntoSchematicRecordings`, `optOutOfSchematicRecordings` and `optInSchematicRecordingStatus` <br/> Added `enableImprovedWebViewCapture` configuration option for both platforms
1.0.5		 | 2026-03-24 | Updated iOS SDK to 3.7.11 and Android SDK to 3.8.14
1.0.4		 | 2024-12-24 | Updated iOS SDK to 3.6.20 and Android SDK to 3.6.36
1.0.3		 | 2024-06-24 | Updated iOS SDK to 3.6.14 and Android SDK to 3.6.24
1.0.2		 | 2023-07-13 | Fixed few native methods not working correctly issue
1.0.1		 | 2023-03-03 | Added option for configuration and occlusion while startup
1.0.0		 | 2021-05-24 | First full release
1.0.0-beta.4 | 2021-04-05 | Session not recording issue (Android) fixed <br/> iOS SDK updated to v3.3.4
1.0.0-beta.3 | 2021-03-19  | Force iOS version 10.0 in project and Podfile <br/> UXCam requires iOS 10.0+
1.0.0-beta.2 | 2021-02-25 | First public beta release of the NativeScript plugin
