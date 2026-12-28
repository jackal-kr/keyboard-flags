# Development

Use a local Ubuntu Wayland desktop. Setup dev environment installs packages via apt with sudo. Check environment lists tools. Node 18+ is recommended. No npm download is required.

1. Run Test and Lint (syntax checks). Build zip is the default build task.
2. Run Nested shell. It uses Mutter Development Kit, a separate session bus, temporary settings and a link to this source tree. No host install or logout is required. Watch the task terminal for errors.
3. Focus the nested window. Hold Ctrl+Alt and tap K. Super+Space can open the host switcher even while the test window has focus. Check the three flags above English (US), Polish and Russian without ellipses, the selected outline and the panel after release. Open the keyboard menu and check the names and selection dots. Try your usual scaling.
4. Close the window and restart the task after edits. Temporary preferences are discarded on exit.

## Optional host installation

Install zip updates the current user's installed copy. Log out and back in, then run:

    gnome-extensions enable keyboard-flags@jackal-kr.github.io
    gnome-extensions prefs keyboard-flags@jackal-kr.github.io

Link for development is an alternative for an empty install location. It refuses to overwrite an existing installation. Unlink development copy removes only this project's own link. Neither is required for Nested shell.

## Release checklist

1. Update package.json and the extension metadata version-name together. Increment the integer metadata version for each new GNOME upload. Update README and CHANGELOG.
2. Run `./scripts/package-release.sh v1.1.0` with the intended tag. Verify the panel, menu and switcher in the nested session. CI tests the JavaScript logic and packaging only.
3. Commit the reviewed files and push to GitHub. Branch pushes and pull requests build an artifact. A pushed tag matching the version, such as `v1.1.0`, also creates a draft GitHub release containing the ZIP and SHA-256 checksum.
4. Review the draft, add user-facing notes and publish when ready. GitHub Actions needs permission to write release contents for this step.
