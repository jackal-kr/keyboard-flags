// Keyboard Flags — JOD
import St from 'gi://St';
import Pango from 'gi://Pango';
import PangoCairo from 'gi://PangoCairo';

import Cairo from "cairo";
import {offset} from "./wave.js";

function drawFlag(cr, flag, width, height) {
    const layout = PangoCairo.create_layout(cr);
    const size = Math.max(1, Math.round(Math.min(width, height) / 2));
    layout.set_font_description(Pango.FontDescription.from_string(
        `Noto Color Emoji ${size}px`));
    layout.set_text(flag, -1);
    const [ink] = layout.get_pixel_extents();
    cr.moveTo((width - ink.width) / 2 - ink.x, (height - ink.height) / 2 - ink.y);
    PangoCairo.show_layout(cr, layout);
    return Math.max(1, ink.width);
}

// Cache a single transparent glyph for each tile instead of shaping it per frame.
function render(flag, width, height) {
    const image = new Cairo.ImageSurface(Cairo.Format.ARGB32, width, height);
    const cr = new Cairo.Context(image);
    try {
        const span = drawFlag(cr, flag, width, height);
        return {image, width, height, span};
    } finally {
        cr.$dispose();
    }
}

export function createCanvas(flag, clock) {
    let animate = Boolean(clock);
    const area = new St.DrawingArea({x_expand: true, y_expand: true, accessible_name: flag});
    let cache = null;
    area.connect('notify::mapped', () => {
        if (!animate) return;
        if (area.mapped) clock.add(area);
        else clock.remove(area);
    });
    area.connect('destroy', () => {
        clock?.remove(area);
        cache = null;
    });
    area.connect('repaint', widget => {
        const cr = widget.get_context();
        const [w, h] = widget.get_surface_size();
        try {
            if (!w || !h) return;
            if (!animate) {
                drawFlag(cr, flag, w, h);
                return;
            }
            if (cache?.width !== w || cache?.height !== h)
                cache = render(flag, w, h);
            const left = (w - cache.span) / 2;
            for (let x = Math.max(0, Math.floor(left)-1); x < Math.min(w, w-left+1); x++) {
                const u = Math.max(0, Math.min(1, (x-left) / cache.span));
                cr.save();
                try {
                    cr.rectangle(x, 0, 1, h);
                    cr.clip();
                    cr.setSourceSurface(cache.image, 0, offset(u, Math.min(w,h), clock.seconds));
                    cr.paint();
                } finally {
                    cr.restore();
                }
            }
        } catch (error) {
            clock?.remove(area);
            console.error('Keyboard Flags: drawing failed', error);
            if (animate) {
                animate = false;
                widget.queue_repaint();
            }
        } finally {
            cr.$dispose();
        }
    });
    return area;
}
