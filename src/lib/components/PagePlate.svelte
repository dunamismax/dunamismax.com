<script lang="ts">
    import { paths } from './Icon.svelte';
    let { symbol }: { symbol: 'window' | 'layers' | 'briefcase' | 'book' | 'mail' | 'terminal' } = $props();
</script>

<svg class="page-plate" viewBox="0 0 410 340" aria-hidden="true" fill="none" stroke-linejoin="round">
    <defs>
        <linearGradient id="panel" x2="1" y2="1">
            <stop stop-color="#3b506b" />
            <stop offset="1" stop-color="#0d1726" />
        </linearGradient>
        <path id="base" d="M46 217 205 135 364 217 205 299Z"/>
    </defs>
    <path d="M17 201 252 323M393 201 158 323M17 237 265 109M393 237 145 109M46 148v113m318-113v113M205 38v294"
        stroke="currentColor" opacity=".55" stroke-dasharray="4 5"/>
    <g stroke="var(--trace)" stroke-width="1.5">
        <path d="M160 201 47 143V96L18 81M256 197l98-50V94l33-17M140 175l-78-40v-31m212 64 65-34v-24"/>
        {#each [[18,81],[387,77],[62,104],[339,110]] as point}
            <circle cx={point[0]} cy={point[1]} r="3.5"/>
        {/each}
    </g>
    <path d="M46 217v16l159 82 159-82v-16" fill="#152436" stroke="#728598" stroke-width="2"/>
    <use href="#base" fill="url(#panel)" stroke="#a8b5c6" stroke-width="2"/>
    <use href="#base" transform="translate(31 32.5) scale(.85)" stroke="#677f9c" stroke-width="1.5"/>
    <path d="M99 251 205 305 321 245M143 255l43-22 21 11 58-30M165 261l25-13 17 9 23-12" stroke="#ffc15d" stroke-width="2"/>
    <g transform="matrix(1 .46 0 1 107 20)">
        <rect x="15" y="-14" width="183" height="151" rx="10" fill="url(#panel)" stroke="#7c90a5" stroke-width="2"/>
        <rect width="183" height="151" rx="10" fill="url(#panel)" stroke="#ffc15d" stroke-width="2"/>
        <path d="M0 25h183" stroke="#8da2ba" stroke-width="1.5"/>
        <path d="M14 13h.1m10 0h.1m10 0h.1" stroke="#ffc15d" stroke-width="5" stroke-linecap="round"/>
        <path class="panel-symbol" transform="translate(43 39) scale(4)" d={paths[symbol]} />
    </g>
</svg>
