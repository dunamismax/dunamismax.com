<script lang="ts">
    // Line icons drawn as paths: no image file and no icon font.
    const paths = {
        window: ['M5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11A2.5 2.5 0 0 1 5.5 4z', 'M3 9h18', 'M6.5 6.5h.01', 'M9.5 6.5h.01'],
        code: ['M8 7l-5 5 5 5', 'M16 7l5 5-5 5', 'M13.5 5l-3 14'],
        server: ['M5.5 4h13A2.5 2.5 0 0 1 21 6.5v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 8.5v-2A2.5 2.5 0 0 1 5.5 4z', 'M5.5 13h13a2.5 2.5 0 0 1 2.5 2.5v2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-2A2.5 2.5 0 0 1 5.5 13z', 'M7 7.5h.01', 'M7 16.5h.01'],
    } as const;
    let { name }: { name: keyof typeof paths } = $props();
</script>

<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">{#each paths[name] as d (d)}<path {d} />{/each}</svg>
