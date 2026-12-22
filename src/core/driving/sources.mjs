/**
 * Officieel bronnenregister en gecontroleerde CBR-examenspecificatie voor
 * POLARIS // RIJBEWIJSACADEMIE (Rijbewijs B, Nederland).
 *
 * Alle feiten zijn op 2026-12-22 geverifieerd aan de hand van officiële
 * Nederlandse overheids- en CBR-bronnen.
 */

export const COURSE_VERSION = '1.0.0';
export const LAST_VERIFIED_DATE = '2026-12-22';

export const CBR_EXAM_SPEC = {
  effectiveSince: '2025-04-07',
  lastVerified: LAST_VERIFIED_DATE,
  scoredQuestions: 50,
  unscoredTestQuestions: 2,
  practiceQuestionsBeforeExam: 2,
  standardDurationMinutes: 30,
  standardDurationSeconds: 1800,
  extendedDurationMinutes: 45,
  cbrPassScore: 44,
  cbrMaxMistakes: 6,
  theoryValidityMonths: 18,
  strictPolarisStreakTarget: 5,
  strictPolarisScoreTarget: 50,
  formatSummary:
    'Eén doorlopend examen van 50 reguliere examenvragen (+ 2 niet-meetellende testvragen en 2 oefenvragen vooraf) binnen 30 minuten. Oude losse Gevaarherkenning met stilstaande foto’s is sinds 7 april 2025 vervangen door geïntegreerde vragen met korte animatiefilmpjes.',
  disclaimer:
    'Het behalen van de strenge POLARIS-beheersingsnorm (5 opeenvolgende volledige oefenexamens met 50/50 en alle 10 modules beheerst) toont een zeer hoog kennisniveau aan, maar geeft geen absolute garantie op slagen voor het echte CBR-examen. Oefenvragen in POLARIS zijn origineel samengesteld op basis van officiële wetgeving en zijn geen echte CBR-examenvragen.',
};

export const OFFICIAL_SOURCES = {
  cbr: {
    id: 'cbr',
    name: 'CBR — Theorie-examen auto (Rijbewijs B)',
    url: 'https://www.cbr.nl/',
    scope: 'Actuele examenopzet (50 vragen, 30 min, 44 goed sinds 7 april 2025), examenonderwerpen, 1,5 jaar geldigheid en 2toDrive.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  rvv1990: {
    id: 'rvv1990',
    name: 'RVV 1990 (Reglement verkeersregels en verkeerstekens 1990)',
    url: 'https://wetten.overheid.nl/BWBR0004825',
    scope: 'Wettelijke verkeersregels: plaats op de weg, inhalen (art. 11), voorrang (art. 15), colonnes/uitvaart (art. 16), afslaan (art. 18), snelheid (art. 20–22, 45), stilstaan/parkeren (art. 23–26), verlichting (art. 32–35), rotondes (art. 47–48), voetgangers/blinden (art. 49), voorrangsvoertuigen (art. 50), bijzondere manoeuvres (art. 54), bussen (art. 56), telefoon (art. 61a), hiërarchie (art. 62–64, 82) en verkeersborden (Bijlage 1).',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  regeling_voertuigen: {
    id: 'regeling_voertuigen',
    name: 'Regeling voertuigen (Wettenbank Overheid)',
    url: 'https://wetten.overheid.nl/BWBR0025798',
    scope: 'Technische eisen personenauto’s en aanhangwagens: profieldiepte banden (1,6 mm), uitstekende lading (art. 5.18.12–5.18.13, max 1 m voor/achter bij personenauto), verlichting en mistachterlicht aanhangwagens.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  rijksoverheid: {
    id: 'rijksoverheid',
    name: 'Rijksoverheid — Verkeer en vervoer',
    url: 'https://www.rijksoverheid.nl/',
    scope: 'Maximumsnelheden (100 km/u 06:00–19:00 vs 120/130 km/u 19:00–06:00, aanhanger 90 km/u), alcohollimieten (0,2‰ beginnend / 0,5‰ ervaren), rijbewijs B aanhangwagen (750 kg / 3500 kg), 2toDrive en APK.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  rijkswaterstaat: {
    id: 'rijkswaterstaat',
    name: 'Rijkswaterstaat — Autosnelwegen & Verkeersmanagement',
    url: 'https://www.rijkswaterstaat.nl/',
    scope: 'Matrixborden (rood kruis, groene pijl, spitsstrook), vluchtstrook, pech op de snelweg, ritsen en tunnelveiligheid.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  rdw: {
    id: 'rdw',
    name: 'RDW — APK, Kenteken & Voertuigverplichtingen',
    url: 'https://www.rdw.nl/',
    scope: 'APK-keuringsschema (benzine/elektrisch: 4-2-2-1 jaar; diesel/LPG: 3-1-1 jaar), WA-verzekeringsplicht, kentekenbewijs en maximale trekgewichten.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
  vvn: {
    id: 'vvn',
    name: 'Veilig Verkeer Nederland (VVN)',
    url: 'https://vvn.nl/',
    scope: 'Praktische uitleg verkeersregels, defensief rijden, 2-secondenregel, reactietijd/stopafstand, kwetsbare weggebruikers en dode hoek.',
    verifiedAt: LAST_VERIFIED_DATE,
  },
};

export const MASTERY_META = {
  niet_begonnen: { label: 'Niet begonnen', short: 'Niet begonnen', tagCls: '', order: 0 },
  aan_het_leren: { label: 'Aan het leren', short: 'Leren', tagCls: 'tag-info', order: 1 },
  extra_oefening: { label: 'Extra oefening nodig', short: 'Extra oefening', tagCls: 'tag-danger', order: 2 },
  bijna_beheerst: { label: 'Bijna beheerst', short: 'Bijna', tagCls: 'tag-warn', order: 3 },
  beheerst: { label: 'Beheerst', short: 'Beheerst', tagCls: 'tag-ok', order: 4 },
  geverifieerd: { label: 'Geverifieerd', short: 'Geverifieerd', tagCls: 'tag-boven', order: 5 },
};

export const CHANGE_LOG = [
  {
    version: COURSE_VERSION,
    date: LAST_VERIFIED_DATE,
    summary:
      'Initiële samenstelling van het volledige 10-module curriculum (20 lessen) en originele vragenbank, geverifieerd op het CBR-examenformat sinds 7 april 2025 (50 vragen, 30 min, ≥44 goed) en actueel RVV 1990.',
  },
];
