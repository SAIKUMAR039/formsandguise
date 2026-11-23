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
import {
  getHardwareDivisionModels,
  isHardwareCategory
} from "./hardware-data.js";
const INITIAL_PRODUCTS = [
  {
    id: "cat-1",
    slug: "concealed-doors",
    title: "Concealed Doors",
    categoryNumber: "PAGE 1.0",
    tagline: "Seamless continuation of the wall that preserves the flow of a room\u2019s design",
    description: "Concealed doors offer designers the ability to integrate door leaves into surrounding wall treatments without visible frames, architraves, or protruding hinges.",
    seoMatter: "In Dubai, we provide Concealed Doors which eliminates the visual noise of traditional frames and allow the architecture to speak itself. Concealed doors, Flushed Doors Or Hidden Doors, named as pleased will blend with wall whether it is texture paint, Micro Cement; wallpaper or any design; creating a continuous canvas of your interiors which is pure innovation and luxury.",
    coverImage: concealedCatImg,
    subCategories: [
      {
        id: "1.1",
        name: "Concealed Wooden Doors",
        code: "FG-CD-1.1",
        description: "Invisible Extruded Aluminium frames with wooden doors. Paintable, Veneered or cladded with Ceramics, or Fabrics, including leather",
        features: ["Flush with drywall & masonry", "Invisible 3D adjustable hinges", "Magnetic silent lock latch", "Up to 3400mm Ceiling height"],
        image: sub11Img,
        gallery: [sub11Img, sub12Img]
      },
      {
        id: "1.2",
        name: "Concealed Pivot Doors",
        code: "FG-CD-1.2",
        description: "We provide Concealed Doors with pivot systems in Dubai, UAE which allow transition of space operating on hidden floor and ceiling pivots.",
        features: ["Pull or Push Opening", "Heavy load capacity", "Floor-integrated pivot hinge", "Zero top lintel visual trace"],
        image: sub12Img,
        gallery: [sub12Img, sub11Img]
      },
      {
        id: "1.3",
        name: "Concealed Acoustic Doors",
        code: "FG-CD-1.3",
        description: "Certified Acoustic concealed doors",
        features: ["Soundproof Perimeter Seals", "Acoustic rating up to 44dB", "Automatic drop-down bottom seal", "Intumescent fire seals"],
        image: sub13Img,
        gallery: [sub13Img, sub11Img]
      },
      {
        id: "1.4",
        name: "Hidden Doors with Aluminium Core",
        code: "FG-CD-1.4",
        description: "Extruded Aluminium Structural Door Core with open faces front and back to clad in",
        features: ["Extruded Aluminium door leaf casing", "Integrated System for onsite custom overlays", "Infinite customization", "Warp-free aluminium skeleton"],
        image: concealedCatImg,
        gallery: [concealedCatImg]
      }
    ]
  },
  {
    id: "cat-2",
    slug: "sliding-systems",
    title: "Sliding Systems",
    categoryNumber: "PAGE 2.0",
    tagline: "Whisper-Quiet Linear Motion & Space Optimization",
    description: "Precision-engineered sliding door tracks and pocket systems that glides smoothly into wall cavities or surface tracks.",
    seoMatter: "Pocket doors, Sliding Glass doors, or Glass partitions in Dubai, UAE. We at Forms and Guise are here to maximize the space and allow a smooth transition from one space to another, optimizing Spaces with tailormade solutions. We believe in boundaries that define a space without ever confining to it.",
    coverImage: slidingCatImg,
    subCategories: [
      {
        id: "2.1",
        name: "Pocket Doors",
        code: "FG-SS-2.1",
        description: "Pocket sliding cassette frames disappearing cleanly into wall cavities with fluid soft-close action.",
        features: ["Fully integrated wall cavity cassette", "Dual soft-close mechanism", "Removable track for maintenance", "Minimal push-latch retrieval"],
        image: sub21Img,
        gallery: [sub21Img, slidingCatImg]
      },
      {
        id: "2.2",
        name: "Space Savers",
        code: "FG-SS-2.2",
        description: "Designed not only to respond to the demand for space optimization but proposing itself As a real piece of furniture. Your perfect solution for space saving for city life in Dubai",
        features: ["14 Ranges of Modules", "Suitable for new construction or renovations", "Space optimizations", "Customization of finishes"],
        image: sub22Img,
        gallery: [sub22Img, slidingCatImg]
      },
      {
        id: "2.3",
        name: "Synchro Systems",
        code: "FG-SS-2.3",
        description: "An innovative system with slim profiles allowing movement of panels in both directions, creating and closing spaces uniquely.",
        features: ["Upto Six Sliding Panels in both directions", "Sleek Design", "Space optimizations", "Maximum flexibility & Functionality"],
        image: sub23Img,
        gallery: [sub23Img, slidingCatImg]
      },
      {
        id: "2.4",
        name: "Telescopic",
        code: "FG-SS-2.4",
        description: "Synchronized dual-sliding door hardware where moving one door automatically glides the opposing panel.",
        features: ["Multi-panel sliding stack", "Belting drive linkage", "Compact profile footprint"],
        image: sub24Img,
        gallery: [sub24Img, slidingCatImg]
      },
      {
        id: "2.5",
        name: "Sliding + Partitions",
        code: "FG-SS-2.5",
        description: "Slim profiles System for partitions is popular in Dubai, UAE, allowing movement of panels in both directions if required while fixed glass partitions divides the space and yet welcomes you",
        features: ["Partition with Sliding System", "Sleek Design", "Space optimizations", "Maximum flexibility & Functionality"],
        image: sub25Img,
        gallery: [sub25Img, slidingCatImg]
      }
    ]
  },
  {
    id: "cat-3",
    slug: "shower-partitions",
    title: "Shower Partitions",
    categoryNumber: "PAGE 3.0",
    tagline: "Architectural Glass Enclosures & Bespoke Hardware",
    description: "Minimalist glass shower enclosures featuring waterproof precision gaskets, concealed wall channels, and custom hardware.",
    seoMatter: "Luxury shower enclosures, glass shower partitions, DIV5000 series, vanity glass integration and heavy-duty glass hinges in Dubai UAE.",
    coverImage: showerCatImg,
    subCategories: [
      {
        id: "3.1",
        name: "Vanity Glass Enclosures",
        code: "FG-SP-3.1",
        description: "Seamless glass partitions integrating vanity units with water-tight minimalist profiles.",
        features: ["Ultra-clear low iron glass", "Anti-limescale glass coating", "Flush interior hinges"],
        image: sub31Img,
        gallery: [sub31Img, showerCatImg]
      },
      {
        id: "3.2",
        name: "DIV5000 Series",
        code: "FG-SP-3.2",
        description: "Premium architectural black-framed partition grid system with hidden magnetic catch.",
        features: ["Slimline aluminium frame", "Custom grid layouts", "Acoustic rubber seals"],
        image: sub32Img,
        gallery: [sub32Img, showerCatImg]
      },
      {
        id: "3.3",
        name: "Pivot Type",
        code: "FG-SP-3.3",
        description: "Frameless glass pivot shower doors rotating on vertical stainless steel axis pins.",
        features: ["Self-closing pin mechanism", "90\xB0 indexing", "Zero wall profile requirement"],
        image: sub33Img,
        gallery: [sub33Img, showerCatImg]
      },
      {
        id: "3.4",
        name: "Hinges Type",
        code: "FG-SP-3.4",
        description: "Heavy duty brass glass-to-glass and glass-to-wall hinges in custom PVD finishes.",
        features: ["180\xB0 swing radius", "Adjustable zero-point return", "Rust-free brass forge"],
        image: sub34Img,
        gallery: [sub34Img, showerCatImg]
      }
    ]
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
        gallery: [sub41Img, glassCatImg]
      },
      {
        id: "4.2",
        name: "Pivot Doors",
        code: "FG-GD-4.2",
        description: "Floor-to-ceiling glass pivot panels with integrated pull handles.",
        features: ["Max height 3200mm", "Concealed hydraulic floor spring", "Minimalist patch fittings"],
        image: sub42Img,
        gallery: [sub42Img, glassCatImg]
      },
      {
        id: "4.3",
        name: "Tilt + Slide System",
        code: "FG-GD-4.3",
        description: "Multifunctional tilt & slide hardware for acoustic separation and ventilation.",
        features: ["Dual motion tilt & slide", "Perimeter multi-point locking", "Thermal break profiles"],
        image: sub43Img,
        gallery: [sub43Img, glassCatImg]
      }
    ]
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
        gallery: [sub51Img, modularCatImg]
      },
      {
        id: "5.2",
        name: "ETSECUTIVE",
        code: "FG-MS-5.2",
        description: "Executive office glass partitioning modular framework with integrated blinds.",
        features: ["Double glass acoustic core", "Concealed wiring channels", "Modular door frames"],
        image: sub52Img,
        gallery: [sub52Img, modularCatImg]
      }
    ]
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
        gallery: [armadioCatImg]
      },
      {
        id: "6.2",
        name: "EASY ONLY",
        code: "FG-AR-6.2",
        description: "Simplified coplanar hardware system for small-to-medium dressing room cabinets.",
        features: ["Compact aluminum track", "Quick clip installation"],
        image: armadioCatImg,
        gallery: [armadioCatImg]
      },
      {
        id: "6.3",
        name: "Wardrobe Accessories",
        code: "FG-AR-6.3",
        description: "Pull-out leather trays, integrated LED clothes rails, and motorized tie drawers.",
        features: ["Solid brass & hand-stitched leather", "Soft-close undermount slides"],
        image: armadioCatImg,
        gallery: [armadioCatImg]
      }
    ]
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
        models: getHardwareDivisionModels("7.1")
      },
      {
        id: "7.2",
        name: "Heritage Collection (Venezia)",
        code: "FG-DH-7.2",
        description: "Classic Venetian handcrafted brass handles for classical estates and villas.",
        features: ["Hand-burnished antique finish", "Intricate baroque detailing"],
        image: sub72Img,
        gallery: [sub72Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.2")
      },
      {
        id: "7.3",
        name: "Pull Handles (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "Architectural entrance pull handles up to 2.4 meters long.",
        features: ["Architectural grade 316 stainless steel", "Leather wrapped or knurled metal"],
        image: sub73Img,
        gallery: [sub73Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.3")
      },
      {
        id: "7.4",
        name: "Sliding Door Hardware (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "Recessed flush pull cups and edge pulls for sliding pocket doors.",
        features: ["Flush surface mounting", "Integrated thumbturn privacy lock"],
        image: sub74Img,
        gallery: [sub74Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.4")
      },
      {
        id: "7.5",
        name: "Flushed Door Handles (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "Flush handles sitting entirely flat against the door plane when not in use.",
        features: ["Zero-projection fold-out lever", "Magnetic spring push-return"],
        image: sub75Img,
        gallery: [sub75Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.5")
      },
      {
        id: "7.6",
        name: "Concealed Hinges",
        code: "FG-DH-7.6",
        description: "3D-adjustable concealed hinges supporting up to 200kg door weight.",
        features: ["3D independent axis adjustment", "180\xB0 opening angle", "Fire rated up to 120 mins"],
        image: sub76Img,
        gallery: [sub76Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.6")
      },
      {
        id: "7.7",
        name: "Locks and Cylinders",
        code: "FG-DH-7.7",
        description: "Silent magnetic latch locks and anti-snap high security Euro profile cylinders.",
        features: ["Magnetic latch retracts silently", "Master key system compatibility"],
        image: sub77Img,
        gallery: [sub77Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.7")
      }
    ]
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
        features: ["For 8-12mm glass thickness", "Self-closing from 25\xB0"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
        models: getHardwareDivisionModels("8.1")
      },
      {
        id: "8.2",
        name: "Glass Handles",
        code: "FG-GH-8.2",
        description: "Back-to-back glass pull handles and minimalist glass knobs.",
        features: ["Gasket insulated mounting", "Custom PVD finishes"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
        models: getHardwareDivisionModels("8.2")
      },
      {
        id: "8.3",
        name: "Glass Locks",
        code: "FG-GH-8.3",
        description: "Patch locks and glass central strike boxes for frameless glass doors.",
        features: ["Magnetic latch options", "Key-to-key or thumbturn function"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
        models: getHardwareDivisionModels("8.3")
      }
    ]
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
        gallery: [specialCatImg]
      }
    ]
  }
];
const INITIAL_FINISHES = [
  {
    id: "fin-1",
    name: "Satin Obsidian Black",
    code: "F-01",
    type: "PVD Coating",
    description: "Deep matte black finish with high scratch resistance and fingerprint protection.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-2",
    name: "Brushed Champagne Brass",
    code: "F-02",
    type: "Electroplated",
    description: "Warm champagne golden tone with directional linear satin brushing.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-3",
    name: "Anodized Architectural Bronze",
    code: "F-03",
    type: "Anodized Aluminium",
    description: "Rich dark bronze hue with subtle metallic luster for outdoor and indoor doors.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-4",
    name: "Polished Mirror Chrome",
    code: "F-04",
    type: "Triple Chrome Plated",
    description: "High reflection mirror chrome finish crafted for contemporary glass partitions.",
    swatchImage: finishesCatImg
  }
];
const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    title: "Villa Filomuro \u2014 Emirates Hills",
    location: "Emirates Hills, Dubai",
    year: "2025",
    category: "Concealed Doors & Pocket Systems",
    description: "Complete architectural hardware installation featuring 28 concealed pivot & wooden doors clad in Italian Travertine.",
    coverImage: concealedCatImg,
    gallery: [concealedCatImg, sub11Img, sub12Img]
  },
  {
    id: "proj-2",
    title: "Downtown Penthouse 904",
    location: "Downtown Dubai",
    year: "2025",
    category: "Glass Partitions & Synchro Sliders",
    description: "Full height glass sliding doors with customized satin obsidian PVD hardware and flush magnetic locks.",
    coverImage: slidingCatImg,
    gallery: [slidingCatImg, glassCatImg]
  },
  {
    id: "proj-3",
    title: "DIFC Executive Headquarters",
    location: "DIFC, Dubai",
    year: "2024",
    category: "ETSECUTIVE Office Systems",
    description: "Double glass acoustic partition modules providing 45dB sound insulation across corporate meeting rooms.",
    coverImage: modularCatImg,
    gallery: [modularCatImg]
  }
];
const INITIAL_BLOGS = [
  {
    id: "b-1",
    slug: "concealed-door-architecture-dubai",
    title: "Concealed Door Architecture: Blending Thresholds into Wall Cavities",
    category: "Architecture & Design",
    readTime: "5 min read",
    date: "July 15, 2026",
    author: "Marco Bellini",
    summary: "Explore how Filomuro invisible frame systems create uninterrupted spatial continuity in luxury modern villas.",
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
    coverImage: concealedCatImg
  },
  {
    id: "b-2",
    slug: "art-of-italian-ironmongery",
    title: "The Art of Italian Ironmongery: Crafting Tactile Perfection",
    category: "Craftsmanship",
    readTime: "4 min read",
    date: "June 28, 2026",
    author: "Elena Rossi",
    summary: "A deep dive into how COMIT & M&T engineer door handles that balance ergonomic weight with physical durability.",
    content: `
      Door handles are the first physical point of tactile interaction in any architectural interior. Beyond pure visual aesthetics, the tactile weight, spring resistance, and surface finish define the sensory quality of space.

      ### Physical Vapor Deposition (PVD) Coatings
      Modern luxury ironmongery relies on PVD vacuum deposition coating technology. This process bonds titanium and zirconium alloys at a molecular level, creating a finish 10x harder than conventional plating.
    `,
    coverImage: doorHardwareCatImg
  },
  {
    id: "b-3",
    slug: "acoustic-glass-partitioning",
    title: "Acoustic Glass Partitioning in Modern Commercial Workspaces",
    category: "Acoustic Engineering",
    readTime: "6 min read",
    date: "May 10, 2026",
    author: "Ketan Sharma",
    summary: "Achieving privacy without sacrificing natural light through double-glazed framework partitions.",
    content: `
      Modern corporate headquarters require flexible spatial division that maintains daylight transmission while protecting conversation confidentiality. High-decibel acoustic glass partitioning systems solve this challenge through acoustic laminated interlayers and drop-down perimeter seals.
    `,
    coverImage: glassCatImg
  }
];
const INITIAL_INQUIRIES = [
  {
    id: "inq-101",
    type: "showroom",
    name: "Alexander Vance",
    email: "alexander@vancestudio.ae",
    phone: "+971 50 123 4567",
    company: "Vance Interior Architecture",
    message: "Requesting a private showroom appointment at Ibn Battuta Gate offices for 4 client villa projects.",
    date: "2026-07-24",
    status: "new"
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
    status: "reviewed"
  }
];
const ARABIC_PRODUCTS = [
  {
    id: "cat-1",
    slug: "concealed-doors",
    title: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629",
    categoryNumber: "\u0635\u0641\u062D\u0629 1.0",
    tagline: "\u0627\u0633\u062A\u0645\u0631\u0627\u0631\u064A\u0629 \u0633\u0644\u0633\u0629 \u0644\u0644\u062C\u062F\u0627\u0631 \u062A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u062A\u062F\u0641\u0642 \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u063A\u0631\u0641",
    description: "\u062A\u062A\u064A\u062D \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0644\u0644\u0645\u0635\u0645\u0645\u064A\u0646 \u062F\u0645\u062C \u0636\u0644\u0641 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0641\u064A \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u0645\u062D\u064A\u0637\u0629 \u062F\u0648\u0646 \u0625\u0637\u0627\u0631\u0627\u062A \u0638\u0627\u0647\u0631\u0629 \u0623\u0648 \u062D\u0648\u0627\u0641 \u0628\u0627\u0631\u0632\u0629 \u0623\u0648 \u0645\u0641\u0635\u0644\u0627\u062A \u0645\u0645\u062A\u062F\u0629.",
    seoMatter: "\u0641\u064A \u062F\u0628\u064A\u060C \u0646\u0642\u062F\u0645 \u0623\u0628\u0648\u0627\u0628\u064B\u0627 \u0645\u062E\u0641\u064A\u0629 \u062A\u0632\u064A\u0644 \u0627\u0644\u0636\u0648\u0636\u0627\u0621 \u0627\u0644\u0628\u0635\u0631\u064A\u0629 \u0644\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u0648\u062A\u0633\u0645\u062D \u0644\u0644\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0628\u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0646\u0641\u0633\u0647\u0627. \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0623\u0648 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u063A\u0633\u0648\u0644\u0629 \u062A\u062A\u0646\u0627\u063A\u0645 \u062A\u0645\u0627\u0645\u064B\u0627 \u0645\u0639 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0633\u0648\u0627\u0621 \u0643\u0627\u0646\u062A \u0637\u0644\u0627\u0621 \u0646\u0633\u064A\u062C\u064A \u0623\u0648 \u0645\u064A\u0643\u0631\u0648\u0633\u064A\u0645\u064A\u0646\u062A \u0623\u0648 \u0648\u0631\u0642 \u062C\u062F\u0631\u0627\u0646\u060C \u0645\u0645\u0627 \u064A\u062E\u0644\u0642 \u0644\u0648\u062D\u0629 \u0645\u062A\u0635\u0644\u0629 \u0645\u0646 \u0627\u0644\u0627\u0628\u062A\u0643\u0627\u0631 \u0648\u0627\u0644\u0641\u062E\u0627\u0645\u0629.",
    coverImage: concealedCatImg,
    subCategories: [
      {
        id: "1.1",
        name: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062E\u0634\u0628\u064A\u0629 \u0627\u0644\u0645\u062E\u0641\u064A\u0629",
        code: "FG-CD-1.1",
        description: "\u0625\u0637\u0627\u0631\u0627\u062A \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0645\u062E\u0641\u064A\u0629 \u063A\u064A\u0631 \u0645\u0631\u0626\u064A\u0629 \u0645\u0639 \u0623\u0628\u0648\u0627\u0628 \u062E\u0634\u0628\u064A\u0629. \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u0637\u0644\u064A \u0623\u0648 \u0627\u0644\u0643\u0633\u0648\u0629 \u0628\u0627\u0644\u0633\u064A\u0631\u0627\u0645\u064A\u0643 \u0623\u0648 \u0627\u0644\u0623\u0642\u0645\u0634\u0629 \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u062C\u0644\u062F.",
        features: [
          "\u0645\u062D\u0627\u0630\u0627\u0629 \u062A\u0627\u0645\u0629 \u0645\u0639 \u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u062C\u0628\u0633 \u0648\u0627\u0644\u0645\u0628\u0627\u0646\u064A",
          "\u0645\u0641\u0635\u0644\u0627\u062A \u0645\u062E\u0641\u064A\u0629 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644",
          "\u0642\u0641\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A \u0635\u0627\u0645\u062A \u0647\u0627\u062F\u0626",
          "\u0627\u0631\u062A\u0641\u0627\u0639 \u064A\u0635\u0644 \u0625\u0644\u0649 3400 \u0645\u0645 \u062D\u062A\u0649 \u0627\u0644\u0633\u0642\u0641"
        ],
        image: sub11Img,
        gallery: [sub11Img, sub12Img]
      },
      {
        id: "1.2",
        name: "\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062D\u0648\u0631 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 (\u0628\u064A\u0641\u0648\u062A)",
        code: "FG-CD-1.2",
        description: "\u0646\u0642\u062F\u0645 \u0623\u0628\u0648\u0627\u0628\u064B\u0627 \u0645\u062E\u0641\u064A\u0629 \u0628\u0646\u0638\u0627\u0645 \u0627\u0644\u0645\u062D\u0648\u0631 \u0641\u064A \u062F\u0628\u064A \u0648\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u062A\u062A\u064A\u062D \u0627\u0646\u062A\u0642\u0627\u0644\u0627\u064B \u0633\u0644\u0633\u064B\u0627 \u0644\u0644\u0645\u0633\u0627\u062D\u0629 \u0628\u062A\u0634\u063A\u064A\u0644 \u0639\u0644\u0649 \u0645\u062D\u0627\u0648\u0631 \u0623\u0631\u0636\u064A\u0629 \u0648\u0633\u0642\u0641\u064A\u0629 \u0645\u062E\u0641\u064A\u0629.",
        features: [
          "\u0641\u062A\u062D \u0628\u0627\u0644\u0633\u062D\u0628 \u0623\u0648 \u0627\u0644\u062F\u0641\u0639",
          "\u0633\u0639\u0629 \u062A\u062D\u0645\u0644 \u0623\u062D\u0645\u0627\u0644 \u062B\u0642\u064A\u0644\u0629",
          "\u0645\u0641\u0635\u0644\u0629 \u0645\u062D\u0648\u0631 \u0645\u062F\u0645\u062C\u0629 \u0628\u0627\u0644\u0623\u0631\u0636\u064A\u0629",
          "\u0628\u062F\u0648\u0646 \u0623\u064A \u0623\u062B\u0631 \u0628\u0635\u0631\u064A \u0644\u0644\u0639\u062A\u0628 \u0627\u0644\u0639\u0644\u0648\u064A"
        ],
        image: sub12Img,
        gallery: [sub12Img, sub11Img]
      },
      {
        id: "1.3",
        name: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0627\u0644\u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0635\u0648\u062A",
        code: "FG-CD-1.3",
        description: "\u0623\u0628\u0648\u0627\u0628 \u0645\u062E\u0641\u064A\u0629 \u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0645\u062E\u0635\u0635\u0629 \u0644\u0644\u0639\u0632\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0627\u0644\u0645\u062A\u0642\u062F\u0645.",
        features: [
          "\u062C\u0648\u0627\u0646\u0627\u062A \u0645\u0627\u0646\u0639\u0629 \u0644\u062A\u0633\u0631\u0628 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u064A",
          "\u0645\u0639\u062F\u0644 \u0639\u0632\u0644 \u0635\u0648\u062A\u064A \u064A\u0635\u0644 \u0625\u0644\u0649 44 \u062F\u064A\u0633\u064A\u0628\u0644",
          "\u062D\u0627\u0634\u064A\u0629 \u0633\u0641\u0644\u064A\u0629 \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A\u0629 \u062A\u0646\u0632\u0644 \u0639\u0646\u062F \u0627\u0644\u0625\u063A\u0644\u0627\u0642",
          "\u0639\u0648\u0627\u0632\u0644 \u0627\u0646\u062A\u0641\u0627\u062E\u064A\u0629 \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u062D\u0631\u064A\u0642"
        ],
        image: sub13Img,
        gallery: [sub13Img, sub11Img]
      },
      {
        id: "1.4",
        name: "\u0623\u0628\u0648\u0627\u0628 \u0645\u062E\u0641\u064A\u0629 \u0628\u0647\u064A\u0643\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645",
        code: "FG-CD-1.4",
        description: "\u0647\u064A\u0643\u0644 \u0628\u0627\u0628 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0633\u062D\u0628 \u0645\u0645\u062A\u062F \u0645\u0639 \u0623\u0648\u062C\u0647 \u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0644\u0643\u0633\u0648\u0629 \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644.",
        features: [
          "\u0647\u064A\u0643\u0644 \u0636\u0644\u0641\u0629 \u0627\u0644\u0628\u0627\u0628 \u0645\u0646 \u0627\u0644\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0627\u0644\u0633\u062D\u0628",
          "\u0646\u0638\u0627\u0645 \u0645\u062F\u0645\u062C \u0644\u0644\u0643\u0633\u0648\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0628\u0627\u0644\u0645\u0648\u0642\u0639",
          "\u0625\u0645\u0643\u0627\u0646\u064A\u0627\u062A \u062A\u062E\u0635\u064A\u0635 \u063A\u064A\u0631 \u0645\u062D\u062F\u0648\u062F\u0629",
          "\u0647\u064A\u0643\u0644 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0645\u0641\u0631\u063A \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0627\u0644\u062A\u0648\u0627\u0621"
        ],
        image: concealedCatImg,
        gallery: [concealedCatImg]
      }
    ]
  },
  {
    id: "cat-2",
    slug: "sliding-systems",
    title: "\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0633\u062D\u0628",
    categoryNumber: "\u0635\u0641\u062D\u0629 2.0",
    tagline: "\u062D\u0631\u0643\u0629 \u062E\u0637\u064A\u0629 \u0641\u0627\u0626\u0642\u0629 \u0627\u0644\u0647\u062F\u0648\u0621 \u0648\u062A\u062D\u0633\u064A\u0646 \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629",
    description: "\u0645\u0633\u0627\u0631\u0627\u062A \u0623\u0628\u0648\u0627\u0628 \u0633\u062D\u0628 \u0648\u0623\u0646\u0638\u0645\u0629 \u062C\u064A\u0648\u0628 \u062C\u062F\u0627\u0631\u064A\u0629 \u0647\u0646\u062F\u0633\u064A\u0629 \u062A\u0646\u0632\u0644\u0642 \u0628\u0633\u0644\u0627\u0633\u0629 \u062F\u0627\u062E\u0644 \u062A\u062C\u0627\u0648\u064A\u0641 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0623\u0648 \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0638\u0627\u0647\u0631\u0629.",
    seoMatter: "\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062C\u064A\u0628 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629\u060C \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0633\u0627\u062D\u0628\u0629\u060C \u0648\u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0641\u064A \u062F\u0628\u064A \u0648\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A. \u0646\u062D\u0646 \u0641\u064A Forms & Guise \u0647\u0646\u0627 \u0644\u0627\u0633\u062A\u063A\u0644\u0627\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0628\u0623\u0639\u0644\u0649 \u0643\u0641\u0627\u0621\u0629 \u0648\u062A\u0648\u0641\u064A\u0631 \u0627\u0646\u062A\u0642\u0627\u0644 \u0633\u0644\u0633 \u0628\u064A\u0646 \u0627\u0644\u063A\u0631\u0641.",
    coverImage: slidingCatImg,
    subCategories: [
      {
        id: "2.1",
        name: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 (\u0627\u0644\u0628\u0648\u0643\u064A\u062A)",
        code: "FG-SS-2.1",
        description: "\u0625\u0637\u0627\u0631\u0627\u062A \u0633\u062D\u0628 \u062C\u062F\u0627\u0631\u064A\u0629 \u062A\u062E\u062A\u0641\u064A \u0628\u0625\u0646\u0647\u0627\u0621 \u062A\u0627\u0645 \u062F\u0627\u062E\u0644 \u062A\u062C\u0627\u0648\u064A\u0641 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0628\u062D\u0631\u0643\u0629 \u0633\u0644\u0633\u0629.",
        features: [
          "\u0643\u0627\u0633\u064A\u062A \u062C\u062F\u0627\u0631\u064A \u0645\u062F\u0645\u062C \u0628\u0627\u0644\u0643\u0627\u0645\u0644",
          "\u0646\u0638\u0627\u0645 \u0625\u063A\u0644\u0627\u0642 \u0647\u0627\u062F\u0626 \u0645\u0632\u062F\u0648\u062C Soft-Close",
          "\u0645\u0633\u0627\u0631 \u0642\u0627\u0628\u0644 \u0644\u0644\u0635\u064A\u0627\u0646\u0629 \u0648\u0627\u0644\u0641\u0643 \u0628\u0633\u0647\u0648\u0644\u0629",
          "\u0645\u0642\u0628\u0636 \u0633\u062D\u0628 \u063A\u0627\u0637\u0633 \u0645\u062E\u0641\u064A"
        ],
        image: sub21Img,
        gallery: [sub21Img, slidingCatImg]
      },
      {
        id: "2.2",
        name: "\u0623\u0646\u0638\u0645\u0629 \u062A\u0648\u0641\u064A\u0631 \u0627\u0644\u0645\u0633\u0627\u062D\u0629",
        code: "FG-SS-2.2",
        description: "\u0645\u0635\u0645\u0645\u0629 \u0644\u062A\u0644\u0628\u064A\u0629 \u0627\u0644\u0637\u0644\u0628 \u0639\u0644\u0649 \u0627\u0633\u062A\u063A\u0644\u0627\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u062A\u0637\u0648\u064A\u0631\u0647\u0627 \u0643\u0642\u0637\u0639\u0629 \u0623\u062B\u0627\u062B \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0641\u0627\u062E\u0631\u0629.",
        features: [
          "14 \u062A\u0634\u0643\u064A\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u062F\u064A\u0648\u0644\u0627\u062A",
          "\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0645\u0628\u0627\u0646\u064A \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0648\u0627\u0644\u062A\u062C\u062F\u064A\u062F\u0627\u062A",
          "\u062A\u062D\u0633\u064A\u0646 \u0645\u0645\u062A\u0627\u0632 \u0644\u0644\u0645\u0633\u0627\u062D\u0629",
          "\u062A\u062E\u0635\u064A\u0635 \u0643\u0627\u0645\u0644 \u0644\u0644\u0645\u0633\u0627\u062A \u0627\u0644\u0623\u062E\u064A\u0631\u0629"
        ],
        image: sub22Img,
        gallery: [sub22Img, slidingCatImg]
      },
      {
        id: "2.3",
        name: "\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u062A\u0632\u0627\u0645\u0646\u0629 (\u0633\u064A\u0646\u0643\u0631\u0648)",
        code: "FG-SS-2.3",
        description: "\u0646\u0638\u0627\u0645 \u0645\u0628\u062A\u0643\u0631 \u0628\u0628\u0631\u0648\u0641\u064A\u0644\u0627\u062A \u0646\u062D\u064A\u0641\u0629 \u064A\u062A\u064A\u062D \u062D\u0631\u0643\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u064A\u0646 \u0644\u0641\u062A\u062D \u0648\u063A\u0644\u0642 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0628\u0634\u0643\u0644 \u0641\u0631\u064A\u062F.",
        features: [
          "\u062D\u062A\u0649 6 \u0623\u0644\u0648\u0627\u062D \u0633\u062D\u0628 \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u064A\u0646",
          "\u062A\u0635\u0645\u064A\u0645 \u0646\u062D\u064A\u0641 \u0623\u0646\u064A\u0642",
          "\u062A\u062D\u0633\u064A\u0646 \u0627\u0633\u062A\u063A\u0644\u0627\u0644 \u0627\u0644\u0645\u0633\u0627\u062D\u0629",
          "\u0623\u0642\u0635\u0649 \u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0645\u0631\u0648\u0646\u0629 \u0648\u0627\u0644\u0648\u0638\u064A\u0641\u0629"
        ],
        image: sub23Img,
        gallery: [sub23Img, slidingCatImg]
      },
      {
        id: "2.4",
        name: "\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u0644\u0633\u0643\u0648\u0628\u064A\u0629",
        code: "FG-SS-2.4",
        description: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0623\u0628\u0648\u0627\u0628 \u0633\u062D\u0628 \u0645\u0632\u062F\u0648\u062C\u0629 \u0645\u062A\u0632\u0627\u0645\u0646\u0629 \u062D\u064A\u062B \u062A\u0633\u062D\u0628 \u0636\u0644\u0641\u0629 \u0648\u0627\u062D\u062F\u0629 \u0627\u0644\u0644\u0648\u062D \u0627\u0644\u0645\u0642\u0627\u0628\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627.",
        features: [
          "\u0623\u0644\u0648\u0627\u062D \u0633\u062D\u0628 \u0645\u062A\u0631\u0627\u0643\u0645\u0629 \u0645\u062A\u0639\u062F\u062F\u0629",
          "\u0631\u0628\u0637 \u062D\u0631\u0643\u0629 \u0628\u0633\u064A\u0631 \u0645\u062A\u0632\u0627\u0645\u0646",
          "\u0628\u0631\u0648\u0641\u064A\u0644 \u0645\u062F\u0645\u062C \u0646\u062D\u064A\u0641 \u0627\u0644\u0645\u0633\u0627\u062D\u0629"
        ],
        image: sub24Img,
        gallery: [sub24Img, slidingCatImg]
      },
      {
        id: "2.5",
        name: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0633\u0627\u062D\u0628\u0629 \u0648\u0627\u0644\u0642\u0648\u0627\u0637\u0639",
        code: "FG-SS-2.5",
        description: "\u0646\u0638\u0627\u0645 \u0628\u0631\u0648\u0641\u064A\u0644\u0627\u062A \u0646\u062D\u064A\u0641 \u0644\u0644\u0642\u0648\u0627\u0637\u0639 \u064A\u062A\u064A\u062D \u062D\u0631\u0643\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u064A\u0646 \u0628\u064A\u0646\u0645\u0627 \u062A\u0642\u0633\u0645 \u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0645\u0643\u0627\u0646 \u0648\u062A\u0633\u0645\u062D \u0628\u0646\u0641\u0627\u062F \u0627\u0644\u0636\u0648\u0621.",
        features: [
          "\u0642\u0648\u0627\u0637\u0639 \u0645\u0639 \u0646\u0638\u0627\u0645 \u0633\u062D\u0628 \u0645\u062F\u0645\u062C",
          "\u062A\u0635\u0645\u064A\u0645 \u0645\u0639\u0645\u0627\u0631\u064A \u0623\u0646\u064A\u0642",
          "\u062A\u062E\u0635\u064A\u0635 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A",
          "\u0623\u0642\u0635\u0649 \u0642\u062F\u0631 \u0645\u0646 \u0627\u0644\u0645\u0631\u0648\u0646\u0629 \u0648\u0627\u0644\u0648\u0638\u064A\u0641\u0629"
        ],
        image: sub25Img,
        gallery: [sub25Img, slidingCatImg]
      }
    ]
  },
  {
    id: "cat-3",
    slug: "shower-partitions",
    title: "\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u062F\u0634",
    categoryNumber: "\u0635\u0641\u062D\u0629 3.0",
    tagline: "\u062D\u062C\u0631\u0627\u062A \u062F\u0634 \u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u062E\u0635\u0635\u0629",
    description: "\u062D\u062C\u0631\u0627\u062A \u062F\u0634 \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u0633\u0645\u0627\u0643\u0627\u062A \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0645\u0627\u0621 \u0648\u0628\u0631\u0648\u0641\u064A\u0644\u0627\u062A \u0645\u062E\u0641\u064A\u0629 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u062E\u0635\u0635\u0629 \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u0635\u062F\u0623.",
    seoMatter: "\u062D\u062C\u0631\u0627\u062A \u0627\u0644\u062F\u0634 \u0627\u0644\u0641\u0627\u062E\u0631\u0629\u060C \u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u062F\u0634 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629\u060C \u0633\u0644\u0633\u0644\u0629 DIV5000\u060C \u062F\u0645\u062C \u0627\u0644\u0645\u063A\u0627\u0633\u0644 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0648\u0627\u0644\u0645\u0641\u0635\u0644\u0627\u062A \u0627\u0644\u0646\u062D\u0627\u0633\u064A\u0629 \u0627\u0644\u062B\u0642\u064A\u0644\u0629 \u0641\u064A \u062F\u0628\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A.",
    coverImage: showerCatImg,
    subCategories: [
      {
        id: "3.1",
        name: "\u062D\u062C\u0631\u0627\u062A \u0632\u062C\u0627\u062C \u0627\u0644\u0645\u063A\u0627\u0633\u0644",
        code: "FG-SP-3.1",
        description: "\u0642\u0648\u0627\u0637\u0639 \u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u062A\u0635\u0644\u0629 \u062A\u062F\u0645\u062C \u0648\u062D\u062F\u0627\u062A \u0627\u0644\u0645\u063A\u0627\u0633\u0644 \u0645\u0639 \u0628\u0631\u0648\u0641\u064A\u0644\u0627\u062A \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0645\u0627\u0621.",
        features: ["\u0632\u062C\u0627\u062C \u0643\u0631\u064A\u0633\u062A\u0627\u0644\u064A \u0641\u0627\u0626\u0642 \u0627\u0644\u0646\u0642\u0627\u0621", "\u0637\u0628\u0642\u0629 \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u062A\u0643\u0644\u0633 \u0648\u0627\u0644\u062A\u0631\u0633\u0628\u0627\u062A", "\u0645\u0641\u0635\u0644\u0627\u062A \u0645\u0633\u0637\u062D\u0629 \u062F\u0627\u062E\u0644\u064A\u0629"],
        image: sub31Img,
        gallery: [sub31Img, showerCatImg]
      },
      {
        id: "3.2",
        name: "\u0633\u0644\u0633\u0644\u0629 DIV5000 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629",
        code: "FG-SP-3.2",
        description: "\u0646\u0638\u0627\u0645 \u0642\u0648\u0627\u0637\u0639 \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0633\u0648\u062F\u0627\u0621 \u0628\u0625\u0637\u0627\u0631 \u0646\u062D\u064A\u0641 \u0648\u0645\u0633\u0643\u0629 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0645\u062E\u0641\u064A\u0629.",
        features: ["\u0625\u0637\u0627\u0631 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0646\u062D\u064A\u0641 \u0623\u0646\u064A\u0642", "\u062A\u0642\u0633\u064A\u0645\u0627\u062A \u0634\u0628\u0643\u064A\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0645\u062E\u0635\u0635\u0629", "\u0639\u0648\u0627\u0632\u0644 \u0645\u0637\u0627\u0637\u064A\u0629 \u0635\u0648\u062A\u064A\u0629 \u0648\u062A\u0643\u062A\u064A\u0645"],
        image: sub32Img,
        gallery: [sub32Img, showerCatImg]
      },
      {
        id: "3.3",
        name: "\u0646\u0648\u0639 \u0627\u0644\u0645\u062D\u0648\u0631 (\u0628\u064A\u0641\u0648\u062A)",
        code: "FG-SP-3.3",
        description: "\u0623\u0628\u0648\u0627\u0628 \u062F\u0634 \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631 \u062A\u062F\u0648\u0631 \u0639\u0644\u0649 \u0645\u062D\u0648\u0631 \u0631\u0623\u0633\u064A \u0645\u0646 \u0627\u0644\u0641\u0648\u0644\u0627\u0630 \u0627\u0644\u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0635\u062F\u0623.",
        features: ["\u0622\u0644\u064A\u0629 \u0645\u062D\u0648\u0631 \u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u0625\u063A\u0644\u0627\u0642", "\u062A\u062B\u0628\u064A\u062A \u0639\u0646\u062F 90 \u062F\u0631\u062C\u0629", "\u0628\u062F\u0648\u0646 \u0627\u0644\u062D\u0627\u062C\u0629 \u0644\u0628\u0631\u0648\u0641\u064A\u0644 \u062C\u062F\u0627\u0631\u064A"],
        image: sub33Img,
        gallery: [sub33Img, showerCatImg]
      },
      {
        id: "3.4",
        name: "\u0646\u0648\u0639 \u0627\u0644\u0645\u0641\u0635\u0644\u0627\u062A",
        code: "FG-SP-3.4",
        description: "\u0645\u0641\u0635\u0644\u0627\u062A \u0646\u062D\u0627\u0633\u064A\u0629 \u062B\u0642\u064A\u0644\u0629 \u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0625\u0644\u0649 \u0627\u0644\u0632\u062C\u0627\u062C \u0648\u0645\u0646 \u0627\u0644\u0632\u062C\u0627\u062C \u0625\u0644\u0649 \u0627\u0644\u062C\u062F\u0627\u0631 \u0628\u062A\u0634\u0637\u064A\u0628\u0627\u062A PVD.",
        features: ["\u0646\u0637\u0627\u0642 \u062F\u0648\u0631\u0627\u0646 180 \u062F\u0631\u062C\u0629", "\u0646\u0642\u0637\u0629 \u0625\u0631\u062C\u0627\u0639 \u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644", "\u0646\u062D\u0627\u0633 \u0641\u0648\u0631\u062C \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0635\u062F\u0623"],
        image: sub34Img,
        gallery: [sub34Img, showerCatImg]
      }
    ]
  },
  {
    id: "cat-4",
    slug: "glass-doors",
    title: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629",
    categoryNumber: "\u0635\u0641\u062D\u0629 4.0",
    tagline: "\u0634\u0641\u0627\u0641\u064A\u0629 \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631\u0627\u062A \u0648\u0625\u0639\u0627\u062F\u0629 \u062A\u0648\u062C\u064A\u0647 \u0627\u0644\u0636\u0648\u0621",
    description: "\u0623\u0628\u0648\u0627\u0628 \u0632\u062C\u0627\u062C\u064A\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0623\u0646\u064A\u0642\u0629 \u062A\u0634\u0645\u0644 \u0627\u0644\u062D\u0631\u0643\u0629 \u0627\u0644\u062A\u0623\u0631\u062C\u062D\u064A\u0629\u060C \u0627\u0644\u0645\u062D\u0648\u0631\u064A\u0629\u060C \u0648\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0625\u0645\u0627\u0644\u0629 \u0648\u0627\u0644\u0633\u062D\u0628.",
    seoMatter: "\u0623\u0628\u0648\u0627\u0628 \u0632\u062C\u0627\u062C\u064A\u0629 \u062F\u0627\u062E\u0644\u064A\u0629 \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631\u060C \u0623\u0628\u0648\u0627\u0628 \u062A\u0623\u0631\u062C\u062D\u064A\u0629 \u0632\u062C\u0627\u062C\u064A\u0629\u060C \u0623\u0628\u0648\u0627\u0628 \u0645\u062D\u0648\u0631\u064A\u0629 \u0641\u0627\u062E\u0631\u0629 \u0641\u064A \u062F\u0628\u064A.",
    coverImage: glassCatImg,
    subCategories: [
      {
        id: "4.1",
        name: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062A\u0623\u0631\u062C\u062D\u064A\u0629",
        code: "FG-GD-4.1",
        description: "\u0623\u0628\u0648\u0627\u0628 \u0632\u062C\u0627\u062C\u064A\u0629 \u062A\u0623\u0631\u062C\u062D\u064A\u0629 \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631 \u0645\u0639 \u0645\u0644\u062D\u0642\u0627\u062A \u0647\u064A\u062F\u0631\u0648\u0644\u064A\u0643\u064A\u0629 \u063A\u0627\u0637\u0633\u0629.",
        features: ["\u0625\u063A\u0644\u0627\u0642 \u0647\u064A\u062F\u0631\u0648\u0644\u064A\u0643\u064A \u0633\u0644\u0633", "\u0628\u062F\u0648\u0646 \u062D\u0641\u0631 \u0641\u064A \u0627\u0644\u0623\u0631\u0636\u064A\u0629", "\u0632\u062C\u0627\u062C \u0633\u064A\u0643\u0648\u0631\u064A\u062A \u0645\u0642\u0633\u0649 \u0639\u0627\u0644\u064A \u0627\u0644\u0623\u0645\u0627\u0646"],
        image: sub41Img,
        gallery: [sub41Img, glassCatImg]
      },
      {
        id: "4.2",
        name: "\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062D\u0648\u0631 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629",
        code: "FG-GD-4.2",
        description: "\u0623\u0644\u0648\u0627\u062D \u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u062D\u0648\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636 \u0625\u0644\u0649 \u0627\u0644\u0633\u0642\u0641 \u0645\u0639 \u0645\u0642\u0627\u0628\u0636 \u0633\u062D\u0628 \u0645\u062F\u0645\u062C\u0629.",
        features: ["\u0627\u0631\u062A\u0641\u0627\u0639 \u062D\u062A\u0649 3200 \u0645\u0645", "\u0645\u0643\u0628\u062D \u0623\u0631\u0636\u064A \u0647\u064A\u062F\u0631\u0648\u0644\u064A\u0643\u064A \u0645\u062E\u0641\u064A", "\u0645\u0644\u062D\u0642\u0627\u062A \u062A\u062B\u0628\u064A\u062A \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0646\u062D\u064A\u0641\u0629"],
        image: sub42Img,
        gallery: [sub42Img, glassCatImg]
      },
      {
        id: "4.3",
        name: "\u0646\u0638\u0627\u0645 \u0627\u0644\u0625\u0645\u0627\u0644\u0629 \u0648\u0627\u0644\u0633\u062D\u0628",
        code: "FG-GD-4.3",
        description: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0625\u0645\u0627\u0644\u0629 \u0648\u0633\u062D\u0628 \u0645\u062A\u0639\u062F\u062F\u0629 \u0627\u0644\u0648\u0638\u0627\u0626\u0641 \u0644\u0644\u0639\u0632\u0644 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0627\u0644\u062A\u0647\u0648\u064A\u0629.",
        features: ["\u062D\u0631\u0643\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0644\u0644\u0625\u0645\u0627\u0644\u0629 \u0648\u0627\u0644\u0633\u062D\u0628", "\u0642\u0641\u0644 \u0645\u062A\u0639\u062F\u062F \u0627\u0644\u0646\u0642\u0627\u0637 \u062D\u0648\u0644 \u0627\u0644\u0645\u062D\u064A\u0637", "\u0628\u0631\u0648\u0641\u064A\u0644\u0627\u062A \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u062D\u0631\u0627\u0631\u0629"],
        image: sub43Img,
        gallery: [sub43Img, glassCatImg]
      }
    ]
  },
  {
    id: "cat-5",
    slug: "modular-systems",
    title: "\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0646\u0645\u0637\u064A\u0629",
    categoryNumber: "\u0635\u0641\u062D\u0629 5.0",
    tagline: "\u062A\u0643\u0633\u064A\u0629 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u062F\u0645\u062C \u0627\u0644\u0646\u0645\u0637\u064A",
    description: "\u0623\u0646\u0638\u0645\u0629 \u0625\u0637\u0627\u0631\u0627\u062A \u0647\u064A\u0643\u0644\u064A\u0629 \u0646\u0645\u0637\u064A\u0629 \u0644\u062A\u0643\u0633\u064A\u0629 \u0627\u0644\u062C\u062F\u0631\u0627\u0646\u060C \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629\u060C \u0648\u062A\u0642\u0633\u064A\u0645 \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A.",
    seoMatter: "\u0623\u0646\u0638\u0645\u0629 \u062A\u0643\u0633\u064A\u0629 \u0627\u0644\u062C\u062F\u0631\u0627\u0646 \u0627\u0644\u0646\u0645\u0637\u064A\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629\u060C \u0645\u0648\u062F\u064A\u0648\u0644\u0627\u062A \u0628\u064A \u0643\u0627\u0628\u0627 \u0648\u0625\u062A\u0633\u064A\u0643\u0648\u062A\u064A\u0641 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629.",
    coverImage: modularCatImg,
    subCategories: [
      {
        id: "5.1",
        name: "\u0628\u064A \u0643\u0627\u0628\u0627 (PIKAPPA)",
        code: "FG-MS-5.1",
        description: "\u0645\u0635\u0641\u0648\u0641\u0629 \u062A\u0643\u0633\u064A\u0629 \u062C\u062F\u0631\u0627\u0646 \u0625\u064A\u0637\u0627\u0644\u064A\u0629 \u0646\u0645\u0637\u064A\u0629 \u0645\u0639 \u0623\u0628\u0648\u0627\u0628 \u0645\u062E\u0641\u064A\u0629 \u0648\u0631\u0641\u0648\u0641 \u0645\u062F\u0645\u062C\u0629.",
        features: ["\u0645\u0633\u0627\u0631\u0627\u062A \u0625\u0636\u0627\u0621\u0629 LED \u0645\u062F\u0645\u062C\u0629", "\u0623\u0644\u0648\u0627\u062D \u0631\u062E\u0627\u0645 \u0648\u062E\u0634\u0628 \u0633\u0631\u064A\u0639\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A", "\u0645\u062D\u0627\u0630\u0627\u0629 \u062A\u0627\u0645\u0629 \u0645\u0639 \u0627\u0644\u0628\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A"],
        image: sub51Img,
        gallery: [sub51Img, modularCatImg]
      },
      {
        id: "5.2",
        name: "\u0625\u062A\u0633\u064A\u0643\u0648\u062A\u064A\u0641 (ETSECUTIVE)",
        code: "FG-MS-5.2",
        description: "\u0625\u0637\u0627\u0631 \u0646\u0645\u0637\u064A \u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A\u0629 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u0639 \u0633\u062A\u0627\u0626\u0631 \u0645\u062F\u0645\u062C\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0632\u062C\u0627\u062C.",
        features: ["\u0642\u0644\u0628 \u0632\u062C\u0627\u062C\u064A \u0645\u0632\u062F\u0648\u062C \u0639\u0627\u0632\u0644 \u0644\u0644\u0635\u0648\u062A", "\u0642\u0646\u0648\u0627\u062A \u062A\u0645\u062F\u064A\u062F \u0643\u0627\u0628\u0644\u0627\u062A \u0645\u062E\u0641\u064A\u0629", "\u0625\u0637\u0627\u0631\u0627\u062A \u0623\u0628\u0648\u0627\u0628 \u0646\u0645\u0637\u064A\u0629"],
        image: sub52Img,
        gallery: [sub52Img, modularCatImg]
      }
    ]
  },
  {
    id: "cat-6",
    slug: "armadio",
    title: "\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u0644\u0627\u0628\u0633 (Armadio)",
    categoryNumber: "\u0635\u0641\u062D\u0629 6.0",
    tagline: "\u0645\u062F\u0627\u062E\u0644 \u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u062C\u064A\u0628 \u0627\u0644\u062C\u062F\u0627\u0631\u064A",
    description: "\u0622\u0644\u064A\u0627\u062A \u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u0633\u0637\u062D\u0629\u060C \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0627\u0644\u0645\u062F\u0645\u062C\u0629\u060C \u0648\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u062E\u0635\u0635\u0629.",
    seoMatter: "\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u062E\u0641\u064A\u0629\u060C \u0623\u0646\u0638\u0645\u0629 \u0623\u0631\u0627\u062F\u064A\u0648\u060C \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0641\u0627\u062E\u0631\u0629 \u0648\u0622\u0644\u064A\u0627\u062A \u063A\u0631\u0641 \u0627\u0644\u0645\u0644\u0627\u0628\u0633.",
    coverImage: armadioCatImg,
    subCategories: [
      {
        id: "6.1",
        name: "\u0623\u0648\u0646\u0644\u064A (ONLY)",
        code: "FG-AR-6.1",
        description: "\u0622\u0644\u064A\u0629 \u0623\u0628\u0648\u0627\u0628 \u062E\u0632\u0627\u0626\u0646 \u0633\u062D\u0628 \u0645\u0633\u0637\u062D\u0629 \u062A\u0646\u0632\u0644\u0642 \u0628\u0627\u0644\u062A\u0648\u0627\u0632\u064A \u0645\u0639 \u0627\u0644\u0623\u0644\u0648\u0627\u062D \u0627\u0644\u0645\u062C\u0627\u0648\u0631\u0629.",
        features: ["\u0633\u062D\u0628 \u0645\u0633\u0637\u062D \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u0648\u0627\u062D\u062F", "\u0645\u062E\u0645\u062F\u0627\u062A \u0641\u062A\u062D \u0648\u0625\u063A\u0644\u0627\u0642 \u0633\u0644\u0633\u0629", "\u062F\u0639\u0645 \u0623\u0644\u0648\u0627\u062D \u062B\u0642\u064A\u0644\u0629 \u0627\u0644\u0648\u0632\u0646"],
        image: armadioCatImg,
        gallery: [armadioCatImg]
      },
      {
        id: "6.2",
        name: "\u0625\u064A\u0632\u064A \u0623\u0648\u0646\u0644\u064A (EASY ONLY)",
        code: "FG-AR-6.2",
        description: "\u0646\u0638\u0627\u0645 \u0633\u062D\u0628 \u0645\u0633\u0637\u062D \u0645\u0628\u0633\u0637 \u0644\u0631\u0641\u0648\u0641 \u0648\u062E\u0632\u0627\u0626\u0646 \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0645\u062A\u0648\u0633\u0637\u0629 \u0648\u0627\u0644\u0635\u063A\u064A\u0631\u0629.",
        features: ["\u0645\u0633\u0627\u0631 \u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0645\u062F\u0645\u062C", "\u062A\u0631\u0643\u064A\u0628 \u0633\u0631\u064A\u0639 \u0628\u0646\u0638\u0627\u0645 \u0627\u0644\u0643\u0644\u064A\u0628\u0633"],
        image: armadioCatImg,
        gallery: [armadioCatImg]
      },
      {
        id: "6.3",
        name: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u062E\u0632\u0627\u0626\u0646",
        code: "FG-AR-6.3",
        description: "\u0623\u0631\u0641\u0641 \u062C\u0644\u062F\u064A\u0629 \u0645\u0633\u062D\u0648\u0628\u0629 \u0648\u0634\u0645\u0627\u0639\u0627\u062A \u0645\u0644\u0627\u0628\u0633 \u0628\u0645\u0635\u0627\u0628\u064A\u062D LED \u0645\u062F\u0645\u062C\u0629 \u0648\u0623\u062F\u0631\u0627\u062C \u0643\u0631\u0627\u0641\u062A\u0627\u062A \u0623\u0648\u062A\u0648\u0645\u0627\u062A\u064A\u0643\u064A\u0629.",
        features: ["\u0646\u062D\u0627\u0633 \u0635\u0644\u0628 \u0648\u062C\u0644\u062F \u0645\u062E\u064A\u0637 \u064A\u062F\u0648\u064A\u064B\u0627", "\u0645\u0633\u0627\u0631\u0627\u062A \u0633\u0641\u0644\u064A\u0629 \u0647\u0627\u062F\u0626\u0629 \u0627\u0644\u0625\u063A\u0644\u0627\u0642"],
        image: armadioCatImg,
        gallery: [armadioCatImg]
      }
    ]
  },
  {
    id: "cat-7",
    slug: "door-hardware",
    title: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0628\u0648\u0627\u0628",
    categoryNumber: "\u0635\u0641\u062D\u0629 7.0",
    tagline: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0625\u064A\u0637\u0627\u0644\u064A\u0629 \u0648\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0645\u0646\u062A\u0642\u0627\u0629",
    description: "\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0623\u0628\u0648\u0627\u0628\u060C \u0627\u0644\u0635\u0641\u0627\u0626\u062D \u0627\u0644\u0637\u0648\u064A\u0644\u0629\u060C \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0627\u0644\u062A\u0631\u0627\u062B\u064A\u0629\u060C \u0627\u0644\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0633\u0627\u062D\u0628\u0629\u060C \u0627\u0644\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u063A\u0627\u0637\u0633\u0629\u060C \u0627\u0644\u0645\u0641\u0635\u0644\u0627\u062A \u0627\u0644\u0645\u062E\u0641\u064A\u0629\u060C \u0648\u0627\u0644\u0623\u0642\u0641\u0627\u0644 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629.",
    seoMatter: "\u0645\u0642\u0627\u0628\u0636 \u0623\u0628\u0648\u0627\u0628 \u062F\u0628\u064A\u060C \u0645\u0642\u0627\u0628\u0636 \u0643\u0648\u0645\u064A\u062A \u0648\u0625\u0645 \u0623\u0646\u062F \u062A\u064A\u060C \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0641\u0627\u062E\u0631\u0629 \u0648\u0645\u0641\u0635\u0644\u0627\u062A \u0645\u062E\u0641\u064A\u0629 \u0648\u0623\u0642\u0641\u0627\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0628\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A.",
    coverImage: doorHardwareCatImg,
    subCategories: [
      {
        id: "7.1",
        name: "\u0627\u0644\u0645\u0642\u0627\u0628\u0636 (COMIT + M&T)",
        code: "FG-DH-7.1",
        description: "\u0645\u0642\u0627\u0628\u0636 \u0623\u0628\u0648\u0627\u0628 \u0645\u0639\u0627\u0635\u0631\u0629 \u0639\u0644\u0649 \u0631\u0648\u0632\u064A\u062A\u0627\u062A \u0648\u0645\u0635\u0641\u062D\u0627\u062A \u0646\u062D\u064A\u0641\u0629 \u0644\u0644\u063A\u0627\u064A\u0629.",
        features: ["\u0646\u062D\u0627\u0633 \u0648\u0628\u0631\u0648\u0646\u0632 \u0641\u0648\u0631\u062C \u0635\u0644\u0628", "\u0637\u0644\u0627\u0621 PVD \u0645\u0636\u0627\u062F \u0644\u0644\u0628\u0643\u062A\u064A\u0631\u064A\u0627", "\u0631\u0648\u0632\u064A\u062A\u0629 \u0646\u062D\u064A\u0641\u0629 \u062C\u062F\u0627\u064B \u0628\u0633\u0645\u0627\u0643\u0629 3 \u0645\u0645"],
        image: sub71Img,
        gallery: [sub71Img, doorHardwareCatImg]
      },
      {
        id: "7.2",
        name: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062A\u0631\u0627\u062B\u064A\u0629 (Venezia)",
        code: "FG-DH-7.2",
        description: "\u0645\u0642\u0627\u0628\u0636 \u0646\u062D\u0627\u0633\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u0645\u0635\u0646\u0648\u0639\u0629 \u064A\u062F\u0648\u064A\u064B\u0627 \u0644\u0644\u0645\u0646\u0627\u0632\u0644 \u0648\u0627\u0644\u0641\u0644\u0644 \u0627\u0644\u0641\u0627\u062E\u0631\u0629.",
        features: ["\u0625\u0646\u0647\u0627\u0621 \u0623\u0646\u062A\u064A\u0642 \u0645\u0635\u0642\u0648\u0644 \u064A\u062F\u0648\u064A\u064B\u0627", "\u062A\u0641\u0627\u0635\u064A\u0644 \u0628\u0627\u0631\u0648\u0643\u064A\u0629 \u0643\u0644\u0627\u0633\u064A\u0643\u064A\u0629 \u062F\u0642\u064A\u0642\u0629"],
        image: sub72Img,
        gallery: [sub72Img, doorHardwareCatImg]
      },
      {
        id: "7.3",
        name: "\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0633\u062D\u0628 \u0627\u0644\u0643\u0628\u064A\u0631\u0629 (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "\u0645\u0642\u0627\u0628\u0636 \u0633\u062D\u0628 \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u062D\u062A\u0649 \u0637\u0648\u0644 2.4 \u0645\u062A\u0631.",
        features: ["\u0641\u0648\u0644\u0627\u0630 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u0635\u062F\u0623 316 \u062F\u0631\u062C\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629", "\u0645\u063A\u0644\u0641\u0629 \u0628\u0627\u0644\u062C\u0644\u062F \u0627\u0644\u0637\u0628\u064A\u0639\u064A \u0623\u0648 \u0645\u0639\u062F\u0646 \u0645\u062D\u0632\u0648\u0632"],
        image: sub73Img,
        gallery: [sub73Img, doorHardwareCatImg]
      },
      {
        id: "7.4",
        name: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0633\u0627\u062D\u0628\u0629 (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "\u0645\u0642\u0627\u0628\u0636 \u063A\u0627\u0637\u0633\u0629 \u0648\u0623\u0642\u0641\u0627\u0644 \u0645\u062F\u0645\u062C\u0629 \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629.",
        features: ["\u062A\u062B\u0628\u064A\u062A \u063A\u0627\u0637\u0633 \u0645\u0633\u0637\u062D \u062A\u0645\u0627\u0645\u0627\u064B", "\u0642\u0641\u0644 \u062E\u0635\u0648\u0635\u064A\u0629 \u0645\u062F\u0645\u062C \u0628\u0645\u0641\u062A\u0627\u062D \u062F\u0648\u0627\u0631"],
        image: sub74Img,
        gallery: [sub74Img, doorHardwareCatImg]
      },
      {
        id: "7.5",
        name: "\u0627\u0644\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u063A\u0627\u0637\u0633\u0629 \u0627\u0644\u0645\u0633\u0637\u062D\u0629 (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "\u0645\u0642\u0627\u0628\u0636 \u0645\u0633\u0637\u062D\u0629 \u062A\u0645\u0627\u0645\u064B\u0627 \u0645\u0639 \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0628\u0627\u0628 \u0639\u0646\u062F \u0639\u062F\u0645 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645.",
        features: ["\u0630\u0631\u0627\u0639 \u0645\u0637\u0648\u064A \u0628\u062F\u0648\u0646 \u0623\u064A \u0628\u0631\u0648\u0632", "\u0625\u0631\u062C\u0627\u0639 \u0646\u0648\u0627\u0628\u0636 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A"],
        image: sub75Img,
        gallery: [sub75Img, doorHardwareCatImg]
      },
      {
        id: "7.6",
        name: "\u0627\u0644\u0645\u0641\u0635\u0644\u0627\u062A \u0627\u0644\u0645\u062E\u0641\u064A\u0629",
        code: "FG-DH-7.6",
        description: "\u0645\u0641\u0635\u0644\u0627\u062A \u0645\u062E\u0641\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0639\u062F\u064A\u0644 \u062B\u0644\u0627\u062B\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u062A\u062D\u0645\u0644 \u0648\u0632\u0646 \u064A\u0635\u0644 \u0625\u0644\u0649 200 \u0643\u062C\u0645.",
        features: ["\u062A\u0639\u062F\u064A\u0644 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0633\u062A\u0642\u0644", "\u0632\u0627\u0648\u064A\u0629 \u0641\u062A\u062D 180 \u062F\u0631\u062C\u0629", "\u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u062D\u0631\u064A\u0642 \u062D\u062A\u0649 120 \u062F\u0642\u064A\u0642\u0629"],
        image: sub76Img,
        gallery: [sub76Img, doorHardwareCatImg]
      },
      {
        id: "7.7",
        name: "\u0627\u0644\u0623\u0642\u0641\u0627\u0644 \u0648\u0627\u0644\u0633\u0644\u0646\u062F\u0631\u0627\u062A",
        code: "FG-DH-7.7",
        description: "\u0623\u0642\u0641\u0627\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0635\u0627\u0645\u062A\u0629 \u0648\u0633\u0644\u0646\u062F\u0631\u0627\u062A \u064A\u0648\u0631\u0648 \u0628\u0631\u0648\u0641\u064A\u0644 \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u0623\u0645\u0627\u0646.",
        features: ["\u0644\u0633\u0627\u0646 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A \u064A\u0631\u062A\u062F \u0628\u0647\u062F\u0648\u0621 \u062A\u0627\u0645", "\u0645\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u0627\u0633\u062A\u0631 \u0643\u0627\u064A"],
        image: sub77Img,
        gallery: [sub77Img, doorHardwareCatImg]
      }
    ]
  },
  {
    id: "cat-8",
    slug: "glass-hardware",
    title: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0632\u062C\u0627\u062C",
    categoryNumber: "\u0635\u0641\u062D\u0629 8.0",
    tagline: "\u0645\u0644\u062D\u0642\u0627\u062A \u0627\u0644\u0632\u062C\u0627\u062C \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0628\u0643 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629",
    description: "\u0645\u0641\u0635\u0644\u0627\u062A \u0627\u0644\u0632\u062C\u0627\u062C\u060C \u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0633\u062D\u0628 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629\u060C \u0623\u0642\u0641\u0627\u0644 \u0627\u0644\u0628\u0627\u062A\u0634\u060C \u0648\u0627\u0644\u0645\u0634\u0627\u0628\u0643 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0646\u062D\u064A\u0641\u0629.",
    seoMatter: "\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0632\u062C\u0627\u062C \u062F\u0628\u064A\u060C \u0645\u0641\u0635\u0644\u0627\u062A \u0632\u062C\u0627\u062C\u060C \u0623\u0642\u0641\u0627\u0644 \u0648\u0623\u062C\u0632\u0627\u0621 \u062A\u062B\u0628\u064A\u062A \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629.",
    coverImage: glassHardwareCatImg,
    subCategories: [
      {
        id: "8.1",
        name: "\u0645\u0641\u0635\u0644\u0627\u062A \u0627\u0644\u0632\u062C\u0627\u062C",
        code: "FG-GH-8.1",
        description: "\u0645\u0641\u0635\u0644\u0627\u062A \u0632\u062C\u0627\u062C \u0646\u062D\u0627\u0633\u064A\u0629 \u0648\u0641\u0648\u0644\u0627\u0630\u064A\u0629 \u062B\u0642\u064A\u0644\u0629 \u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u0625\u0631\u062C\u0627\u0639.",
        features: ["\u0644\u0633\u0645\u0627\u0643\u0627\u062A \u0632\u062C\u0627\u062C \u0645\u0646 8 \u0625\u0644\u0649 12 \u0645\u0645", "\u0625\u063A\u0644\u0627\u0642 \u0630\u0627\u062A\u064A \u0628\u062F\u0621\u0627\u064B \u0645\u0646 25 \u062F\u0631\u062C\u0629"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg]
      },
      {
        id: "8.2",
        name: "\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0632\u062C\u0627\u062C",
        code: "FG-GH-8.2",
        description: "\u0645\u0642\u0627\u0628\u0636 \u0633\u062D\u0628 \u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0648\u0645\u0642\u0627\u0628\u0636 \u0646\u0627\u0639\u0645\u0629 \u0645\u0639\u0645\u0627\u0631\u064A\u0629.",
        features: ["\u062A\u062B\u0628\u064A\u062A \u0645\u0639\u0632\u0648\u0644 \u0628\u062C\u0648\u0627\u0646\u0627\u062A \u0645\u0639\u0645\u0627\u0631\u064A\u0629", "\u062A\u0634\u0637\u064A\u0628\u0627\u062A PVD \u0641\u0627\u062E\u0631\u0629"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg]
      },
      {
        id: "8.3",
        name: "\u0623\u0642\u0641\u0627\u0644 \u0627\u0644\u0632\u062C\u0627\u062C",
        code: "FG-GH-8.3",
        description: "\u0623\u0642\u0641\u0627\u0644 \u0632\u062C\u0627\u062C\u064A\u0629 \u0648\u0623\u062C\u0633\u0627\u0645 \u0623\u0642\u0641\u0627\u0644 \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u062F\u0648\u0646 \u0625\u0637\u0627\u0631.",
        features: ["\u062E\u064A\u0627\u0631\u0627\u062A \u0642\u0641\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A", "\u0648\u0638\u0627\u0626\u0641 \u0642\u0641\u0644 \u0628\u0645\u0641\u062A\u0627\u062D \u0623\u0648 \u0642\u0628\u0636\u0629 \u062F\u0627\u0626\u0631\u064A\u0629"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg]
      }
    ]
  },
  {
    id: "cat-9",
    slug: "special-applications",
    title: "\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u062E\u0627\u0635\u0629",
    categoryNumber: "\u0635\u0641\u062D\u0629 9.0",
    tagline: "\u0633\u0628\u0627\u064A\u0633 \u0648\u0648\u0644 (Spacewall CB + Zeromur 9) \u0648\u0627\u0644\u0639\u0632\u0644 \u0627\u0644\u0635\u0648\u062A\u064A",
    description: "\u0623\u0646\u0638\u0645\u0629 \u062C\u062F\u0631\u0627\u0646 \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0635\u0648\u062A \u0645\u062E\u0635\u0635\u0629\u060C \u0623\u0628\u0648\u0627\u0628 \u0633\u0631\u064A\u0629 \u0645\u062E\u0641\u064A\u0629\u060C \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u062E\u0627\u0635\u0629.",
    seoMatter: "\u0633\u0628\u0627\u064A\u0633 \u0648\u0648\u0644 \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0633\u0631\u064A\u0629 \u0648\u0627\u0644\u062A\u0643\u0633\u064A\u0627\u062A \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0627\u0644\u0645\u062E\u0641\u064A\u0629.",
    coverImage: specialCatImg,
    subCategories: [
      {
        id: "9.1",
        name: "\u0633\u0628\u0627\u064A\u0633 \u0648\u0648\u0644 (CB + Zeromur 9)",
        code: "FG-SA-9.1",
        description: "\u0645\u0635\u0641\u0648\u0641\u0629 \u0642\u0648\u0627\u0637\u0639 \u062C\u062F\u0627\u0631\u064A\u0629 \u0633\u0631\u064A\u0629 \u0645\u0639 \u0648\u0635\u0648\u0644 \u0645\u062E\u0641\u064A \u0648\u0639\u0632\u0644 \u0635\u0648\u062A\u064A \u0645\u062A\u0642\u062F\u0645.",
        features: ["\u0628\u062F\u0648\u0646 \u0623\u064A \u0628\u0631\u0648\u0632 \u0623\u0648 \u062D\u0648\u0627\u0641", "\u0642\u0644\u0628 \u0639\u0627\u0632\u0644 \u0644\u0644\u0635\u0648\u062A \u0632\u064A\u0631\u0648\u0645\u0648\u0631 9", "\u0648\u0635\u0648\u0644 \u0643\u0647\u0631\u0628\u0627\u0626\u064A \u0628\u0627\u0644\u0644\u0645\u0633"],
        image: specialCatImg,
        gallery: [specialCatImg]
      }
    ]
  }
];
const ARABIC_FINISHES = [
  {
    id: "fin-1",
    name: "\u0623\u0633\u0648\u062F \u0623\u0648\u0628\u0633\u064A\u062F\u064A\u0627\u0646 \u062D\u0631\u064A\u0631\u064A",
    code: "F-01",
    type: "\u0637\u0644\u0627\u0621 PVD",
    description: "\u0625\u0646\u0647\u0627\u0621 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A \u0639\u0645\u064A\u0642 \u0645\u0642\u0627\u0648\u0645 \u0644\u0644\u062E\u062F\u0634 \u0648\u0628\u0635\u0645\u0627\u062A \u0627\u0644\u0623\u0635\u0627\u0628\u0639.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-2",
    name: "\u0646\u062D\u0627\u0633 \u0634\u0627\u0645\u0628\u0627\u0646\u064A\u0627 \u0645\u0635\u0642\u0648\u0644",
    code: "F-02",
    type: "\u0637\u0644\u0627\u0621 \u0643\u0647\u0631\u0628\u0627\u0626\u064A",
    description: "\u0644\u0648\u0646 \u0630\u0647\u0628\u064A \u0634\u0627\u0645\u0628\u0627\u0646\u064A\u0627 \u062F\u0627\u0641\u0626 \u0645\u0639 \u062E\u0637\u0648\u0637 \u0635\u0642\u0644 \u062E\u0637\u064A\u0629 \u0627\u062A\u062C\u0627\u0647\u064A\u0629.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-3",
    name: "\u0628\u0631\u0648\u0646\u0632 \u0645\u0639\u0645\u0627\u0631\u064A \u0645\u0624\u0643\u0633\u062F",
    code: "F-03",
    type: "\u0623\u0644\u0648\u0645\u0646\u064A\u0648\u0645 \u0645\u0624\u0643\u0633\u062F",
    description: "\u062F\u0631\u062C\u0629 \u0628\u0631\u0648\u0646\u0632\u064A\u0629 \u062F\u0627\u0643\u0646\u0629 \u063A\u0646\u064A\u0629 \u0645\u0639 \u0644\u0645\u0639\u0629 \u0645\u0639\u062F\u0646\u064A\u0629 \u062E\u0641\u064A\u0641\u0629 \u0644\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0648\u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629.",
    swatchImage: finishesCatImg
  },
  {
    id: "fin-4",
    name: "\u0643\u0631\u0648\u0645 \u0645\u0631\u0622\u0629 \u0645\u0635\u0642\u0648\u0644",
    code: "F-04",
    type: "\u0637\u0644\u0627\u0621 \u0643\u0631\u0648\u0645 \u062B\u0644\u0627\u062B\u064A",
    description: "\u0625\u0646\u0647\u0627\u0621 \u0643\u0631\u0648\u0645 \u0639\u0627\u0643\u0633 \u0643\u0627\u0644\u0645\u0646\u0627\u0638\u0631 \u0645\u0635\u0645\u0645 \u0644\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0645\u0639\u0627\u0635\u0631\u0629.",
    swatchImage: finishesCatImg
  }
];
const ARABIC_PROJECTS = [
  {
    id: "proj-1",
    title: "\u0641\u064A\u0644\u0627 \u0641\u064A\u0644\u0648\u0645\u0648\u0631\u0648 \u2014 \u062A\u0644\u0627\u0644 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",
    location: "\u062A\u0644\u0627\u0644 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u060C \u062F\u0628\u064A",
    year: "2025",
    category: "\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0648\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0633\u062D\u0628",
    description: "\u062A\u0631\u0643\u064A\u0628 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0643\u0627\u0645\u0644\u0629 \u062A\u062A\u0636\u0645\u0646 28 \u0628\u0627\u0628\u0627\u064B \u0645\u062E\u0641\u064A\u0627\u064B \u0648\u0645\u062D\u0648\u0631\u064A\u0627\u064B \u0645\u0643\u0633\u0648\u0629 \u0628\u0627\u0644\u062A\u0631\u0627\u0641\u064A\u0631\u062A\u064A\u0646 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A.",
    coverImage: concealedCatImg,
    gallery: [concealedCatImg, sub11Img, sub12Img]
  },
  {
    id: "proj-2",
    title: "\u0628\u0646\u062A\u0647\u0627\u0648\u0633 \u062F\u0627\u0648\u0646 \u062A\u0627\u0648\u0646 904",
    location: "\u0648\u0633\u0637 \u0645\u062F\u064A\u0646\u0629 \u062F\u0628\u064A",
    year: "2025",
    category: "\u0642\u0648\u0627\u0637\u0639 \u0632\u062C\u0627\u062C\u064A\u0629 \u0648\u0633\u062D\u0627\u0628\u0627\u062A \u0645\u062A\u0632\u0627\u0645\u0646\u0629",
    description: "\u0623\u0628\u0648\u0627\u0628 \u0633\u062D\u0628 \u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0645\u0639 \u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A PVD \u0648\u0623\u0642\u0641\u0627\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A\u0629 \u0645\u0633\u0637\u062D\u0629.",
    coverImage: slidingCatImg,
    gallery: [slidingCatImg, glassCatImg]
  },
  {
    id: "proj-3",
    title: "\u0627\u0644\u0645\u0642\u0631 \u0627\u0644\u062A\u0646\u0641\u064A\u0630\u064A \u2014 \u0645\u0631\u0643\u0632 \u062F\u0628\u064A \u0627\u0644\u0645\u0627\u0644\u064A",
    location: "\u0645\u0631\u0643\u0632 \u062F\u0628\u064A \u0627\u0644\u0645\u0627\u0644\u064A \u0627\u0644\u0639\u0627\u0644\u0645\u064A\u060C \u062F\u0628\u064A",
    year: "2024",
    category: "\u0623\u0646\u0638\u0645\u0629 \u0645\u0643\u062A\u0628\u064A\u0629 \u0625\u062A\u0633\u064A\u0643\u0648\u062A\u064A\u0641",
    description: "\u0648\u062D\u062F\u0627\u062A \u0642\u0648\u0627\u0637\u0639 \u0632\u062C\u0627\u062C\u064A\u0629 \u0645\u0632\u062F\u0648\u062C\u0629 \u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0635\u0648\u062A \u062A\u0648\u0641\u0631 \u0639\u0632\u0644 45 \u062F\u064A\u0633\u064A\u0628\u0644 \u0644\u0645\u0643\u0627\u062A\u0628 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A.",
    coverImage: modularCatImg,
    gallery: [modularCatImg]
  }
];
const ARABIC_BLOGS = [
  {
    id: "b-1",
    slug: "concealed-door-architecture-dubai",
    title: "\u0639\u0645\u0627\u0631\u0629 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629: \u062F\u0645\u062C \u0627\u0644\u0639\u062A\u0628\u0627\u062A \u0641\u064A \u062A\u062C\u0627\u0648\u064A\u0641 \u0627\u0644\u062C\u062F\u0631\u0627\u0646",
    category: "\u0627\u0644\u0639\u0645\u0627\u0631\u0629 \u0648\u0627\u0644\u062A\u0635\u0645\u064A\u0645",
    readTime: "\u0642\u0631\u0627\u0621\u0629 5 \u062F\u0642\u0627\u0626\u0642",
    date: "15 \u064A\u0648\u0644\u064A\u0648 2026",
    author: "\u0645\u0627\u0631\u0643\u0648 \u0628\u064A\u0644\u064A\u0646\u064A",
    summary: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0643\u064A\u0641 \u062A\u0646\u0634\u0626 \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0645\u0631\u0626\u064A\u0629 \u0627\u0633\u062A\u0645\u0631\u0627\u0631\u064A\u0629 \u0645\u0643\u0627\u0646\u064A\u0629 \u0641\u064A \u0627\u0644\u0641\u0644\u0644 \u0627\u0644\u0641\u0627\u062E\u0631\u0629.",
    content: `\u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u062A\u0645\u062B\u0644 \u0623\u0633\u0645\u0649 \u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0627\u0644\u0628\u0633\u0627\u0637\u0629 \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629...`,
    coverImage: concealedCatImg
  },
  {
    id: "b-2",
    slug: "art-of-italian-ironmongery",
    title: "\u0641\u0646 \u0627\u0644\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629: \u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0643\u0645\u0627\u0644 \u0627\u0644\u0645\u0644\u0645\u0648\u0633",
    category: "\u0627\u0644\u062D\u0631\u0641\u064A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629",
    readTime: "\u0642\u0631\u0627\u0621\u0629 4 \u062F\u0642\u0627\u0626\u0642",
    date: "28 \u064A\u0648\u0646\u064A\u0648 2026",
    author: "\u0625\u064A\u0644\u064A\u0646\u0627 \u0631\u0648\u0633\u064A",
    summary: "\u062C\u0648\u0644\u0629 \u0639\u0645\u064A\u0642\u0629 \u0641\u064A \u0643\u064A\u0641\u064A\u0629 \u062A\u0635\u0645\u064A\u0645 \u0645\u0642\u0627\u0628\u0636 \u0623\u0628\u0648\u0627\u0628 \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0627\u0644\u0648\u0632\u0646 \u0627\u0644\u0645\u0631\u064A\u062D \u0648\u0627\u0644\u0645\u062A\u0627\u0646\u0629.",
    content: `\u0645\u0642\u0627\u0628\u0636 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0647\u064A \u0646\u0642\u0637\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0623\u0648\u0644\u0649...`,
    coverImage: doorHardwareCatImg
  },
  {
    id: "b-3",
    slug: "acoustic-glass-partitioning",
    title: "\u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0639\u0627\u0632\u0644\u0629 \u0644\u0644\u0635\u0648\u062A \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",
    category: "\u0627\u0644\u0647\u0646\u062F\u0633\u0629 \u0627\u0644\u0635\u0648\u062A\u064A\u0629",
    readTime: "\u0642\u0631\u0627\u0621\u0629 6 \u062F\u0642\u0627\u0626\u0642",
    date: "10 \u0645\u0627\u064A\u0648 2026",
    author: "\u0643\u064A\u062A\u0627\u0646 \u0634\u0627\u0631\u0645\u0627",
    summary: "\u062A\u062D\u0642\u064A\u0642 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u062F\u0648\u0646 \u0627\u0644\u062A\u0636\u062D\u064A\u0629 \u0628\u0627\u0644\u0636\u0648\u0621 \u0627\u0644\u0637\u0628\u064A\u0639\u064A \u0645\u0646 \u062E\u0644\u0627\u0644 \u0627\u0644\u0642\u0648\u0627\u0637\u0639 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0627\u0644\u0645\u0632\u062F\u0648\u062C\u0629.",
    content: `\u062A\u062A\u0637\u0644\u0628 \u0645\u0642\u0631\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0627\u0644\u062D\u062F\u064A\u062B\u0629 \u062A\u0642\u0633\u064A\u0645\u0627\u064B \u0645\u0631\u0646\u0627\u064B...`,
    coverImage: glassCatImg
  }
];
const STORAGE_KEYS = {
  PRODUCTS: "fg_products_v3",
  PROJECTS: "fg_projects_v3",
  FINISHES: "fg_finishes_v3",
  BLOGS: "fg_blogs_v3",
  INQUIRIES: "fg_inquiries_v3",
  SUBSCRIBERS: "fg_subscribers_v3"
};
function isArabicMode() {
  if (typeof window === "undefined") return false;
  const saved = localStorage.getItem("fg_lang_v2");
  return saved === "ar" || window.location.pathname.includes("/ar");
}
function getStoredProducts(lang) {
  const isAr = lang ? lang === "ar" : isArabicMode();
  let products;
  if (isAr) {
    products = ARABIC_PRODUCTS;
  } else if (typeof window === "undefined") {
    products = INITIAL_PRODUCTS;
  } else {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    products = saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  }
  return products.map((cat) => {
    if (cat.slug === "door-hardware" || cat.slug === "glass-hardware") {
      return {
        ...cat,
        subCategories: cat.subCategories.map((sub) => ({
          ...sub,
          models: sub.models && sub.models.length > 0 ? sub.models : getHardwareDivisionModels(sub.id)
        }))
      };
    }
    return cat;
  });
}
function saveProducts(data) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data));
  }
}
function getStoredProjects(lang) {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_PROJECTS;
  if (typeof window === "undefined") return INITIAL_PROJECTS;
  const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
}
function saveProjects(data) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(data));
  }
}
function getStoredFinishes(lang) {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_FINISHES;
  if (typeof window === "undefined") return INITIAL_FINISHES;
  const saved = localStorage.getItem(STORAGE_KEYS.FINISHES);
  return saved ? JSON.parse(saved) : INITIAL_FINISHES;
}
function saveFinishes(data) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.FINISHES, JSON.stringify(data));
  }
}
function getStoredBlogs(lang) {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_BLOGS;
  if (typeof window === "undefined") return INITIAL_BLOGS;
  const saved = localStorage.getItem(STORAGE_KEYS.BLOGS);
  return saved ? JSON.parse(saved) : INITIAL_BLOGS;
}
function saveBlogs(data) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(data));
  }
}
function getStoredInquiries() {
  if (typeof window === "undefined") return INITIAL_INQUIRIES;
  const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
  return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
}
function saveInquiries(data) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(data));
  }
}
function addInquiry(inquiry) {
  const current = getStoredInquiries();
  const newItem = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    status: "new"
  };
  const updated = [newItem, ...current];
  saveInquiries(updated);
  return newItem;
}
export {
  ARABIC_BLOGS,
  ARABIC_FINISHES,
  ARABIC_PRODUCTS,
  ARABIC_PROJECTS,
  INITIAL_BLOGS,
  INITIAL_FINISHES,
  INITIAL_INQUIRIES,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  addInquiry,
  getHardwareDivisionModels,
  getStoredBlogs,
  getStoredFinishes,
  getStoredInquiries,
  getStoredProducts,
  getStoredProjects,
  isArabicMode,
  isHardwareCategory,
  saveBlogs,
  saveFinishes,
  saveInquiries,
  saveProducts,
  saveProjects
};
