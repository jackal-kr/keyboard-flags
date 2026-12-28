#!/usr/bin/env bash
set -eu
sudo apt-get install make python3 zip unzip nodejs libglib2.0-bin gnome-shell mutter-dev-bin dbus-daemon fonts-noto-color-emoji fontconfig
./scripts/check-env.sh
