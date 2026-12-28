// Keyboard Flags — JOD
import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Gtk from 'gi://Gtk';
import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';
import {countries} from './countries.js';
import {automatic, flag} from './flags.js';

export default class Preferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const inputs = new Gio.Settings({schema_id: 'org.gnome.desktop.input-sources'});
        const page = new Adw.PreferencesPage();
        window.add(page);
        const motion = new Adw.PreferencesGroup();
        const toggle = new Adw.SwitchRow({
            title: "Wave flags in Super+Space",
            subtitle: "Requires GNOME animations. The panel and menu stay still.",
        });
        settings.bind("wave-flags", toggle, "active", Gio.SettingsBindFlags.DEFAULT);
        motion.add(toggle);
        page.add(motion);
        const group = new Adw.PreferencesGroup({
            title: 'Keyboard flags',
            description: 'Choose a country for each input source. Changes apply immediately. Reopen this window after adding layouts.',
        });
        page.add(group);
        const codes = ['', '-', ...Object.keys(countries).sort((a,b) =>
            countries[a].localeCompare(countries[b]))];
        for (const [type,id] of inputs.get_value('sources').deepUnpack()) {
            const key = type + ':' + id;
            const auto = automatic(type,id);
            const names = codes.map(code => code === '' ?
                'Automatic · ' + (flag(auto) || 'Original') :
                code === '-' ? 'Original label' : flag(code) + '  ' + countries[code]);
            const row = new Adw.ComboRow({
                title: GLib.markup_escape_text(id, -1),
                subtitle: type.toUpperCase(),
                model: Gtk.StringList.new(names),
                enable_search: true,
                selected: Math.max(0, codes.indexOf(settings.get_value('overrides').deepUnpack()[key])),
            });
            row.connect('notify::selected', () => {
                const values = settings.get_value('overrides').deepUnpack();
                const code = codes[row.selected];
                if (code === undefined) return;
                if (code) values[key] = code;
                else delete values[key];
                settings.set_value('overrides', new GLib.Variant('a{ss}', values));
            });
            group.add(row);
        }
    }
}
