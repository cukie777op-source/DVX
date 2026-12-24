# DVX Browser

**DVX Browser** is a Windows-first browser project built on the Chromium open-source codebase. The goal is to create a browser with its own DVX identity, a blue-and-white interface, gaming-oriented quick access, and balanced attention to performance, privacy, and usability.

> **Project status: experimental.** The DVX interface is being integrated into the Chromium source tree. This repository does not currently provide a validated installer or a release-ready Windows binary.

## Project direction

- **Brand:** DVX Browser, using the supplied blue DVX mark and gold crown.
- **Platform:** Windows first.
- **Visual identity:** blue typography and accents, white surfaces, restrained gold details.
- **Tabs:** horizontal tabs at the top.
- **Home:** customizable DVX dashboard with native Chromium search.
- **Priorities:** balanced performance, privacy, stability, and familiar browser features.

## Current implementation

The active development branch is `dvx-browser-foundation`.

The current draft pull request is [#1: DVX Browser branded Chromium shell and custom dashboard](https://github.com/cukie777op-source/DVX/pull/1).

This first implementation slice includes:

- DVX product and installer branding.
- DVX logo in the new-tab page and Windows browser/app-list icon resources.
- Blue-and-white default Chromium theme colors.
- DVX new-tab header with the original Chromium search experience retained.
- Responsive shortcut dashboard with clock and Brazilian Portuguese date.
- Add, remove, reorder, and restore shortcuts, with profile-local persistence.
- Light/dark dashboard theme toggle.
- Shortcuts to Steam, Epic Games, Roblox, Minecraft, Discord, downloads, extensions, history, bookmarks, settings, and the native Chromium performance/security settings.

The DVX Boost and DVX Shield shortcuts currently open Chromium's existing performance and security settings. They are not yet separate DVX management or protection engines.

See [the implementation status](docs/dvx/IMPLEMENTATION_STATUS.md) and [brand and UI decisions](docs/dvx/BRAND_AND_UI.md).

## Build and development

DVX Browser is not a standalone React/Vite application. It is a Chromium source fork and must be built with Chromium's Windows toolchain and build system.

Start with the repository's [Windows build instructions](docs/windows_build_instructions.md). The complete Chromium build environment, dependencies, and substantial disk space are required.

Before preparing any release:

1. Build the relevant Windows target with GN/Ninja.
2. Run the appropriate WebUI, browser, and unit tests.
3. Verify navigation, profiles, extensions, downloads, accessibility, and security.
4. Test visual behavior at multiple Windows scaling factors and resolutions.
5. Prepare packaging, signing, and a secure update channel.

No build or browser test has yet been completed for the current DVX UI branch.

## Security principles

DVX Browser must preserve Chromium's core security boundaries, including the sandbox, site isolation, Safe Browsing, and security updates. Performance features must not weaken those protections or claim unmeasured gains.

Report security issues privately through the repository owner rather than publishing exploit details in public issues.

## Source and licensing

DVX Browser incorporates Chromium source code and third-party dependencies. The original Chromium and third-party license, copyright, and attribution notices must remain with the source and distributed builds. Consult the repository's `LICENSE` file and third-party license files for the applicable terms.

DVX branding and project-specific additions do not replace or relicense the underlying Chromium components.
