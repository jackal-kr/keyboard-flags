// Keyboard Flags — JOD
export function offset(x, size, seconds) {
    const t = 2 * Math.PI * seconds / 1.6;
    return size * x * (0.047 * Math.sin(6 * x - t) +
        0.009 * Math.sin(10 * x - 2 * t));
}

// One clock shared by the mapped symbols. Keep no references between popups.
export class WaveClock {
    areas = new Set();
    timer = 0;
    seconds = 0;
    stopped = false;

    constructor(start, cancel, now) {
        this.start = start;
        this.cancel = cancel;
        this.now = now;
    }

    add(area) {
        if (this.stopped) return;
        this.areas.add(area);
        if (this.timer) return;
        const epoch = this.now();
        this.timer = this.start(() => {
            this.seconds = (this.now() - epoch) / 1000000;
            for (const widget of this.areas)
                widget.queue_repaint();
        });
    }

    remove(area) {
        this.areas.delete(area);
        if (!this.areas.size && this.timer) {
            this.cancel(this.timer);
            this.timer = 0;
            this.seconds = 0;
        }
    }

    destroy() {
        this.stopped = true;
        for (const area of this.areas)
            this.remove(area);
    }
}
