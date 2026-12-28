# <img src="docs/listing/icon-64.png" width="40" alt=""> Keyboard Flags

A GNOME Shell extension by **JOD** for GNOME 49, 50 and 51.

See the active keyboard layout at a glance. Keyboard Flags uses your system’s Unicode emoji in the top panel, the input menu and the **Super+Space** switcher. GNOME keeps the full layout names and handles switching.

## Switch layouts

Hold **Super** (the Windows key) and tap **Space** to cycle through layouts. Release **Super** to select the highlighted layout.

| Top panel | Keyboard menu | Popup |
| --- | --- | --- |
| ![US flag in the GNOME panel](docs/screenshots/panel.png) | ![Polish selected among English, Polish and German](docs/screenshots/menu.png) | ![GNOME keyboard switcher showing English (US), Polish and German flags with Polish highlighted](docs/screenshots/switcher.png) |

## Install

Download the extension ZIP from [Releases](https://github.com/jackal-kr/keyboard-flags/releases) or build it with `make zip`. Run this from the directory containing the ZIP, adjusting the version if needed.

```bash
gnome-extensions install --force keyboard-flags@jackal-kr.github.io.v1.1.0.zip
```

Log out and back in, then run

```bash
gnome-extensions enable keyboard-flags@jackal-kr.github.io
```

## Choose flags
 
Turn off **Wave flags in Super+Space** in Preferences for static flags. GNOME’s animation setting takes precedence when the popup opens.

Open Keyboard Flags preferences in Extensions or run `gnome-extensions prefs keyboard-flags@jackal-kr.github.io`. Each layout can use automatic detection, a country you choose, or its original label. Unmapped layouts keep their original label. On Ubuntu, install `fonts-noto-color-emoji` if flags are missing.

## Develop

Open this folder in VS Code. Run **Setup dev environment** if needed, then **Nested shell**. Focus the Mutter Development Kit window and press **Ctrl+Alt+K**. Super+Space can switch the host layout instead. Use **Ctrl+Shift+B** to build the ZIP in `dist/`.

The [listing assets](docs/listing/) include the icon, edited preview and description.

See [development and release instructions](docs/DEVELOPMENT.md) and the [changelog](CHANGELOG.md).

## License

[GNU GPL version 3 only](LICENSE). See [NOTICE](NOTICE) for country data credits and licensing.
