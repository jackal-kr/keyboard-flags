// Keyboard Flags — JOD
export function prepareSymbols(root, createCanvas) {
    function visit(actor) {
        if (actor.has_style_class_name?.('input-source-switcher-symbol')) {
            const label = actor.get_first_child();
            if (/^\p{Regional_Indicator}{2}$/u.test(label?.text ?? '')) {
                actor.set_child(createCanvas(label.text));
            }
            return;
        }
        for (const child of actor.get_children())
            visit(child);
    }
    visit(root);
}
