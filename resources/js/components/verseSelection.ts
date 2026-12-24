export function selectedVerseNumbers(root: ParentNode = document): number[] {
    const selection = window.getSelection();

    if (!selection || selection.isCollapsed || selection.rangeCount === 0 || !selection.toString().trim()) {
        return [];
    }

    const range = selection.getRangeAt(0);
    const numbers: number[] = [];

    root.querySelectorAll<HTMLElement>('[data-verse]').forEach((node) => {
        if (!range.intersectsNode(node)) {
            return;
        }

        const value = Number(node.dataset.verse);
        if (!Number.isNaN(value)) {
            numbers.push(value);
        }
    });

    return numbers;
}

export function selectedTextWithin(verseNumber: number): string | null {
    const selection = window.getSelection();
    const root = document.querySelector(`[data-verse="${verseNumber}"] [data-verse-text]`);

    if (!selection || selection.isCollapsed || selection.rangeCount === 0 || !root) {
        return null;
    }

    const range = selection.getRangeAt(0);
    if (!range.intersectsNode(root)) {
        return null;
    }

    const selected = document.createRange();
    selected.selectNodeContents(root);

    if (range.compareBoundaryPoints(Range.START_TO_START, selected) > 0) {
        selected.setStart(range.startContainer, range.startOffset);
    }

    if (range.compareBoundaryPoints(Range.END_TO_END, selected) < 0) {
        selected.setEnd(range.endContainer, range.endOffset);
    }

    const text = selected.toString().replace(/\s+/g, ' ').trim();

    return text || null;
}
