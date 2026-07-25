export interface ProductSubCategory {
  id: string;
  name: string;
  code: string;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
}

export interface ProductCategory {
  id: string;
  slug: string;
  title: string;
  categoryNumber: string;
  tagline: string;
  description: string;
  seoMatter: string;
  coverImage: string;
  subCategories: ProductSubCategory[];
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  description: string;
  coverImage: string;
  gallery: string[];
}

export interface FinishItem {
  id: string;
  name: string;
  code: string;
  type: string;
  description: string;
  swatchImage: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  summary: string;
  content: string;
  coverImage: string;
}

export interface Inquiry {
  id: string;
  type: "showroom" | "consultation" | "samples" | "project";
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  date: string;
  attachmentName?: string;
  status: "new" | "reviewed" | "completed";
}

// Initial seed data based on SITE CONTENTS.pdf and client documentation
export const INITIAL_PRODUCTS: ProductCategory[] = [
  {
    id: "cat-1",
    slug: "concealed-doors",
    title: "Concealed Doors",
    categoryNumber: "PAGE 1.0",
    tagline: "Filomuro Architecture & Seamless Flush Boundaries",
    description:
      "Concealed doors offer designers the ability to integrate door leaves into surrounding wall treatments without visible frames, architraves, or protruding hinges.",
    seoMatter:
      "Concealed doors (Filomuro systems) designed in Dubai & Milano for luxury residential villas, executive suites, and acoustic spaces. Engineered hidden frame profiles for seamless flush mounting into drywall or masonry.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "1.1",
        name: "Concealed Wooden Doors",
        code: "FG-CD-1.1",
        description:
          "Flush wooden door systems with invisible aluminium sub-frames. Paintable, veneered, or clad in stone and fabric.",
        features: ["Flush with drywall & masonry", "Invisible 3D adjustable hinges", "Magnetic silent lock latch", "Up to 3000mm ceiling height"],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
        ],
      },
      {
        id: "1.2",
        name: "Concealed Pivot Doors",
        code: "FG-CD-1.2",
        description:
          "Grand entrance concealed pivot systems operating on hidden floor pivots with soft-close motion dampening.",
        features: ["Floor-integrated pivot hinge", "360° hold-open indexing", "Heavy load capacity up to 350kg", "Zero top lintel visual trace"],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
        ],
      },
      {
        id: "1.3",
        name: "Concealed Acoustic Doors",
        code: "FG-CD-1.3",
        description:
          "High-performance acoustic concealed doors rated up to Rw 44dB with drop-down automatic perimeter seals.",
        features: ["Acoustic rating up to 44dB", "Automatic drop-down bottom seal", "Intumescent fire seals", "Heavy core sound insulation"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
        ],
      },
      {
        id: "1.4",
        name: "Hidden Doors with Aluminium Core",
        code: "FG-CD-1.4",
        description:
          "Extruded structural aluminium core doors ensuring warp resistance even in high humidity climates.",
        features: ["Warp-free aluminium skeleton", "Supports oversized panels", "Integrated thermal breaks", "Custom veneer overlay"],
        image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
        gallery: [
          "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80"
        ],
      },
    ],
  },
  {
    id: "cat-2",
    slug: "sliding-systems",
    title: "Sliding Systems",
    categoryNumber: "PAGE 2.0",
    tagline: "Whisper-Quiet Linear Motion & Space Optimization",
    description:
      "Precision-engineered sliding door tracks and pocket systems that glides smoothly into wall cavities or surface tracks.",
    seoMatter:
      "Modern sliding door hardware, pocket door systems, telescopic sliding mechanisms and synchro glass sliders for luxury residential and commercial developments.",
    coverImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "2.1",
        name: "Pocket Doors",
        code: "FG-SS-2.1",
        description: "Pocket sliding cassette frames disappearing cleanly into wall cavities with fluid soft-close action.",
        features: ["Fully integrated wall cavity cassette", "Dual soft-close mechanism", "Removable track for maintenance", "Minimal push-latch retrieval"],
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "2.2",
        name: "Space Savers",
        code: "FG-SS-2.2",
        description: "Bi-folding sliding door hardware allowing tight doorway clearances without sacrificing opening width.",
        features: ["50% footprint reduction", "Smooth ceiling tracks", "Magnetic alignment catches"],
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "2.3",
        name: "Synchro Systems",
        code: "FG-SS-2.3",
        description: "Synchronized dual-sliding door hardware where moving one door automatically glides the opposing panel.",
        features: ["Synchronized bi-parting action", "Cable-driven pulley mechanism", "Soft-stop braking"],
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "2.4",
        name: "Telescopic",
        code: "FG-SS-2.4",
        description: "Multi-leaf telescopic sliding tracks stacking multiple panels neatly behind a single fixed glass/wall section.",
        features: ["Multi-panel sliding stack", "Belting drive linkage", "Compact profile footprint"],
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "2.5",
        name: "Fix + Slide",
        code: "FG-SS-2.5",
        description: "Combined fixed panel side-lites with integrated sliding doors for room division.",
        features: ["Clean glass-to-glass profiles", "Frameless visual threshold", "Concealed floor guides"],
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-3",
    slug: "shower-partitions",
    title: "Shower Partitions",
    categoryNumber: "PAGE 3.0",
    tagline: "Architectural Glass Enclosures & Bespoke Hardware",
    description:
      "Minimalist glass shower enclosures featuring waterproof precision gaskets, concealed wall channels, and custom hardware.",
    seoMatter:
      "Luxury shower enclosures, glass shower partitions, DIV5000 series, vanity glass integration and heavy-duty glass hinges in Dubai UAE.",
    coverImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "3.1",
        name: "Vanity Glass Enclosures",
        code: "FG-SP-3.1",
        description: "Seamless glass partitions integrating vanity units with water-tight minimalist profiles.",
        features: ["Ultra-clear low iron glass", "Anti-limescale glass coating", "Flush interior hinges"],
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "3.2",
        name: "DIV5000 Series",
        code: "FG-SP-3.2",
        description: "Premium architectural black-framed partition grid system with hidden magnetic catch.",
        features: ["Slimline aluminium frame", "Custom grid layouts", "Acoustic rubber seals"],
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "3.3",
        name: "Pivot Type",
        code: "FG-SP-3.3",
        description: "Frameless glass pivot shower doors rotating on vertical stainless steel axis pins.",
        features: ["Self-closing pin mechanism", "90° indexing", "Zero wall profile requirement"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "3.4",
        name: "Hinges Type",
        code: "FG-SP-3.4",
        description: "Heavy duty brass glass-to-glass and glass-to-wall hinges in custom PVD finishes.",
        features: ["180° swing radius", "Adjustable zero-point return", "Rust-free brass forge"],
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-4",
    slug: "glass-doors",
    title: "Glass Doors",
    categoryNumber: "PAGE 4.0",
    tagline: "Frameless Transparency & Light Transmutation",
    description: "Sleek glass interior doors featuring swing, pivot, and tilt-and-slide motion hardware.",
    seoMatter: "Frameless glass interior doors, glass swing doors, luxury pivot glass doors and tilt & slide hardware solutions in Dubai.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "4.1",
        name: "Swing Doors",
        code: "FG-GD-4.1",
        description: "Frameless glass swing doors with hydraulic patch fittings.",
        features: ["Soft hydraulic closing", "No floor recess required", "Tempered safety glass"],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "4.2",
        name: "Pivot Doors",
        code: "FG-GD-4.2",
        description: "Floor-to-ceiling glass pivot panels with integrated pull handles.",
        features: ["Max height 3200mm", "Concealed hydraulic floor spring", "Minimalist patch fittings"],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "4.3",
        name: "Tilt + Slide System",
        code: "FG-GD-4.3",
        description: "Multifunctional tilt & slide hardware for acoustic separation and ventilation.",
        features: ["Dual motion tilt & slide", "Perimeter multi-point locking", "Thermal break profiles"],
        image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-5",
    slug: "modular-systems",
    title: "Modular Systems",
    categoryNumber: "PAGE 5.0",
    tagline: "Architectural Wall Panelling & Modular Integration",
    description: "Modular structural frame systems for wall panelling, hidden doors, and spatial division.",
    seoMatter: "Modular architectural panelling systems, Pikappa and Etsecutive Italian spatial division modules.",
    coverImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "5.1",
        name: "PIKAPPA",
        code: "FG-MS-5.1",
        description: "Italian modular wall cladding matrix with integrated concealed doors and shelving.",
        features: ["Integrated LED raceways", "Snap-on stone/wood panels", "Flush door alignment"],
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "5.2",
        name: "ETSECUTIVE",
        code: "FG-MS-5.2",
        description: "Executive office glass partitioning modular framework with integrated blinds.",
        features: ["Double glass acoustic core", "Concealed wiring channels", "Modular door frames"],
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-6",
    slug: "armadio",
    title: "Armadio (Wardrobe Systems)",
    categoryNumber: "PAGE 6.0",
    tagline: "Concealed Wardrobe Entrances & Pocket Accessories",
    description: "Flushed wardrobe door mechanisms, integrated pocket doors, and bespoke wardrobe accessories.",
    seoMatter: "Wardrobe concealed doors, Armadio systems, flush wardrobe hardware and luxury dressing room mechanisms.",
    coverImage: "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "6.1",
        name: "ONLY",
        code: "FG-AR-6.1",
        description: "Coplanar sliding wardrobe door mechanism opening flush with adjacent wardrobe panels.",
        features: ["Coplanar flush sliding", "Soft opening and closing dampers", "Heavy load panel support"],
        image: "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "6.2",
        name: "EASY ONLY",
        code: "FG-AR-6.2",
        description: "Simplified coplanar hardware system for small-to-medium dressing room cabinets.",
        features: ["Compact aluminum track", "Quick clip installation"],
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "6.3",
        name: "Wardrobe Accessories",
        code: "FG-AR-6.3",
        description: "Pull-out leather trays, integrated LED clothes rails, and motorized tie drawers.",
        features: ["Solid brass & hand-stitched leather", "Soft-close undermount slides"],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-7",
    slug: "door-hardware",
    title: "Door Hardware",
    categoryNumber: "PAGE 7.0",
    tagline: "Curated Italian & European Ironmongery",
    description: "Lever handles, long plates, classic heritage collections, pull handles, flush handles, concealed hinges, and magnetic locks.",
    seoMatter: "Door handles Dubai, lever handles COMIT & M&T, luxury ironmongery, concealed hinges and magnetic locks in UAE.",
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "7.1",
        name: "Handles (Lever + Plates) COMIT + M&T",
        code: "FG-DH-7.1",
        description: "Contemporary designer lever handles on minimal rosettes and backplates.",
        features: ["Solid forged brass & bronze", "PVD anti-bacterial coating", "Minimal 3mm thin rosette"],
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.2",
        name: "Heritage Collection (Venezia)",
        code: "FG-DH-7.2",
        description: "Classic Venetian handcrafted brass handles for classical estates and villas.",
        features: ["Hand-burnished antique finish", "Intricate baroque detailing"],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.3",
        name: "Pull Handles (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "Architectural entrance pull handles up to 2.4 meters long.",
        features: ["Architectural grade 316 stainless steel", "Leather wrapped or knurled metal"],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.4",
        name: "Sliding Door Hardware (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "Recessed flush pull cups and edge pulls for sliding pocket doors.",
        features: ["Flush surface mounting", "Integrated thumbturn privacy lock"],
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.5",
        name: "Flushed Door Handles (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "Flush handles sitting entirely flat against the door plane when not in use.",
        features: ["Zero-projection fold-out lever", "Magnetic spring push-return"],
        image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.6",
        name: "Concealed Hinges",
        code: "FG-DH-7.6",
        description: "3D-adjustable concealed hinges supporting up to 200kg door weight.",
        features: ["3D independent axis adjustment", "180° opening angle", "Fire rated up to 120 mins"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "7.7",
        name: "Locks and Cylinders",
        code: "FG-DH-7.7",
        description: "Silent magnetic latch locks and anti-snap high security Euro profile cylinders.",
        features: ["Magnetic latch retracts silently", "Master key system compatibility"],
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-8",
    slug: "glass-hardware",
    title: "Glass Hardware",
    categoryNumber: "PAGE 8.0",
    tagline: "Frameless Glass Fittings & Architectural Clamps",
    description: "Glass hinges, glass pull handles, patch locks, and minimalist glass clamps.",
    seoMatter: "Glass hardware Dubai, glass hinges, patch fittings and glass locks for interior doors.",
    coverImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "8.1",
        name: "Glass Hinges",
        code: "FG-GH-8.1",
        description: "Heavy-duty brass and stainless glass hinges with self-centering zero return.",
        features: ["For 8-12mm glass thickness", "Self-closing from 25°"],
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "8.2",
        name: "Glass Handles",
        code: "FG-GH-8.2",
        description: "Back-to-back glass pull handles and minimalist glass knobs.",
        features: ["Gasket insulated mounting", "Custom PVD finishes"],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"],
      },
      {
        id: "8.3",
        name: "Glass Locks",
        code: "FG-GH-8.3",
        description: "Patch locks and glass central strike boxes for frameless glass doors.",
        features: ["Magnetic latch options", "Key-to-key or thumbturn function"],
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
  {
    id: "cat-9",
    slug: "special-applications",
    title: "Special Applications",
    categoryNumber: "PAGE 9.0",
    tagline: "Spacewall (CB + Zeromur 9) & Acoustic Cladding",
    description: "Bespoke acoustic wall systems, concealed secret doors, and custom architectural applications.",
    seoMatter: "Spacewall CB + Zeromur 9 special applications concealed doors and secret wall panels.",
    coverImage: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=85",
    subCategories: [
      {
        id: "9.1",
        name: "Spacewall (CB + Zeromur 9)",
        code: "FG-SA-9.1",
        description: "Secret wall partition matrix with hidden door access and acoustic dampening.",
        features: ["Zero surface reveal", "Acoustic core Zeromur 9 integration", "Motorized touch access"],
        image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
        gallery: ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80"],
      },
    ],
  },
];

export const INITIAL_FINISHES: FinishItem[] = [
  {
    id: "fin-1",
    name: "Satin Obsidian Black",
    code: "F-01",
    type: "PVD Coating",
    description: "Deep matte black finish with high scratch resistance and fingerprint protection.",
    swatchImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "fin-2",
    name: "Brushed Champagne Brass",
    code: "F-02",
    type: "Electroplated",
    description: "Warm champagne golden tone with directional linear satin brushing.",
    swatchImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "fin-3",
    name: "Anodized Architectural Bronze",
    code: "F-03",
    type: "Anodized Aluminium",
    description: "Rich dark bronze hue with subtle metallic luster for outdoor and indoor doors.",
    swatchImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "fin-4",
    name: "Polished Mirror Chrome",
    code: "F-04",
    type: "Triple Chrome Plated",
    description: "High reflection mirror chrome finish crafted for contemporary glass partitions.",
    swatchImage: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=500&q=80",
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Villa Filomuro — Emirates Hills",
    location: "Emirates Hills, Dubai",
    year: "2025",
    category: "Concealed Doors & Pocket Systems",
    description: "Complete architectural hardware installation featuring 28 concealed pivot & wooden doors clad in Italian Travertine.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "proj-2",
    title: "Downtown Penthouse 904",
    location: "Downtown Dubai",
    year: "2025",
    category: "Glass Partitions & Synchro Sliders",
    description: "Full height glass sliding doors with customized satin obsidian PVD hardware and flush magnetic locks.",
    coverImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "proj-3",
    title: "DIFC Executive Headquarters",
    location: "DIFC, Dubai",
    year: "2024",
    category: "ETSECUTIVE Office Systems",
    description: "Double glass acoustic partition modules providing 45dB sound insulation across corporate meeting rooms.",
    coverImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "b-1",
    slug: "concealed-door-architecture-dubai",
    title: "Concealed Door Architecture: Blending Thresholds into Wall Cavities",
    category: "Architecture & Design",
    readTime: "5 min read",
    date: "July 15, 2026",
    author: "Marco Bellini",
    summary:
      "Explore how Filomuro invisible frame systems create uninterrupted spatial continuity in luxury modern villas.",
    content: `
      Concealed doors (Filomuro systems) represent the ultimate expression of architectural minimalism. By eliminating traditional timber architraves, jamb casing, and visible hinges, the door becomes an organic extension of the surrounding wall surface.

      ### Engineering Hidden Aluminium Frameworks
      The cornerstone of any flush door is its structural extruded aluminium frame. Embedded flush directly into plasterboard or masonry walls, the sub-frame provides structural rigidity while accommodating 3D adjustable concealed hinges.

      ### Materials and Cladding Flexibility
      One of the greatest advantages of concealed doors is material versatility:
      - **Paint-ready primer**: Blends seamlessly with wall paint.
      - **Natural Wood Veneers**: Matches adjacent timber panelling.
      - **Stone & Fabric Overlay**: Supports heavy cladding up to 12mm thickness with high-torque pivot hinges.
    `,
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "b-2",
    slug: "art-of-italian-ironmongery",
    title: "The Art of Italian Ironmongery: Crafting Tactile Perfection",
    category: "Craftsmanship",
    readTime: "4 min read",
    date: "June 28, 2026",
    author: "Elena Rossi",
    summary:
      "A deep dive into how COMIT & M&T engineer door handles that balance ergonomic weight with physical durability.",
    content: `
      Door handles are the first physical point of tactile interaction in any architectural interior. Beyond pure visual aesthetics, the tactile weight, spring resistance, and surface finish define the sensory quality of space.

      ### Physical Vapor Deposition (PVD) Coatings
      Modern luxury ironmongery relies on PVD vacuum deposition coating technology. This process bonds titanium and zirconium alloys at a molecular level, creating a finish 10x harder than conventional plating.
    `,
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "b-3",
    slug: "acoustic-glass-partitioning",
    title: "Acoustic Glass Partitioning in Modern Commercial Workspaces",
    category: "Acoustic Engineering",
    readTime: "6 min read",
    date: "May 10, 2026",
    author: "Ketan Sharma",
    summary:
      "Achieving privacy without sacrificing natural light through double-glazed framework partitions.",
    content: `
      Modern corporate headquarters require flexible spatial division that maintains daylight transmission while protecting conversation confidentiality. High-decibel acoustic glass partitioning systems solve this challenge through acoustic laminated interlayers and drop-down perimeter seals.
    `,
    coverImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "inq-101",
    type: "showroom",
    name: "Alexander Vance",
    email: "alexander@vancestudio.ae",
    phone: "+971 50 123 4567",
    company: "Vance Interior Architecture",
    message: "Requesting a private showroom appointment at Ibn Battuta Gate offices for 4 client villa projects.",
    date: "2026-07-24",
    status: "new",
  },
  {
    id: "inq-102",
    type: "samples",
    name: "Sarah Jenkins",
    email: "sarah@jdesign.com",
    phone: "+971 55 987 6543",
    company: "Jenkins Design Studio",
    message: "Please send physical finish samples for Satin Obsidian Black and Brushed Champagne Brass.",
    date: "2026-07-22",
    status: "reviewed",
  },
];

// Helper store functions with localStorage fallback
const STORAGE_KEYS = {
  PRODUCTS: "fg_products_v1",
  PROJECTS: "fg_projects_v1",
  FINISHES: "fg_finishes_v1",
  BLOGS: "fg_blogs_v1",
  INQUIRIES: "fg_inquiries_v1",
  SUBSCRIBERS: "fg_subscribers_v1",
};

export function getStoredProducts(): ProductCategory[] {
  if (typeof window === "undefined") return INITIAL_PRODUCTS;
  const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
}

export function saveProducts(data: ProductCategory[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data));
  }
}

