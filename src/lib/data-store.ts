import concealedCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/1.CONCEALED DOORS.png";
import slidingCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/2. SLIDING SYSTEMS.png";
import showerCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/3. SHOWER PARTITIONS.png";
import glassCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/4. GLASS DOORS.png";
import modularCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/5. Modular systems.png";
import armadioCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/6.Armadio.png";
import doorHardwareCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/7. Door Hardware.png";
import glassHardwareCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/8.Glass Hardware.png";
import specialCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/9. SPECIAL aPPLICATIONS.png";
import finishesCatImg from "@/assets/images/img/CATALOGUE ARCHED CARDS/8.Glass Hardware.png";

import sub11Img from "@/assets/images/img/Subproduct details/1.0CONCEALED DOORS/1.1 CONCEALED WOODEN DOORS.png";
import sub12Img from "@/assets/images/img/Subproduct details/1.0CONCEALED DOORS/1.2 CONCEALED PIVOT DOORS.png";
import sub13Img from "@/assets/images/img/Subproduct details/1.0CONCEALED DOORS/1.3CONCEALED ACOUSTIC DOORS.png";

import sub21Img from "@/assets/images/img/Subproduct details/2.0SLIDING SYSTEMS/2.1.png";
import sub22Img from "@/assets/images/img/Subproduct details/2.0SLIDING SYSTEMS/2.2.png";
import sub23Img from "@/assets/images/img/Subproduct details/2.0SLIDING SYSTEMS/2.3.png";
import sub24Img from "@/assets/images/img/Subproduct details/2.0SLIDING SYSTEMS/2.4.png";
import sub25Img from "@/assets/images/img/Subproduct details/2.0SLIDING SYSTEMS/2.5.png";

import sub31Img from "@/assets/images/img/Subproduct details/3.0SHOWER PARTITIONS/3.1.png";
import sub32Img from "@/assets/images/img/Subproduct details/3.0SHOWER PARTITIONS/3.2.png";
import sub33Img from "@/assets/images/img/Subproduct details/3.0SHOWER PARTITIONS/3.3.png";
import sub34Img from "@/assets/images/img/Subproduct details/3.0SHOWER PARTITIONS/3.4.png";

import sub41Img from "@/assets/images/img/Subproduct details/4.0GLASS DOORS/4.1.png";
import sub42Img from "@/assets/images/img/Subproduct details/4.0GLASS DOORS/4.2.png";
import sub43Img from "@/assets/images/img/Subproduct details/4.0GLASS DOORS/4.3.png";

import sub51Img from "@/assets/images/img/Subproduct details/5.0MODULAR SYSTEM/5.1.png";
import sub52Img from "@/assets/images/img/Subproduct details/5.0MODULAR SYSTEM/5.2.png";

import sub71Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.1.png";
import sub72Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.2.png";
import sub73Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.3.png";
import sub74Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.4.png";
import sub75Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.5.png";
import sub76Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.6.png";
import sub77Img from "@/assets/images/img/Subproduct details/7.0DOOR HARDWARE/7.7.png";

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

