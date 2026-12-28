// Keyboard Flags — JOD
import {countries} from './countries.js';

export function flag(code) {
    if (!Object.hasOwn(countries, code))
        return '';
    return String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65));
}

export function automatic(type, id) {
    if (type !== 'xkb' && !(type === 'ibus' && id.startsWith('xkb:')))
        return '';
    const layout = type === 'xkb' ? id.split('+')[0] : id.split(':')[1];
    // XKB uses "ar" for Arabic and "latam" for Latin America.
    if (['ar', 'latam', 'brai', 'custom'].includes(layout))
        return '';
    const code = layout === 'uk' ? 'GB' : layout.toUpperCase();
    return Object.hasOwn(countries, code) ? code : '';
}

export class Labels {
    originals = new Map();

    apply(sources, overrides) {
        const active = new Set(sources);
        for (const [source, entry] of this.originals) {
            if (!active.has(source) || source.shortName !== entry.applied)
                this.originals.delete(source);
        }
        for (const source of active) {
            const {type, id} = source;
            const key = type + ':' + id;
            const icon = flag(overrides[key] ?? automatic(type, id));
            const original = this.originals.get(source)?.original ?? source.shortName;
            const label = icon || original;
            if (icon)
                this.originals.set(source, {original, applied: label});
            else
                this.originals.delete(source);
            if (source.shortName !== label)
                source.shortName = label;
        }
    }

    restore() {
        for (const [source, entry] of this.originals) {
            if (source.shortName === entry.applied)
                source.shortName = entry.original;
        }
        this.originals.clear();
    }
}
