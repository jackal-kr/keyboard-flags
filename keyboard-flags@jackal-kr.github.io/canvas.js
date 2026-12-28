// Keyboard Flags — JOD
import St from 'gi://St';
import Pango from 'gi://Pango';
import PangoCairo from 'gi://PangoCairo';

export function createCanvas(flag) {
    const area = new St.DrawingArea({x_expand: true, y_expand: true, accessible_name: flag});
    area.connect('repaint', widget => {
        const cr = widget.get_context();
        try {
            const [width, height] = widget.get_surface_size();
            if (!width || !height)
                return;
            const layout = PangoCairo.create_layout(cr);
            const size = Math.max(1, Math.round(Math.min(width, height) / 2));
            layout.set_font_description(Pango.FontDescription.from_string(
                `Noto Color Emoji ${size}px`));
            layout.set_text(flag, -1);
            const [ink] = layout.get_pixel_extents();
            cr.moveTo((width - ink.width) / 2 - ink.x, (height - ink.height) / 2 - ink.y);
            PangoCairo.show_layout(cr, layout);
        } catch (error) {
            console.error('Keyboard Flags: canvas repaint failed', error);
        } finally {
            cr.$dispose();
        }
    });
    return area;
}