// Initial seed data based on docs/comments 1.pdf updates
export const INITIAL_PRODUCTS: ProductCategory[] = [
  {
    id: "cat-1",
    slug: "concealed-doors",
    title: "Concealed Doors",
    categoryNumber: "PAGE 1.0",
    tagline: "Seamless continuation of the wall that preserves the flow of a room’s design",
    description:
      "Concealed doors offer designers the ability to integrate door leaves into surrounding wall treatments without visible frames, architraves, or protruding hinges.",
    seoMatter:
      "In Dubai, we provide Concealed Doors which eliminates the visual noise of traditional frames and allow the architecture to speak itself. Concealed doors, Flushed Doors Or Hidden Doors, named as pleased will blend with wall whether it is texture paint, Micro Cement; wallpaper or any design; creating a continuous canvas of your interiors which is pure innovation and luxury.",
    coverImage: concealedCatImg,
    subCategories: [
      {
        id: "1.1",
        name: "Concealed Wooden Doors",
        code: "FG-CD-1.1",
        description:
          "Invisible Extruded Aluminium frames with wooden doors. Paintable, Veneered or cladded with Ceramics, or Fabrics, including leather",
        features: ["Flush with drywall & masonry", "Invisible 3D adjustable hinges", "Magnetic silent lock latch", "Up to 3400mm Ceiling height"],
        image: sub11Img,
        gallery: [sub11Img, sub12Img],
      },
      {
        id: "1.2",
        name: "Concealed Pivot Doors",
        code: "FG-CD-1.2",
        description:
          "We provide Concealed Doors with pivot systems in Dubai, UAE which allow transition of space operating on hidden floor and ceiling pivots.",
        features: ["Pull or Push Opening", "Heavy load capacity", "Floor-integrated pivot hinge", "Zero top lintel visual trace"],
        image: sub12Img,
        gallery: [sub12Img, sub11Img],
      },
      {
        id: "1.3",
        name: "Concealed Acoustic Doors",
        code: "FG-CD-1.3",
        description:
          "Certified Acoustic concealed doors",
        features: ["Soundproof Perimeter Seals", "Acoustic rating up to 44dB", "Automatic drop-down bottom seal", "Intumescent fire seals"],
        image: sub13Img,
        gallery: [sub13Img, sub11Img],
      },
      {
        id: "1.4",
        name: "Hidden Doors with Aluminium Core",
        code: "FG-CD-1.4",
        description:
          "Extruded Aluminium Structural Door Core with open faces front and back to clad in",
        features: ["Extruded Aluminium door leaf casing", "Integrated System for onsite custom overlays", "Infinite customization", "Warp-free aluminium skeleton"],
        image: concealedCatImg,
        gallery: [concealedCatImg],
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
      "Pocket doors, Sliding Glass doors, or Glass partitions in Dubai, UAE. We at Forms and Guise are here to maximize the space and allow a smooth transition from one space to another, optimizing Spaces with tailormade solutions. We believe in boundaries that define a space without ever confining to it.",
    coverImage: slidingCatImg,
    subCategories: [
      {
        id: "2.1",
        name: "Pocket Doors",
        code: "FG-SS-2.1",
        description: "Pocket sliding cassette frames disappearing cleanly into wall cavities with fluid soft-close action.",
        features: ["Fully integrated wall cavity cassette", "Dual soft-close mechanism", "Removable track for maintenance", "Minimal push-latch retrieval"],
        image: sub21Img,
        gallery: [sub21Img, slidingCatImg],
      },
      {
        id: "2.2",
        name: "Space Savers",
        code: "FG-SS-2.2",
        description: "Designed not only to respond to the demand for space optimization but proposing itself As a real piece of furniture. Your perfect solution for space saving for city life in Dubai",
        features: ["14 Ranges of Modules", "Suitable for new construction or renovations", "Space optimizations", "Customization of finishes"],
        image: sub22Img,
        gallery: [sub22Img, slidingCatImg],
      },
      {
        id: "2.3",
        name: "Synchro Systems",
        code: "FG-SS-2.3",
        description: "An innovative system with slim profiles allowing movement of panels in both directions, creating and closing spaces uniquely.",
        features: ["Upto Six Sliding Panels in both directions", "Sleek Design", "Space optimizations", "Maximum flexibility & Functionality"],
        image: sub23Img,
        gallery: [sub23Img, slidingCatImg],
      },
      {
        id: "2.4",
        name: "Telescopic",
        code: "FG-SS-2.4",
        description: "Synchronized dual-sliding door hardware where moving one door automatically glides the opposing panel.",
        features: ["Multi-panel sliding stack", "Belting drive linkage", "Compact profile footprint"],
        image: sub24Img,
        gallery: [sub24Img, slidingCatImg],
      },
      {
        id: "2.5",
        name: "Sliding + Partitions",
        code: "FG-SS-2.5",
        description: "Slim profiles System for partitions is popular in Dubai, UAE, allowing movement of panels in both directions if required while fixed glass partitions divides the space and yet welcomes you",
        features: ["Partition with Sliding System", "Sleek Design", "Space optimizations", "Maximum flexibility & Functionality"],
        image: sub25Img,
        gallery: [sub25Img, slidingCatImg],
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
    coverImage: showerCatImg,
    subCategories: [
      {
        id: "3.1",
        name: "Vanity Glass Enclosures",
        code: "FG-SP-3.1",
        description: "Seamless glass partitions integrating vanity units with water-tight minimalist profiles.",
        features: ["Ultra-clear low iron glass", "Anti-limescale glass coating", "Flush interior hinges"],
        image: sub31Img,
        gallery: [sub31Img, showerCatImg],
      },
      {
        id: "3.2",
        name: "DIV5000 Series",
        code: "FG-SP-3.2",
        description: "Premium architectural black-framed partition grid system with hidden magnetic catch.",
        features: ["Slimline aluminium frame", "Custom grid layouts", "Acoustic rubber seals"],
        image: sub32Img,
        gallery: [sub32Img, showerCatImg],
      },
      {
        id: "3.3",
        name: "Pivot Type",
        code: "FG-SP-3.3",
        description: "Frameless glass pivot shower doors rotating on vertical stainless steel axis pins.",
        features: ["Self-closing pin mechanism", "90° indexing", "Zero wall profile requirement"],
        image: sub33Img,
        gallery: [sub33Img, showerCatImg],
      },
      {
        id: "3.4",
        name: "Hinges Type",
        code: "FG-SP-3.4",
        description: "Heavy duty brass glass-to-glass and glass-to-wall hinges in custom PVD finishes.",
        features: ["180° swing radius", "Adjustable zero-point return", "Rust-free brass forge"],
        image: sub34Img,
        gallery: [sub34Img, showerCatImg],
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
    coverImage: glassCatImg,
    subCategories: [
      {
        id: "4.1",
        name: "Swing Doors",
        code: "FG-GD-4.1",
        description: "Frameless glass swing doors with hydraulic patch fittings.",
        features: ["Soft hydraulic closing", "No floor recess required", "Tempered safety glass"],
        image: sub41Img,
        gallery: [sub41Img, glassCatImg],
      },
      {
        id: "4.2",
        name: "Pivot Doors",
        code: "FG-GD-4.2",
        description: "Floor-to-ceiling glass pivot panels with integrated pull handles.",
        features: ["Max height 3200mm", "Concealed hydraulic floor spring", "Minimalist patch fittings"],
        image: sub42Img,
        gallery: [sub42Img, glassCatImg],
      },
      {
        id: "4.3",
        name: "Tilt + Slide System",
        code: "FG-GD-4.3",
        description: "Multifunctional tilt & slide hardware for acoustic separation and ventilation.",
        features: ["Dual motion tilt & slide", "Perimeter multi-point locking", "Thermal break profiles"],
        image: sub43Img,
        gallery: [sub43Img, glassCatImg],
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
    coverImage: modularCatImg,
    subCategories: [
      {
        id: "5.1",
        name: "PIKAPPA",
        code: "FG-MS-5.1",
        description: "Italian modular wall cladding matrix with integrated concealed doors and shelving.",
        features: ["Integrated LED raceways", "Snap-on stone/wood panels", "Flush door alignment"],
        image: sub51Img,
        gallery: [sub51Img, modularCatImg],
      },
      {
        id: "5.2",
        name: "ETSECUTIVE",
        code: "FG-MS-5.2",
        description: "Executive office glass partitioning modular framework with integrated blinds.",
        features: ["Double glass acoustic core", "Concealed wiring channels", "Modular door frames"],
        image: sub52Img,
        gallery: [sub52Img, modularCatImg],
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
    coverImage: armadioCatImg,
    subCategories: [
      {
        id: "6.1",
        name: "ONLY",
        code: "FG-AR-6.1",
        description: "Coplanar sliding wardrobe door mechanism opening flush with adjacent wardrobe panels.",
        features: ["Coplanar flush sliding", "Soft opening and closing dampers", "Heavy load panel support"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.2",
        name: "EASY ONLY",
        code: "FG-AR-6.2",
        description: "Simplified coplanar hardware system for small-to-medium dressing room cabinets.",
        features: ["Compact aluminum track", "Quick clip installation"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.3",
        name: "Wardrobe Accessories",
        code: "FG-AR-6.3",
        description: "Pull-out leather trays, integrated LED clothes rails, and motorized tie drawers.",
        features: ["Solid brass & hand-stitched leather", "Soft-close undermount slides"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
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
    coverImage: doorHardwareCatImg,
    subCategories: [
      {
        id: "7.1",
        name: "Handles (Lever + Plates) COMIT + M&T",
        code: "FG-DH-7.1",
        description: "Contemporary designer lever handles on minimal rosettes and backplates.",
        features: ["Solid forged brass & bronze", "PVD anti-bacterial coating", "Minimal 3mm thin rosette"],
        image: sub71Img,
        gallery: [sub71Img, doorHardwareCatImg],
      },
      {
        id: "7.2",
        name: "Heritage Collection (Venezia)",
        code: "FG-DH-7.2",
        description: "Classic Venetian handcrafted brass handles for classical estates and villas.",
        features: ["Hand-burnished antique finish", "Intricate baroque detailing"],
        image: sub72Img,
        gallery: [sub72Img, doorHardwareCatImg],
      },
      {
        id: "7.3",
        name: "Pull Handles (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "Architectural entrance pull handles up to 2.4 meters long.",
        features: ["Architectural grade 316 stainless steel", "Leather wrapped or knurled metal"],
        image: sub73Img,
        gallery: [sub73Img, doorHardwareCatImg],
      },
      {
        id: "7.4",
        name: "Sliding Door Hardware (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "Recessed flush pull cups and edge pulls for sliding pocket doors.",
        features: ["Flush surface mounting", "Integrated thumbturn privacy lock"],
        image: sub74Img,
        gallery: [sub74Img, doorHardwareCatImg],
      },
      {
        id: "7.5",
        name: "Flushed Door Handles (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "Flush handles sitting entirely flat against the door plane when not in use.",
        features: ["Zero-projection fold-out lever", "Magnetic spring push-return"],
        image: sub75Img,
        gallery: [sub75Img, doorHardwareCatImg],
      },
      {
        id: "7.6",
        name: "Concealed Hinges",
        code: "FG-DH-7.6",
        description: "3D-adjustable concealed hinges supporting up to 200kg door weight.",
        features: ["3D independent axis adjustment", "180° opening angle", "Fire rated up to 120 mins"],
        image: sub76Img,
        gallery: [sub76Img, doorHardwareCatImg],
      },
      {
        id: "7.7",
        name: "Locks and Cylinders",
        code: "FG-DH-7.7",
        description: "Silent magnetic latch locks and anti-snap high security Euro profile cylinders.",
        features: ["Magnetic latch retracts silently", "Master key system compatibility"],
        image: sub77Img,
        gallery: [sub77Img, doorHardwareCatImg],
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
    coverImage: glassHardwareCatImg,
    subCategories: [
      {
        id: "8.1",
        name: "Glass Hinges",
        code: "FG-GH-8.1",
        description: "Heavy-duty brass and stainless glass hinges with self-centering zero return.",
        features: ["For 8-12mm glass thickness", "Self-closing from 25°"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
      },
      {
        id: "8.2",
        name: "Glass Handles",
        code: "FG-GH-8.2",
        description: "Back-to-back glass pull handles and minimalist glass knobs.",
        features: ["Gasket insulated mounting", "Custom PVD finishes"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
      },
      {
        id: "8.3",
        name: "Glass Locks",
        code: "FG-GH-8.3",
        description: "Patch locks and glass central strike boxes for frameless glass doors.",
        features: ["Magnetic latch options", "Key-to-key or thumbturn function"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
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
    coverImage: specialCatImg,
    subCategories: [
      {
        id: "9.1",
        name: "Spacewall (CB + Zeromur 9)",
        code: "FG-SA-9.1",
        description: "Secret wall partition matrix with hidden door access and acoustic dampening.",
        features: ["Zero surface reveal", "Acoustic core Zeromur 9 integration", "Motorized touch access"],
        image: specialCatImg,
        gallery: [specialCatImg],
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
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-2",
    name: "Brushed Champagne Brass",
    code: "F-02",
    type: "Electroplated",
    description: "Warm champagne golden tone with directional linear satin brushing.",
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-3",
    name: "Anodized Architectural Bronze",
    code: "F-03",
    type: "Anodized Aluminium",
    description: "Rich dark bronze hue with subtle metallic luster for outdoor and indoor doors.",
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-4",
    name: "Polished Mirror Chrome",
    code: "F-04",
    type: "Triple Chrome Plated",
    description: "High reflection mirror chrome finish crafted for contemporary glass partitions.",
    swatchImage: finishesCatImg,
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
    coverImage: concealedCatImg,
    gallery: [concealedCatImg, sub11Img, sub12Img],
  },
  {
    id: "proj-2",
    title: "Downtown Penthouse 904",
    location: "Downtown Dubai",
    year: "2025",
    category: "Glass Partitions & Synchro Sliders",
    description: "Full height glass sliding doors with customized satin obsidian PVD hardware and flush magnetic locks.",
    coverImage: slidingCatImg,
    gallery: [slidingCatImg, glassCatImg],
  },
  {
    id: "proj-3",
    title: "DIFC Executive Headquarters",
    location: "DIFC, Dubai",
    year: "2024",
    category: "ETSECUTIVE Office Systems",
    description: "Double glass acoustic partition modules providing 45dB sound insulation across corporate meeting rooms.",
    coverImage: modularCatImg,
    gallery: [modularCatImg],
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
    coverImage: concealedCatImg,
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
    coverImage: doorHardwareCatImg,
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
    coverImage: glassCatImg,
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
  PRODUCTS: "fg_products_v3",
  PROJECTS: "fg_projects_v3",
  FINISHES: "fg_finishes_v3",
  BLOGS: "fg_blogs_v3",
  INQUIRIES: "fg_inquiries_v3",
  SUBSCRIBERS: "fg_subscribers_v3",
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
