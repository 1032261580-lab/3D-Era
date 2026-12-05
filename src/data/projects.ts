export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Hospitality'
  | 'Mixed-Use'
  | 'Interior';

export type InteriorSpaceGroup = 'Lounge & Banquet' | 'Wellness & Fitness' | 'Study & Youth';

export interface ArchitecturalProject {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  interiorGroup?: InteriorSpaceGroup;
  location: string;
  year: number;
  areaSqm: number;
  client: string;
  buildStatus: 'Completed' | 'Under Construction' | 'Competition Winner';
  scopeDelivered: string;
  structuralSystem: string;
  materials: string[];
  coordinates: string;
  renderEngine: string;
  summary: string;
  architecturalNarrative: string;
  imageUrl: string;
  imagePosition?: string;
  fallbackGradient: string;
  gridSpan: 'featured' | 'standard';
}

export interface PracticePillar {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface DesignerWorkRecord {
  year: number;
  project: string;
  location: string;
  typology: ProjectCategory;
  scope: string;
  status: string;
}

export interface StudioTeamMember {
  index: string;
  name: string;
  role: string;
  focus: string;
}

export const STUDIO_DESIGNER = {
  company: '3dera',
  name: 'Teena Suthar',
  role: 'Owner & Principal, 3dera',
  location: 'Mumbai, India',
  bio: 'Headquartered in Mumbai, India, Teena Suthar leads 3dera across architectural 3D visualization, exterior tower modeling, and interior spatial design—bridging structural engineering with photorealistic 8K imagery.',
  email: 'studio@3dera.in',
  whatsappNumber: '7045528968',
  whatsappUrl: 'https://wa.me/917045528968',
  instagramHandle: '3d.era.team',
  instagramUrl: 'https://www.instagram.com/3d.era.team/',
  responseNote: 'Direct studio reply within 24 hours',
} as const;

export const STUDIO_TEAM: StudioTeamMember[] = [
  {
    index: '01.',
    name: 'Teena Suthar',
    role: 'Owner',
    focus: 'Studio Direction, Client Strategy & Architectural Visualization',
  },
  {
    index: '02.',
    name: 'Milan Suthar',
    role: 'Senior Team Leader',
    focus: 'High-Rise Exterior Modeling, Daylight Calibration & Rendering',
  },
  {
    index: '03.',
    name: 'Bhupendra Suthar',
    role: 'Project Manager',
    focus: 'CAD/BIM Coordination, Production Timelines & Client Delivery',
  },
  {
    index: '04.',
    name: 'Kapil Mewada',
    role: 'Interior Senior Team Leader',
    focus: 'Interior Architecture Styling, Bespoke Finishes & Spatial Lighting',
  },
];

export const HERO_METRICS = [
  { value: '48+', label: 'Built & Conceptual Works' },
  { value: '1.2M m²', label: 'Modeled Architectural Geometry' },
  { value: '14', label: 'International Design Honors' },
  { value: '8K', label: 'Ray-Traced Material Precision' },
] as const;

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'taj-coastal-skybridge',
    title: 'Taj Coastal Promenade',
    subtitle: 'Twin-wing coastal hospitality tower united by a cantilevered skybridge',
    category: 'Hospitality',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 34800,
    client: 'Coastal Hospitality & Waterfront Consortium',
    buildStatus: 'Under Construction',
    scopeDelivered: '3D Waterfront Masterplan Modeling, Curtain-Wall Glazing & Sunset Promenade Renders',
    structuralSystem: 'Steel-truss skybridge spanning between shear-core hospitality and glass office towers',
    materials: ['Blue-Reflective Curtain Wall', 'Architectural White Precast', 'Steel Atrium Dome', 'Seaside Promenade Granite'],
    coordinates: '19.0176° N, 72.8162° E',
    renderEngine: 'Corona 12 · Golden Sunset Atmosphere',
    summary:
      'Framing the beachfront promenade at sunset, two sculptural volumes connect overhead via a soaring skybridge above a domed arrival court.',
    architecturalNarrative:
      'Positioned along an active coastal boulevard overlooking the sea, the composition pairs a deeply recessed louvered suite tower with a sheer glazed waterfront block linked at roof level by a long-span structural skybridge. Below, a double-height V-column porte-cochère and domed glass conservatory welcome guests off the landscaped palm berm.',
    imageUrl: '/assets/aistudio/Taj_Evening_copy.JPG_345a4973.jpeg',
    fallbackGradient: 'from-[#ede9e0] via-[#e2ddd2] to-[#d6d0c3]',
    gridSpan: 'featured',
  },
  {
    id: 'apex-boulevard-tower',
    title: 'Apex Boulevard Tower',
    subtitle: 'Sinuous cantilevered residential terraces above a two-tier flagship retail base',
    category: 'Mixed-Use',
    location: 'Mumbai, India',
    year: 2025,
    areaSqm: 18400,
    client: 'Boulevard Urban Holdings',
    buildStatus: 'Completed',
    scopeDelivered: 'Worm’s-Eye Perspective Modeling, Cove Lighting Study & Retail Facade Detailing',
    structuralSystem: 'Post-tensioned cantilevered floor plates over angular steel-glass showroom transfer beams',
    materials: ['Curved White Concrete', 'Warm Timber Balcony Soffits', 'Vertical Brise-Soleil', 'Dark Honed Granite Base'],
    coordinates: '19.1136° N, 72.8697° E',
    renderEngine: 'Corona 12 · Blue-Hour Twilight Study',
    summary:
      'Dramatic worm’s-eye perspective showcasing undulating backlit balcony ribbons, vertical timber screens, and illuminated double-height retail.',
    architecturalNarrative:
      'Capturing the building from street approach, alternating sinuous slab edges create dynamic shadow lines washed with warm linear cove lighting along every cedar soffit. An angular glazed fitness and lounge mezzanine bridges between luxury street-level athletic flagships and planted sky residences above.',
    imageUrl: '/assets/aistudio/worm_02.jpg_e4047980.jpeg',
    imagePosition: 'object-[center_20%]',
    fallbackGradient: 'from-[#ebe7de] via-[#e0dbd0] to-[#d4cec1]',
    gridSpan: 'standard',
  },
  {
    id: 'siddharth-coastal-tower',
    title: 'Siddharth Coastal Tower',
    subtitle: 'Slender oceanfront skyscraper with wave-profile decks and travertine plinth',
    category: 'Residential',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 28900,
    client: 'Siddharth Coastal Developments',
    buildStatus: 'Competition Winner',
    scopeDelivered: 'Oceanfront Skyline Modeling, Wave-Balcony Cove Lighting & Promenade Tetrapod Context',
    structuralSystem: 'Slender post-tensioned core tower crowned by an illuminated rooftop portal frame',
    materials: ['Sculpted Travertine Plinth', 'Wave-Edge Concrete Slabs', 'Backlit Louver Screen', 'Coastal Structural Glass'],
    coordinates: '18.9432° N, 72.8235° E',
    renderEngine: 'Corona 12 · Waterfront Sunset Path Tracing',
    summary:
      'Rising directly beside the coastal sea wall, a sculptural travertine podium supports thirty-four wave-edged residences and an illuminated sky portal.',
    architecturalNarrative:
      'Positioned along a curving waterfront promenade lined with tetrapod sea defenses, the tower celebrates maritime motion through alternating undulating balcony slabs and a glowing crown portal. At street level, a monumental travertine podium conceals structured parking behind a kinetic wave-louvered screen.',
    imageUrl: '/assets/aistudio/Siddharth_Building_A.jpg_1f3b1fb4.jpeg',
    imagePosition: 'object-[center_18%]',
    fallbackGradient: 'from-[#edeae2] via-[#e3ded3] to-[#d5cfc3]',
    gridSpan: 'standard',
  },
  {
    id: 'punit-nagar-residences',
    title: 'Punit Nagar Residences',
    subtitle: 'Three high-rise residential towers anchored by a sculpted retail plinth',
    category: 'Residential',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 46200,
    client: 'Veena Developers',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Full Three-Tower 3D Massing, Facade Fin Geometry & Highway Elevation Stills',
    structuralSystem: 'Reinforced concrete shear-wall high-rise cores above a multi-tier commercial podium',
    materials: ['Architectural Concrete Fins', 'Anodized Pod Cladding', 'Low-Iron Retail Glass', 'Podium Terrace Greens'],
    coordinates: '19.2183° N, 72.8479° E',
    renderEngine: 'V-Ray 7 · Daylight & Golden Sky Rig',
    summary:
      'Three rhythmic vertical towers rise behind a unified commercial podium, balancing high-density living with lush elevated terrace gardens.',
    architecturalNarrative:
      'Engineered to create a clear landmark along the western corridor, Punit Nagar organizes three slender residential shafts behind a rounded metallic retail podium. Deep vertical sun-shading fins articulate every elevation while the rooftop deck transforms the commercial roof plane into an elevated palm garden for residents.',
    imageUrl: '/assets/aistudio/View_Punit_Nagar_08.jpg_39181be5.jpeg',
    fallbackGradient: 'from-[#ece8df] via-[#e2ddd1] to-[#d5cfc2]',
    gridSpan: 'featured',
  },
  {
    id: 'veena-twin-residences',
    title: 'Veena Twin Residences',
    subtitle: 'Twin high-rise towers with glazed crown pavilions above a fluted copper podium',
    category: 'Residential',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 39600,
    client: 'Veena Developers · Boulevard Wing',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Twin-Tower 3D Massing, Fluted Bronze Podium Cladding & Double-Height Retail Visuals',
    structuralSystem: 'Dual shear-wall residential shafts anchored into a cantilevered bronze-louver retail plinth',
    materials: ['Fluted Copper Louvers', 'Curved Sky-Crown Glazing', 'Charcoal Facade Fins', 'Double-Height Retail Glass'],
    coordinates: '19.1422° N, 72.8391° E',
    renderEngine: 'Corona 12 · Golden-Hour Boulevard Rig',
    summary:
      'Identical rhythmic residential towers capped by rounded glass sky lounges rise above a landscaped podium deck and glowing retail arcade.',
    architecturalNarrative:
      'Framing an arterial intersection, Veena Twin Residences elevates resident gardens atop a monumental bronze-ribbed commercial block wrapped in transparent double-height storefronts. At the summit of each tower, stepped curved glass sky-clubs illuminate the twilight horizon.',
    imageUrl: '/assets/aistudio/Road_Side_View_Op_01.jpg_30de7c8d.jpeg',
    imagePosition: 'object-[center_35%]',
    fallbackGradient: 'from-[#ede9e0] via-[#e3ddd2] to-[#d6d0c3]',
    gridSpan: 'standard',
  },
  {
    id: 'veena-commercial-podium',
    title: 'Veena Commercial Podium',
    subtitle: 'Sculpted anodized facade pods and double-height flagship retail arcade',
    category: 'Commercial',
    location: 'Mumbai, India',
    year: 2025,
    areaSqm: 12900,
    client: 'Veena Developers · Retail Division',
    buildStatus: 'Completed',
    scopeDelivered: 'Street-Level Facade Pod Modeling, Interior Boutique Merchandising & Dusk Lighting',
    structuralSystem: 'Composite steel curtain-wall frame with modular pre-finished aluminum facade pods',
    materials: ['Brushed Silver Facade Pods', 'Dark Anodized Louvers', 'Full-Height Retail Glass', 'Rooftop Landscape Terrace'],
    coordinates: '19.2215° N, 72.8511° E',
    renderEngine: 'V-Ray 7 · Architectural Streetscape Rig',
    summary:
      'Close-range architectural study of rhythmic rounded-corner glazing pods, vertical louver contrast, and welcoming ground-floor boutique vitrines.',
    architecturalNarrative:
      'Focused on pedestrian scale and retail brand visibility, the commercial podium separates its street elevation into two complementary rhythms: matte charcoal vertical louver bays and curved silver-framed glass pods wrapping the boulevard corner. Double-height vitrines glow warmly across landscaped hedges into the evening.',
    imageUrl: '/assets/aistudio/Shopping_Close_Up_05.jpg_0502b1f7.jpeg',
    fallbackGradient: 'from-[#ebe7de] via-[#e0dbd0] to-[#d3cdc0]',
    gridSpan: 'featured',
  },
];

