# <img src="assets/pulse.png" width="38" align="center" alt=""> Sightline XR | DCS Edition

**Aim with your eyes or head. Click with your HOTAS.** Sightline XR snaps the cursor to nearby switches and knobs in DCS World VR, so you can operate the cockpit without reaching for the mouse.

**[Download 1.1.0 Stable for Windows x64](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0)** · [First flight](docs/getting-started.md) · [Upgrading](docs/troubleshooting.md#updating-to-110) · [中文安装说明](#下载与安装)

## What’s new in 1.1.0

- Aim with your head without an eye tracker. Switch between **Eyes** and **Head** in flight.
- Press your DCS VR recenter binding once to center your view and realign the pointer.
- Choose from seven interface languages, including Simplified and Traditional Chinese.

[See the full 1.1.0 changelog](CHANGELOG.md) · [11 supported modules](docs/aircraft.md) · [Free for personal use](LICENSE.md)

### Watch the demo on YouTube

[![Watch the Sightline XR demo on YouTube. Aim with your eyes and operate the AH-64D Apache cockpit with your HOTAS in DCS World VR.](assets/sightline-xr-demo.jpg)](https://youtu.be/4yf47vbfIeY)

## Supported aircraft

Preview your cockpit before you fly. In **Cockpit**, choose an aircraft and seat, zoom in and hover over a dot to see which control the pointer selects. In flight, Sightline follows your aircraft and seat automatically.

![Sightline XR Cockpit page with all 11 supported modules beside the AH-64D Apache pilot map. Blue dots mark switches and keys, and amber dots mark rotary controls.](assets/apache-pilot.png)

**AH-64D Apache · Pilot seat** — Explore **206 mapped controls**, including the right display’s brightness knob. Select **CPG** in Sightline to explore the copilot/gunner’s 205 controls.

- **Helicopters** — AH-64D Apache, CH-47F Chinook, Ka-50 Black Shark 2 and 3, OH-58D Kiowa and UH-1H Huey.
- **Fixed-wing aircraft** — A-10C, A-10C II, F-16C Viper, F/A-18C Hornet and TF-51D Mustang.

[Compare mapped seats, control counts and VR test coverage](docs/aircraft.md)

## Download

You’ll need DCS World, an OpenXR headset and the [Windows x64 .NET 10 Desktop Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). Eye tracking is optional.

1. Read the [licence](LICENSE.md). Under **Assets** on the [1.1.0 release page](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0), download **`SightlineXR-1.1.0-win-x64.zip`** and its `.sha256` file. [Verify the ZIP](docs/getting-started.md#before-the-headset-goes-on).
2. If this is your first time using DCS, run it once to create your profile. Close Sightline XR, DCS and its launcher. Extract the entire ZIP into a **new folder** and run **Sightline.exe**.
3. **First flight?** Confirm the DCS folders, choose **Eyes** or **Head** and enable integration. Assign **Sightline Pointer**, **Left click** and **Right click** in [Controls](docs/controls.md). Set **recenter VR Headset** in **DCS Options → Controls → UI Layer**.

**Upgrading?** Sightline copies your most recently saved valid settings on first launch and keeps your earlier profiles intact. Check **Controls → Recenter** and keep your existing DCS link. [See the upgrade guide for live Kiowa tracking](docs/troubleshooting.md#updating-to-110).

## 下载与安装

**[下载 1.1.0 稳定版（Windows x64）](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0)** · [中文网站](https://daniellegraham.github.io/SightlineXR/zh/) · [完整更新日志（英文）](CHANGELOG.md)

没有眼动追踪也能用头部瞄准。飞行中可一键切换眼动和头部瞄准。点击标题栏的地球图标即可切换界面语言，支持简体中文和繁体中文。

1. 准备好 DCS World、OpenXR 头显和 [Windows x64 版 .NET 10 桌面运行时](https://dotnet.microsoft.com/zh-cn/download/dotnet/10.0)。阅读[许可协议](LICENSE.md)后，在发布页的 **Assets** 下下载 **`SightlineXR-1.1.0-win-x64.zip`** 和对应的 `.sha256` 文件。
2. 核对校验值。首次使用 DCS 时，先运行一次游戏以创建配置文件。关闭 Sightline XR、DCS 和启动器。将整个 ZIP 解压到**新文件夹**，运行 **Sightline.exe**。
3. 首次使用 Sightline 时，按向导确认 DCS 目录，选择瞄准方式并启用集成。在「按键设置」中绑定 Sightline 指针、左键和右键。请在 DCS「选项 → 控制 → UI Layer」中设置 **recenter VR Headset**（VR 视角回正）。

**从旧版升级？** 首次运行时，1.1.0 会导入最近保存的有效设置，并保留旧版配置。请检查「按键设置」中的「视角回正」，保留现有的 DCS 连接。如「DCS 集成」页面提示更新 OH-58D 支持，请关闭 DCS 和启动器，在新版中依次选择「恢复之前的设置」和「启用集成」。

☕ [Ko-fi](https://ko-fi.com/oreobaba) · [送我一杯 Luckin（爱发电）](https://ifdian.net/a/sightlineXL)

## Can I share it?

**Yes, you can make and monetize videos, tutorials, screenshots and streams.** Please share the project link when someone asks for a copy. The [licence](LICENSE.md) reserves modification, redistribution, resale and other commercial uses. Simulator footage and third-party materials have their own terms.

The DCS Edition is free for personal use. All features are included.

## Help and project information

- [Controls and calibration](docs/controls.md) · [Recovery and removal](docs/troubleshooting.md) · [Support](SUPPORT.md)
- [Release notes](CHANGELOG.md) · [Feedback](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md)
- [Privacy](PRIVACY.md) · [Security reports](SECURITY.md) · [Credits and third-party notices](NOTICE.md)

© 2026 [@daniellegraham](https://github.com/daniellegraham). Independent project. No simulator or hardware vendor endorses this application.
