// Bard: drop text alignment from pasted content
// Pasted HTML (Word, Google Docs, web pages, Markdown tables) can carry alignment.
// Table cells keep it as a hidden cell attribute the frontend never renders,
// so the editor shows alignment the page does not have. Alignment is set with the Bard buttons instead.
// Copy and paste inside Bard keeps paragraph alignment, only the hidden cell alignment is dropped.

const stripAlignment = (html) => {
    const internal = html.includes('data-pm-slice')
    // a template keeps bare table rows and cells, a full document parser would drop them
    const template = document.createElement('template')
    template.innerHTML = html
    const selector = internal ? 'td, th' : '*'

    template.content.querySelectorAll(selector).forEach((el) => {
        el.removeAttribute('align')
        if (el.style && el.style.textAlign) {
            el.style.removeProperty('text-align')
            if (!el.getAttribute('style').trim()) el.removeAttribute('style')
        }
    })

    return template.innerHTML
}

Statamic.booting(() => {
    Statamic.$bard.addExtension(({ tiptap }) => tiptap.core.Extension.create({
        name: 'cpTweaksPasteCleanup',
        addProseMirrorPlugins () {
            return [
                new tiptap.pm.state.Plugin({
                    props: { transformPastedHTML: stripAlignment },
                }),
            ]
        },
    }))
})
