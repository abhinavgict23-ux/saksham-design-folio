import designWeekCertificate from "@/assets/design-week-certificate.png.asset.json";
import wadeAsiaCertificate from "@/assets/wade-asia-certificate.png.asset.json";
import cvAsset from "@/assets/saksham-gupta-cv.pdf.asset.json";
import studioSheetsPdf from "@/assets/studio-apartment-sheets.pdf.asset.json";
import studio01 from "@/assets/studio-01.jpg.asset.json";
import studio02 from "@/assets/studio-02.jpg.asset.json";
import studio03 from "@/assets/studio-03.jpg.asset.json";
import studio04 from "@/assets/studio-04.jpg.asset.json";
import studio05 from "@/assets/studio-05.jpg.asset.json";
import studio06 from "@/assets/studio-06.jpg.asset.json";
import studio07 from "@/assets/studio-07.jpg.asset.json";
import studio08 from "@/assets/studio-08.jpg.asset.json";
import studio09 from "@/assets/studio-09.jpg.asset.json";
import studio10 from "@/assets/studio-10.jpg.asset.json";
import res01 from "@/assets/res-01.jpg.asset.json";
import res02 from "@/assets/res-02.jpg.asset.json";
import res03 from "@/assets/res-03.jpg.asset.json";
import res04 from "@/assets/res-04.jpg.asset.json";
import res05 from "@/assets/res-05.jpg.asset.json";
import res06 from "@/assets/res-06.jpg.asset.json";
import res07 from "@/assets/res-07.jpg.asset.json";
import res08 from "@/assets/res-08.jpg.asset.json";
import res09 from "@/assets/res-09.jpg.asset.json";
import res10 from "@/assets/res-10.jpg.asset.json";
import res11 from "@/assets/res-11.jpg.asset.json";
import res12 from "@/assets/res-12.jpg.asset.json";
import res13 from "@/assets/res-13.jpg.asset.json";
import res14 from "@/assets/res-14.jpg.asset.json";
import res15 from "@/assets/res-15.jpg.asset.json";
import res16 from "@/assets/res-16.jpg.asset.json";
import res17 from "@/assets/res-17.jpg.asset.json";
import res18 from "@/assets/res-18.jpg.asset.json";
import res19 from "@/assets/res-19.jpg.asset.json";
import res20 from "@/assets/res-20.jpg.asset.json";
import res21 from "@/assets/res-21.jpg.asset.json";
import res22 from "@/assets/res-22.jpg.asset.json";
import res23 from "@/assets/res-23.jpg.asset.json";
import res24 from "@/assets/res-24.jpg.asset.json";
import homeFurnitureLayout from "@/assets/home-furniture-layout.jpg.asset.json";
import res24Cover from "@/assets/res-24-cover.jpg.asset.json";
import homeFurnitureCover from "@/assets/home-furniture-cover.jpg.asset.json";
import homeFurniturePdf from "@/assets/my-home-furniture-layout.pdf.asset.json";
import livingRoom01 from "@/assets/living-room-render-01.webp.asset.json";
import livingRoom02 from "@/assets/living-room-render-02.webp.asset.json";
import livingRoom03 from "@/assets/living-room-render-03.webp.asset.json";
import residentialRenderingPdf from "@/assets/residential-rendering-project.pdf.asset.json";
import residentialRendering01 from "@/assets/residential-rendering-01.jpg.asset.json";
import residentialRendering02 from "@/assets/residential-rendering-02.jpg.asset.json";
import residentialRendering03 from "@/assets/residential-rendering-03.jpg.asset.json";
import residentialRendering04 from "@/assets/residential-rendering-04.jpg.asset.json";
import residentialRendering05 from "@/assets/residential-rendering-05.jpg.asset.json";
import residentialRendering06 from "@/assets/residential-rendering-06.jpg.asset.json";
import residentialRendering07 from "@/assets/residential-rendering-07.jpg.asset.json";
import residentialRendering08 from "@/assets/residential-rendering-08.jpg.asset.json";
import walkthroughVideo from "@/assets/contemporary-living-room-walkthrough.mp4.asset.json";


/**
 * EDIT HERE — all site content lives in this file.
 * To add a project: copy one object in `projects` and change its values.
 * To add a certificate: copy one object in `certificates`.
 * Replace images by dropping new files in src/assets and updating the import above.
 */

