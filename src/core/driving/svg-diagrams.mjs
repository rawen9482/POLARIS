/**
 * Originele vector-SVG verkeersborden en verkeerssituaties voor POLARIS // RIJBEWIJSACADEMIE.
 * Volledig offline beschikbaar op desktop en iPhone PWA, zonder externe beeldafhankelijkheden.
 */

const DIAGRAMS = {
  // === VERKEERSBORDEN (RVV 1990 Bijlage 1) ===
  sign_b1: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord B1: Voorrangsweg">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <g transform="translate(110,70)">
        <polygon points="0,-54 54,0 0,54 -54,0" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <polygon points="0,-38 38,0 0,38 -38,0" fill="#FACC15" stroke="#111827" stroke-width="2"/>
      </g>
      <text x="110" y="132" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">BORD B1</text>
    </svg>`,

  sign_b6: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord B6: Verleen voorrang aan bestuurders op de kruisende weg">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <polygon points="62,24 158,24 110,108" fill="#FFFFFF" stroke="#DC2626" stroke-width="11" stroke-linejoin="round"/>
      <text x="110" y="132" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">BORD B6</text>
    </svg>`,

  sign_b7: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord B7: STOP">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <polygon points="88,18 132,18 162,48 162,92 132,122 88,122 58,92 58,48" fill="#DC2626" stroke="#FFFFFF" stroke-width="3.5"/>
      <text x="110" y="79" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="800" font-family="sans-serif">STOP</text>
    </svg>`,

  sign_c1: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord C1: Gesloten in beide richtingen voor voertuigen, ruiters en geleiders">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <circle cx="110" cy="66" r="46" fill="#FFFFFF" stroke="#DC2626" stroke-width="12"/>
      <text x="110" y="132" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">BORD C1</text>
    </svg>`,

  sign_c2: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord C2: Eenrichtingsweg, in deze richting gesloten">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <circle cx="110" cy="66" r="48" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
      <rect x="74" y="57" width="72" height="18" rx="2" fill="#FFFFFF"/>
      <text x="110" y="132" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">BORD C2</text>
    </svg>`,

  sign_e1_e2: `
    <svg viewBox="0 0 320 140" class="driving-svg" role="img" aria-label="Vergelijking bord E1 parkeerverbod en bord E2 stilstaanverbod">
      <rect width="320" height="140" rx="4" fill="#0A0E17"/>
      <g transform="translate(88,64)">
        <circle cx="0" cy="0" r="42" fill="#1D4ED8" stroke="#DC2626" stroke-width="9"/>
        <line x1="-29" y1="-29" x2="29" y2="29" stroke="#DC2626" stroke-width="9"/>
        <text x="0" y="64" text-anchor="middle" fill="#42C8FF" font-size="11" font-family="monospace">E1: PARKEREN VERBODEN</text>
      </g>
      <g transform="translate(232,64)">
        <circle cx="0" cy="0" r="42" fill="#1D4ED8" stroke="#DC2626" stroke-width="9"/>
        <line x1="-29" y1="-29" x2="29" y2="29" stroke="#DC2626" stroke-width="9"/>
        <line x1="29" y1="-29" x2="-29" y2="29" stroke="#DC2626" stroke-width="9"/>
        <text x="0" y="64" text-anchor="middle" fill="#FF405C" font-size="11" font-family="monospace">E2: STILSTAAN VERBODEN</text>
      </g>
    </svg>`,

  sign_f1: `
    <svg viewBox="0 0 220 140" class="driving-svg" role="img" aria-label="Verkeersbord F1: Verbod voor motorvoertuigen om elkaar onderling in te halen">
      <rect width="220" height="140" rx="4" fill="#0A0E17"/>
      <circle cx="110" cy="66" r="46" fill="#FFFFFF" stroke="#DC2626" stroke-width="10"/>
      <rect x="78" y="54" width="24" height="24" rx="4" fill="#DC2626"/>
      <rect x="118" y="54" width="24" height="24" rx="4" fill="#111827"/>
      <text x="110" y="132" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">BORD F1</text>
    </svg>`,

  sign_g1_g3: `
    <svg viewBox="0 0 320 140" class="driving-svg" role="img" aria-label="Vergelijking bord G1 autosnelweg en bord G3 autoweg">
      <rect width="320" height="140" rx="4" fill="#0A0E17"/>
      <g transform="translate(36,16)">
        <rect width="98" height="92" rx="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
        <path d="M24 80 L40 20 M74 80 L58 20" stroke="#FFFFFF" stroke-width="6"/>
        <rect x="14" y="42" width="70" height="8" fill="#FFFFFF"/>
        <line x1="49" y1="22" x2="49" y2="80" stroke="#93C5FD" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="49" y="114" text-anchor="middle" fill="#42C8FF" font-size="11" font-family="monospace">G1: AUTOSNELWEG</text>
      </g>
      <g transform="translate(186,16)">
        <rect width="98" height="92" rx="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="2.5"/>
        <rect x="26" y="42" width="46" height="24" rx="5" fill="#FFFFFF"/>
        <path d="M33 42 L40 28 L58 28 L65 42 Z" fill="#FFFFFF"/>
        <circle cx="36" cy="68" r="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="62" cy="68" r="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
        <text x="49" y="114" text-anchor="middle" fill="#42C8FF" font-size="11" font-family="monospace">G3: AUTOWEG</text>
      </g>
    </svg>`,

  sign_g5: `
    <svg viewBox="0 0 240 140" class="driving-svg" role="img" aria-label="Verkeersbord G5: Erf (maximumsnelheid 15 km/u)">
      <rect width="240" height="140" rx="4" fill="#0A0E17"/>
      <rect x="44" y="14" width="152" height="98" rx="6" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
      <polygon points="62,56 80,38 98,56 98,84 62,84" fill="#FFFFFF"/>
      <circle cx="122" cy="48" r="7" fill="#FFFFFF"/>
      <line x1="122" y1="55" x2="122" y2="78" stroke="#FFFFFF" stroke-width="4"/>
      <rect x="142" y="64" width="38" height="18" rx="3" fill="#FFFFFF"/>
      <text x="120" y="131" text-anchor="middle" fill="#42C8FF" font-size="10.5" font-family="monospace">G5: ERF (MAX 15 KM/U)</text>
    </svg>`,

  // === VERKEERSSITUATIES (BOVENAANZICHT) ===
  sit_equal_right: `
    <svg viewBox="0 0 340 200" class="driving-svg" role="img" aria-label="Gelijkwaardig kruispunt: auto A (blauw) onder, auto B (rood) rechts">
      <rect width="340" height="200" rx="4" fill="#0A0E17"/>
      <rect x="130" y="0" width="80" height="200" fill="#1E293B"/>
      <rect x="0" y="62" width="340" height="76" fill="#1E293B"/>
      <line x1="170" y1="0" x2="170" y2="62" stroke="#64748B" stroke-dasharray="6 6" stroke-width="1.5"/>
      <line x1="170" y1="138" x2="170" y2="200" stroke="#64748B" stroke-dasharray="6 6" stroke-width="1.5"/>
      <line x1="0" y1="100" x2="130" y2="100" stroke="#64748B" stroke-dasharray="6 6" stroke-width="1.5"/>
      <line x1="210" y1="100" x2="340" y2="100" stroke="#64748B" stroke-dasharray="6 6" stroke-width="1.5"/>
      <!-- Auto A (blauw, onder, rechtdoor) -->
      <rect x="178" y="150" width="22" height="36" rx="4" fill="#42C8FF"/>
      <text x="189" y="172" text-anchor="middle" fill="#080B12" font-size="11" font-weight="800">A</text>
      <path d="M189 145 L189 116" stroke="#42C8FF" stroke-width="2.5" marker-end="url(#arrB)"/>
      <!-- Auto B (rood, rechts, rechtdoor) -->
      <rect x="242" y="70" width="36" height="22" rx="4" fill="#FF405C"/>
      <text x="260" y="85" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">B</text>
      <path d="M236 81 L204 81" stroke="#FF405C" stroke-width="2.5"/>
      <text x="14" y="188" fill="#8996AA" font-size="10" font-family="monospace">GELIJKWAARDIG KRUISPUNT · GEEN BORDEN</text>
    </svg>`,

  sit_unpaved: `
    <svg viewBox="0 0 340 200" class="driving-svg" role="img" aria-label="Kruispunt verharde weg en onverharde zandweg van rechts">
      <rect width="340" height="200" rx="4" fill="#0A0E17"/>
      <rect x="130" y="0" width="80" height="200" fill="#1E293B"/>
      <rect x="210" y="68" width="130" height="64" fill="#785A3A"/>
      <text x="276" y="124" text-anchor="middle" fill="#FDE68A" font-size="9.5" font-family="monospace">ONVERHARD</text>
      <!-- Auto A (blauw, verhard) -->
      <rect x="178" y="148" width="22" height="36" rx="4" fill="#42C8FF"/>
      <text x="189" y="170" text-anchor="middle" fill="#080B12" font-size="11" font-weight="800">A</text>
      <!-- Auto B (rood, onverhard van rechts) -->
      <rect x="240" y="76" width="36" height="22" rx="4" fill="#FF405C"/>
      <text x="258" y="91" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">B</text>
      <text x="14" y="188" fill="#8996AA" font-size="10" font-family="monospace">ART. 15 LID 2A: VERHARD GAAT VOOR ONVERHARD</text>
    </svg>`,

  sit_turn_cyclist: `
    <svg viewBox="0 0 340 200" class="driving-svg" role="img" aria-label="Auto slaat rechtsaf, fietser rijdt rechtdoor op dezelfde weg">
      <rect width="340" height="200" rx="4" fill="#0A0E17"/>
      <rect x="108" y="0" width="104" height="200" fill="#1E293B"/>
      <rect x="190" y="0" width="22" height="200" fill="#7F1D1D" opacity="0.7"/>
      <rect x="212" y="66" width="128" height="68" fill="#1E293B"/>
      <!-- Auto A (blauw, slaat rechtsaf) -->
      <rect x="158" y="144" width="22" height="36" rx="4" fill="#42C8FF"/>
      <text x="169" y="166" text-anchor="middle" fill="#080B12" font-size="11" font-weight="800">A</text>
      <path d="M169 140 Q169 102 225 102" fill="none" stroke="#42C8FF" stroke-width="2.5" stroke-dasharray="4 3"/>
      <!-- Fietser B (groen, rechtdoor rechts naast auto) -->
      <rect x="196" y="140" width="10" height="26" rx="3" fill="#34D399"/>
      <text x="201" y="134" text-anchor="middle" fill="#34D399" font-size="10" font-weight="800">F</text>
      <path d="M201 136 L201 52" stroke="#34D399" stroke-width="2.5"/>
      <text x="12" y="188" fill="#8996AA" font-size="10" font-family="monospace">ART. 18: RECHTDOOR OP DEZELFDE WEG GAAT VOOR</text>
    </svg>`,

  sit_tram: `
    <svg viewBox="0 0 340 200" class="driving-svg" role="img" aria-label="Gelijkwaardig kruispunt met tram van links en auto van rechts">
      <rect width="340" height="200" rx="4" fill="#0A0E17"/>
      <rect x="130" y="0" width="80" height="200" fill="#1E293B"/>
      <rect x="0" y="62" width="340" height="76" fill="#1E293B"/>
      <line x1="0" y1="92" x2="340" y2="92" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="0" y1="108" x2="340" y2="108" stroke="#94A3B8" stroke-width="1.5"/>
      <!-- Tram van links -->
      <rect x="24" y="88" width="76" height="24" rx="4" fill="#F59E0B"/>
      <text x="62" y="104" text-anchor="middle" fill="#080B12" font-size="11" font-weight="800">TRAM</text>
      <!-- Auto onder -->
      <rect x="178" y="148" width="22" height="36" rx="4" fill="#42C8FF"/>
      <text x="189" y="170" text-anchor="middle" fill="#080B12" font-size="11" font-weight="800">A</text>
      <text x="14" y="188" fill="#8996AA" font-size="10" font-family="monospace">ART. 15 LID 2B: TRAM HEEFT VOORRANG (OOK VAN LINKS)</text>
    </svg>`,

  sit_matrix: `
    <svg viewBox="0 0 340 150" class="driving-svg" role="img" aria-label="Autosnelweg met matrixborden: groene pijl links/midden en rood kruis rechts">
      <rect width="340" height="150" rx="4" fill="#0A0E17"/>
      <rect x="20" y="76" width="300" height="62" fill="#1E293B"/>
      <line x1="120" y1="76" x2="120" y2="138" stroke="#E2E8F0" stroke-dasharray="8 6" stroke-width="1.5"/>
      <line x1="220" y1="76" x2="220" y2="138" stroke="#E2E8F0" stroke-dasharray="8 6" stroke-width="1.5"/>
      <!-- Matrix 1: Groene pijl -->
      <rect x="44" y="16" width="52" height="44" rx="4" fill="#05070C" stroke="#334155" stroke-width="2"/>
      <path d="M70 24 L70 50 M60 40 L70 51 L80 40" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Matrix 2: Groene pijl -->
      <rect x="144" y="16" width="52" height="44" rx="4" fill="#05070C" stroke="#334155" stroke-width="2"/>
      <path d="M170 24 L170 50 M160 40 L170 51 L180 40" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Matrix 3: Rood kruis -->
      <rect x="244" y="16" width="52" height="44" rx="4" fill="#05070C" stroke="#FF405C" stroke-width="2"/>
      <path d="M258 26 L282 50 M282 26 L258 50" stroke="#FF405C" stroke-width="4.5" stroke-linecap="round"/>
      <text x="170" y="130" text-anchor="middle" fill="#8996AA" font-size="10" font-family="monospace">ROOD KRUIS = RIJSTROOK DIRECT VERBODEN</text>
    </svg>`,

  sit_stop_distance: `
    <svg viewBox="0 0 360 150" class="driving-svg" role="img" aria-label="Schema stopafstand = reactieafstand + remweg">
      <rect width="360" height="150" rx="4" fill="#0A0E17"/>
      <text x="180" y="24" text-anchor="middle" fill="#EAF2FF" font-size="11.5" font-weight="700" font-family="monospace">STOPAFSTAND = REACTIEAFSTAND + REMWEG</text>
      <!-- Reactieafstand -->
      <rect x="24" y="48" width="110" height="28" rx="3" fill="rgba(66,200,255,0.22)" stroke="#42C8FF" stroke-width="1.5"/>
      <text x="79" y="66" text-anchor="middle" fill="#42C8FF" font-size="10.5" font-family="monospace">REACTIE (~1s)</text>
      <!-- Remweg -->
      <rect x="138" y="48" width="198" height="28" rx="3" fill="rgba(255,64,92,0.22)" stroke="#FF405C" stroke-width="1.5"/>
      <text x="237" y="66" text-anchor="middle" fill="#FF405C" font-size="10.5" font-family="monospace">REMWEG (~(v/10)² / 2)</text>
      <!-- Voorbeeld -->
      <text x="24" y="102" fill="#8996AA" font-size="10" font-family="monospace">50 km/u: ~15 m reactie + ~12,5 m rem = ~27,5 m</text>
      <text x="24" y="120" fill="#8996AA" font-size="10" font-family="monospace">100 km/u: ~30 m reactie + ~50 m rem = ~80 m (2x sneller = 4x remweg!)</text>
    </svg>`,

  sit_parking_lines: `
    <svg viewBox="0 0 340 150" class="driving-svg" role="img" aria-label="Gele doorgetrokken streep vs gele onderbroken streep langs de stoeprand">
      <rect width="340" height="150" rx="4" fill="#0A0E17"/>
      <rect x="20" y="24" width="300" height="34" rx="2" fill="#1E293B"/>
      <line x1="20" y1="56" x2="320" y2="56" stroke="#FACC15" stroke-width="6"/>
      <text x="170" y="44" text-anchor="middle" fill="#FF405C" font-size="10.5" font-family="monospace">DOORGETROKKEN GEEL = STILSTAAN VERBODEN (ART. 23)</text>

      <rect x="20" y="84" width="300" height="34" rx="2" fill="#1E293B"/>
      <line x1="20" y1="116" x2="320" y2="116" stroke="#FACC15" stroke-width="6" stroke-dasharray="18 12"/>
      <text x="170" y="104" text-anchor="middle" fill="#42C8FF" font-size="10.5" font-family="monospace">ONDERBROKEN GEEL = PARKEREN VERBODEN (ART. 24)</text>
    </svg>`,

  sit_roundabout: `
    <svg viewBox="0 0 320 180" class="driving-svg" role="img" aria-label="Tweestrooks rotonde met rijstrookkeuze en rechts inhalen">
      <rect width="320" height="180" rx="4" fill="#0A0E17"/>
      <circle cx="160" cy="90" r="64" fill="none" stroke="#1E293B" stroke-width="34"/>
      <circle cx="160" cy="90" r="64" fill="none" stroke="#64748B" stroke-dasharray="6 6" stroke-width="1.5"/>
      <circle cx="160" cy="90" r="34" fill="#0F172A" stroke="#42C8FF" stroke-width="1.5"/>
      <text x="160" y="94" text-anchor="middle" fill="#42C8FF" font-size="10" font-family="monospace">ROTONDE</text>
      <!-- Auto buitenbaan (rechts) -->
      <circle cx="228" cy="90" r="8" fill="#42C8FF"/>
      <!-- Auto binnenbaan (links) -->
      <circle cx="206" cy="70" r="8" fill="#FF405C"/>
      <text x="160" y="172" text-anchor="middle" fill="#8996AA" font-size="9.5" font-family="monospace">ART. 47/48: OP ROTONDE MAG RECHTS INHALEN · RICHTING BIJ VERLATEN</text>
    </svg>`,

  sit_manual_gears: `
    <svg viewBox="0 0 420 150" class="driving-svg" role="img" aria-label="Schema schakelpatroon 1 t/m 5 + R en koppelingsfunctie">
      <rect width="420" height="150" rx="4" fill="#0A0E17"/>
      <g transform="translate(26,24)" stroke="#42C8FF" stroke-width="2.5" fill="none">
        <line x1="20" y1="20" x2="20" y2="84"/>
        <line x1="65" y1="20" x2="65" y2="84"/>
        <line x1="110" y1="20" x2="110" y2="84"/>
        <line x1="20" y1="52" x2="110" y2="52"/>
      </g>
      <g fill="#EAF2FF" font-size="11" font-family="monospace" font-weight="700" text-anchor="middle">
        <text x="46" y="38">1</text><text x="91" y="38">3</text><text x="136" y="38">5</text>
        <text x="46" y="122">2</text><text x="91" y="122">4</text><text x="136" y="122" fill="#FF405C">R</text>
      </g>
      <g fill="#8996AA" font-size="10" font-family="monospace">
        <text x="174" y="42" fill="#42C8FF">KOPPELING = MOTOR LOSKOPPELEN</text>
        <text x="174" y="64">LAGE VERSNELLING = VEEL KRACHT</text>
        <text x="174" y="84">HOGE VERSNELLING = LAAG TOERENTAL</text>
        <text x="174" y="106" fill="#FF405C">MOTORREMMEN: GAS LOS, KOPPELING OP</text>
      </g>
    </svg>`,
};

export function renderDrivingDiagram(diagramId) {
  if (!diagramId || !DIAGRAMS[diagramId]) return '';
  return `<div class="driving-diagram-box">${DIAGRAMS[diagramId]}</div>`;
}

export function listDiagramIds() {
  return Object.keys(DIAGRAMS);
}
