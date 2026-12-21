# Credits and third-party notices

[Home](README.md) · [Sightline XR licence](LICENSE.md)

Copyright © 2026 @daniellegraham for the original Sightline XR material. The proprietary freeware licence applies only to rights held by the licensor. The following acknowledgments and licences remain independent.

## Development

[@daniellegraham](https://github.com/daniellegraham) designed and developed Sightline XR, including its desktop interface, cockpit mapping tools and controller conflict checks. The pointer combines gaze smoothing, head motion compensation and control snapping to help pilots select small switches in VR.

Sightline XR builds cockpit maps locally from each user's installed modules. The distribution includes the Sightline hook and excludes aircraft models, DCS aircraft scripts, textures and extracted cockpit maps.

## Acknowledgments

Development references included publicly available eye-tracking source code and the [EDM format notes](https://ndevenish.github.io/Blender_ioEDM/EDM_Specification.html).

## Components and notices for Windows x64

| Component | Applicable notices |
| --- | --- |
| [Khronos OpenXR SDK headers](https://github.com/KhronosGroup/OpenXR-SDK/tree/24a1f2b92d212501a2b1b8d30ffd53abf55fcfa8) | Copyright © 2017–2026 The Khronos Group Inc. Used under the [MIT option](LICENSES/OpenXR-MIT.txt). The test loader is excluded from the package. |
| [Microsoft .NET runtime project](https://github.com/dotnet/runtime/tree/v10.0.11) | The Windows application host uses .NET technology. See the [.NET MIT licence](LICENSES/DotNet-MIT.txt) and [runtime third-party notices](LICENSES/DotNet-Third-Party.txt). The full Windows Desktop Runtime is obtained separately. |
| [MinGW-w64 14.0.0](https://github.com/mingw-w64/mingw-w64/tree/v14.0.0) | Native Windows components use the [MinGW-w64 runtime](LICENSES/MinGW-w64-runtime.txt) and [winpthreads](LICENSES/winpthreads.txt). Copyright notices and disclaimers are reproduced in the linked files. |
| [GCC 16.2.0 runtime libraries](https://gcc.gnu.org/onlinedocs/libstdc%2B%2B/manual/license.html) | The native build uses GCC runtime support and libstdc++. See the [GNU GPL version 3](LICENSES/GPL-3.0.txt) and [GCC Runtime Library Exception 3.1](LICENSES/GCC-Runtime-Exception.txt) for covered components. |

### MinGW-w64 header credits

The native compilation includes the following interface headers from [MinGW-w64](https://github.com/mingw-w64/mingw-w64/tree/v14.0.0/mingw-w64-headers/include). Their original notices refer to the [GNU Lesser General Public License version 2.1](LICENSES/LGPL-2.1.txt) or any later version.

- `dinput.h` — Copyright © the Wine project.
- `d3d10_1shader.h` — Copyright 2010 Rico Schüller.
- `d3d10misc.h` — Copyright 2008 Henri Verbeet for CodeWeavers.

The licence texts in `LICENSES` accompany the corresponding third-party material. Their terms prevail for that material. Inclusion of a licence text does not relicense the original Sightline XR application under that licence. The Microsoft runtime notice collection covers the broader runtime and may describe components absent from this package.

## Names and compatibility

DCS World and the aircraft, headset, controller and runtime names identify compatible products belonging to their respective owners. Sightline XR is independent of Eagle Dynamics, The Fighter Collection, Khronos, Microsoft and the hardware or module vendors named in these materials. No affiliation, certification or endorsement is implied. DCS World and its modules remain subject to their own [licence terms](https://www.digitalcombatsimulator.com/en/support/license/).
