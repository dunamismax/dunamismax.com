<!-- Exploded view of a site, its code and the host. All three planes share
     the same projection so the mounting points line up at every scale. -->
<svg class="stack-diagram" viewBox="0 0 600 610" fill="none" stroke-linejoin="round" aria-hidden="true">
    <defs>
        <linearGradient id="glass" x2=".85" y2="1">
            <stop stop-color="#41556d" />
            <stop offset=".48" stop-color="#24354c" />
            <stop offset="1" stop-color="#101b2b" />
        </linearGradient>
        <linearGradient id="metal">
            <stop stop-color="#18283b" />
            <stop offset=".55" stop-color="#30455a" />
            <stop offset="1" stop-color="#192638" />
        </linearGradient>
        <linearGradient id="bevel">
            <stop stop-color="#40546b" />
            <stop offset=".53" stop-color="#1c2b40" />
            <stop offset=".54" stop-color="#09111d" />
            <stop offset="1" stop-color="#23354b" />
        </linearGradient>
        <linearGradient id="rim">
            <stop stop-color="#9aabba" />
            <stop offset=".48" stop-color="#ffe1a0" />
            <stop offset="1" stop-color="#ffa626" />
        </linearGradient>
        <radialGradient id="light">
            <stop stop-color="#ffb026" stop-opacity=".8" />
            <stop offset="1" stop-color="#ff9e20" stop-opacity="0" />
        </radialGradient>
        <pattern id="vents" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.7" fill="#050b13"/>
        </pattern>
        <pattern id="mesh" width="15" height="15" patternUnits="userSpaceOnUse">
            <path d="M0 15V0H15" stroke="#91a9c9" stroke-opacity=".26"/>
        </pattern>
        <g id="led">
            <circle r="13" fill="url(#light)" />
            <circle r="3" fill="#ffbd44" stroke="#ffedbe" stroke-width="1.25" />
        </g>
        <g id="rail">
            <rect width="240" height="210" rx="10" transform="matrix(.92 .47 -.92 .47 286 0)" fill="url(#glass)" stroke="#7890a9" stroke-width="1.6"/>
            <path d="M98 104 304 209Q314 214 324 209L502 118Q507 115 501 110V136Q506 142 502 145L324 236Q314 241 304 236L98 131Q93 128 97 123V96Q93 101 98 104Z" fill="url(#bevel)" stroke="#73879f"/>
            <g transform="matrix(.92 .47 0 1 102 108)">
                <rect x="3" y="5" width="161" height="17" rx="3" fill="#0b1522" stroke="#516277"/>
                {#each [8, 61, 114] as start}
                    <rect x={start} y="8" width="44" height="11" rx="1.5" fill="#223448" stroke="#546679"/>
                    <path transform={'translate(' + start + ' 0)'} d="M4 13.5H29" stroke="#0a121d" stroke-width="4"/>
                    <circle cx={start+38} cy="13.5" r="1.7" fill="#ffc769"/>
                {/each}
                <use href="#led" x="182" y="13"/>
                <use href="#led" x="194" y="13"/>
                <circle cx="213" cy="13" r="6" stroke="#88a2be"/>
                <path d="M213 9v5" stroke="#ffcb68" stroke-width="2"/>
            </g>
            <g transform="matrix(.92 -.47 0 1 329 207)">
                <rect x="0" y="5" width="141" height="17" fill="url(#vents)"/>
                <path d="M154 10h24m-24 6h24" stroke="#607892" stroke-width="2"/>
            </g>
        </g>
        <path id="edge" d="M97 96V106Q94 111 99 114L304 219Q314 224 324 219L501 128Q506 125 502 120V110" fill="url(#bevel)" stroke="url(#rim)" stroke-width="1.2"/>
    </defs>

    <!-- Registration lines and traces behind the assembly. -->
    <g stroke="currentColor" stroke-width="1">
        <path opacity=".35" d="M18 390 544 121M36 267 576 543M55 520 580 252M62 119 581 384M94 60v438M506 82v430M314 12v587M286 4v573" stroke-dasharray="4 6"/>
        <path opacity=".55" d="M8 428 326 590 585 458M45 450l-21 11 218 111M396 573l135-69M11 160l134-68m318 12 117 60M48 216 13 198m505 65 66-34"/>
        {#each [[52,108],[545,51],[565,402],[97,540],[443,553],[26,308],[154,48]] as point}
            <path transform={'translate(' + point.join(' ') + ')'} d="M-6 0H6M0-6V6"/>
        {/each}
    </g>
    <g class="traces" stroke-width="1.5">
        <path d="M153 403 64 449v38l-38 20m122-90-72 37v42l-22 11M412 419l122 62v29l28 14M443 246l97-50v-53l31-16M161 194 55 140V82M93 306l-51-26v-47L20 222M469 320l88 45v44l28 14"/>
        <path d="M90 322 29 291v-30m408-33 89-45v-57l19-10M477 312l94 48v42"/>
        {#each [[26,507],[54,507],[562,524],[571,127],[55,82],[20,222],[585,423],[29,261],[545,116],[571,402]] as point}
            <circle cx={point[0]} cy={point[1]} r="3.5" fill="var(--bg)"/>
        {/each}
    </g>

    <!-- Two server chassis. -->
    <use href="#rail" y="336"/>
    <use href="#rail" y="302"/>
    <g transform="matrix(.92 .47 -.92 .47 286 302)">
        <rect x="12" y="12" width="216" height="186" rx="5" fill="url(#mesh)" stroke="#778899"/>
        <path d="M26 170h28l20-20h80l28 28h34M32 182h35l15-15h54l21 21h43M24 150h15l40-40h97l24 24h20M214 119l-30-30H38" stroke="#dd9c46" stroke-width="1.8"/>
        <ellipse cx="121" cy="119" rx="116" ry="79" fill="url(#light)" opacity=".38"/>
        {#each [[26,170],[32,182],[24,150],[214,119],[216,178],[200,188],[220,134]] as point}
            <use href="#led" x={point[0]} y={point[1]}/>
        {/each}
    </g>
    <path d="M97 126v270m405-255v267M314 248v259" stroke="#ffb339" stroke-dasharray="5 6" stroke-width="1.5"/>
    <use href="#led" x="97" y="401"/><use href="#led" x="502" y="415"/><use href="#led" x="314" y="511"/>

    <!-- Code plane. -->
    <use href="#edge" y="174"/>
    <g transform="matrix(.92 .47 -.92 .47 286 174)">
        <rect width="240" height="210" rx="10" fill="#101d30" stroke="url(#rim)" stroke-width="2.4"/>
        <rect x="7" y="7" width="226" height="196" rx="5" fill="url(#mesh)" stroke="#526478"/>
        <g stroke-linecap="round" stroke-width="5">
            <path d="M24 115h24m8 0h12m-32 24h30m-42 24h18m16 0h34m-56 12h19m11 0h10m16 12h35m-93-60h37M184 80h23m-35 12h41m-19 24h19m-34 12h16m-33 23h51" stroke="#637e9a"/>
            <path d="M24 151h23m9 0h14m-16 12h17m12 12h29m66-71h20m-24 35h38" stroke="#f1bc66"/>
        </g>
        <path d="m103 97-25 22 25 22m38-44 25 22-25 22m-11-56-17 67" stroke="#ffc05a" stroke-width="10" stroke-linecap="round"/>
    </g>
    <use href="#led" x="314" y="388"/>
    <use href="#led" x="97" y="274"/><use href="#led" x="502" y="288"/>

    <!-- Browser plane with a miniature landscape and page layout. -->
    <use href="#edge" y="24"/>
    <g transform="matrix(.92 .47 -.92 .47 286 24)">
        <rect width="240" height="210" rx="10" fill="url(#glass)" stroke="url(#rim)" stroke-width="2.5"/>
        <path d="M0 26h240" stroke="#9fb1c7" stroke-width="1.6"/>
        <g fill="#ffc25c">
            <circle cx="14" cy="13" r="4"/><circle cx="27" cy="13" r="4"/><circle cx="40" cy="13" r="4"/>
        </g>
        <rect x="58" y="8" width="147" height="10" rx="5" fill="#0f1b2a" stroke="#546378"/>
        <path d="M217 10h11m-11 6h11" stroke="#d5dce7" stroke-width="2"/>
        <rect x="16" y="41" width="208" height="99" rx="4" fill="url(#metal)" stroke="#72859e"/>
        <circle cx="183" cy="68" r="31" fill="url(#light)" opacity=".7"/>
        <circle cx="183" cy="68" r="15" fill="#ffbf4a"/>
        <path d="M106 130 149 70l23 30 17-13 26 43Z" fill="#314760" stroke="#a5b6c9" stroke-width="1.6"/>
        <path d="m149 70-4 30-39 30m39-30 14 6-10-36m40 17-4 28 30 15" stroke="#91a3bf"/>
        <path d="m121 130 42-40 35 40Z" fill="#1b2d41" stroke="#ffc05a" stroke-width="2"/>
        <path d="m163 90-6 28-36 12m36-12 41 12" stroke="#ffc05a"/>
        <path d="M29 61h67M29 74h53" stroke="#f6f4e9" stroke-width="7"/>
        <path d="M29 91h69M29 99h54" stroke="#99a9bd" stroke-width="4"/>
        <rect x="29" y="113" width="39" height="13" rx="2" fill="#ffbb48"/>
        {#each [16,88,160] as x}
            <g transform={'translate(' + x + ' 153)'}>
                <rect width="64" height="41" rx="3" fill="#223349" stroke="#677c95"/>
                <path d="M9 11h13" stroke="#ffc25c" stroke-width="5"/>
                <path d="M9 22h45M9 30h33" stroke="#93a5bb" stroke-width="3.5"/>
            </g>
        {/each}
    </g>
</svg>
