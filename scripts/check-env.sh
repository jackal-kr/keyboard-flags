#!/usr/bin/env bash
set -u
status=0
for tool in python3 make zip unzip node glib-compile-schemas gsettings dbus-run-session gnome-shell gnome-extensions /usr/libexec/mutter-devkit; do
    command -v "$tool" || { echo "Missing $tool"; status=1; }
done
fc-match "Noto Color Emoji"
exit "$status"
