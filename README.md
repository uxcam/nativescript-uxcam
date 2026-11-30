# NativeScript UXCam

## Installation

`tns plugin add nativescript-uxcam`

NB: UXCam on iOS needs a minimum version of iOS 15.0

### iOS native dependency (Swift Package Manager)

As of `2.0.0`, the iOS UXCam SDK is integrated via **Swift Package Manager (SPM)**.
The plugin ships an `ios.SPMPackages` entry in
[`nativescript.config.ts`](nativescript.config.ts) that NativeScript merges into
your app automatically at build time — no extra steps required.

- Requires **NativeScript CLI 8.9.0 or newer** (the version that added
  plugin-level SPM config merging).
- SPM package: [`uxcam/uxcam-ios`](https://github.com/uxcam/uxcam-ios) — pinned to `3.12.0`.

### CocoaPods support removed

`2.0.0` removes CocoaPods support: the plugin no longer ships a `Podfile`, and
UXCam is linked only through SPM. **`1.0.8` is the last version that uses
CocoaPods.** If you build with a NativeScript CLI older than `8.9.0`, stay on
`1.0.8`:

```bash
ns plugin add nativescript-uxcam@1.0.8
```

When upgrading from `1.x` to `2.0.0`:

1. Make sure your NativeScript CLI is `8.9.0` or newer (`ns --version`).
2. If your app's own `App_Resources/iOS/Podfile` declares `pod 'UXCam'`, remove
   it. Otherwise UXCam is linked twice.
3. Run `ns clean` so the old UXCam pod is removed from the generated iOS
   project, then rebuild.

If UXCam is missing from the build (for example, because the CLI is older than
`8.9.0`), `NSUXCam.startWithConfiguration` throws an error explaining this
instead of failing with `UXCam is not defined`.

## Usage

### Setup

```javascript
import { NSUXCam } from 'nativescript-uxcam';

NSUXCam.optIntoVideoRecordings();
const blur = {
      'type': 3,
      'hideGestures': true,
      'blurRadius': 20,
      'screens': ['Home Screen']
    }

var config = {
        'userAppKey': '<your-app-key>',
        'occlusions': [blur]
    }
     
NSUXCam.startWithConfiguration(config);
```

### Hiding sensitive view

```javascript
const sensitiveView = page.getViewById("<id-of-sensitive-view>");
NSUXCam.occludeSensitiveView(sensitiveView);

// Angular - replace <elementRefToOcclude> with your element reference after page is loaded
const sensitiveView = this.
<elementRefToOcclude>.nativeElement;
    NSUXCam.occludeSensitiveView(sensitiveView);
```

### Event logging

```javascript
// log event
NSUXCam.logEvent("<Event name>");

// log event with properties
NSUXCam.logEventWithProperties("<Event name>", {
    "prop-key": "<prop-value>"
});
```

### Manual Screen Name Tagging

```javascript
import { HostListener } from "@angular/core";

@HostListener('loaded')
  pageOnInit() {
    NSUXCam.tagScreenName("<screen-name>");
  }
```