export const INTERIOR_PROJECTS: ArchitecturalProject[] = [
  {
    id: 'lounge-pavilion-club',
    title: 'Parkside Resident Lounge',
    subtitle: 'Fluted oak panelling, veined marble tables & landscaped garden glazing',
    category: 'Interior',
    interiorGroup: 'Lounge & Banquet',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 420,
    client: 'Veena Clubhouse Pavilion',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Clubhouse Interior 3D Modeling, Cove Wall Illumination & Custom Millwork Study',
    structuralSystem: 'Steel portal pavilion framing with full-height acoustic perimeter glazing',
    materials: ['Backlit Fluted White Oak', 'Organic Calacatta Stone', 'Bouclé Swivel Seating', 'Perforated Brass Frieze'],
    coordinates: '19.1422° N, 72.8391° E',
    renderEngine: 'Corona 12 · Natural Daylight Rig',
    summary:
      'Floor-to-ceiling sliding glass dissolves the boundary between curved lounge islands and sculpted podium gardens.',
    architecturalNarrative:
      'Designed under Kapil Mewada’s interior visualization direction, the resident lounge balances tactile travertine stone floors with backlit asymmetrical oak joinery and organic veined marble coffee tables positioned for informal resident gatherings.',
    imageUrl: '/assets/aistudio/Lounge_Area_FV.jpg_5ebc5ed2.jpeg',
    fallbackGradient: 'from-[#ede9e0] via-[#e2ddd2] to-[#d6d0c3]',
    gridSpan: 'featured',
  },
  {
    id: 'grand-banquet-hall',
    title: 'Grand Elliptical Banquet Hall',
    subtitle: 'Tiered backlit elliptical ceiling rings over fluted celebration apse',
    category: 'Interior',
    interiorGroup: 'Lounge & Banquet',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 780,
    client: 'Punit Nagar Resident Club',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Event Hall Spatial Visualization, Concentric Cove Geometry & Satin Table Dressing',
    structuralSystem: 'Long-span acoustic coffered ceiling supporting four suspended elliptical luminaire rings',
    materials: ['Polished Crema Travertine', 'Bronze Elliptical Coves', 'Burnt-Sienna Satin Linen', 'Fluted Plaster Apse'],
    coordinates: '19.2183° N, 72.8479° E',
    renderEngine: 'Corona 12 · Warm Reception Illumination',
    summary:
      'Four receding halo-lit ceiling rings choreograph perspective toward a tall fluted stage backdrop and warm travertine floor.',
    architecturalNarrative:
      'Composing grandeur without visual clutter, recessed bronze mirror coffers amplify warm linear LED bands above custom banquet roundels dressed in ivory and burnt-sienna satin.',
    imageUrl: '/assets/aistudio/Banquite_Hall_FV.jpg_b84ebfe6.jpeg',
    fallbackGradient: 'from-[#ece8df] via-[#e2ddd1] to-[#d5cfc2]',
    gridSpan: 'featured',
  },
  {
    id: 'mindful-oculus-yoga',
    title: 'Oculus Meditation & Yoga Studio',
    subtitle: 'Halo-lit limewash plaster oculus framed by arched sheer drapery',
    category: 'Interior',
    interiorGroup: 'Wellness & Fitness',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 260,
    client: 'Siddharth Wellness Sanctuary',
    buildStatus: 'Completed',
    scopeDelivered: 'Zen Studio Interior 3D Visualization, Textured Plaster Shaders & Diffused Daylight',
    structuralSystem: 'Perimeter arched fenestration veiled behind floor-to-ceiling sheer linen curtains',
    materials: ['Limewash Plaster Oculus', 'Arched Sheer Linen Drapery', 'Natural Oak Planks', 'Olive Yoga Bolsters'],
    coordinates: '18.9432° N, 72.8235° E',
    renderEngine: 'Corona 12 · Soft Atmospheric Global Light',
    summary:
      'Diffused morning light filters through towering arched curtains onto quiet olive mats and a glowing circular plaster focal wall.',
    architecturalNarrative:
      'Every surface in the wellness studio prioritizes acoustic softness and visual calm—pairing continuous brushed oak planks with subtle recessed perimeter coves and woven cane olive trees.',
    imageUrl: '/assets/aistudio/Yoga_FV.jpg_67bac969.jpeg',
    fallbackGradient: 'from-[#edeae2] via-[#e3ded3] to-[#d5cfc3]',
    gridSpan: 'standard',
  },
  {
    id: 'lattice-fitness-pavilion',
    title: 'Timber & Lattice Fitness Pavilion',
    subtitle: 'Backlit bronze lattice columns & vertical timber acoustic fascia',
    category: 'Interior',
    interiorGroup: 'Wellness & Fitness',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 390,
    client: 'Veena Athletic & Strength Club',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Athletic Equipment Layout, Illuminated Lattice Zoning & Mirror Reflection Calibration',
    structuralSystem: 'Zoned training floor articulated by illuminated steel-bronze diagonal lattice bays',
    materials: ['Anodized Bronze Lattice', 'Vertical Teak Slats', 'Full-Height Gym Mirrors', 'High-Impact Oak Vinyl'],
    coordinates: '19.1422° N, 72.8391° E',
    renderEngine: 'V-Ray 7 · Architectural Interior Daylight',
    summary:
      'Warm timber slats and backlit diamond lattice partitions frame views to lush gardens across dedicated strength and cardio zones.',
    architecturalNarrative:
      'Rejecting cold subterranean gym aesthetics, this sunlit fitness pavilion alternates matte charcoal flooring runners with warm wood-grain zones and suspended linear geometric light frames.',
    imageUrl: '/assets/aistudio/Gym.jpg_5486dc0c.jpeg',
    fallbackGradient: 'from-[#ebe7de] via-[#e0dbd0] to-[#d4cec1]',
    gridSpan: 'standard',
  },
  {
    id: 'heritage-sage-library',
    title: 'Sage Archway Reading Library',
    subtitle: 'Classical arched built-in millwork in deep forest green with warm track lighting',
    category: 'Interior',
    interiorGroup: 'Study & Youth',
    location: 'Mumbai, India',
    year: 2025,
    areaSqm: 215,
    client: 'Private Resident Reading Club',
    buildStatus: 'Completed',
    scopeDelivered: 'Bespoke Cabinetry Detailing, Velvet Furniture Texturing & Archival Book Styling',
    structuralSystem: 'Continuous fluted pilaster cabinetry wrapping three walls with recessed arched niches',
    materials: ['Matte Forest Sage Joinery', 'Smoked Walnut Planks', 'Taupe Velvet Armchairs', 'Linear Ceiling Tracks'],
    coordinates: '19.1136° N, 72.8697° E',
    renderEngine: 'Corona 12 · Interior Architectural Path Tracing',
    summary:
      'Full-height arched shelving in muted forest green meets tactile velvet reading chairs and warm afternoon sun across dark walnut floors.',
    architecturalNarrative:
      'Classical fluted pilasters and scalloped arch tops lend quiet permanence to this private study lounge, balanced by minimalist black track luminaires and curated art objects.',
    imageUrl: '/assets/aistudio/Library.jpg_3a804103.jpeg',
    fallbackGradient: 'from-[#ede9e0] via-[#e3ddd2] to-[#d6d0c3]',
    gridSpan: 'standard',
  },
  {
    id: 'walnut-billiards-club',
    title: 'Terracotta & Walnut Games Club',
    subtitle: 'Backlit cue vitrine, slate billiards deck & gallery lounge alcove',
    category: 'Interior',
    interiorGroup: 'Lounge & Banquet',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 310,
    client: 'Boulevard Resident Social Club',
    buildStatus: 'Under Construction',
    scopeDelivered: 'Bespoke Billiards Room 3D Modeling, Cue Display Illumination & Gallery Styling',
    structuralSystem: 'Recessed alcove framing separating billiard play space from an intimate conversation nook',
    materials: ['Veined Grey Marble', 'Terracotta Gallery Plaster', 'Cross-Braced Walnut Table', 'Ribbed Taupe Wall'],
    coordinates: '19.1422° N, 72.8391° E',
    renderEngine: 'Corona 12 · Evening Lounge Contrast Rig',
    summary:
      'A glowing marble-framed cue rack and sculpted walnut billiards table anchor a warm social lounge accented in terracotta.',
    architecturalNarrative:
      'Crafted as a sociable evening destination, the space pairs crisp monolithic marble veining and a geometric suspended light canopy with plush amber-leather swivel chairs.',
    imageUrl: '/assets/aistudio/Indoor_Games.jpg_80c72d75.jpeg',
    fallbackGradient: 'from-[#ebe7de] via-[#e0dbd0] to-[#d3cdc0]',
    gridSpan: 'featured',
  },
  {
    id: 'canopy-toddler-studio',
    title: 'Canopy Adventure Playroom',
    subtitle: 'Sculpted botanical treehouse ceiling, geometric climbing wall & cloud lights',
    category: 'Interior',
    interiorGroup: 'Study & Youth',
    location: 'Mumbai, India',
    year: 2026,
    areaSqm: 195,
    client: 'Family Podium Creche & Play Zone',
    buildStatus: 'Completed',
    scopeDelivered: 'Play-Zone Feature Millwork Modeling, Safety Surface Texturing & Playful Lighting',
    structuralSystem: 'Timber-ribbed climbing wall integrated with cantilevered polygonal canopy ceiling',
    materials: ['Sculpted Ash Timber Tree', 'Acoustic Fluted Wall', 'Backlit Cactus Panels', 'Padded Houndstooth Bench'],
    coordinates: '19.2215° N, 72.8511° E',
    renderEngine: 'Corona 12 · Warm Diffused Interior Light',
    summary:
      'Cloud luminaires, a polygonal lime treehouse canopy, wooden gym bars, and geometric climbing holds turn movement into architecture.',
    architecturalNarrative:
      'Designed for tactile safety and delight, the kids’ studio replaces primary plastic clutter with sculpted timber joinery, soft sage textiles, backlit botanical wall reliefs, and natural wood flooring.',
    imageUrl: '/assets/aistudio/Tolder_Room_A.jpg_b2b02931.jpeg',
    fallbackGradient: 'from-[#ede9e0] via-[#e2ddd2] to-[#d6d0c3]',
    gridSpan: 'featured',
  },
];