export const profile = {
  name: "Saksham Gupta",
  tagline: "Interior Design | Space Planning | 3D Visualization & Rendering",
  intro:
    "Interior Design professional with practical experience in residential interiors, space planning, 2D drafting, 3D modelling and rendering, material selection, and on-site supervision. Interested in creating functional and visually balanced interior spaces.",
  email: "mr.saksham104@gmail.com",
  phone: "8718819869",
  linkedin: "https://www.linkedin.com/in/saksham-gupta-a01b1b289/",
  cvUrl: cvAsset.url,
};

export const skills = [
  "Residential Interior Design",
  "Space Planning",
  "2D Plan Drawing",
  "2D Rendering",
  "Architectural Visualization",
  "Materials and Finishes",
  "Construction-Site Coordination",
  "3D Modelling",
  "3D Rendering",
  "Lighting and Material Visualization",
  "Site Supervision",
];

export const softwareProficiency = ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"];

export const education = [
  {
    degree: "Professional Diploma in Interior Designing",
    school: "IVS School of Art and Design, Noida",
    period: "Aug 2025 – Present",
  },
  {
    degree: "Bachelor of Business Administration (BBA)",
    school: "Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore",
    period: "2022 – 2025",
  },
];

export const experience = {
  role: "Site Supervisor",
  organization: "College Project Site",
  type: "Academic Project | On-Site Experience",
  description:
    "Worked as a Site Supervisor at a college project site, gaining practical exposure to interior execution, construction activities and site coordination. The experience helped develop an understanding of how design drawings translate into physical spaces and how different stages of interior work are carried out on site.",
  areas: [
    "On-site supervision",
    "Construction and interior execution",
    "Understanding technical drawings",
    "Material application and finishes",
    "Site coordination",
    "Practical understanding of design implementation",
  ],
};

export type Project = {
  id: string;
  title: string;
  category?: string;
  summary: string;
  description: string;
  cover: string;
  images: { src: string; caption: string }[];
  materials?: string[];
  highlights?: string[];
  software: string[];
  video?: { src: string; poster: string };
  /** Optional links shown in the project detail view. */
  links?: { label: string; href: string }[];
};


