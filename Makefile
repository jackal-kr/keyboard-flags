UUID := keyboard-flags@jackal-kr.github.io
VERSION := $(shell python3 -c 'import json;print(json.load(open("$(UUID)/metadata.json"))["version-name"])')
ZIP := dist/$(UUID).v$(VERSION).zip
TARGET := $(HOME)/.local/share/gnome-shell/extensions/$(UUID)
.PHONY: zip build test lint nested doctor setup install link unlink clean
zip: build
	mkdir -p dist
	rm -f "$(ZIP)"
	cd "$(UUID)" && zip -q "../$(ZIP)" *.js metadata.json schemas/*.xml schemas/gschemas.compiled
	zip -q "$(ZIP)" LICENSE NOTICE COPYING.LESSER
	unzip -tq "$(ZIP)"
build:
	glib-compile-schemas --strict "$(UUID)/schemas"
test: build
	node tests/flags.test.mjs
lint:
	@set -e; for file in $(UUID)/*.js tests/*.mjs; do node --check "$$file"; done
	@for file in scripts/*.sh; do bash -n "$$file" || exit 1; done
	python3 -m json.tool $(UUID)/metadata.json >/dev/null
nested: build
	./scripts/nested.sh "$(UUID)"
doctor:
	./scripts/check-env.sh
setup:
	./scripts/setup-dev.sh
install: zip
	@test ! -L "$(TARGET)" || { echo "Run make unlink first"; exit 1; }
	gnome-extensions install --force "$(ZIP)"
link: build
	mkdir -p "$(dir $(TARGET))"
	ln -sT "$(CURDIR)/$(UUID)" "$(TARGET)"
unlink:
	@test "$$(readlink "$(TARGET)")" = "$(CURDIR)/$(UUID)" && unlink "$(TARGET)"
clean:
	rm -f "$(ZIP)" "$(UUID)/schemas/gschemas.compiled"
