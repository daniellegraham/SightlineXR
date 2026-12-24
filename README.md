# <img src="assets/pulse.png" width="38" align="center" alt=""> Sightline XR | DCS Edition

**Aim at a switch. Click it from your HOTAS.** Sightline XR snaps the DCS World VR cursor to nearby cockpit controls so you can press buttons and turn knobs without reaching for the mouse.

| Windows x64 | How to aim |
| --- | --- |
| **[1.0.0 · Stable](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0)** | Aim with OpenXR eye tracking. This is the recommended release for eye tracking. |
| **[1.1.0 Beta 9 · Pre-release](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.9)** | Aim with your head, even without eye tracking, or switch between Eyes and Head in flight. **Standalone download.** No previous version required. |

[Free for personal use](LICENSE.md) · [11 supported modules](docs/aircraft.md) · [First flight](docs/getting-started.md) · [Controls](docs/controls.md) · [Release notes](CHANGELOG.md)

### **▶ Click the image to watch the video on YouTube**

[![Watch the Sightline XR demo on YouTube. Aim with your eyes and operate the AH-64D Apache cockpit with your HOTAS in DCS World VR.](assets/sightline-xr-demo.jpg)](https://youtu.be/4yf47vbfIeY)

## Supported aircraft

Preview your cockpit before you fly. In **Cockpit**, choose an aircraft and seat, zoom in and hover over a dot to see which control the pointer selects. In flight, Sightline follows your aircraft and seat automatically.

![Sightline XR Cockpit page with all 11 supported modules beside the AH-64D Apache pilot map. Blue dots mark switches and keys, amber dots mark rotary controls, and a green ring highlights the right display’s brightness knob.](assets/apache-pilot.png)

**AH-64D Apache · Pilot seat** — The green ring marks the right display’s brightness knob, one of **206 mapped controls**. Select **CPG** in Sightline to explore the copilot/gunner’s 205 controls.

- **Helicopters** — AH-64D Apache, CH-47F Chinook, Ka-50 Black Shark 2 and 3, OH-58D Kiowa and UH-1H Huey.
- **Fixed-wing aircraft** — A-10C, A-10C II, F-16C Viper, F/A-18C Hornet and TF-51D Mustang.

[Compare mapped seats, control counts and VR test coverage](docs/aircraft.md)

## Download

### Try 1.1.0 Beta 9

**Start with Beta 9 directly.** You need DCS World, Windows x64, an OpenXR headset and the [x64 .NET 10 Desktop Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). Head aim works without eye tracking.

1. Launch DCS once to create your Saved Games profile. Close DCS, its launcher and any running copy of Sightline XR.
2. Review the [licence](LICENSE.md). Under **Assets** on the [Beta 9 release page](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.9), download **`SightlineXR-1.1.0-beta.9-win-x64.zip`** and its `.sha256` file. [Check the download](docs/getting-started.md), extract it to its own folder and run **Sightline.exe**.
3. Confirm the DCS folders. Choose **Head** if you have no eye tracking, then select **Enable integration** and confirm. If DCS is already linked, keep the link and choose **Tuning → Aim source** to change modes.
4. In **Controls**, assign **Sightline Pointer**, **Left click**, **Right click** and **Recenter**. Keep Sightline running, launch DCS in OpenXR VR with **Use Mouse** enabled and check the cursor in a parked aircraft.

**Upgrading from 1.0.0 or Beta 8?** Beta 9 imports your most recent available beta profile or falls back to your 1.0.0 settings. It saves changes separately. To switch back, close Beta 9 and reopen the previous version. Leave the link enabled. **Restore previous setup** removes the shared DCS link for all versions.

**Testing with a Quest 3 or PICO 4?** Head aim is still awaiting confirmation on these headsets. Please [share your results on GitHub](https://github.com/daniellegraham/SightlineXR/issues/new/choose), even if everything works. Include your headset, OpenXR runtime and whether you could aim, click and scroll in the cockpit.

### Stable 1.0.0

**1.0.0** · Windows x64 · OpenXR eye tracking · Free for personal, non-commercial use

Read the [proprietary freeware licence](LICENSE.md) before installing. If you accept it, open the [version 1.0.0 download page](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0). Under **Assets**, choose **`SightlineXR-1.0.0-win-x64.zip`** for the Windows app. GitHub’s automatic source archives contain only the public repository files.

Both versions require DCS World, the [Microsoft .NET 10 Desktop Runtime for Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) and an OpenXR headset and runtime. Flying with 1.0.0 requires eye tracking. You can set up buttons before putting on your headset.

1. Launch DCS once to create your Saved Games profile. Close DCS and its launcher.
2. Extract the entire ZIP to a permanent folder. Run **Sightline.exe** as your usual Windows user.
3. Confirm both DCS folders. Review your aircraft and choose **Enable integration** on step 4. You can also choose **Set up later** for offline mapping.
4. Assign **Sightline Pointer**, **Left click**, **Right click** and **Recenter**. Match Recenter to the DCS **UI Layer** assignment.
5. Keep Sightline open, start DCS in OpenXR VR with **Use Mouse** enabled and enter a parked aircraft. Tap **Sightline Pointer**. Check the DCS cursor over a button before clicking.

**Manage link** appears on Overview only until integration is complete. You can always open **Integration** from the sidebar.

Integration registers a per-user OpenXR layer and installs a hook in Saved Games. It leaves game installation files and DCS control bindings untouched. **Use Integration → Restore previous setup when removing Sightline XR completely.** Leave the link enabled when switching versions. [See exactly what changes](docs/getting-started.md).

## 下载与安装

### 试用 1.1.0 Beta 9

**可以直接安装 Beta 9，无需先安装 1.0.0。** 你需要 DCS World、Windows x64、OpenXR 头显和 [x64 版 .NET 10 桌面运行时](https://dotnet.microsoft.com/zh-cn/download/dotnet/10.0)。头部瞄准无需眼动追踪。

1. 首次使用时，先启动一次 DCS 以创建配置文件夹。关闭 DCS、启动器和正在运行的 Sightline XR。
2. 阅读[许可协议](LICENSE.md)，在 [Beta 9 发布页](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.1.0-beta.9) 的 **Assets** 下下载 **`SightlineXR-1.1.0-beta.9-win-x64.zip`** 和对应的 `.sha256` 文件。核对校验值后，完整解压到单独的文件夹，运行 **Sightline.exe**。
3. 确认 DCS 目录。没有眼动追踪时请选择 **Head**（头部瞄准），然后选择 **Enable integration** 并确认。如果已连接 DCS，请保留现有连接，可在 **Tuning → Aim source** 中切换瞄准方式。
4. 在 **Controls** 中设置指针开关、左键、右键和视角回正。保持 Sightline 运行，在 DCS 中启用 **Use Mouse**，以 OpenXR VR 模式进入停在地面的飞机，检查光标位置。

**从 1.0.0 或 Beta 8 升级？** Beta 9 会优先导入已有的最新测试版设置，否则会读取 1.0.0 的设置。新设置单独保存。要切回旧版本，关闭 Beta 9 再打开旧版即可。请保持集成启用。**Restore previous setup** 会移除所有版本共用的 DCS 连接。

**使用 Quest 3 或 PICO 4？** 这两款头显的兼容性还有待用户验证。欢迎[在 GitHub 上反馈](https://github.com/daniellegraham/SightlineXR/issues/new/choose)你的头显型号、OpenXR 运行时，以及能否在座舱内正常瞄准、点击和滚动。使用顺利也欢迎告诉我们。

### 稳定版 1.0.0

**1.0.0 版** · Windows x64 · OpenXR 眼动追踪 · 个人非商业用途免费 · [English setup guide](docs/getting-started.md)

安装前请先阅读[专有免费软件许可协议](LICENSE.md)。如果你同意协议条款，请打开 [1.0.0 版下载页](https://github.com/daniellegraham/SightlineXR/releases/tag/v1.0.0)，在 **Assets** 下下载 **`SightlineXR-1.0.0-win-x64.zip`**。GitHub 自动生成的 **Source code** 压缩包只包含公开仓库中的文件，不含 Windows 应用程序。

你需要安装 DCS World 和 [Microsoft .NET 10 桌面运行时（Windows x64）](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)。使用 1.0.0 飞行时，VR 头显和 OpenXR 运行环境都需要支持眼动追踪。戴上头显前就可以设置按键。

1. 首次使用时，先启动一次 DCS，让它在“保存的游戏”（Saved Games）中创建配置文件夹。然后关闭 DCS 和启动器。
2. 将 ZIP 压缩包完整解压到一个固定的文件夹，用你平时登录 Windows 的账户运行 **Sightline.exe**。
3. 确认 DCS 安装目录和“保存的游戏”中的 DCS 配置目录。核对机型后，在第 4 步选择 **Enable integration**（启用集成）。如果想先离线设置按键，可以选择 **Set up later**（稍后设置）。
4. 为 **Sightline Pointer**（眼动指针开关）、**Left click**（左键）、**Right click**（右键）和 **Recenter**（视角回正）绑定按键。**Recenter** 要与 DCS 的 **UI Layer** 中 **recenter VR Headset** 的按键保持一致。
5. 保持 Sightline 运行，在 DCS 的 VR 设置中勾选 **Use Mouse**（使用鼠标），以 OpenXR VR 模式启动 DCS。先进入一架停在地面的飞机，轻按 **Sightline Pointer**，看向座舱里的一个按钮。确认 DCS 光标落在目标按钮上后再点击。

完成集成后，**Overview**（概览）页面上的 **Manage link**（管理连接）快捷入口会消失。你随时可以从侧边栏打开 **Integration**（集成）页面。

启用集成后，Sightline 会为当前 Windows 用户注册一个 OpenXR 层，并在“保存的游戏”目录中安装一个钩子脚本。DCS 的游戏安装文件和按键绑定均保持不变。**彻底卸载 Sightline 前，请先在 Integration 页面选择 Restore previous setup（恢复原有设置）。** 切换版本时请保留连接。 [查看集成会更改哪些内容](docs/getting-started.md#what-linking-changes)

☕ **[送我一杯Luckin](https://ifdian.net/a/sightlineXL)**

## What you can do

| In Sightline XR | What to try |
| --- | --- |
| **Overview** | Check the DCS process, configured OpenXR runtime, live VR session, tracking and cockpit alignment separately. |
| **Controls** | Assign keyboard keys, joystick buttons and hat directions offline. Check DCS matches across profiles, including seats and global commands. |
| **Cockpit** | Review 11 supported module entries, inspect available seats and try snapping on the map. [See which seats have been flown in VR](docs/aircraft.md). |
| **Tuning** | Set snap radius, smoothing and pointer auto-off. Beta 9 also lets you adjust where Head aim points. |
| **Integration** | Enable or restore the shared DCS link in 1.0.0 or Beta 9. Review live diagnostics if the pointer stops responding. |

## Can I share it?

**Yes, you can make and monetize videos, tutorials, screenshots and streams.** Please share the project link when someone asks for a copy. The [licence](LICENSE.md) reserves modification, redistribution, resale and other commercial uses. Simulator footage and third-party materials have their own terms.

The DCS Edition is free for personal use. All features are included.

## Help and project information

- [Controls and calibration](docs/controls.md) · [Recovery and removal](docs/troubleshooting.md) · [Support](SUPPORT.md)
- [Release notes](CHANGELOG.md) · [Feedback](CONTRIBUTING.md) · [Community guidelines](CODE_OF_CONDUCT.md)
- [Privacy](PRIVACY.md) · [Security reports](SECURITY.md) · [Credits and third-party notices](NOTICE.md)

© 2026 [@daniellegraham](https://github.com/daniellegraham). Independent project. No simulator or hardware vendor endorses this application.
