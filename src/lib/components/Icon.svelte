<script module lang="ts">
    export const paths = {
        window: 'M2 4h20v16H2z M2 9h20 M5 6.5h.1 M8 6.5h.1 M6 13h5 M6 16h3 M14 13h4v3h-4z',
        code: 'm7 7-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
        server: 'M2 3h20v7H2z M2 14h20v7H2z M5 6.5h.1 M5 17.5h.1 M14 6.5h5 M14 17.5h5',
        globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
        layers: 'm12 2 10 5-10 5L2 7z M2 12l10 5 10-5 M2 17l10 5 10-5',
        briefcase: 'M2 7h20v14H2z M8 7V3h8v4 M2 11l9 2h2l9-2 M12 12v3',
        arrow: 'M4 12h16 M13 5l7 7-7 7',
        diagonal: 'M5 19 19 5 M6 5h13v13',
        mail: 'M2 5h20v14H2z M2 6l10 7 10-7',
        book: 'M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
        terminal: 'M2 4h20v16H2z M6 9l3 3-3 3 M12 15h5',
        cards: 'M4 8 2 7l3-5 10 3 M9 6l12 2-2 14-12-2z M14.4 11l2 3-3 2-2-3z',
    } as const;
</script>

<script lang="ts">
    let { name }: { name: keyof typeof paths } = $props();
</script>

<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>
