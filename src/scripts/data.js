/**
 * HeritageVault — Structured Domain Data for Services & Research Publications
 * Used by services.html, service-details.html, blog.html, and blog-details.html
 */
window.HV_SERVICES = [
  {
    id: 'stone-conservation',
    code: 'HV-SRV-01',
    category: 'Conservation Lab',
    title: 'Stone & Monument Conservation',
    subtitle: 'Non-invasive laser micro-cleaning, desalination, and structural lime grouting for classical masonry.',
    image: '../assets/images/conservation-lab.jpg',
    leadTime: '6–16 Weeks',
    overview:
      'Our stone conservation unit stabilizes porous travertine, limestone, and sandstone monuments exposed to urban weathering and salt crystallization. Every treatment is preceded by petrographic thin-section analysis and documented to ICOMOS Venice Charter standards.',
    features: [
      'Nd:YAG laser ablation of sulfated black crusts without abrading original tool marks',
      'Cellulose poultice desalination and soluble-salt ion chromatography',
      'Custom-formulated hydraulic nano-lime injection grouting for micro-fissures',
      'Continuous structural inclinometer and moisture telemetry post-treatment'
    ],
    faqs: [
      {
        q: 'How do you match historic mortar color and porosity?',
        a: 'We sample original bedding mortar under polarized light microscopy and formulate breathable lime-pozzolan mixes using local aggregate.'
      },
      {
        q: 'Can conservation proceed while the heritage site remains open to visitors?',
        a: 'Yes. We erect modular, low-impact conservation scaffolding with interpretive signage so visitors can observe active stewardship.'
      },
      {
        q: 'Are all interventions reversible?',
        a: 'Every consolidant and protective shelter coating is selected for long-term chemical compatibility and reversibility.'
      }
    ],
    tiers: [
      { name: 'Diagnostic Survey', price: '$2,400', period: 'per site', highlights: 'Petrography, salt mapping & 3D condition dossier' },
      { name: 'Sector Stabilization', price: '$9,800', period: 'per campaign', highlights: 'Laser cleaning, poultice desalination & lime grouting' },
      { name: 'Full Monument Stewardship', price: '$24,500', period: 'annual', highlights: 'Complete restoration + 12-month telemetry monitoring' }
    ]
  },
  {
    id: 'stratigraphic-excavation',
    code: 'HV-SRV-02',
    category: 'Field Research',
    title: 'Stratigraphic Excavation & Recording',
    subtitle: 'Full-scale archaeological trenching, context-matrix recording, and artefact provenance logging.',
    image: '../assets/images/excavation-field.jpg',
    leadTime: '8–24 Weeks',
    overview:
      'HeritageVault leads seasonal stratigraphic excavations across Mediterranean and Near Eastern basins. Our field teams combine traditional Harris-matrix recording with real-time total-station surveying and photogrammetric trench modeling.',
    features: [
      'Millimeter-accurate total-station & RTK-GNSS context mapping',
      'Flotation & archaeobotanical soil sampling across every occupation layer',
      'On-site preliminary ceramic typology and conservation first-aid',
      'Open-access digital Harris matrix and GIS layer delivery'
    ],
    faqs: [
      {
        q: 'Do you coordinate excavation permits with national heritage ministries?',
        a: 'Yes. Our legal and academic liaison team prepares full permit dossiers and environmental impact assessments.'
      },
      {
        q: 'How are recovered artefacts housed after excavation?',
        a: 'Small finds are stabilized in our field lab and transferred to designated regional museum repositories with complete catalog IDs.'
      }
    ],
    tiers: [
      { name: 'Evaluation Trenching', price: '$4,200', period: 'per 2 weeks', highlights: 'Test pits, Harris matrix & preliminary report' },
      { name: 'Seasonal Campaign', price: '$16,500', period: 'per 6 weeks', highlights: 'Full trench team, GIS mapping & conservation first-aid' },
      { name: 'Multi-Year Consortium', price: '$42,000', period: 'per year', highlights: 'Multi-sector excavation + monograph publication' }
    ]
  },
  {
    id: 'digital-archiving',
    code: 'HV-SRV-03',
    category: 'Digital Archives',
    title: 'Digital Archiving, RTI & 3D Epigraphy',
    subtitle: 'High-resolution photogrammetry, multispectral manuscript imaging, and IIIF repository publishing.',
    image: '../assets/images/digital-archive-artefacts.jpg',
    leadTime: '3–8 Weeks',
    overview:
      'We transform fragile inscriptions, glass-plate negatives, and palimpsest manuscripts into permanent, scholarly digital twins. All assets are archived in uncompressed TIFF and E57 point-cloud formats with persistent DOIs.',
    features: [
      'Reflectance Transformation Imaging (RTI) for eroded limestone inscriptions',
      'Multispectral UV/IR capture to recover faded inks on parchment codices',
      'Sub-millimeter structured-light 3D scanning for museum artefacts',
      'IIIF-compliant online viewer and long-term checksum vault storage'
    ],
    faqs: [
      {
        q: 'Is multispectral imaging safe for fragile medieval vellum?',
        a: 'Yes. We use cool, narrow-band LED illumination with zero UV heat exposure and cradle-supported non-contact capture.'
      },
      {
        q: 'What file formats are delivered to partner institutions?',
        a: 'Institutions receive archival 16-bit TIFFs, OBJ/E57 3D meshes, Dublin Core metadata XML, and web-ready IIIF manifests.'
      }
    ],
    tiers: [
      { name: 'Collection Batch (50 items)', price: '$1,850', period: 'one-time', highlights: '400 DPI archival capture + metadata indexing' },
      { name: 'Epigraphy & RTI Suite', price: '$5,400', period: 'per site', highlights: '3D meshes, RTI relighting files & IIIF hosting' },
      { name: 'Institutional Vault', price: '$12,000', period: 'annual', highlights: 'Unlimited digitization + multispectral manuscript lab' }
    ]
  },
  {
    id: 'lidar-geophysics',
    code: 'HV-SRV-04',
    category: 'Remote Sensing',
    title: 'Aerial LiDAR & Subsurface Geophysics',
    subtitle: 'Non-destructive ground-penetrating radar, magnetometry, and drone LiDAR for buried urban grids.',
    image: '../assets/images/hero-monument.jpg',
    leadTime: '2–5 Weeks',
    overview:
      'Before breaking ground, our geophysics unit maps buried walls, aqueducts, and kiln complexes across hectares of terrain—allowing research directors to target trenches with surgical precision.',
    features: [
      'Multi-frequency Ground-Penetrating Radar (GPR) depth slicing to 4.5 meters',
      'UAV-mounted LiDAR canopy penetration for forested archaeological parks',
      'Fluxgate gradiometer magnetometry for buried hearths and brick structures',
      'Integrated QGIS deliverable with anomaly confidence scoring'
    ],
    faqs: [
      {
        q: 'How deep can GPR detect masonry foundations?',
        a: 'Depending on soil conductivity, our dual-antenna arrays resolve stone structures reliably between 0.3m and 4.5m depth.'
      }
    ],
    tiers: [
      { name: '1-Hectare Survey', price: '$2,900', period: 'per survey', highlights: 'GPR + magnetometry grid & GIS anomaly map' },
      { name: 'Corridor LiDAR + GPR', price: '$7,600', period: 'up to 10 ha', highlights: 'Drone LiDAR DEM + subsurface depth slices' },
      { name: 'Regional Landscape', price: '$18,500', period: 'custom', highlights: 'Full basin remote sensing & predictive modeling' }
    ]
  },
  {
    id: 'pigment-fresco',
    code: 'HV-SRV-05',
    category: 'Conservation Lab',
    title: 'Pigment & Fresco Stabilization',
    subtitle: 'Raman spectroscopy and micro-consolidation for subterranean mural paintings and polychrome plaster.',
    image: '../assets/images/conservation-lab.jpg',
    leadTime: '4–12 Weeks',
    overview:
      'Subterranean necropolises and Roman villas preserve delicate mineral pigments—cinnabar, Egyptian blue, and yellow ochre—that degrade rapidly upon humidity shifts. We stabilize detachment pockets and regulate micro-climates.',
    features: [
      'Portable Raman and XRF pigment identification without paint sampling',
      'Lime-casein and Paraloid-free micro-injection for delaminating plaster',
      'Bio-deterioration mapping and gentle enzymatic cleaning'
    ],
    faqs: [
      {
        q: 'Can faded frescoes be visually reconstructed?',
        a: 'We follow strict minimal-retouching ethics (tratteggio) only where structural readability is compromised, never inventing lost motifs.'
      }
    ],
    tiers: [
      { name: 'Pigment Diagnostics', price: '$2,100', period: 'per chamber', highlights: 'Raman/XRF report & humidity risk profile' },
      { name: 'Fresco Consolidation', price: '$8,400', period: 'per wall', highlights: 'Plaster reattachment & bio-cleaning' },
      { name: 'Climate Vault Setup', price: '$19,000', period: 'turnkey', highlights: 'Full chamber stabilization + telemetry' }
    ]
  },
  {
    id: 'guided-academic-visits',
    code: 'HV-SRV-06',
    category: 'Public Heritage',
    title: 'Scholar-Led Guided Visits & Seminars',
    subtitle: 'Curated access to active excavation trenches, conservation studios, and rare manuscript vaults.',
    image: '../assets/images/hero-monument.jpg',
    leadTime: 'Scheduled Weekly',
    overview:
      'HeritageVault opens its active research sites and laboratories to university cohorts, architectural historians, and cultural patrons through small-group visits led directly by our field conservators.',
    features: [
      'Behind-the-scenes access to active conservation benches and RTI labs',
      'Private trench briefings with lead stratigraphic archaeologists',
      'Custom syllabus alignment for university classics & architecture courses'
    ],
    faqs: [
      {
        q: 'How many participants can join a guided conservation tour?',
        a: 'To protect fragile surfaces, groups are capped at 12 participants per conservator.'
      }
    ],
    tiers: [
      { name: 'Individual / Small Group', price: '$45', period: 'per visitor', highlights: '90-minute monument & trench briefing' },
      { name: 'University Seminar', price: '$650', period: 'up to 15', highlights: 'Half-day lab + archive hands-on session' },
      { name: 'Patron Immersion', price: '$2,200', period: 'full day', highlights: 'Private director tour + field camp luncheon' }
    ]
  }
];

