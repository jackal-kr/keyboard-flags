import GLib from "gi://GLib";
import St from "gi://St";
import {WaveClock} from "./wave.js";
// Keyboard Flags — JOD
import {createCanvas} from './canvas.js';
import {prepareSymbols} from './popup.js';
import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';
import {getInputSourceManager, InputSourcePopup} from 'resource:///org/gnome/shell/ui/status/keyboard.js';
import {Labels} from './flags.js';

export default class KeyboardFlags extends Extension {
    enable() {
        this._manager = getInputSourceManager();
        this._settings = this.getSettings();
        this._labels = new Labels();
        const update = () => this._labels.apply(
            Object.values(this._manager.inputSources),
            this._settings.get_value('overrides').deepUnpack());
        this._sourcesId = this._manager.connect('sources-changed', update);
        this._prefsId = this._settings.connect('changed::overrides', update);
        update();
        const settings = this._settings;
        const clock = new WaveClock(
            tick => GLib.timeout_add(GLib.PRIORITY_DEFAULT, 33, () => {
                tick();
                return GLib.SOURCE_CONTINUE;
            }), id => GLib.Source.remove(id), () => GLib.get_monotonic_time());
        this._clock = clock;
        this._hooks = new InjectionManager();
        this._hooks.overrideMethod(InputSourcePopup.prototype, 'show', original =>
            function (...args) {
                try {
                    const animate = settings.get_boolean('wave-flags') &&
                        St.Settings.get().enable_animations;
                    prepareSymbols(this._switcherList, flag =>
                        createCanvas(flag, animate ? clock : null));
                } catch (error) {
                    console.error('Keyboard Flags: popup styling failed', error);
                }
                return original.apply(this, args);
            });
    }

    disable() {
        this._hooks.clear();
        this._clock.destroy();
        this._clock = null;
        this._hooks = null;
        this._manager.disconnect(this._sourcesId);
        this._settings.disconnect(this._prefsId);
        this._labels.restore();
        this._manager = this._settings = this._labels = null;
    }
}