export const projects: Project[] = [
  {
    id: "contemporary-living-room",
    title: "Contemporary Living Room | 3D Visualization",
    category: "Residential Interior Design & 3D Rendering",
    summary:
      "A contemporary living room designed around warm neutrals, contrasting textures, integrated lighting and a minimalist entertainment unit.",
    description:
      "This project explores a contemporary residential living space with an emphasis on visual balance, functionality and ambient lighting. The design combines dark wooden panelling, marble-finish surfaces, neutral upholstery and concealed lighting to create a warm and comfortable environment.\n\nThe entertainment wall serves as the focal point, complemented by a floating console, illuminated display shelves and a recessed false ceiling. The visualization explores how lighting, furniture placement and material combinations influence the overall character of the space.",
    cover: livingRoom01.url,
    images: [
      { src: livingRoom01.url, caption: "Front-facing view — complete living room composition" },
      { src: livingRoom02.url, caption: "Wide perspective — entertainment wall, window and seating" },
      { src: livingRoom03.url, caption: "Reverse perspective — TV wall and seating arrangement" },
    ],
    highlights: [
      "Contemporary minimalist interiors",
      "Customized TV and entertainment unit",
      "Wooden and marble-finish wall panelling",
      "Recessed false ceiling",
      "Concealed cove lighting",
      "Neutral furniture and soft furnishings",
      "Integrated display shelves",
      "Material and lighting visualization",
    ],
    software: ["SketchUp", "Enscape"],
  },
  {
    id: "residential-interiors-rendering",
    title: "Residential Interiors | 3D Rendering",
    category: "Interior Visualization & Residential Design",
    summary:
      "A collection of residential interior visualizations exploring bedroom design, living spaces, customized furniture, lighting and material combinations.",
    description:
      "This residential visualization project explores multiple interior spaces through detailed 3D renderings. The design incorporates warm wooden finishes, decorative wall treatments, customized furniture, textured surfaces and layered lighting.\n\nThe project focuses on bedroom interiors, entertainment units, seating arrangements, bathroom finishes and spatial relationships. Multiple camera perspectives, including a top view, demonstrate furniture placement, circulation and the relationship between different design elements.",
    cover: residentialRendering01.url,
    images: [
      { src: residentialRendering01.url, caption: "Bedroom interior — frontal view with feature wall and bed" },
      { src: residentialRendering02.url, caption: "Bedroom TV wall and illuminated display console" },
      { src: residentialRendering03.url, caption: "Bedroom interior — feature wall and bedside perspective" },
      { src: residentialRendering04.url, caption: "Bedroom furniture layout — overhead view" },
      { src: residentialRendering05.url, caption: "Bedroom interior — dressing wall and bedside detail" },
      { src: residentialRendering06.url, caption: "Bathroom interior — green tile and vanity detail" },
      { src: residentialRendering07.url, caption: "Living and seating area — TV wall and display shelving" },
      { src: residentialRendering08.url, caption: "Bedroom interior — wide view toward the entertainment wall" },
    ],
    highlights: [
      "Contemporary bedroom interiors",
      "Decorative feature walls",
      "Customized furniture and storage",
      "TV unit design",
      "Wooden textures and decorative finishes",
      "Bathroom visualization",
      "Living and seating area design",
      "Ambient and accent lighting",
      "Multiple interior perspectives",
    ],
    software: ["SketchUp", "Enscape"],
    video: { src: walkthroughVideo.url, poster: residentialRendering01.url },
    links: [{ label: "View Full Project PDF", href: residentialRenderingPdf.url }],
  },
  {
    id: "residence",
    title: "Residence | Complete Working Drawing Set",
    summary:
      "A full three-level residence documented end to end: zoning and bubble diagrams, furniture layout plans, flooring, false ceiling, electrical, sections and coloured presentation plans.",
    description:
      "A complete residential design and documentation project (Batch 35, IVS School of Art & Design, Noida) covering a stilt floor, upper ground floor and second floor. The set starts with bubble and zoning diagrams that establish public, semi-private and private areas around the main entry, parking and stair core. It develops into furniture layout plans with door, window and furniture schedules, flooring plans with tile legends, false ceiling plans with drop levels, ceiling and wall electrical plans with light, fan and switch-board specifications, and sections showing wall finishes and heights — closing with coloured presentation plans of all three levels.",
    cover: res24Cover.url,
    images: [
      { src: res01.url, caption: "Bubble & zoning diagram — stilt floor" },
      { src: res02.url, caption: "Bubble & zoning diagram — upper ground floor" },
      { src: res03.url, caption: "Bubble & zoning diagram — second floor" },
      { src: res04.url, caption: "Mood board — contemporary design style" },
      { src: res05.url, caption: "Furniture layout plan — stilt floor with door & window schedule" },
      { src: res06.url, caption: "Furniture layout plan — upper ground floor with furniture schedule" },
      { src: res07.url, caption: "Furniture layout plan — second floor with furniture schedule" },
      { src: res08.url, caption: "Flooring plan — stilt floor with flooring legend" },
      { src: res09.url, caption: "Flooring plan — upper ground floor" },
      { src: res10.url, caption: "Flooring plan — second floor" },
      { src: res11.url, caption: "False ceiling plan — stilt floor" },
      { src: res12.url, caption: "False ceiling plan — upper ground floor" },
      { src: res13.url, caption: "False ceiling plan — second floor" },
      { src: res14.url, caption: "Ceiling electrical plan — stilt floor" },
      { src: res15.url, caption: "Ceiling electrical plan — upper ground floor" },
      { src: res16.url, caption: "Ceiling electrical plan — second floor" },
      { src: res17.url, caption: "Wall electrical plan — stilt floor" },
      { src: res18.url, caption: "Wall electrical plan — upper ground floor" },
      { src: res19.url, caption: "Wall electrical plan — second floor" },
      { src: res20.url, caption: "Section A-A' — finishes and heights" },
      { src: res21.url, caption: "Section C-C' — finishes and heights" },
      { src: res22.url, caption: "Presentation plan — stilt floor" },
      { src: res23.url, caption: "Presentation plan — upper ground floor" },
      { src: res24.url, caption: "Presentation plan — second floor" },
    ],
    materials: [
      "Terrazzo tiles (stilt parking & servants' room)",
      "Anti-skid ceramic tiles (wet areas)",
      "Vitrified tiles 2'x4'",
      "Quartz stone counters",
      "Wooden flooring (bedrooms)",
      "Apex & royal sheen emulsion paint",
      "Matt finish emulsion paint",
    ],
    software: ["AutoCAD", "SketchUp", "Photoshop"],
    links: [
      {
        label: "View Project Drive Folder",
        href: "https://drive.google.com/drive/folders/1rGT1T1C-CuGv-8jc3NYcXhfEHuhe2up8",
      },
    ],
  },
  {
    id: "studio-apartment",
    title: "Studio Apartment | MM33 Case Study & Design",
    summary:
      "Academic studio-apartment project: case study, client brief, zoning, furniture layout plans, sectional elevation, mood board and a physical scale model.",
    description:
      "A complete studio-apartment studio project (Batch 35, IVS School of Art & Design, Noida). It begins with a case study of the 54 m² MM33 Apartment by BURO, analysing relative zoning, bubble diagrams and material honesty. The design phase responds to a client brief for a 20-year-old composition painter: a workspace with supply storage, combined kitchen and dining, a large dressing mirror and wardrobe, and a small pooja niche — resolved across a ground floor and mezzanine in a minimalist 'cloud & stone' palette of pure white walls with light grey and beige furniture. Deliverables include zoning studies, ground and mezzanine floor plans, furniture layout plans with schedules, a sectional elevation with heights, a mood board and a hand-built scale model.",
    cover: studio02.url,
    images: [
      { src: studio01.url, caption: "Case study sheet 1 — zoning & bubble diagram (MM33 Apartment)" },
      { src: studio02.url, caption: "Case study sheet 2 — living, kitchen, sleeping & washroom analysis" },
      { src: studio03.url, caption: "Client brief & planning — ground and mezzanine plans, zoning, bubble diagram" },
      { src: studio04.url, caption: "Mood board — minimalist 'cloud & stone' palette, fixtures and furniture" },
      { src: studio05.url, caption: "Furniture layout plan — ground floor with furniture schedule" },
      { src: studio06.url, caption: "Furniture layout plan — mezzanine floor with schedule" },
      { src: studio07.url, caption: "Sectional elevation with height schedule" },
      { src: studio08.url, caption: "Scale model — top view of ground floor and mezzanine" },
      { src: studio09.url, caption: "Scale model — living area, balcony and stair" },
      { src: studio10.url, caption: "Scale model — overall view" },
    ],
    materials: [
      "Terracotta hatching walls",
      "Sandstone flooring (main area)",
      "Honey oak flooring (mezzanine)",
      "Pure white walls, light grey & beige furniture",
      "Slate grey upholstery",
      "Blackened iron / metal finishes",
      "Moss green biophilia accents",
    ],
    software: ["AutoCAD", "SketchUp", "Hand drafting & rendering", "Physical model making"],
    links: [
      { label: "Open Full Sheet Set (PDF)", href: studioSheetsPdf.url },
      {
        label: "View Project Drive Folder",
        href: "https://drive.google.com/drive/folders/1PEA4zQGbic6m1HS5BS81ZN087Vp-SRo6",
      },
    ],
  },
  {
    id: "home-furniture-layout",
    title: "My Home | Furniture Layout Plan",
    summary:
      "A measured furniture layout plan of my own home: a 39'-0\" x 45'-0\" plot planned with bedrooms, living, dining, kitchen and covered parking.",
    description:
      "A measured drawing and furniture layout plan of my own home, drafted in AutoCAD. The plan sets out a 39'-0\" x 45'-0\" footprint on an irregular 47'-3\" deep plot, with three bedrooms and attached bathrooms, a combined living and dining area, an L-shaped kitchen with sink and hob, a powder room, a staircase core and covered parking for a car and two-wheelers. It records door swings, window openings, level changes and key clearances alongside the furniture placement.",
    cover: homeFurnitureCover.url,
    images: [
      {
        src: homeFurnitureLayout.url,
        caption: "Furniture layout plan — bedrooms, living, dining, kitchen and parking",
      },
    ],
    materials: [
      "Vitrified tile flooring",
      "Wooden wardrobes & dressing units",
      "Granite kitchen counter",
      "Ceramic tiles (bathrooms)",
    ],
    software: ["AutoCAD"],
    links: [{ label: "Open Layout Sheet (PDF)", href: homeFurniturePdf.url }],
  },
];


export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  image: string;
  /** Link opened by "View Certificate" — swap for a PDF URL if you have one. */
  file: string;
};

export const certificates: Certificate[] = [
  {
    id: "design-week",
    name: "Certificate of Excellence in Design Week",
    issuer: "IVS School of Art and Design",
    image: designWeekCertificate.url,
    file: designWeekCertificate.url,
  },
  {
    id: "wade-asia",
    name: "Wade Asia certificate",
    issuer: "WADE ASIA Architecture & Design Event",
    image: wadeAsiaCertificate.url,
    file: wadeAsiaCertificate.url,
  },
];
