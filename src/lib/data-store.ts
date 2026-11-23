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
  HardwareModel,
  HardwareFinishOption,
  HardwareVersionOption,
  HardwareSpecItem,
  getHardwareDivisionModels,
  isHardwareCategory,
} from "./hardware-data";

export type { HardwareModel, HardwareFinishOption, HardwareVersionOption, HardwareSpecItem };
export { isHardwareCategory, getHardwareDivisionModels };

export interface ProductSubCategory {
  id: string;
  name: string;
  code: string;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
  models?: HardwareModel[];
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
    seoMatter: "Modular architectural panelling systems, Boiserie, Free Stands, and Structures.",
    coverImage: modularCatImg,
    subCategories: [
      {
        id: "5.1",
        name: "Boiserie",
        code: "FG-MS-5.1",
        description: "Architectural boiserie panelling and modular wall cladding with integrated flush thresholds.",
        features: ["Bespoke boiserie finishes", "Concealed structural grid", "Seamless flush alignment"],
        image: sub51Img,
        gallery: [sub51Img, modularCatImg],
      },
      {
        id: "5.2",
        name: "Free Stands",
        code: "FG-MS-5.2",
        description: "Freestanding modular partition framework and spatial division systems.",
        features: ["Double glass acoustic core", "Concealed wiring channels", "Modular structural frames"],
        image: sub52Img,
        gallery: [sub52Img, modularCatImg],
      },
      {
        id: "5.3",
        name: "Structures",
        code: "FG-MS-5.3",
        description: "Engineered architectural metal and wood matrices for modern interior structures.",
        features: ["Structural aluminium matrix", "Integrated LED channels", "Custom surface cladding"],
        image: modularCatImg,
        gallery: [modularCatImg, sub51Img],
      },
    ],
  },
  {
    id: "cat-6",
    slug: "armadio",
    title: "Armadio",
    categoryNumber: "PAGE 6.0",
    tagline: "Concealed Wardrobe Entrances & Pocket Accessories",
    description: "Flushed wardrobe door mechanisms, integrated pocket doors, and bespoke wardrobe accessories.",
    seoMatter: "Wardrobe concealed doors, Armadio systems, flush wardrobe hardware and luxury dressing room mechanisms.",
    coverImage: armadioCatImg,
    subCategories: [
      {
        id: "6.1",
        name: "Walk In",
        code: "FG-AR-6.1",
        description: "Luxury architectural walk-in closet suites with bespoke Italian profiles.",
        features: ["Coplanar flush sliding", "Integrated LED lighting", "Heavy load panel support"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.2",
        name: "Wardrobes",
        code: "FG-AR-6.2",
        description: "Flushed and integrated custom wardrobe systems with precision sliding and pivot mechanisms.",
        features: ["Compact aluminum track", "Soft opening and closing dampers", "Quick clip installation"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.3",
        name: "Pensiles",
        code: "FG-AR-6.3",
        description: "Suspended wall-hung closet units and floating dressing room cabinetry.",
        features: ["Concealed wall-anchoring hardware", "Minimalist profile thickness", "Integrated accent illumination"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.4",
        name: "Accessories",
        code: "FG-AR-6.4",
        description: "Pull-out leather trays, integrated LED clothes rails, and motorized tie drawers.",
        features: ["Solid brass & hand-stitched leather", "Soft-close undermount slides", "Bespoke organizational inserts"],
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
        models: getHardwareDivisionModels("7.1"),
      },
      {
        id: "7.2",
        name: "Heritage Collection (Venezia)",
        code: "FG-DH-7.2",
        description: "Classic Venetian handcrafted brass handles for classical estates and villas.",
        features: ["Hand-burnished antique finish", "Intricate baroque detailing"],
        image: sub72Img,
        gallery: [sub72Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.2"),
      },
      {
        id: "7.3",
        name: "Pull Handles (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "Architectural entrance pull handles up to 2.4 meters long.",
        features: ["Architectural grade 316 stainless steel", "Leather wrapped or knurled metal"],
        image: sub73Img,
        gallery: [sub73Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.3"),
      },
      {
        id: "7.4",
        name: "Sliding Door Hardware (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "Recessed flush pull cups and edge pulls for sliding pocket doors.",
        features: ["Flush surface mounting", "Integrated thumbturn privacy lock"],
        image: sub74Img,
        gallery: [sub74Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.4"),
      },
      {
        id: "7.5",
        name: "Flushed Door Handles (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "Flush handles sitting entirely flat against the door plane when not in use.",
        features: ["Zero-projection fold-out lever", "Magnetic spring push-return"],
        image: sub75Img,
        gallery: [sub75Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.5"),
      },
      {
        id: "7.6",
        name: "Concealed Hinges",
        code: "FG-DH-7.6",
        description: "3D-adjustable concealed hinges supporting up to 200kg door weight.",
        features: ["3D independent axis adjustment", "180° opening angle", "Fire rated up to 120 mins"],
        image: sub76Img,
        gallery: [sub76Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.6"),
      },
      {
        id: "7.7",
        name: "Locks and Cylinders",
        code: "FG-DH-7.7",
        description: "Silent magnetic latch locks and anti-snap high security Euro profile cylinders.",
        features: ["Magnetic latch retracts silently", "Master key system compatibility"],
        image: sub77Img,
        gallery: [sub77Img, doorHardwareCatImg],
        models: getHardwareDivisionModels("7.7"),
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
        models: getHardwareDivisionModels("8.1"),
      },
      {
        id: "8.2",
        name: "Glass Handles",
        code: "FG-GH-8.2",
        description: "Back-to-back glass pull handles and minimalist glass knobs.",
        features: ["Gasket insulated mounting", "Custom PVD finishes"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
        models: getHardwareDivisionModels("8.2"),
      },
      {
        id: "8.3",
        name: "Glass Locks",
        code: "FG-GH-8.3",
        description: "Patch locks and glass central strike boxes for frameless glass doors.",
        features: ["Magnetic latch options", "Key-to-key or thumbturn function"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
        models: getHardwareDivisionModels("8.3"),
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

export const ARABIC_PRODUCTS: ProductCategory[] = [
  {
    id: "cat-1",
    slug: "concealed-doors",
    title: "الأبواب المخفية",
    categoryNumber: "صفحة 1.0",
    tagline: "استمرارية سلسة للجدار تحافظ على تدفق تصميم الغرف",
    description:
      "تتيح الأبواب المخفية للمصممين دمج ضلف الأبواب في الجدران المحيطة دون إطارات ظاهرة أو حواف بارزة أو مفصلات ممتدة.",
    seoMatter:
      "في دبي، نقدم أبوابًا مخفية تزيل الضوضاء البصرية للإطارات التقليدية وتسمح للهندسة المعمارية بالتعبير عن نفسها. الأبواب المخفية أو الأبواب المغسولة تتناغم تمامًا مع الجدران سواء كانت طلاء نسيجي أو ميكروسيمينت أو ورق جدران، مما يخلق لوحة متصلة من الابتكار والفخامة.",
    coverImage: concealedCatImg,
    subCategories: [
      {
        id: "1.1",
        name: "الأبواب الخشبية المخفية",
        code: "FG-CD-1.1",
        description:
          "إطارات ألومنيوم مخفية غير مرئية مع أبواب خشبية. قابلة للطلي أو الكسوة بالسيراميك أو الأقمشة بما في ذلك الجلد.",
        features: [
          "محاذاة تامة مع جدران الجبس والمباني",
          "مفصلات مخفية ثلاثية الأبعاد قابلة للتعديل",
          "قفل مغناطيسي صامت هادئ",
          "ارتفاع يصل إلى 3400 مم حتى السقف",
        ],
        image: sub11Img,
        gallery: [sub11Img, sub12Img],
      },
      {
        id: "1.2",
        name: "أبواب المحور المخفية (بيفوت)",
        code: "FG-CD-1.2",
        description:
          "نقدم أبوابًا مخفية بنظام المحور في دبي والإمارات تتيح انتقالاً سلسًا للمساحة بتشغيل على محاور أرضية وسقفية مخفية.",
        features: [
          "فتح بالسحب أو الدفع",
          "سعة تحمل أحمال ثقيلة",
          "مفصلة محور مدمجة بالأرضية",
          "بدون أي أثر بصري للعتب العلوي",
        ],
        image: sub12Img,
        gallery: [sub12Img, sub11Img],
      },
      {
        id: "1.3",
        name: "الأبواب المخفية العازلة للصوت",
        code: "FG-CD-1.3",
        description: "أبواب مخفية معتمدة ومخصصة للعزل الصوتي المتقدم.",
        features: [
          "جوانات مانعة لتسرب الصوت المحيطي",
          "معدل عزل صوتي يصل إلى 44 ديسيبل",
          "حاشية سفلية أوتوماتيكية تنزل عند الإغلاق",
          "عوازل انتفاخية مقاومة للحريق",
        ],
        image: sub13Img,
        gallery: [sub13Img, sub11Img],
      },
      {
        id: "1.4",
        name: "أبواب مخفية بهيكل ألومنيوم",
        code: "FG-CD-1.4",
        description: "هيكل باب ألومنيوم سحب ممتد مع أوجه مفتوحة للكسوة المخصصة بالكامل.",
        features: [
          "هيكل ضلفة الباب من الألومنيوم السحب",
          "نظام مدمج للكسوات المخصصة بالموقع",
          "إمكانيات تخصيص غير محدودة",
          "هيكل ألومنيوم مفرغ مقاوم للالتواء",
        ],
        image: concealedCatImg,
        gallery: [concealedCatImg],
      },
    ],
  },
  {
    id: "cat-2",
    slug: "sliding-systems",
    title: "أنظمة السحب",
    categoryNumber: "صفحة 2.0",
    tagline: "حركة خطية فائقة الهدوء وتحسين للمساحات المعمارية",
    description:
      "مسارات أبواب سحب وأنظمة جيوب جدارية هندسية تنزلق بسلاسة داخل تجاويف الجدران أو المسارات الظاهرة.",
    seoMatter:
      "أبواب الجيب الجدارية، الأبواب الزجاجية الساحبة، والقواطع الزجاجية في دبي والإمارات. نحن في Forms & Guise هنا لاستغلال المساحات بأعلى كفاءة وتوفير انتقال سلس بين الغرف.",
    coverImage: slidingCatImg,
    subCategories: [
      {
        id: "2.1",
        name: "الأبواب الجدارية (البوكيت)",
        code: "FG-SS-2.1",
        description: "إطارات سحب جدارية تختفي بإنهاء تام داخل تجاويف الجدران بحركة سلسة.",
        features: [
          "كاسيت جداري مدمج بالكامل",
          "نظام إغلاق هادئ مزدوج Soft-Close",
          "مسار قابل للصيانة والفك بسهولة",
          "مقبض سحب غاطس مخفي",
        ],
        image: sub21Img,
        gallery: [sub21Img, slidingCatImg],
      },
      {
        id: "2.2",
        name: "أنظمة توفير المساحة",
        code: "FG-SS-2.2",
        description: "مصممة لتلبية الطلب على استغلال المساحات وتطويرها كقطعة أثاث معمارية فاخرة.",
        features: [
          "14 تشكيلة من الموديولات",
          "مناسبة للمباني الجديدة والتجديدات",
          "تحسين ممتاز للمساحة",
          "تخصيص كامل للمسات الأخيرة",
        ],
        image: sub22Img,
        gallery: [sub22Img, slidingCatImg],
      },
      {
        id: "2.3",
        name: "الأنظمة المتزامنة (سينكرو)",
        code: "FG-SS-2.3",
        description: "نظام مبتكر ببروفيلات نحيفة يتيح حركة الألواح في الاتجاهين لفتح وغلق المساحات بشكل فريد.",
        features: [
          "حتى 6 ألواح سحب في الاتجاهين",
          "تصميم نحيف أنيق",
          "تحسين استغلال المساحة",
          "أقصى درجات المرونة والوظيفة",
        ],
        image: sub23Img,
        gallery: [sub23Img, slidingCatImg],
      },
      {
        id: "2.4",
        name: "أنظمة التلسكوبية",
        code: "FG-SS-2.4",
        description: "إكسسوارات أبواب سحب مزدوجة متزامنة حيث تسحب ضلفة واحدة اللوح المقابل تلقائيًا.",
        features: [
          "ألواح سحب متراكمة متعددة",
          "ربط حركة بسير متزامن",
          "بروفيل مدمج نحيف المساحة",
        ],
        image: sub24Img,
        gallery: [sub24Img, slidingCatImg],
      },
      {
        id: "2.5",
        name: "الأبواب الساحبة والقواطع",
        code: "FG-SS-2.5",
        description: "نظام بروفيلات نحيف للقواطع يتيح حركة الألواح في الاتجاهين بينما تقسم القواطع الزجاجية المكان وتسمح بنفاد الضوء.",
        features: [
          "قواطع مع نظام سحب مدمج",
          "تصميم معماري أنيق",
          "تخصيص المساحات",
          "أقصى قدر من المرونة والوظيفة",
        ],
        image: sub25Img,
        gallery: [sub25Img, slidingCatImg],
      },
    ],
  },
  {
    id: "cat-3",
    slug: "shower-partitions",
    title: "قواطع الدش",
    categoryNumber: "صفحة 3.0",
    tagline: "حجرات دش زجاجية معمارية وإكسسوارات مخصصة",
    description:
      "حجرات دش زجاجية بسماكات عازلة للماء وبروفيلات مخفية وإكسسوارات مخصصة مقاومة للصدأ.",
    seoMatter:
      "حجرات الدش الفاخرة، قواطع الدش الزجاجية، سلسلة DIV5000، دمج المغاسل الزجاجية والمفصلات النحاسية الثقيلة في دبي الإمارات.",
    coverImage: showerCatImg,
    subCategories: [
      {
        id: "3.1",
        name: "حجرات زجاج المغاسل",
        code: "FG-SP-3.1",
        description: "قواطع زجاجية متصلة تدمج وحدات المغاسل مع بروفيلات عازلة للماء.",
        features: ["زجاج كريستالي فائق النقاء", "طبقة عازلة للتكلس والترسبات", "مفصلات مسطحة داخلية"],
        image: sub31Img,
        gallery: [sub31Img, showerCatImg],
      },
      {
        id: "3.2",
        name: "سلسلة DIV5000 المعمارية",
        code: "FG-SP-3.2",
        description: "نظام قواطع معمارية سوداء بإطار نحيف ومسكة مغناطيسية مخفية.",
        features: ["إطار ألومنيوم نحيف أنيق", "تقسيمات شبكية معمارية مخصصة", "عوازل مطاطية صوتية وتكتيم"],
        image: sub32Img,
        gallery: [sub32Img, showerCatImg],
      },
      {
        id: "3.3",
        name: "نوع المحور (بيفوت)",
        code: "FG-SP-3.3",
        description: "أبواب دش زجاجية بدون إطار تدور على محور رأسي من الفولاذ المقاوم للصدأ.",
        features: ["آلية محور ذاتية الإغلاق", "تثبيت عند 90 درجة", "بدون الحاجة لبروفيل جداري"],
        image: sub33Img,
        gallery: [sub33Img, showerCatImg],
      },
      {
        id: "3.4",
        name: "نوع المفصلات",
        code: "FG-SP-3.4",
        description: "مفصلات نحاسية ثقيلة من الزجاج إلى الزجاج ومن الزجاج إلى الجدار بتشطيبات PVD.",
        features: ["نطاق دوران 180 درجة", "نقطة إرجاع تلقائية قابلة للتعديل", "نحاس فورج مقاوم للصدأ"],
        image: sub34Img,
        gallery: [sub34Img, showerCatImg],
      },
    ],
  },
  {
    id: "cat-4",
    slug: "glass-doors",
    title: "الأبواب الزجاجية",
    categoryNumber: "صفحة 4.0",
    tagline: "شفافية بدون إطارات وإعادة توجيه الضوء",
    description: "أبواب زجاجية داخلية أنيقة تشمل الحركة التأرجحية، المحورية، وأنظمة الإمالة والسحب.",
    seoMatter: "أبواب زجاجية داخلية بدون إطار، أبواب تأرجحية زجاجية، أبواب محورية فاخرة في دبي.",
    coverImage: glassCatImg,
    subCategories: [
      {
        id: "4.1",
        name: "الأبواب التأرجحية",
        code: "FG-GD-4.1",
        description: "أبواب زجاجية تأرجحية بدون إطار مع ملحقات هيدروليكية غاطسة.",
        features: ["إغلاق هيدروليكي سلس", "بدون حفر في الأرضية", "زجاج سيكوريت مقسى عالي الأمان"],
        image: sub41Img,
        gallery: [sub41Img, glassCatImg],
      },
      {
        id: "4.2",
        name: "أبواب المحور الزجاجية",
        code: "FG-GD-4.2",
        description: "ألواح زجاجية محورية من الأرض إلى السقف مع مقابض سحب مدمجة.",
        features: ["ارتفاع حتى 3200 مم", "مكبح أرضي هيدروليكي مخفي", "ملحقات تثبيت معمارية نحيفة"],
        image: sub42Img,
        gallery: [sub42Img, glassCatImg],
      },
      {
        id: "4.3",
        name: "نظام الإمالة والسحب",
        code: "FG-GD-4.3",
        description: "إكسسوارات إمالة وسحب متعددة الوظائف للعزل الصوتي والتهوية.",
        features: ["حركة مزدوجة للإمالة والسحب", "قفل متعدد النقاط حول المحيط", "بروفيلات عازلة للحرارة"],
        image: sub43Img,
        gallery: [sub43Img, glassCatImg],
      },
    ],
  },
  {
    id: "cat-5",
    slug: "modular-systems",
    title: "الأنظمة النمطية",
    categoryNumber: "صفحة 5.0",
    tagline: "تكسية الجدران المعمارية والدمج النمطي",
    description: "أنظمة إطارات هيكلية نمطية لتكسية الجدران، الأبواب المخفية، وتقسيم المساحات.",
    seoMatter: "أنظمة تكسية الجدران النمطية المعمارية، موديولات بي كابا وإتسيكوتيف الإيطالية.",
    coverImage: modularCatImg,
    subCategories: [
      {
        id: "5.1",
        name: "بوايزري (Boiserie)",
        code: "FG-MS-5.1",
        description: "تكسية جدران وبوايزري معمارية مع أبواب مخفية ورفوف مدمجة.",
        features: ["تشطيبات بوايزري فاخرة", "شبكة هيكلية مخفية", "محاذاة تامة مع الباب المخفي"],
        image: sub51Img,
        gallery: [sub51Img, modularCatImg],
      },
      {
        id: "5.2",
        name: "أنظمة قائمة بذاتها (Free Stands)",
        code: "FG-MS-5.2",
        description: "هياكل فواصل قائمة بذاتها وتقسيم المساحات المعمارية الداخلية.",
        features: ["قلب زجاجي عازل للصوت", "قنوات تمديد كابلات مخفية", "إطارات هيكلية نمطية"],
        image: sub52Img,
        gallery: [sub52Img, modularCatImg],
      },
      {
        id: "5.3",
        name: "هياكل نمطية (Structures)",
        code: "FG-MS-5.3",
        description: "مصفوفات هيكلية من الألومنيوم والخشب للهندسة المعمارية الداخلية الحديثة.",
        features: ["مصفوفة ألومنيوم هيكلية", "مسارات إضاءة مدمجة", "تكسية أسطح مخصصة"],
        image: modularCatImg,
        gallery: [modularCatImg, sub51Img],
      },
    ],
  },
  {
    id: "cat-6",
    slug: "armadio",
    title: "أرماديو (Armadio)",
    categoryNumber: "صفحة 6.0",
    tagline: "مداخل الخزائن المخفية وإكسسوارات الجيب الجداري",
    description: "آليات أبواب الخزائن المسطحة، الأبواب الجدارية المدمجة، وإكسسوارات الخزائن المخصصة.",
    seoMatter: "أبواب الخزائن المخفية، أنظمة أراديو، إكسسوارات الخزائن الفاخرة وآليات غرف الملابس.",
    coverImage: armadioCatImg,
    subCategories: [
      {
        id: "6.1",
        name: "غرف ملابس (Walk In)",
        code: "FG-AR-6.1",
        description: "أجنحة غرف ملابس فاخرة مع ملامح وتشطيبات إيطالية مصممة خصيصًا.",
        features: ["سحب مسطح على مستوى واحد", "إضاءة LED مدمجة", "دعم ألواح ثقيلة الوزن"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.2",
        name: "خزائن (Wardrobes)",
        code: "FG-AR-6.2",
        description: "أنظمة خزائن ملابس مسطحة ومدمجة بآليات سحب ومفصلات فائقة الدقة.",
        features: ["مسار ألومنيوم مدمج", "مخمدات فتح وإغلاق سلسة", "تركيب سريع بنظام الكليبس"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.3",
        name: "وحدات معلقة (Pensiles)",
        code: "FG-AR-6.3",
        description: "وحدات خزائن معلقة على الحائط وتجهيزات غرف ملابس عائمة.",
        features: ["أجهزة تثبيت جدارية مخفية", "سماكة ملامح بسيطة", "إضاءة مدمجة"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
      {
        id: "6.4",
        name: "إكسسوارات (Accessories)",
        code: "FG-AR-6.4",
        description: "أرفف جلدية مسحوبة وشماعات ملابس بمصابيح LED مدمجة وأدراج كرافتات أوتوماتيكية.",
        features: ["نحاس صلب وجلد مخيط يدويًا", "مسارات سفلية هادئة الإغلاق", "فواصل تنظيمية مخصصة"],
        image: armadioCatImg,
        gallery: [armadioCatImg],
      },
    ],
  },
  {
    id: "cat-7",
    slug: "door-hardware",
    title: "إكسسوارات الأبواب",
    categoryNumber: "صفحة 7.0",
    tagline: "إكسسوارات إيطالية وأوروبية معمارية منتقاة",
    description: "مقابض الأبواب، الصفائح الطويلة، المجموعات التراثية، المقابض الساحبة، المقابض الغاطسة، المفصلات المخفية، والأقفال المغناطيسية.",
    seoMatter: "مقابض أبواب دبي، مقابض كوميت وإم أند تي، إكسسوارات فاخرة ومفصلات مخفية وأقفال مغناطيسية بالإمارات.",
    coverImage: doorHardwareCatImg,
    subCategories: [
      {
        id: "7.1",
        name: "المقابض (COMIT + M&T)",
        code: "FG-DH-7.1",
        description: "مقابض أبواب معاصرة على روزيتات ومصفحات نحيفة للغاية.",
        features: ["نحاس وبرونز فورج صلب", "طلاء PVD مضاد للبكتيريا", "روزيتة نحيفة جداً بسماكة 3 مم"],
        image: sub71Img,
        gallery: [sub71Img, doorHardwareCatImg],
      },
      {
        id: "7.2",
        name: "المجموعة التراثية (Venezia)",
        code: "FG-DH-7.2",
        description: "مقابض نحاسية كلاسيكية مصنوعة يدويًا للمنازل والفلل الفاخرة.",
        features: ["إنهاء أنتيق مصقول يدويًا", "تفاصيل باروكية كلاسيكية دقيقة"],
        image: sub72Img,
        gallery: [sub72Img, doorHardwareCatImg],
      },
      {
        id: "7.3",
        name: "مقابض السحب الكبيرة (COMIT + DIDHEYA + M&T)",
        code: "FG-DH-7.3",
        description: "مقابض سحب معمارية للأبواب الرئيسية حتى طول 2.4 متر.",
        features: ["فولاذ مقاوم للصدأ 316 درجة معمارية", "مغلفة بالجلد الطبيعي أو معدن محزوز"],
        image: sub73Img,
        gallery: [sub73Img, doorHardwareCatImg],
      },
      {
        id: "7.4",
        name: "إكسسوارات الأبواب الساحبة (CB + DID + M&T)",
        code: "FG-DH-7.4",
        description: "مقابض غاطسة وأقفال مدمجة للأبواب الجدارية.",
        features: ["تثبيت غاطس مسطح تماماً", "قفل خصوصية مدمج بمفتاح دوار"],
        image: sub74Img,
        gallery: [sub74Img, doorHardwareCatImg],
      },
      {
        id: "7.5",
        name: "المقابض الغاطسة المسطحة (M&T, AGB, COMIT)",
        code: "FG-DH-7.5",
        description: "مقابض مسطحة تمامًا مع مستوى الباب عند عدم الاستخدام.",
        features: ["ذراع مطوي بدون أي بروز", "إرجاع نوابض مغناطيسي"],
        image: sub75Img,
        gallery: [sub75Img, doorHardwareCatImg],
      },
      {
        id: "7.6",
        name: "المفصلات المخفية",
        code: "FG-DH-7.6",
        description: "مفصلات مخفية قابلة للتعديل ثلاثية الأبعاد تحمل وزن يصل إلى 200 كجم.",
        features: ["تعديل ثلاثي الأبعاد مستقل", "زاوية فتح 180 درجة", "مقاومة للحريق حتى 120 دقيقة"],
        image: sub76Img,
        gallery: [sub76Img, doorHardwareCatImg],
      },
      {
        id: "7.7",
        name: "الأقفال والسلندرات",
        code: "FG-DH-7.7",
        description: "أقفال مغناطيسية صامتة وسلندرات يورو بروفيل عالية الأمان.",
        features: ["لسان مغناطيسي يرتد بهدوء تام", "متوافق مع أنظمة الماستر كاي"],
        image: sub77Img,
        gallery: [sub77Img, doorHardwareCatImg],
      },
    ],
  },
  {
    id: "cat-8",
    slug: "glass-hardware",
    title: "إكسسوارات الزجاج",
    categoryNumber: "صفحة 8.0",
    tagline: "ملحقات الزجاج بدون إطارات والمشابك المعمارية",
    description: "مفصلات الزجاج، مقابض السحب الزجاجية، أقفال الباتش، والمشابك الزجاجية النحيفة.",
    seoMatter: "إكسسوارات زجاج دبي، مفصلات زجاج، أقفال وأجزاء تثبيت للأبواب الزجاجية الداخلية.",
    coverImage: glassHardwareCatImg,
    subCategories: [
      {
        id: "8.1",
        name: "مفصلات الزجاج",
        code: "FG-GH-8.1",
        description: "مفصلات زجاج نحاسية وفولاذية ثقيلة ذاتية الإرجاع.",
        features: ["لسماكات زجاج من 8 إلى 12 مم", "إغلاق ذاتي بدءاً من 25 درجة"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
      },
      {
        id: "8.2",
        name: "مقابض الزجاج",
        code: "FG-GH-8.2",
        description: "مقابض سحب زجاجية مزدوجة ومقابض ناعمة معمارية.",
        features: ["تثبيت معزول بجوانات معمارية", "تشطيبات PVD فاخرة"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
      },
      {
        id: "8.3",
        name: "أقفال الزجاج",
        code: "FG-GH-8.3",
        description: "أقفال زجاجية وأجسام أقفال للأبواب الزجاجية بدون إطار.",
        features: ["خيارات قفل مغناطيسي", "وظائف قفل بمفتاح أو قبضة دائرية"],
        image: glassHardwareCatImg,
        gallery: [glassHardwareCatImg],
      },
    ],
  },
  {
    id: "cat-9",
    slug: "special-applications",
    title: "تطبيقات خاصة",
    categoryNumber: "صفحة 9.0",
    tagline: "سبايس وول (Spacewall CB + Zeromur 9) والعزل الصوتي",
    description: "أنظمة جدران عازلة للصوت مخصصة، أبواب سرية مخفية، وتطبيقات معمارية خاصة.",
    seoMatter: "سبايس وول وتطبيقات الأبواب السرية والتكسيات الجدارية المخفية.",
    coverImage: specialCatImg,
    subCategories: [
      {
        id: "9.1",
        name: "سبايس وول (CB + Zeromur 9)",
        code: "FG-SA-9.1",
        description: "مصفوفة قواطع جدارية سرية مع وصول مخفي وعزل صوتي متقدم.",
        features: ["بدون أي بروز أو حواف", "قلب عازل للصوت زيرومور 9", "وصول كهربائي باللمس"],
        image: specialCatImg,
        gallery: [specialCatImg],
      },
    ],
  },
];

export const ARABIC_FINISHES: FinishItem[] = [
  {
    id: "fin-1",
    name: "أسود أوبسيديان حريري",
    code: "F-01",
    type: "طلاء PVD",
    description: "إنهاء أسود مطفي عميق مقاوم للخدش وبصمات الأصابع.",
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-2",
    name: "نحاس شامبانيا مصقول",
    code: "F-02",
    type: "طلاء كهربائي",
    description: "لون ذهبي شامبانيا دافئ مع خطوط صقل خطية اتجاهية.",
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-3",
    name: "برونز معماري مؤكسد",
    code: "F-03",
    type: "ألومنيوم مؤكسد",
    description: "درجة برونزية داكنة غنية مع لمعة معدنية خفيفة للأبواب الخارجية والداخلية.",
    swatchImage: finishesCatImg,
  },
  {
    id: "fin-4",
    name: "كروم مرآة مصقول",
    code: "F-04",
    type: "طلاء كروم ثلاثي",
    description: "إنهاء كروم عاكس كالمناظر مصمم للقواطع الزجاجية المعاصرة.",
    swatchImage: finishesCatImg,
  },
];

export const ARABIC_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "فيلا فيلومورو — تلال الإمارات",
    location: "تلال الإمارات، دبي",
    year: "2025",
    category: "الأبواب المخفية وأنظمة السحب",
    description: "تركيب إكسسوارات معمارية كاملة تتضمن 28 باباً مخفياً ومحورياً مكسوة بالترافيرتين الإيطالي.",
    coverImage: concealedCatImg,
    gallery: [concealedCatImg, sub11Img, sub12Img],
  },
  {
    id: "proj-2",
    title: "بنتهاوس داون تاون 904",
    location: "وسط مدينة دبي",
    year: "2025",
    category: "قواطع زجاجية وسحابات متزامنة",
    description: "أبواب سحب زجاجية بالكامل مع إكسسوارات أسود مطفي PVD وأقفال مغناطيسية مسطحة.",
    coverImage: slidingCatImg,
    gallery: [slidingCatImg, glassCatImg],
  },
  {
    id: "proj-3",
    title: "المقر التنفيذي — مركز دبي المالي",
    location: "مركز دبي المالي العالمي، دبي",
    year: "2024",
    category: "أنظمة مكتبية إتسيكوتيف",
    description: "وحدات قواطع زجاجية مزدوجة عازلة للصوت توفر عزل 45 ديسيبل لمكاتب الاجتماعات.",
    coverImage: modularCatImg,
    gallery: [modularCatImg],
  },
];

export const ARABIC_BLOGS: BlogPost[] = [
  {
    id: "b-1",
    slug: "concealed-door-architecture-dubai",
    title: "عمارة الأبواب المخفية: دمج العتبات في تجاويف الجدران",
    category: "العمارة والتصميم",
    readTime: "قراءة 5 دقائق",
    date: "15 يوليو 2026",
    author: "ماركو بيليني",
    summary: "استكشف كيف تنشئ أنظمة الإطارات غير المرئية استمرارية مكانية في الفلل الفاخرة.",
    content: `الأبواب المخفية تمثل أسمى تعبير عن البساطة المعمارية...`,
    coverImage: concealedCatImg,
  },
  {
    id: "b-2",
    slug: "art-of-italian-ironmongery",
    title: "فن الإكسسوارات الإيطالية: صياغة الكمال الملموس",
    category: "الحرفية الإيطالية",
    readTime: "قراءة 4 دقائق",
    date: "28 يونيو 2026",
    author: "إيلينا روسي",
    summary: "جولة عميقة في كيفية تصميم مقابض أبواب تجمع بين الوزن المريح والمتانة.",
    content: `مقابض الأبواب هي نقطة الاتصال الأولى...`,
    coverImage: doorHardwareCatImg,
  },
  {
    id: "b-3",
    slug: "acoustic-glass-partitioning",
    title: "القواطع الزجاجية العازلة للصوت في المساحات التجارية",
    category: "الهندسة الصوتية",
    readTime: "قراءة 6 دقائق",
    date: "10 مايو 2026",
    author: "كيتان شارما",
    summary: "تحقيق الخصوصية دون التضحية بالضوء الطبيعي من خلال القواطع الزجاجية المزدوجة.",
    content: `تتطلب مقرات الشركات الحديثة تقسيماً مرناً...`,
    coverImage: glassCatImg,
  },
];

const STORAGE_KEYS = {
  PRODUCTS: "fg_products_v3",
  PROJECTS: "fg_projects_v3",
  FINISHES: "fg_finishes_v3",
  BLOGS: "fg_blogs_v3",
  INQUIRIES: "fg_inquiries_v3",
  SUBSCRIBERS: "fg_subscribers_v3",
};

export function isArabicMode(): boolean {
  if (typeof window === "undefined") return false;
  const saved = localStorage.getItem("fg_lang_v2");
  return saved === "ar" || window.location.pathname.includes("/ar");
}

export function getStoredProducts(lang?: string): ProductCategory[] {
  const isAr = lang ? lang === "ar" : isArabicMode();
  let products: ProductCategory[];
  if (isAr) {
    products = ARABIC_PRODUCTS;
  } else if (typeof window === "undefined") {
    products = INITIAL_PRODUCTS;
  } else {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    products = saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  }

  // Ensure hardware models are always populated for hardware categories
  return products.map((cat) => {
    if (cat.slug === "door-hardware" || cat.slug === "glass-hardware") {
      return {
        ...cat,
        subCategories: cat.subCategories.map((sub) => ({
          ...sub,
          models: sub.models && sub.models.length > 0 ? sub.models : getHardwareDivisionModels(sub.id),
        })),
      };
    }
    return cat;
  });
}

export function saveProducts(data: ProductCategory[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data));
  }
}

export function getStoredProjects(lang?: string): ProjectItem[] {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_PROJECTS;
  if (typeof window === "undefined") return INITIAL_PROJECTS;
  const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
}

export function saveProjects(data: ProjectItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(data));
  }
}

export function getStoredFinishes(lang?: string): FinishItem[] {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_FINISHES;
  if (typeof window === "undefined") return INITIAL_FINISHES;
  const saved = localStorage.getItem(STORAGE_KEYS.FINISHES);
  return saved ? JSON.parse(saved) : INITIAL_FINISHES;
}

export function saveFinishes(data: FinishItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEYS.FINISHES, JSON.stringify(data));
  }
}

export function getStoredBlogs(lang?: string): BlogPost[] {
  const isAr = lang ? lang === "ar" : isArabicMode();
  if (isAr) return ARABIC_BLOGS;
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
