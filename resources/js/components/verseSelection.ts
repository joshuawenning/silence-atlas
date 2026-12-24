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