export const DESIGNER_ARCHIVE: DesignerWorkRecord[] = [
  {
    year: 2026,
    project: 'Taj Coastal Promenade',
    location: 'Mumbai, India',
    typology: 'Hospitality',
    scope: 'Coastal Skybridge Architecture, Dome Atrium & Sunset Promenade Visuals',
    status: 'Under Construction',
  },
  {
    year: 2026,
    project: 'Siddharth Coastal Tower',
    location: 'Mumbai, India',
    typology: 'Residential',
    scope: 'Oceanfront Wave-Slab Tower, Travertine Plinth & Sea-Wall Horizon Render',
    status: 'Competition Winner',
  },
  {
    year: 2026,
    project: 'Veena Twin Residences',
    location: 'Mumbai, India',
    typology: 'Residential',
    scope: 'Dual Glazed-Crown Towers, Fluted Copper Podium & Boulevard Approach',
    status: 'Under Construction',
  },
  {
    year: 2026,
    project: 'Punit Nagar Residences',
    location: 'Mumbai, India',
    typology: 'Residential',
    scope: 'Three-Tower High-Rise 3D Massing & Elevated Podium Garden Series',
    status: 'Under Construction',
  },
  {
    year: 2025,
    project: 'Apex Boulevard Tower',
    location: 'Mumbai, India',
    typology: 'Mixed-Use',
    scope: 'Worm’s-Eye Twilight Modeling, Sinuous Balcony Soffits & Retail Bays',
    status: 'Built',
  },
  {
    year: 2025,
    project: 'Veena Commercial Podium',
    location: 'Mumbai, India',
    typology: 'Commercial',
    scope: 'Anodized Pod Curtain Wall, Boutique Vitrines & Streetscape Lighting',
    status: 'Built',
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    index: '01.',
    title: 'Architectural Massing & BIM',
    description:
      'Every commission starts from verified structural drawings, tower elevations, and podium junctions so unbuilt geometry reads with true tectonic weight.',
    deliverable: 'Detail-Accurate 3D Geometry',
  },
  {
    index: '02.',
    title: 'Physically Based Materials & Light',
    description:
      'Custom shaders calibrate anodized facade pods, reflective coastal curtain walls, cedar balcony soffits, and real dusk solar azimuths.',
    deliverable: 'Spectral Material & Lighting Dossiers',
  },
  {
    index: '03.',
    title: '8K Archival Renderings',
    description:
      'From municipal approvals to developer launch galleries, we compose architectural imagery with editorial restraint and photorealistic precision.',
    deliverable: '8K Brochure & Monograph Stills',
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    quote:
      '3dera translated our three-tower Punit Nagar massing and curved retail podium pods into daylight and twilight views that aligned engineering, leasing, and buyers immediately.',
    author: 'Nikhil Sanghvi',
    role: 'Head of Design & Engineering',
    organization: 'Veena Developers, Mumbai',
    outcome: 'Full podium retail pre-leasing sign-off',
  },
  {
    quote:
      'Their coastal skybridge sunset visualization captured the exact scale of our glazed waterfront wing and seafront promenade—winning unanimous stakeholder approval in a single presentation.',
    author: 'Ananya Deshmukh',
    role: 'Principal Development Architect',
    organization: 'Coastal Hospitality Consortium',
    outcome: 'Approved on first waterfront board review',
  },
];