export function getStoredProjects(): ProjectItem[] {
  if (typeof window === "undefined") return INITIAL_PROJECTS;
  const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
}

export function saveProjects(data: ProjectItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(data));
  }
}

export function getStoredFinishes(): FinishItem[] {
  if (typeof window === "undefined") return INITIAL_FINISHES;
  const saved = localStorage.getItem(STORAGE_KEYS.FINISHES);
  return saved ? JSON.parse(saved) : INITIAL_FINISHES;
}

export function saveFinishes(data: FinishItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.FINISHES, JSON.stringify(data));
  }
}

export function getStoredBlogs(): BlogPost[] {
  if (typeof window === "undefined") return INITIAL_BLOGS;
  const saved = localStorage.getItem(STORAGE_KEYS.BLOGS);
  return saved ? JSON.parse(saved) : INITIAL_BLOGS;
}

export function saveBlogs(data: BlogPost[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(data));
  }
}

export function getStoredInquiries(): Inquiry[] {
  if (typeof window === "undefined") return INITIAL_INQUIRIES;
  const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
  return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
}

export function saveInquiries(data: Inquiry[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(data));
  }
}

export function addInquiry(inquiry: Omit<Inquiry, "id" | "date" | "status">) {
  const current = getStoredInquiries();
  const newItem: Inquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    date: new Date().toISOString().split("T")[0],
    status: "new",
  };
  const updated = [newItem, ...current];
  saveInquiries(updated);
  return newItem;
}