window.HV_ARTICLES = [
  {
    id: 'flavian-travertine-mortar',
    title: 'Mortar Provenance and Seismic Resilience in Flavian Travertine Arcades',
    category: 'Conservation',
    author: 'Dr. Elena Vance & Prof. Marco Bellini',
    date: 'November 18, 2026',
    readTime: '7 min read',
    image: '../assets/images/hero-monument.jpg',
    excerpt:
      'Petrographic analysis of pozzolanic lime mortars reveals how 1st-century Roman builders engineered flexibility into three-tiered limestone arcades.',
    content: [
      'Across Sector HV-01, recent laser micro-cleaning along the eastern ambulatory exposed original bedding joints sealed nearly two millennia ago. Thin-section microscopy confirms the intentional blending of volcanic scoria from the Alban Hills with high-calcium slaked lime.',
      'Unlike rigid modern Portland cement—which traps moisture and accelerates spalling in porous travertine—these ancient pozzolanic mortars exhibit micro-void networks that accommodate thermal expansion and minor seismic shear without fracturing the adjacent ashlar blocks.',
      'Our conservation team has replicated this historic binder profile for structural repointing, ensuring long-term breathability and mechanical compatibility across the restored upper arcade.'
    ]
  },
  {
    id: 'multispectral-palimpsests',
    title: 'Multispectral Recovery of Erased Epigraphy in Mediterranean Palimpsests',
    category: 'Digital Archives',
    author: 'Dr. Tariq Al-Mansoor',
    date: 'October 29, 2026',
    readTime: '6 min read',
    image: '../assets/images/digital-archive-artefacts.jpg',
    excerpt:
      'Narrow-band ultraviolet and infrared imaging uncovers erased Hellenistic astronomical tables beneath a 9th-century vellum codex.',
    content: [
      'Cataloged as HV-MS-0412 in the HeritageVault Digital Archives, the Agrigentum Codex was long assumed to contain only medieval liturgical homilies. Under raking visible light, faint iron-gall ghosting suggested an earlier erased script.',
      'Using a 12-band multispectral camera array in our Rome digitization studio, researchers isolated fluorescence signatures at 365nm and 940nm. Principal component analysis separated the undertext cleanly from the overlying medieval ink.',
      'The recovered folios preserve sixty-four lines of late Hellenistic planetary ephemerides, now published in open-access IIIF format for epigraphers worldwide.'
    ]
  },
  {
    id: 'trench-b04-mosaic',
    title: 'Field Dispatch: Uncovering the Hellenistic Courtyard Mosaic in Trench B-04',
    category: 'Excavations',
    author: 'Dr. Lukas Weber',
    date: 'October 11, 2026',
    readTime: '5 min read',
    image: '../assets/images/excavation-field.jpg',
    excerpt:
      'Stratum III excavations reveal a polychrome geometric tesserae floor and sealed Rhodian amphorae deposits 1.4 meters below Roman paving.',
    content: [
      'During the autumn 2026 campaign at the Terraced Sanctuary, Trench B-04 penetrated a compacted Roman levelling layer to reveal an intact Hellenistic peristyle floor crafted from 4-millimeter limestone and terracotta tesserae.',
      'Adjacent to the mosaic threshold, a stone-lined drainage cistern yielded seven stamped Rhodian amphora handles dating to c. 165–145 BCE, anchoring the architectural phase to a documented period of Aegean maritime trade.',
      'All exposed tesserae have been consolidated with breathable lime-casein edging and recorded via sub-millimeter photogrammetry prior to winter protective backfilling.'
    ]
  },
  {
    id: 'sabratha-fresco-climate',
    title: 'Micro-Climate Telemetry and Pigment Stabilization in Painted Necropolises',
    category: 'Conservation',
    author: 'Sofia Lindqvist',
    date: 'September 22, 2026',
    readTime: '8 min read',
    image: '../assets/images/conservation-lab.jpg',
    excerpt:
      'Balancing relative humidity inside subterranean funerary chambers to halt salt efflorescence on mineral cinnabar and Egyptian blue.',
    content: [
      'Subterranean painted chambers remain stable for centuries while sealed, yet sudden air exchange during excavation triggers rapid crystallization of dissolved sulfates beneath delicate plaster layers.',
      'Our team installed wireless low-energy hygrometers and passive silica-buffer airlocks at Sector HV-12, maintaining relative humidity within a strict 68–72% band throughout seasonal temperature swings.',
      'Combined with Raman-verified pigment mapping, the protocol has reduced active plaster flaking by 94% over twelve months.'
    ]
  },
  {
    id: 'hydraulic-conduits-lidar',
    title: 'Mapping 480 Meters of Subsurface Terracotta Aqueducts via Drone LiDAR',
    category: 'Excavations',
    author: 'Dr. Lukas Weber',
    date: 'August 14, 2026',
    readTime: '5 min read',
    image: '../assets/images/excavation-field.jpg',
    excerpt:
      'Non-invasive aerial LiDAR and ground-penetrating radar trace the water-supply network feeding the lower artisan quarter.',
    content: [
      'By flying low-altitude LiDAR passes at dawn alongside dual-frequency GPR transects, HeritageVault mapped an entire subterranean terracotta conduit network without disturbing overlying olive groves.',
      'The survey identified three settling basins and a ceramic kiln cluster, reshaping our understanding of water management in late antique Mediterranean workshops.'
    ]
  },
  {
    id: 'glass-plate-1912-archive',
    title: 'Restoring the 1912 Silver-Gelatin Glass-Plate Colonnade Survey',
    category: 'Digital Archives',
    author: 'Chiara Moretti',
    date: 'July 03, 2026',
    readTime: '4 min read',
    image: '../assets/images/digital-archive-artefacts.jpg',
    excerpt:
      'Digitizing early twentieth-century archaeological negatives provides an irreplaceable baseline for measuring a century of stone weathering.',
    content: [
      'Before modern anastylosis campaigns reshaped the western sanctuary terrace, early surveyors captured eighty-four large-format glass negatives in 1912. Stored in cedar boxes, several plates showed silver mirroring and emulsion lifting.',
      'After dry micro-cleaning and cold-light flatbed digitization at 2400 DPI, our digital archive team overlaid the 1912 orthophotos onto 2026 LiDAR scans—quantifying millimeter-level erosion rates across a 114-year span.'
    ]
  }
];
