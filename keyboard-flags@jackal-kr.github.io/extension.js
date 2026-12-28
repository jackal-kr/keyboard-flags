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
        this._hooks = new InjectionManager();
        this._hooks.overrideMethod(InputSourcePopup.prototype, 'show', original =>
            function (...args) {
                try {
                    prepareSymbols(this._switcherList, createCanvas);
                } catch (error) {
                    console.error('Keyboard Flags: popup styling failed', error);
                }
                return original.apply(this, args);
            });
    }

    disable() {
        this._hooks.clear();
        this._hooks = null;
        this._manager.disconnect(this._sourcesId);
        this._settings.disconnect(this._prefsId);
        this._labels.restore();
        this._manager = this._settings = this._labels = null;
    }
}
