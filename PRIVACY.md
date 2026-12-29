# Privacy and local data

[Home](README.md) · [Remove local data](docs/troubleshooting.md) · [Support](SUPPORT.md)

This notice describes **Sightline XR DCS Edition 1.1.0 and earlier releases** on Windows. The application uses local processing for eye or head aiming, controller input, cockpit maps and diagnostics. It has no Sightline account requirement, network telemetry upload, built-in analytics or in-app payment processing.

## During use

- The app reads selected installation paths, DCS settings, cockpit metadata and input profiles to find modules and check assignments. It checks the DCS process and foreground window, OpenXR registration and live tracking state.
- It reads connected input devices, joystick buttons, hat directions and assigned keyboard key states. The Controls page can record a chosen assignment. Device names and identifiers can distinguish otherwise similar controllers.
- The OpenXR layer and Saved Games hook share tracking, view, aircraft, camera, timing and simulation state locally with the desktop app through memory associated with the DCS process. Sightline uses this information to aim and send mouse input.
- Raw gaze samples are processed in memory. Sightline does not write a gaze trajectory to its logs. Saved calibration contains derived correction values. Treat these as personal settings.

## Data on disk

Open **Integration → Open data folder** to inspect your settings. Stable versions use `%LOCALAPPDATA%\SightlineXR`. Earlier test versions use subfolders under `Previews`. The shared link stays in the main SightlineXR folder.

| File or folder | Purpose and retention |
| --- | --- |
| `options-1.1.json` | DCS paths, assigned keys, controller names and IDs, calibration and tuning. Version 1.1.0 imports the most recently saved valid earlier profile once. The original files stay in place. |
| `language.txt` | Your choice of interface language or the preference to follow Windows. |
| `options.json` | Original 1.0.0 settings, if present. |
| `Previews` | Earlier test versions keep separate settings and logs here. The DCS link is shared. |
| `integration.json` | Integration receipt with local paths, hook hash and paused layer registrations. Required for restoration. Removed on successful restore. |
| `Link` | Local OpenXR manifest, native bridge and possible backup copies. Inactive files can remain after restoration. |
| `Maps` | Copies of custom cockpit maps you choose to import. Check the folder when removing personal data. |
| `gaze-events.log` and `gaze-events.log.previous` | Time-stamped pointer transitions, interruption reasons and simulation status. The current file rotates at about 1 MiB and keeps one previous file. |
| `flight.log` | Local diagnostic errors, which may include user folder paths or device information. Retained until removed. |

Enabling integration also registers a per-user OpenXR layer and creates `Scripts\Hooks\SightlineXR.lua` in the selected Saved Games profile. That hook contains a local bridge path. The simulator can record its own diagnostics. [Restore integration before deleting the data folder](docs/troubleshooting.md). To remove only logs, close the app and delete just the log files.

## Information you choose to share

GitHub processes visits, release downloads and issue reports under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Public issues and attachments can be copied by others. Remove usernames, full paths, IDs, serial numbers, calibration values and private flight details before posting. Submit only short, redacted descriptions. The maintainer may use those reports to reproduce problems, answer questions and improve the project.

In 1.1.0, **Buy me a coffee** opens a local dialog. Choosing Ko-fi or 爱发电 (Afdian) opens the selected creator page in your browser. The provider handles the visit and any payment. Sightline XR collects no payment details. The coffee button in 1.0.0 and earlier 1.1 betas was a visual preview. Your simulator, headset software, runtime, Windows and other services have their own privacy practices.

For privacy questions, use [Support](SUPPORT.md) without posting private information. For suspected unintended exposure, follow [Security](SECURITY.md).
