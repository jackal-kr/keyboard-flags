#!/usr/bin/env bash
set -euo pipefail
uuid=$1
[[ -n ${WAYLAND_DISPLAY:-} ]] || { echo "Launch from a GNOME Wayland desktop."; exit 1; }
command -v gnome-shell >/dev/null || { echo "Run Setup dev environment first."; exit 1; }
[[ -x /usr/libexec/mutter-devkit ]] || { echo "Install mutter-dev-bin first."; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
export XDG_DATA_HOME="$tmp/data" XDG_CONFIG_HOME="$tmp/config" XDG_CACHE_HOME="$tmp/cache"
export GSETTINGS_BACKEND=keyfile
mkdir -p "$XDG_DATA_HOME/gnome-shell/extensions" "$XDG_CONFIG_HOME/glib-2.0/settings" "$XDG_CACHE_HOME"
ln -s "$PWD/$uuid" "$XDG_DATA_HOME/gnome-shell/extensions/$uuid"
unset GNOME_SHELL_SESSION_MODE
gsettings set org.gnome.shell enabled-extensions "['$uuid']"
gsettings set org.gnome.shell disable-user-extensions false
gsettings set org.gnome.desktop.input-sources sources "[('xkb','us'),('xkb','pl'),('xkb','ru')]"
gsettings set org.gnome.desktop.wm.keybindings switch-input-source "['<Super>space','<Control><Alt>k']"
echo "Focus the test window and hold Ctrl+Alt while tapping K. Super+Space may switch the host layout."
dbus-run-session -- gnome-shell --devkit --wayland
