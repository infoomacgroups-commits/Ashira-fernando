(() => {
  "use strict";
  const data = window.SITE_DATA;
  const media = window.WORK_MEDIA || [];
  const textileTitles = [
    "Dark-Wash Heart Bootcut · Flat Lay", "Dark-Wash Heart Bootcut · On Model",
    "Medium-Wash Heart Bootcut · On Model", "Medium-Wash Heart Bootcut · Flat Lay",
    "Butterfly Bootcut · Flat Lay", "Butterfly Bootcut · On Model",
    "Floral Bootcut · Flat Lay", "Floral Bootcut · On Model",
    "Heart Bootcut · Flat Lay", "Heart Bootcut · On Model",
    "Wide-Leg Heart Denim · On Model", "Wide-Leg Heart Denim · Flat Lay",
    "Floral Denim Jacket · Back", "Floral Denim Jacket · Front",
    "Heart-Embroidered Jeans", "Bless Club · Lettering Artwork", "Bless Club · Embroidery on Fabric",
    "Bohemian Floral Trousers · Flat Lay", "Bohemian Floral Trousers · On Model",
    "Bow and Heart Embroidery · Placement", "Bow and Heart Embroidery · On Model",
    "Chain-Embroidered Denim · Front", "Chain-Embroidered Denim · Detail", "Chain-Embroidered Denim · Back",
    "Chain Embroidery · First Study", "Chain Embroidery · Second Study", "Chain Embroidery · Third Study",
    "Flower and Stem Trousers · Flat Lay", "Flower and Stem Trousers · On Model",
    "Oak Leaf Denim · Back", "Oak Leaf Denim · Front", "Oak Leaf Denim · Front Detail", "Oak Leaf Denim · Back Detail",
    "Pocket Embroidery · Back", "Pocket Embroidery · Close Detail",
    "Gold Pocket Embroidery · Back", "Gold Pocket Embroidery · Front",
    "See You Soon · Lettering Artwork", "See You Soon · On Fabric",
    "Stumpwork Floral Bootcut", "Tiny Flowers · Embroidered Skirt", "Tiny Flowers · Embroidery Detail",
    "Stay Silent · Print Artwork", "Stay Silent · Ash Shirt", "Stay Silent · Streetwear Portrait",
    "Own Your Wild Side · Print Artwork", "Own Your Wild Side · Black Tee", "Own Your Wild Side · On Model",
    "Not Your Type · Print Artwork", "Not Your Type · Brown Tee", "Not Your Type · On Model",
    "Angel Wings · Foil Print Artwork", "Angel Wings · Two-Color Tees", "Angel Wings · On Model",
    "Feel the Magic · Print Artwork", "Feel the Magic · Lace-Hem Tee", "Feel the Magic · On Model",
    "So Much to Ignore · Print Artwork", "So Much to Ignore · White Tee", "So Much to Ignore · On Model",
    "Cherry Embroidery Repeat", "Dashed-Line Print Repeat", "Pink Leopard Print Repeat",
    "Blue Plaid Print Repeat", "Brown Plaid Print Repeat", "Tiny Floral Embroidery Repeat", "Blue Flocked Floral Repeat"
  ];
  media.find((project) => project.id === "textile-surface")?.items.forEach((image, index) => {
    image.displayLabel = textileTitles[index] || image.label;
  });
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const optimizedImageSrc = (source = "") => {
    const value = String(source);
    const suffixStart = value.search(/[?#]/);
    const path = suffixStart < 0 ? value : value.slice(0, suffixStart);
    const suffix = suffixStart < 0 ? "" : value.slice(suffixStart);
    return `${window.OPTIMIZED_IMAGE_MAP?.[path] || path}${suffix}`;
  };
  const featured = $("#featuredProjects");
  const professional = $("#professionalProjects");
  const research = $("#researchList");
  const researchCurrentCategory = $("#researchCurrentCategory");
  const researchCurrentTitle = $("#researchCurrentTitle");
  const researchCurrentSubtitle = $("#researchCurrentSubtitle");
  const researchCurrentNumber = $("#researchCurrentNumber");
  const researchTotal = $("#researchTotal");
  const projectDialog = $("#projectDialog");
  const projectContent = $("#projectContent");
  const lightbox = $("#lightbox");
  const apparelDetails = $("#apparelLightboxDetails");
  const apparelTitle = $("#apparelLightboxTitle");
  const apparelDescription = $("#apparelLightboxDescription");
  const apparelThumbnails = $("#apparelLightboxThumbnails");
  const technicalDetails = $("#technicalLightboxDetails");
  const technicalTitle = $("#technicalLightboxTitle");
  const technicalDescription = $("#technicalLightboxDescription");
  const technicalFacts = $("#technicalLightboxFacts");
  const technicalMeasurements = $("#technicalLightboxMeasurements");
  let gallery = [];
  let activeIndex = 0;
  let lastTrigger = null;
  let suppressSketchTileClick = false;
  let projectHistoryEntry = false;
  let lightboxHistoryEntry = false;
  let contactAfterProjectClose = false;
  let fragaStageObserver = null;
  let stopFragaContentSwitch = () => {};
  let stopFragaSketchMotion = () => {};
  let stopTextileMotion = () => {};
  const textileDirectCutouts = new Map([
    ["assets/work/textile-surface/embroidery-all-over-heart-embroidery-img-4100.jpg", "assets/work/textile-surface/cutouts/heart-embroidered-jeans.png"],
    ["assets/work/textile-surface/embroidery-flower-and-stem-flat-lay.jpg", "assets/work/textile-surface/cutouts/flower-embroidered-trousers.png"],
    ["assets/work/textile-surface/appliques-denims-plus-dark-wash-heart-applique-bootcut-bootcut-heart-applique-flat-lay-dark-wash.jpg", "assets/work/textile-surface/cutouts/dark-wash-heart-bootcut.png"],
    ["assets/work/textile-surface/appliques-denims-plus-rinse-wash-butterfly-applique-bootcut-image.jpg", "assets/work/textile-surface/cutouts/butterfly-bootcut-model.png"],
    ["assets/work/textile-surface/appliques-denims-wide-leg-medium-wash-heart-applique-wide-leg-applique-denim.jpg", "assets/work/textile-surface/cutouts/wide-leg-heart-denim-flat.png"],
    ["assets/work/textile-surface/embroidery-bohemian-image.jpg", "assets/work/textile-surface/cutouts/bohemian-floral-trousers-model.png"],
    ["assets/work/textile-surface/embroidery-stumpwork-embroidery-bootcut-sample.jpeg", "assets/work/textile-surface/cutouts/stumpwork-floral-bootcut.png"]
  ]);
  const textileAlphaMasks = new Set([
      "embroidery-chain-embroidery-chain-embroidery-1.jpg",
      "embroidery-chain-embroidery-chain-embroidery-2jpg.jpg",
      "embroidery-chain-embroidery-chain-embroidery3.jpg"
  ]);
  const textileMaskFor = (image) => {
    const fileName = image.src.split("/").at(-1);
    return textileAlphaMasks.has(fileName) ? "assets/work/textile-surface/masks/" + fileName.replace(/\.[^.]+$/, ".mask.png") : "";
  };
  const textileModelViews = new Set([
    "appliques-denims-plus-dark-wash-heart-applique-bootcut-dark-wash.jpg",
    "appliques-denims-plus-medium-wash-heart-applique-bootcut-bootcut-applique.jpg",
    "appliques-denims-plus-rinse-wash-butterfly-applique-bootcut-image.jpg",
    "appliques-denims-plus-rinse-wash-flower-applique-bootcut-image.jpg",
    "appliques-denims-plus-rinse-wash-heart-applique-bootcut-image.jpg",
    "appliques-denims-wide-leg-medium-wash-heart-applique-heart-applique-on-wide-leg-same-colour.jpg",
    "embroidery-bohemian-image.jpg",
    "embroidery-bow-and-heart-combo-embroidery-artwork-2.jpg",
    "embroidery-chain-embroidery-1.jpg",
    "embroidery-chain-embroidery-2.jpg",
    "embroidery-chain-embroidery-3.jpg",
    "embroidery-flower-and-stem-image.jpg",
    "embroidery-oak-leaf-back3d.jpg",
    "embroidery-oak-leaf-front-3d.jpg",
    "embroidery-pocket-embroideries-back-plus.jpg",
    "surface-prints-ash-shirt-urban-street-style-portrait.jpg",
    "surface-prints-black-tee-urban-wild-side-fashion-portrait.jpg",
    "surface-prints-brown-tee-nightlife-rebel-in-not-your-type.jpg",
    "surface-prints-white-and-pink-lace-tee-mockup-on-model.jpg",
    "surface-prints-white-shirt-with-lace-hem-urban-muse-in-warm-sunlight.jpg",
    "surface-prints-white-tee-sunlit-urban-street-style-portrait.jpg"
]);
  const textileModelView = (image) => textileModelViews.has(image.src.split("/").at(-1));
  const campaignArtwork = "assets/images/visual-communication/pure-xpressions-always-with-you.png";
  const campaignLandscape = "assets/images/visual-communication/pure-xpressions-always-with-you-landscape.png";
  const campaignMedia = "(min-width: 760px) and (orientation: landscape)";
  const groupDescriptions = {
    "Portfolio pages": "The collection narrative, research and development presented as complete, readable pages.",
    "Collection Development": "A focused sequence of concept, research and collection development boards.",
    "Concept and development": "From cultural research and material experiments to the finished collection direction.",
    "Denims & Hypertwills": "Commercial denim and hypertwill concepts developed for a US fashion brand, from silhouettes and washes to trims, detailing and product presentation.",
    "Modest wear": "Collection concepts developed for an affordable-luxury modest fashion label, informed by its audience, identity and seasonal trends.",
    "Streetwear": "Contemporary streetwear concepts developed around client brand direction, trend research and original garment artwork.",
    "Tommy Hilfiger": "Selected apparel CAD and technical development pages prepared for sample review.",
    "Denim Design": "Apparel CAD sheets for denim designs.",
    "Pants": "Product drawings and technical development for trouser styles.",
    "Cycling Jersey": "Technical drawings and apparel views for cycling jerseys.",
    "Legging and Vest": "Technical pack pages for legging and vest styles.",
    "Appliques": "Appliqué artwork, placement and garment views grouped by style so construction and scale remain easy to compare.",
    "Embroidery": "Flat lays, garment views and close details gathered into one embroidery gallery.",
    "Textile Repeat Patterns": "Full-view repeat patterns with the design name visible below each image.",
    "Placement Prints": "Print artwork and garment applications presented together by design.",
    "Skincare Brand": "A coordinated brand system across packaging, print, campaign and digital applications.",
    "Pure Xpressions campaign": "Campaign artwork for Pure Xpressions, presented at full view so the poster typography and image remain visible.",
    "other Technical CADs": "Additional technical drawings and product development work.",
    "Fiberglass Brand": "Brand communication developed for a fiberglass business.",
    "Denim Design": "Denim CAD sheets grouped by garment type.",
    "Jeans & Pants": "Lower-body garment CADs grouped by product so each set of drawings stays together.",
    "Tommy Hilfiger · Casualwear": "Tommy Hilfiger casualwear development, arranged by garment and drawing set.",
    "Tommy Hilfiger · Sportswear": "Tommy Hilfiger sportswear development, with leggings and swimwear kept in separate ordered sets.",
    "Legging & Vest Tech Pack": "The legging pack followed by the vest pack, with each set kept in page order.",
    "Cycling Jersey": "Cycling jersey design and technical drawing references."
  };

  const modestwearDescriptions = {
    "Black Velvet Gown": "A full-length velvet evening gown with a crystal-trimmed neckline and scattered embellishment.",
    "Boat neck dress with ribbon": "A flowing taupe maxi silhouette with a modest boat neckline and waist ribbon.",
    "Dusty Blue Maxi Dress": "A soft blue maxi dress with a defined waist and relaxed, full-length drape.",
    "Pant and Dress": "A coordinated light-grey draped dress and wide-leg trouser concept.",
    "Pleated Green Dress": "A lime-green wrap dress with a defined waist and flowing pleated skirt."
  };

  const apparelTitleCase = (value) => String(value || "Selected design").replace(/\b\w[\w’'-]*/g, (word) => word[0].toUpperCase() + word.slice(1).toLowerCase());
  const apparelStyleTitle = (group, style) => {
    const note = window.APPAREL_STYLE_NOTES?.[groupSlug(`${group} / ${style}`)];
    return note?.title || apparelTitleCase(style.split(" / ").at(-1));
  };
  const apparelViewCaptions = new Map([
    ["model-front", "On model · Front"],
    ["model-pair", "On model · Front and back"],
    ["model-back", "On model · Back"],
    ["model-side", "On model · Side"],
    ["product-front", "Product · Front"],
    ["product-pair", "Product · Front and back"],
    ["product-back", "Product · Back"],
    ["product-detail", "Design details"],
    ["cad", "Technical drawing"],
    ["swatch", "Fabric swatch"]
  ]);
  const apparelViewOrder = [...apparelViewCaptions.keys()];
  const apparelFilename = (image) => image.src.split("/").at(-1);
  const apparelView = (image) => window.APPAREL_VIEWS?.[apparelFilename(image)];
  const apparelImageCaption = (image) => image.apparelCaption || apparelViewCaptions.get(apparelView(image)) || image.label.split(" / ").at(-1);
  const apparelStyleKey = (image) => image.label.split(" / ").slice(1, -1).join(" / ");
  const apparelImageSrc = (image, size = "preview") => apparelView(image)
    ? `assets/optimized/apparel/${size}/${apparelFilename(image)}.webp`
    : optimizedImageSrc(image.src);
  const gownViews = [
    ["full", "Full Gown · Front and Back"],
    ["neckline", "Neckline"],
    ["fabric", "Fabric Detail"],
    ["cuff", "Sleeve and Cuff"]
  ];
  const apparelGalleryGroup = (image) => image.group === "Streetwear" && apparelStyleKey(image) === "Round Neck t shirt"
    ? "Modest wear"
    : image.group;
  let apparelStyles = new Map();
  const orderApparelGallery = (images) => {
    apparelStyles = new Map();
    images.flatMap((image) => {
      if (apparelStyleKey(image) !== "Black Velvet Gown" || apparelView(image) !== "product-detail") return [image];
      return gownViews.map(([view, apparelCaption]) => ({
        ...image,
        src: `assets/work/garment-design/black-velvet-gown-${view}.webp`,
        apparelCaption,
        viewerOnly: view !== "full"
      }));
    }).forEach((image) => {
      const key = `${image.group} / ${apparelStyleKey(image)}`;
      image.apparelStyle = key;
      if (!apparelStyles.has(key)) apparelStyles.set(key, []);
      apparelStyles.get(key).push(image);
    });
    const rank = (image) => {
      if (image.apparelCaption === gownViews[0][1]) return -1;
      const index = apparelViewOrder.indexOf(apparelView(image));
      return index < 0 ? apparelViewOrder.length : index;
    };
    const stylePriority = (key) => {
      const value = String(key).toLowerCase();
      if (value.includes("jacket with crochet")) return 0;
      if (value.includes("cuffed straight leg")) return 1;
      return 2;
    };
    const orderedStyles = [...apparelStyles.entries()]
      .sort(([a], [b]) => stylePriority(a) - stylePriority(b));
    const jeansIndex = orderedStyles.findIndex(([key]) => key === "Denims & Hypertwills / Cuffed Straight Leg Jeans");
    const jacketIndex = orderedStyles.findIndex(([key]) => key === "Denims & Hypertwills / Jacket / Embroidered Denim Jacket");
    if (jeansIndex >= 0 && jacketIndex >= 0) {
      [orderedStyles[jeansIndex], orderedStyles[jacketIndex]] = [orderedStyles[jacketIndex], orderedStyles[jeansIndex]];
    }
    return orderedStyles.flatMap(([, style]) => style.sort((a, b) => rank(a) - rank(b)));
  };
  const apparelStyleDescription = (group, style, note) => {
    if (group === "Modest wear") return modestwearDescriptions[style.split(" / ").at(-1)] || "A considered modestwear silhouette with a refined finish and full-length drape.";
    const details = note?.features;
    if (!details) return "Design views, material direction and garment details.";
    const clean = details.replace(/\s+/g, " ").trim();
    return clean.length > 150 ? `${clean.slice(0, 146).replace(/[\s,;:]+$/, "")}…` : clean;
  };

  const groupSlug = (value) => String(value || "work").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const technicalSourcePage = (image) => {
    const source = String(image.src || "").toLowerCase();
    const label = String(image.label || "").split("/").at(-1).trim();
    const filePage = source.match(/-(\d+)(?:-\d+)?\.(?:jpe?g|webp)$/i)?.[1];
    const labelPage = label.match(/\b(\d+)\s*(?:png)?\s*$/i)?.[1];
    return Number(labelPage || filePage || 0);
  };
  const technicalSectionOrder = [
    "Denim Design", "Jeans & Pants", "Cycling Jersey", "Tommy Hilfiger · Casualwear",
    "Tommy Hilfiger · Sportswear", "Legging & Vest Tech Pack"
  ];
  const denimProducts = new Map([
    [1, "Jumpsuits & Dungarees"], [10, "Jumpsuits & Dungarees"],
    [14, "Jumpsuits & Dungarees"], [16, "Jumpsuits & Dungarees"],
    [2, "Pants"], [4, "Pants"], [5, "Pants"], [6, "Pants"], [13, "Pants"], [15, "Pants"],
    [9, "Shirts & Tops"],
    [7, "Jackets"], [8, "Jackets"], [11, "Jackets"], [12, "Jackets"]
  ]);
  const revisedTechnicalArtwork = new Map([
    ["jeans-and-pants-mid-waist-capri-jeans-1.webp", "source-pdf-pages/revised/mid-waist-capri-technical-drawing.png"],
    ["jeans-and-pants-the-jordyn-capri-jean-1.webp", "source-pdf-pages/revised/capri-technical-drawing.png"],
    ["jeans-and-pants-crop-wide-leg.jpg", "revised/crop-wide-technical-drawing.png"],
    ["jeans-and-pants-new-zb-wide-leg--4-1.webp", "source-pdf-pages/revised/wide-leg-with-frayed-hem.png"]
  ]);
  const redundantTechnicalPages = new Set([
    "jeans-and-pants-mid-waist-capri-jeans-2.webp",
    "jeans-and-pants-new-zb-wide-leg--4-2.webp"
  ]);
  const normalizeTechnicalGallery = (images) => images.filter(({ src }) => !redundantTechnicalPages.has(src.split("/").at(-1))).map((image) => {
    const source = String(image.src || "").toLowerCase();
    const label = String(image.label || "").toLowerCase().replace(/\s+/g, " ");
    const originalGroup = String(image.group || "");
    let section = originalGroup;
    let product = "";
    if (originalGroup === "Tommy Hilfiger") {
      section = /casualwear/.test(source) ? "Tommy Hilfiger · Casualwear" : "Tommy Hilfiger · Sportswear";
      if (/corset/.test(source) || /corset/.test(label)) product = "Corset Top";
      else if (/t-shirt/.test(source) || /t shirt/.test(label)) product = "T-Shirt";
      else if (/legging/.test(source) || /legging/.test(label)) product = "Legging";
      else if (/swimwear/.test(source) || /swimwear/.test(label)) product = "Swimwear";
      else product = "Collection Overview";
    } else if (originalGroup === "Pants") {
      section = "Jeans & Pants";
      const clean = label.replace(/^pants\s*\/\s*/, "").replace(/^jeans and pants\s+/, "").replace(/\s+/g, " ").trim();
      if (/crop wide leg/.test(clean)) product = "Crop Wide";
      else if (/mid waist capri/.test(clean)) product = "Mid-Waist Capri Jean";
      else if (/new zb shorts/.test(clean)) product = "Shorts";
      else if (/new zb wide leg/.test(clean)) product = "Wide Leg with Frayed Hem";
      else if (/red kick flare/.test(clean)) product = "High-Rise Belted Kick Flare";
      else if (/jordyn capri/.test(clean)) product = "Mid-Waist Capri Jean";
      else product = apparelTitleCase(clean) || "Pants CAD";
    } else if (originalGroup === "Legging and Vest") {
      section = "Legging & Vest Tech Pack";
      product = source.includes("techpack-vest-") ? "Vest" : "Legging";
    } else if (originalGroup === "Denim Design") {
      section = "Denim Design";
      product = denimProducts.get(technicalSourcePage(image)) || "Denim Development Sheets";
    } else if (originalGroup === "Cycling Jersey") {
      section = "Cycling Jersey";
      product = "Jersey Design";
    }
    const replacement = revisedTechnicalArtwork.get(source.split("/").at(-1));
    const src = replacement ? "assets/work/technical-development/" + replacement : image.src;
    const technicalView = /jordyn capri/.test(label) ? "Capri Jean" : product;
    return { ...image, src, sourceGroup: originalGroup, group: section, technicalProduct: product, technicalView };
  }).sort((a, b) => {
    const sectionDelta = technicalSectionOrder.indexOf(a.group) - technicalSectionOrder.indexOf(b.group);
    if (sectionDelta) return sectionDelta;
    const productOrder = {
      "Tommy Hilfiger · Casualwear": ["Collection Overview", "Corset Top", "T-Shirt"],
      "Tommy Hilfiger · Sportswear": ["Collection Overview", "Legging", "Swimwear"],
      "Legging & Vest Tech Pack": ["Legging", "Vest"],
      "Jeans & Pants": ["Shorts", "Mid-Waist Capri Jean", "Crop Wide", "Wide Leg with Frayed Hem", "High-Rise Belted Kick Flare"],
      "Denim Design": ["Jumpsuits & Dungarees", "Pants", "Shirts & Tops", "Jackets"]
    }[a.group] || [];
    const productDelta = productOrder.indexOf(a.technicalProduct) - productOrder.indexOf(b.technicalProduct);
    if (productDelta) return productDelta;
    if (a.technicalProduct === "Mid-Waist Capri Jean" && a.technicalView !== b.technicalView) {
      return Number(a.technicalView === "Capri Jean") - Number(b.technicalView === "Capri Jean");
    }
    if (a.group === "Denim Design" && a.technicalProduct === "Pants") {
      const pantsOrder = [2, 4, 6, 5, 13, 15];
      return pantsOrder.indexOf(technicalSourcePage(a)) - pantsOrder.indexOf(technicalSourcePage(b));
    }
    return technicalSourcePage(a) - technicalSourcePage(b) || String(a.src).localeCompare(String(b.src), undefined, { numeric: true, sensitivity: "base" });
  });
  const technicalProductName = (image) => image.technicalProduct || (String(image.label || "").split("/").at(-1).trim() || "Apparel CAD Sheet");
  const technicalImageCaption = (image) => {
    if (image.technicalProduct === "Collection Overview") return /artboard/i.test(image.label) ? "Development Board" : "Collection Overview";
    if (image.group === "Denim Design" ||
        (image.group === "Jeans & Pants" && ["Shorts", "Mid-Waist Capri Jean", "Crop Wide"].includes(image.technicalProduct))) return "Technical Drawing";
    if (image.technicalProduct === "Jersey Design") return /technical drawing/i.test(image.label) ? "Technical Drawing" : "Design View";
    if (image.src.includes("source-pdf-pages/")) return "Specification Sheet";
    if (/artboard/i.test(image.label)) return "Development Board";
    return "Development Sheet";
  };
  const technicalImageDetails = (image) => {
    const group = image.group;
    const product = image.technicalView || technicalProductName(image);
    const focus = image.technicalFocus || technicalImageCaption(image);
    const copy = {
      "Denim Design": "Denim CAD technical drawing. Use Zoom to read the garment drawings, construction notes and callouts in the original artwork.",
      "Jeans & Pants": `${product} ${focus === "Technical Drawing" ? "technical drawing" : "development sheet"}. Review the proportions, technical flats and specification notes at full size.`,
      "Tommy Hilfiger · Casualwear": `${product} from the Tommy Hilfiger casualwear development set. The full sheet keeps its original drawings and callouts readable.`,
      "Tommy Hilfiger · Sportswear": `${product} from the Tommy Hilfiger sportswear development set. Open the full sheet to inspect its technical drawings and notes.`,
      "Legging & Vest Tech Pack": `${product} technical-pack page. The original sheet contains the garment views and development annotations.`,
      "Cycling Jersey": `${product} reference from the cycling jersey development set. Open the full image to inspect its drawing and details.`
    };
    const brand = group.startsWith("Tommy Hilfiger") ? "Tommy Hilfiger" : group;
    const measurements = product === "High-Rise Belted Kick Flare"
      ? [["FR", "11.5"], ["Leg Open", "16"], ["Inseam", "24.5"]]
      : [];
    return { title: product, description: copy[group] || "Technical apparel development drawing and notes.",
      facts: [["Project", brand], ["Garment", product], ["View", focus]], measurements };
  };

  featured.innerHTML = data.projects.map((p, index) => `<button class="work-card work-card--reference-cover" type="button" data-project="${esc(p.id)}" data-reveal style="--reveal-index:${index}" aria-label="Explore ${esc(p.title)}"><span class="work-card-visual"><img src="${esc(optimizedImageSrc(p.cover))}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></span><span class="work-card-meta"><span>${esc(p.category)}</span></span><h3>${esc(p.title)}</h3><p>${esc(p.cardSummary || p.summary)}</p></button>`).join("");

  const practiceOrder = ["garment-design", "technical-development", "textile-surface", "visual-communication"];
  professional.innerHTML = [...data.professional].sort((a, b) => practiceOrder.indexOf(a.id) - practiceOrder.indexOf(b.id)).map((p, index) => {
    const bucket = media.find((entry) => entry.id === p.id) || media.find((entry) => Array.isArray(entry.items) && entry.items[0]?.src.includes(`/work/${p.id}/`));
    const first = bucket?.items?.[0];
    const practiceCovers = {
      "garment-design": { src: "assets/images/practice-covers/commercial-apparel.jpg", alt: "Commercial apparel design studio with garment concepts, fabric swatches and apparel development." },
      "visual-communication": { src: "assets/images/practice-covers/graphic-visual-communication.jpg", alt: "Graphic and visual communication studio with branding, typography and digital design work." },
      "technical-development": { src: "assets/images/practice-covers/apparel-cad.jpg", alt: "Apparel CAD workspace with technical garment drawings, denim samples and development sheets." },
      "textile-surface": { src: "assets/images/practice-covers/surface-design.jpg", alt: "Textile and surface design studio with embroidery, print, fabric and repeat-pattern research." }
    };
    const selectedCover = practiceCovers[p.id];
    const cover = selectedCover?.src || p.cover || first?.src || "assets/ashira-mark.svg";
    const coverAlt = selectedCover?.alt || p.coverAlt;
    const visual = `<span class="practice-visual"><img src="${esc(optimizedImageSrc(cover))}" alt="${esc(coverAlt)}" loading="lazy" decoding="async"></span>`;
    return `<button class="practice-card ${p.id === "visual-communication" ? "practice-card--visual-communication" : ""} ${p.id === "technical-development" ? "practice-card--technical-development" : ""}" type="button" data-professional="${esc(p.id)}" data-reveal style="--reveal-index:${index}">${visual}<h3>${esc(p.title)}</h3><p>${esc(p.cardDescription || p.description)}</p></button>`;
  }).join("");

  const archiveReports = data.reports;
  const researchReportCard = (report, index) => `<article class="research-item" data-reveal data-research-index="${index}" data-research-title="${esc(report.title)}" data-research-category="${esc(report.category)}" data-research-subtitle="${esc(report.subtitle)}" style="--reveal-index:${index % 2}"><a class="research-cover" href="${esc(report.pdf)}" target="_blank" rel="noopener" aria-label="View ${esc(report.title)}"><img src="${esc(optimizedImageSrc(report.cover))}" alt="Cover of ${esc(report.title)}" loading="lazy" decoding="async"></a><div class="research-copy"><span class="research-type">${esc(report.type)}</span><h3>${esc(report.title)}</h3><span class="research-subtitle">${esc(report.subtitle)}</span><p>${esc(report.description)}</p><div class="research-actions"><a href="${esc(report.pdf)}" target="_blank" rel="noopener">View report <span aria-hidden="true">↗</span></a><a href="${esc(report.pdf)}" download>Download PDF <span aria-hidden="true">↓</span></a></div></div></article>`;
  research.innerHTML = archiveReports.map((report, index) => researchReportCard(report, index)).join("");
  researchTotal.textContent = String(archiveReports.length).padStart(2, "0");
  const researchItems = [...research.querySelectorAll(".research-item")];
  let activeResearch = null;
  let researchFrame = 0;
  const updateResearchFocus = () => {
    researchFrame = 0;
    const section = $("#research");
    const sectionBounds = section.getBoundingClientRect();
    const center = window.innerHeight / 2;
    if (sectionBounds.top > center || sectionBounds.bottom < center) return;
    let closestItem = null;
    let closestDistance = Infinity;
    const visibleItems = researchItems.filter((item) => !item.hidden);
    visibleItems.forEach((item) => {
      const imageBounds = $(".research-cover", item).getBoundingClientRect();
      const distance = Math.abs((imageBounds.top + imageBounds.bottom) / 2 - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestItem = item;
      }
    });
    if (!closestItem || closestItem === activeResearch) return;
    activeResearch = closestItem;
    researchCurrentTitle.classList.remove("is-changing");
    researchCurrentCategory.textContent = closestItem.dataset.researchCategory;
    researchCurrentTitle.textContent = closestItem.dataset.researchTitle;
    researchCurrentSubtitle.textContent = closestItem.dataset.researchSubtitle;
    researchCurrentNumber.textContent = String(visibleItems.indexOf(closestItem) + 1).padStart(2, "0");
    researchItems.forEach((item) => item.classList.toggle("is-active", item === activeResearch));
    void researchCurrentTitle.offsetWidth;
    researchCurrentTitle.classList.add("is-changing");
  };
  const scheduleResearchFocus = () => {
    if (activePageView === "research" && !researchFrame) researchFrame = requestAnimationFrame(updateResearchFocus);
  };
  window.addEventListener("scroll", scheduleResearchFocus, { passive: true });
  window.addEventListener("resize", scheduleResearchFocus, { passive: true });
  window.initPortfolioReveals?.();

  function openProject(project, trigger, fromHistory = false) {
    lastTrigger = trigger;
    const professionalItem = data.professional.find((p) => p.id === project);
    const item = professionalItem ? { ...professionalItem, images: media.find((m) => m.id === project)?.items || media.find((m) => m.items?.[0]?.src.includes(`/work/${project}/`))?.items || [] } : data.projects.find((p) => p.id === project);
    if (!item) return;
    const artworkSections = item.artworkSections;
    gallery = artworkSections
      ? artworkSections.flatMap(({ title: group, cards }) => cards.flatMap(({ title, images }) =>
        images.map(({ src, view }) => ({ src, group, title, label: `${title} – ${view}` }))
      ))
      : (item.images || []).map((image, index) => ({ ...image, index }));
    if (project === "garment-design") gallery = orderApparelGallery(gallery);
    if (project === "technical-development") {
      gallery = normalizeTechnicalGallery(gallery);
    }
    if (project === "fragaligence") gallery.unshift({ src: "assets/images/fragaligence/development-board-preview.webp", label: "Fragaligence visual development reference", group: "Complete layout" });
    if (project === "textile-surface") {
      const products = new Map();
      gallery.forEach((image) => {
        const key = image.label.split(" / ").slice(0, -1).join(" / ");
        if (!products.has(key)) products.set(key, []);
        products.get(key).push(image);
      });
      gallery = [...products.values()].flatMap((images) =>
        images.sort((a, b) => Number(textileModelView(a)) - Number(textileModelView(b)))
      );
    }
    gallery.forEach((image, index) => {
      image.index = index;
      if (project === "technical-development") {
        image.technicalFocus = technicalImageCaption(image);
        image.displayLabel = `${image.technicalView || technicalProductName(image)} · ${image.technicalFocus}`;
      }
    });
    const renderProjectLink = (link) => `<a class="text-action" href="${esc(link.href)}" ${link.external ? 'target="_blank" rel="noopener"' : ""} ${link.download ? "download" : ""}>${esc(link.label)} <span aria-hidden="true">${link.download ? "↓" : "↗"}</span></a>`;
    const projectLinksList = item.links || [];
    const linkHtml = projectLinksList.map(renderProjectLink).join("");
    const projectInfo = project === "fragaligence" ? `<section class="project-info-card project-info-card--fraga" aria-label="Project information"><h3>Project information</h3><dl><div><dt>Discipline</dt><dd>Fashion Design</dd></div><div><dt>Designer</dt><dd>Ashira Fernando</dd></div><div><dt>Tools</dt><dd>Adobe Illustrator / Photoshop / InDesign</dd></div><div class="project-info-skills"><dt>Skills</dt><dd><ul><li>Commercial Awareness and Working with Industry</li><li>Communication</li><li>Creative Problem Solving and Agility</li><li>Curiosity and Risk Taking</li><li>Drive and Motivation</li><li>Emotional Intelligence</li></ul></dd></div></dl></section>` : "";
    const researchNote = project === "fragaligence" ? `<aside class="project-research-note project-research-note--compact"><div><span class="section-kicker">FRAGALIGENCE / THE RESEARCH</span><h3 data-no-letter-motion><span>The science behind</span><span>my designs</span></h3></div><p class="project-research-summary">A collection shaped by Kintsugi and fashion psychology, exploring how emotional imperfection can become expressive design.</p><details class="project-research-details"><summary>Read the full research</summary><p>Fragaligence explores the beauty found within emotional imperfection, drawing from the philosophy of Kintsugi, where brokenness is not concealed, but transformed into something meaningful. This concept is supported by my dissertation, <em>The Nodes of Emotion and Fashion: Psychological Influences of Clothing Choices</em>, which investigates the psychological relationship between what we wear and how we feel. Through research into enclothed cognition, colour, fit, style, self-perception and emotional states, the study examines clothing as both an expression of the self and an influence on our psychological experience. Together, the research and collection investigate a central idea: clothing is not simply worn on the body, it becomes part of how we experience, communicate and perceive ourselves.</p></details><div class="science-actions"><a class="text-action" href="assets/reports/nodes-of-emotion.pdf" target="_blank" rel="noopener">View report <span aria-hidden="true">↗</span></a><a class="text-action" href="assets/reports/nodes-of-emotion.pdf" download>Download PDF <span aria-hidden="true">↓</span></a></div></aside>` : "";
    const projectFooter = `<footer class="project-footer"><a href="#contact" data-close-project-contact>Contact Ashira <span aria-hidden="true">↗</span></a></footer>`;
    const lookbook = project === "fragaligence" && item.links?.find(link => link.external);
    const preview = lookbook ? `
      <section class="fraga-lookbook" aria-label="Fragaligence Lookbook">
        <a class="fraga-lookbook-preview" href="${esc(lookbook.href)}" target="_blank" rel="noopener" aria-label="Open the Fragaligence Interactive Lookbook">
          <img src="${esc(optimizedImageSrc(item.cover))}" alt="" loading="lazy" decoding="async">
          <span class="fraga-lookbook-copy">
            <span class="fraga-lookbook-kicker">Fragaligence</span>
            <span class="fraga-lookbook-title">Interactive Lookbook</span>
          </span>
          <span class="fraga-lookbook-cta">Open Lookbook <span aria-hidden="true">↗</span></span>
        </a>
        <div class="fraga-lookbook-actions">${projectLinksList.filter(link => link.download).map(renderProjectLink).join("")}</div>
      </section>` : "";
    const projectLinks = !lookbook && !artworkSections && linkHtml ? `<div class="dialog-links">${linkHtml}</div>` : "";
    const artworkDownload = artworkSections && linkHtml ? `<div class="dialog-links graphic-download">${linkHtml}</div>` : "";
    projectContent.innerHTML = `<header class="dialog-project-head${project === "fragaligence" ? " dialog-project-head--fraga" : ""}"><div><span class="section-kicker">${esc(item.category)}</span><h2 id="dialogTitle"${project === "technical-development" ? ' class="technical-project-title" data-no-letter-motion' : ""}>${project === "technical-development" ? "Apparel CAD &amp; <span>Technical Development</span>" : esc(item.title)}</h2></div><p>${esc(item.summary || item.description)}</p>${researchNote}</header>${projectLinks}${projectInfo}${preview}<div class="project-gallery project-gallery--${esc(project)}"></div>${artworkDownload}${projectFooter}`;
    const grid = $(".project-gallery", projectContent);
    const storyStages = [
      ["Inspiration", "Kintsugi, imperfect emotions and the starting point of the collection."],
      ["Concept", "Emotional research translated into an expressive visual direction."],
      ["Study on emotions", "Vulnerability, anxiety, insecurity, resilience, healing and acceptance."],
      ["Design development", "Research, material experiments and ideas brought into form."],
      ["Silhouettes", "Six looks developed from the emotional themes of Fragaligence."],
      ["Process & making", "Toiles, textiles, garment details and the finished collection."]
    ];
    function renderGallery() {
      if (project === "fragaligence") {
        const tile = (image, className = "", loading = "lazy") => {
          const label = image.label || "Fragaligence artwork";
          const caption = className.includes("fraga-shoot-tile") || className.includes("fraga-board-tile") ? "" : `<span class="gallery-caption">${esc(label)}</span>`;
          const tileSrc = image.src;
          return `<button type="button" class="gallery-tile fraga-image-tile ${className}" ${className === "fraga-board-tile" ? "" : "data-reveal"} style="--reveal-index:${image.index % 10}" data-image-index="${image.index}" aria-label="Open ${esc(label)} in image viewer"><span class="gallery-image"><img src="${esc(optimizedImageSrc(tileSrc))}" alt="${esc(label)}" loading="${className === "fraga-board-tile" ? "eager" : loading}" decoding="async"></span>${caption}</button>`;
        };
        const board = gallery.find((image) => image.group === "Complete layout");
        const portfolioPages = gallery.filter((image) => image.group === "Portfolio pages");
        const sketchPages = gallery.filter((image) => image.group === "Sketchbook");
        const sketchPanel = `<section class="fraga-sketch-panel" aria-labelledby="fragaSketchTitle"><div class="fraga-sketch-window"><header class="fraga-sketch-heading"><div><span class="fraga-index">COLLECTION DEVELOPMENT / THUMBNAILS</span><h3 id="fragaSketchTitle" data-no-letter-motion>Thumbnail Sketches</h3></div><span class="fraga-sketch-count" data-fraga-sketch-count aria-live="polite">01 / ${String(sketchPages.length).padStart(2, "0")} - Thumbnail Sketches</span></header><div class="fraga-sketch-carousel"><button class="fraga-sketch-arrow fraga-sketch-arrow--previous" type="button" aria-label="Previous thumbnail sketch" aria-controls="fragaSketchTrack" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><div class="fraga-sketch-grid" id="fragaSketchTrack" role="region" aria-label="Thumbnail Sketches pages" tabindex="0">${sketchPages.map((image) => tile(image, "fraga-sketch-tile")).join("")}</div><button class="fraga-sketch-arrow fraga-sketch-arrow--next" type="button" aria-label="Next thumbnail sketch" aria-controls="fragaSketchTrack"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button></div><div class="fraga-sketch-progress" role="progressbar" aria-label="Thumbnail Sketches progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span data-fraga-sketch-progress></span></div></div></section>`;
        const stageNav = storyStages.map(([title], index) => `<button type="button" data-fraga-stage-index="${index}" aria-pressed="${index === 0}"><span>${String(index + 1).padStart(2, "0")}</span>${esc(title)}</button>`).join("");
        const stageMarkers = storyStages.map((_, index) => `<span class="fraga-scroll-marker" data-fraga-marker="${index}" style="--marker-position:${[2, 21, 44, 68, 87, 97][index]}%" aria-hidden="true"></span>`).join("");
        const shootGroups = [...new Set(gallery.filter((image) => image.group?.startsWith("Lookbook / ")).map((image) => image.group))];
        const shootPanels = shootGroups.map((group, index) => {
          const photos = gallery.filter((image) => image.group === group);
          const label = group.replace("Lookbook / ", "");
          return `<article class="fraga-shoot-card" data-reveal><div class="fraga-shoot-image">${tile(photos[0], "fraga-shoot-tile")}</div><div class="fraga-shoot-copy"><span class="fraga-index">${String(index + 1).padStart(2, "0")} / 06</span><h4>${esc(label)}</h4><p>${photos.length} final look images</p><button type="button" class="fraga-open-sequence" data-image-index="${photos[0].index}">View this photoshoot <span aria-hidden="true">↗</span></button></div></article>`;
        }).join("");
        grid.innerHTML = `
          <section class="fraga-layout-section">
            <header class="fraga-section-heading fraga-journey-heading"><div class="fraga-journey-heading-copy"><span class="fraga-index">01 / THE CREATIVE JOURNEY</span><p><strong>What if broken is beautiful?</strong></p></div></header>
            <div class="fraga-editorial-layout">
              <div class="fraga-editorial-art">${tile(board, "fraga-board-tile")}${stageMarkers}</div>
              <aside class="fraga-content-switch" aria-live="polite" aria-atomic="true">
                <span class="fraga-index">A COLLECTION IN SIX CHAPTERS</span>
                <span class="fraga-switch-number" data-fraga-switch-number>01 / 06</span>
                <h4 data-fraga-switch-title>Inspiration</h4>
                <p data-fraga-switch-copy>Kintsugi, imperfect emotions and the starting point of the collection.</p>
                <div class="fraga-switch-progress" aria-hidden="true"><span data-fraga-switch-progress></span></div>
                <nav class="fraga-switch-nav" aria-label="Fragaligence chapters">${stageNav}</nav>
              </aside>
            </div>
          </section>
          ${sketchPanel}
          <details class="fraga-pages-archive">
            <summary><span><small>COLLECTION DEVELOPMENT</small><strong>Open the individual portfolio boards</strong></span><span class="fraga-archive-count">${portfolioPages.length} boards&nbsp; +</span></summary>
            <div class="fraga-page-grid">${portfolioPages.map((image) => tile(image, "fraga-page-tile")).join("")}</div>
          </details>
          <section class="fraga-shoot-section" aria-labelledby="fragaShootTitle">
            <header class="fraga-section-heading"><span>03 / FINAL LOOKS</span><div><h3 id="fragaShootTitle">Styled photoshoot</h3><p>Six emotional chapters, shown through the finished garments and collection styling.</p></div></header>
            <div class="fraga-shoot-grid">${shootPanels}</div>
          </section>`;
        return;
      }
      const visibleImages = gallery.filter((image) => !image.viewerOnly);
      const galleryGroup = (image) => {
        const group = (project === "garment-design" ? apparelGalleryGroup(image) : image.group) || "Selected work";
        return project === "textile-surface" && group === "Surface Prints" ? "Placement Prints" : group;
      };
      const groups = [...new Set(visibleImages.map(galleryGroup))];
      const textile = project === "textile-surface";
      const graphics = Boolean(artworkSections);
      const topicNav = graphics ? `<nav class="graphic-topic-nav" aria-label="Design topics">${groups.map(group =>
        `<button type="button" class="text-action" data-graphic-topic="${groupSlug(group)}">${esc(group)}</button>`
      ).join("")}</nav>` : "";
      grid.innerHTML = topicNav + groups.map((group) => {
        const items = visibleImages.filter((image) => galleryGroup(image) === group);
        const slug = groupSlug(group);
        const styleSections = ["garment-design", "textile-surface"].includes(project) && ["Denims & Hypertwills", "Modest wear", "Streetwear", "Appliques", "Embroidery", "Textile Repeat Patterns", "Placement Prints"].includes(group);
        const styleKey = (image) => {
          if (project === "garment-design") return apparelStyleKey(image);
          const parts = String(image.label || "").split(" / ").map((part) => part.trim()).filter(Boolean);
          if (parts[0] === group) parts.shift();
          if (project === "textile-surface" && group === "Appliques") {
            const path = parts.join(" / ").toLowerCase();
            if (path.includes("jacket applique")) return "Jacket appliqué styles";
            if (path.includes("wide leg")) return "Wide-leg heart appliqué";
            if (path.includes("rinse wash")) return "Rinse-wash bootcut appliqués";
            return "Dark and medium-wash heart appliqués";
          }
          if (parts.length < 2) return parts[0] || "Selected style";
          return parts.length > 2 ? parts.slice(0, -1).join(" / ") : parts[0];
        };
        const masonryRotations = [0];
        const renderTile = (image, localIndex = 0) => {
          const label = image.label || image.src.split("/").pop().replace(/\.[^.]+$/, "");
          const caption = project === "garment-design" ? apparelImageCaption(image) : project === "technical-development"
            ? image.technicalView || technicalProductName(image)
            : (project === "textile-surface" ? image.displayLabel || label : (["garment-design", "visual-communication"].includes(project) ? label.replace(`${group} / `, "") : label));
          const neuroSketch = project === "neuromagination" && image.src.endsWith("/08-sketches.jpg");
          const neuroShoot = project === "neuromagination" && group === "Fashion shoot";
          const modifiers = [];
          if (project === "geometry" && image.index === 0) modifiers.push("gallery-tile--lead");
          if (project === "geometry" && image.index === gallery.length - 1) modifiers.push("gallery-tile--final");
          if (project === "neuromagination" && image.index < 13) modifiers.push("gallery-tile--development");
          if (project === "neuromagination" && image.index >= 13) modifiers.push("gallery-tile--look");
          if (project === "neuromagination" && image.index === 8) modifiers.push("gallery-tile--lineup");
          if (neuroSketch) modifiers.push("gallery-tile--thumbnail-sketches");
          if (project === "fragaligence" && group === "Portfolio pages") modifiers.push("gallery-tile--portfolio-page");
          if (project === "technical-development" && image.src.includes("source-pdf-pages/")) modifiers.push("gallery-tile--source-pdf");
          const apparel = project === "garment-design";
          if (apparel) modifiers.push("apparel-product-tile");
          const preserveFabricBackground = textile && (image.src.includes("embroidery-see-you-soon-on-fabric.jpg") || group === "Textile Repeat Patterns");
          const textileMask = textile ? textileMaskFor(image) : "";
          const directCutout = textile ? textileDirectCutouts.get(image.src) : "";
          const neutralBackdrop = (textile && !preserveFabricBackground && !textileMask && !directCutout) || (graphics && group === "General Technical Drawings");
          const apparelGalleryCutout = apparel && /black-velvet-gown|pant-and-dress/.test(image.src);
          const artworkMask = project === "technical-development" && /capri-technical-drawing|red-kick-flare/.test(image.src)
            ? image.src.includes("capri-technical-drawing") ? "capri-artifact-mask" : "kick-flare-title-mask"
            : "";
          const imageClass = [
            neutralBackdrop || apparelGalleryCutout ? "neutral-backdrop-candidate" : "",
            apparelGalleryCutout ? "apparel-gallery-cutout" : "",
            artworkMask,
            textileMask ? "textile-masked" : ""
          ].filter(Boolean).join(" ");
          const imageAttribute = imageClass ? ` class="${imageClass}"` : "";
          const loading = image.index < (project === "geometry" || project === "neuromagination" ? 3 : 2) ? "eager" : "lazy";
          const inlineStyle = project === "technical-development"
            ? `--reveal-index:${localIndex % 18};--masonry-rotate:${masonryRotations[localIndex % masonryRotations.length]}deg`
            : `--reveal-index:${image.index % 12}`;
          const aspectAttribute = image.aspectRatio ? ` data-aspect-ratio="${Number(image.aspectRatio)}"` : "";
          const source = apparel ? apparelImageSrc(image) : directCutout || optimizedImageSrc(image.src);
          const imageLabel = apparel ? `${apparelStyleTitle(image.group, apparelStyleKey(image))} · ${caption}` : project === "textile-surface" ? caption : label;
          const maskStyle = textileMask ? ' style="--textile-mask:url(' + esc(textileMask) + ')"' : "";
          const photo = `<img${imageAttribute} src="${esc(source)}" alt="${esc(project === "technical-development" ? caption : imageLabel)}"${aspectAttribute}${maskStyle} loading="${loading}" decoding="async" draggable="false"${image.index === 0 ? ' fetchpriority="high"' : ""}>`;
          const art = image.src === campaignArtwork
            ? `<picture><source media="${campaignMedia}" srcset="${optimizedImageSrc(campaignLandscape)}">${photo}</picture>`
            : photo;
          const tileLabel = project === "technical-development" ? caption : imageLabel;
          const reveal = apparel ? "" : ` data-reveal style="${inlineStyle}"`;
          const tile = `<button type="button" class="gallery-tile ${modifiers.join(" ")}"${reveal} data-image-index="${image.index}" aria-haspopup="dialog" aria-label="View ${esc(tileLabel)}"><span class="gallery-image">${art}</span>${caption && !graphics && !neuroShoot ? `<span class="gallery-caption">${esc(caption)}</span>` : ""}</button>`;
          return tile;
        };
        if (graphics) {
          const section = artworkSections.find(section => section.title === group);
          const cards = section.cards.map(({ title }) => {
            const [main, ...related] = items.filter(image => image.title === title);
            const views = related.length
              ? `<div class="graphic-card-artwork graphic-card-artwork--paired">${renderTile(main)}<div class="graphic-card-related">${related.map(renderTile).join("")}</div></div>`
              : `<div class="graphic-card-artwork">${renderTile(main)}</div>`;
            return `<article class="graphic-stack-card"><header class="graphic-stack-caption"><h4>${esc(title)}</h4></header>${views}</article>`;
          }).join("");
          return `<section class="gallery-section graphic-topic gallery-section--${slug}" data-topic="${slug}"><header class="gallery-section-head"><h3>${esc(group)}</h3><p>${esc(section.description)}</p></header><div class="graphic-card-stack">${cards}</div></section>`;
        }
        const styles = [...new Set(items.map(styleKey))];
        if (project === "textile-surface" && group === "Appliques") {
          const order = ["Jacket appliqué styles", "Wide-leg heart appliqué", "Rinse-wash bootcut appliqués", "Dark and medium-wash heart appliqués"];
          styles.sort((a, b) => order.indexOf(a) - order.indexOf(b));
        }
        if (project === "technical-development") {
          const products = [...new Set(items.map((image) => image.technicalProduct || technicalProductName(image)))];
          const productBlocks = products.map((product) => {
            const productItems = items.filter((image) => (image.technicalProduct || technicalProductName(image)) === product);
            const singleRow = group.startsWith("Tommy Hilfiger") && productItems.length > 3;
            return `<section class="technical-product-set" data-reveal><header class="technical-product-heading"><h4>${esc(product)}</h4></header><div class="gallery-section-grid technical-sheet-grid${singleRow ? " technical-sheet-grid--single-row" : ""}">${productItems.map(renderTile).join("")}</div></section>`;
          }).join("");
          const description = groupDescriptions[group];
          return `<section class="gallery-section gallery-section--${slug}"><header class="gallery-section-head" data-reveal><span>${String(groups.indexOf(group) + 1).padStart(2, "0")} / ${String(groups.length).padStart(2, "0")}</span><div><h3>${esc(group)}</h3>${description ? `<p>${esc(description)}</p>` : ""}</div></header><div class="technical-product-list">${productBlocks}</div></section>`;
        }
        const tiles = styleSections
          ? styles.map((style) => {
              const styleItems = items.filter((image) => styleKey(image) === style);
              const sourceGroup = styleItems[0].group || group;
              const note = project === "garment-design" ? window.APPAREL_STYLE_NOTES?.[groupSlug(`${sourceGroup} / ${style}`)] : null;
              const title = project === "garment-design" ? apparelStyleTitle(sourceGroup, style) : note?.title || style;
              const styleDescription = project === "garment-design" ? apparelStyleDescription(sourceGroup, style, note) : note?.features;
              const category = sourceGroup !== group ? `<p class="gallery-style-category">${esc(sourceGroup)}</p>` : "";
              return `<section class="gallery-style" data-style="${esc(groupSlug(style))}">${category}<h4>${esc(title)}</h4>${styleDescription ? `<p class="apparel-style-note">${esc(styleDescription)}</p>` : ""}<div class="gallery-style-grid">${styleItems.map(renderTile).join("")}</div></section>`;
            }).join("")
          : items.map(renderTile).join("");
        const description = groupDescriptions[group];
        const heading = group === "Fashion shoot" ? "Fashion Shoot" : group === "Concept and development" ? "Concept and Development" : group;
        return `<section class="gallery-section gallery-section--${slug}"><header class="gallery-section-head" data-reveal><span>${String(groups.indexOf(group) + 1).padStart(2, "0")} / ${String(groups.length).padStart(2, "0")}</span><div><h3>${esc(heading)}</h3>${description ? `<p>${esc(description)}</p>` : ""}</div></header>${textile ? '<div class="textile-rail-window">' : ""}<div class="gallery-section-grid ${styleSections ? "gallery-section-grid--styles" : ""}${textile ? " textile-rail" : ""}">${tiles}</div>${textile ? "</div>" : ""}</section>`;
      }).join("");
    }
    function initFragaContentSwitch() {
      stopFragaContentSwitch();
      stopFragaContentSwitch = () => {};
      if (project !== "fragaligence") return;
      const markers = [...grid.querySelectorAll("[data-fraga-marker]")];
      const navButtons = [...grid.querySelectorAll("[data-fraga-stage-index]")];
      const title = $(`[data-fraga-switch-title]`, grid);
      const copy = $(`[data-fraga-switch-copy]`, grid);
      const number = $(`[data-fraga-switch-number]`, grid);
      const progress = $(`[data-fraga-switch-progress]`, grid);
      const switchCard = $(".fraga-content-switch", grid);
      if (!markers.length || !switchCard) return;
      let activeIndex = -1;
      let chapterLine = innerHeight / 2;
      const activate = (index) => {
        if (index === activeIndex) return;
        activeIndex = index;
        const [nextTitle, nextCopy] = storyStages[index];
        title.textContent = nextTitle;
        copy.textContent = nextCopy;
        number.textContent = `${String(index + 1).padStart(2, "0")} / ${String(storyStages.length).padStart(2, "0")}`;
        progress.style.width = `${((index + 1) / storyStages.length) * 100}%`;
        navButtons.forEach((button, buttonIndex) => button.setAttribute("aria-pressed", String(buttonIndex === index)));
        switchCard.classList.remove("is-updating");
        requestAnimationFrame(() => switchCard.classList.add("is-updating"));
      };
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
      const mobileLayout = matchMedia("(max-width: 760px)");
      const updateObserver = () => {
        fragaStageObserver?.disconnect();
        const viewportHeight = Math.max(1, projectDialog.clientHeight || innerHeight);
        if (mobileLayout.matches) {
          const panelHeight = switchCard.getBoundingClientRect().height;
          const stickyTop = Number.parseFloat(getComputedStyle(switchCard).top) || 64;
          const panelBottom = Math.min(viewportHeight - 52, stickyTop + panelHeight);
          chapterLine = Math.round(Math.min(viewportHeight - 28, Math.max(panelBottom + 16, panelBottom + (viewportHeight - panelBottom) * 0.52)));
        } else {
          chapterLine = Math.round(viewportHeight * 0.5);
        }
        const band = Math.min(20, Math.max(4, Math.round(viewportHeight * 0.018)));
        const topInset = Math.max(0, chapterLine - band);
        const bottomInset = Math.max(0, viewportHeight - chapterLine - band);
        fragaStageObserver = new IntersectionObserver((entries) => {
          const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - chapterLine) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - chapterLine))[0];
          if (current) activate(Number(current.target.dataset.fragaMarker));
        }, { root: projectDialog, rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`, threshold: 0 });
        markers.forEach((marker) => fragaStageObserver.observe(marker));
      };
      const onLayoutChange = () => requestAnimationFrame(updateObserver);
      navButtons.forEach((button) => button.addEventListener("click", () => {
        const marker = markers[Number(button.dataset.fragaStageIndex)];
        if (!marker) return;
        const destination = projectDialog.scrollTop + marker.getBoundingClientRect().top - chapterLine;
        projectDialog.scrollTo({ top: destination, behavior: reducedMotion.matches ? "auto" : "smooth" });
      }));
      mobileLayout.addEventListener("change", onLayoutChange);
      window.addEventListener("resize", onLayoutChange, { passive: true });
      updateObserver();
      stopFragaContentSwitch = () => {
        fragaStageObserver?.disconnect();
        mobileLayout.removeEventListener("change", onLayoutChange);
        window.removeEventListener("resize", onLayoutChange);
      };
    }
    function initFragaSketchMotion() {
      stopFragaSketchMotion();
      stopFragaSketchMotion = () => {};
      if (project !== "fragaligence") return;
      const panel = grid.querySelector(".fraga-sketch-panel");
      const rail = panel?.querySelector(".fraga-sketch-grid");
      const carousel = panel?.querySelector(".fraga-sketch-carousel");
      const windowBox = panel?.querySelector(".fraga-sketch-window");
      const cards = rail ? [...rail.querySelectorAll(".fraga-sketch-tile")] : [];
      const previous = panel?.querySelector(".fraga-sketch-arrow--previous");
      const next = panel?.querySelector(".fraga-sketch-arrow--next");
      const counter = panel?.querySelector("[data-fraga-sketch-count]");
      const progress = panel?.querySelector(".fraga-sketch-progress");
      const progressFill = panel?.querySelector("[data-fraga-sketch-progress]");
      if (!panel || !rail || !carousel || !windowBox || !cards.length) return;

      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
      let currentX = 0;
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      const maxX = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
      const cardStep = () => cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;
      let activeIndex = 0;
      const updateControls = (value = currentX) => {
        currentX = clamp(value, 0, maxX());
        const lastCard = currentX >= maxX() - 1;
        activeIndex = lastCard ? cards.length - 1 : clamp(Math.round(currentX / Math.max(1, cardStep())), 0, cards.length - 1);
        if (counter) counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")} — Thumbnail Sketches`;
        if (progressFill) progressFill.style.transform = `scaleX(${maxX() ? currentX / maxX() : 0})`;
        if (progress) progress.setAttribute("aria-valuenow", String(Math.round(maxX() ? currentX / maxX() * 100 : 0)));
        if (previous) previous.disabled = currentX <= 1;
        if (next) next.disabled = currentX >= maxX() - 1;
      };
      const goTo = (destination) => {
        rail.scrollTo({
          left: clamp(destination, 0, maxX()),
          behavior: reducedMotion.matches ? "auto" : "smooth"
        });
      };
      const onPrevious = () => goTo(currentX - cardStep());
      const onNext = () => goTo(currentX + cardStep());
      const onNativeScroll = () => updateControls(rail.scrollLeft);
      let dragStart = null;
      let dragged = false;
      const onPointerDown = (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0 || maxX() <= 0) return;
        dragStart = { id: event.pointerId, x: event.clientX, scrollLeft: rail.scrollLeft };
        dragged = false;
      };
      const onPointerMove = (event) => {
        if (!dragStart || event.pointerId !== dragStart.id) return;
        const delta = event.clientX - dragStart.x;
        if (!dragged && Math.abs(delta) < 5) return;
        if (!dragged) {
          dragged = true;
          rail.classList.add("is-dragging");
          rail.setPointerCapture(event.pointerId);
        }
        event.preventDefault();
        rail.scrollLeft = dragStart.scrollLeft - delta;
      };
      const onPointerUp = (event) => {
        if (!dragStart || event.pointerId !== dragStart.id) return;
        if (dragged) {
          suppressSketchTileClick = true;
          rail.classList.remove("is-dragging");
          if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
          window.setTimeout(() => { suppressSketchTileClick = false; }, 0);
        }
        dragStart = null;
        dragged = false;
      };
      const onWheel = (event) => {
        // Let ordinary vertical wheel input keep scrolling the project dialog.
        // Only deliberate horizontal gestures, or Shift+wheel, move the rail.
        const horizontalIntent = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY);
        if (!horizontalIntent) return;
        const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
        if (!delta) return;
        const destination = clamp(rail.scrollLeft + delta, 0, maxX());
        if (destination !== rail.scrollLeft) {
          event.preventDefault();
          rail.scrollLeft = destination;
        }
      };
      previous?.addEventListener("click", onPrevious);
      next?.addEventListener("click", onNext);
      rail.addEventListener("scroll", onNativeScroll, { passive: true });
      rail.addEventListener("pointerdown", onPointerDown);
      rail.addEventListener("pointermove", onPointerMove);
      rail.addEventListener("pointerup", onPointerUp);
      rail.addEventListener("pointercancel", onPointerUp);
      carousel.addEventListener("wheel", onWheel, { passive: false });
      panel.classList.add("is-native-gallery");
      const resizeObserver = new ResizeObserver(onNativeScroll);
      resizeObserver.observe(carousel);
      onNativeScroll();
      stopFragaSketchMotion = () => {
        resizeObserver.disconnect();
        previous?.removeEventListener("click", onPrevious);
        next?.removeEventListener("click", onNext);
        rail.removeEventListener("scroll", onNativeScroll);
        rail.removeEventListener("pointerdown", onPointerDown);
        rail.removeEventListener("pointermove", onPointerMove);
        rail.removeEventListener("pointerup", onPointerUp);
        rail.removeEventListener("pointercancel", onPointerUp);
        carousel.removeEventListener("wheel", onWheel);
        panel.classList.remove("is-native-gallery");
      };
    }
    renderGallery();
    if (artworkSections) {
      grid.addEventListener("click", event => {
        const button = event.target.closest("[data-graphic-topic]");
        if (!button) return;
        const section = grid.querySelector(`[data-topic="${CSS.escape(button.dataset.graphicTopic)}"]`);
        section?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
      });
    }
    projectDialog.dataset.project = project;
    const closeProject = $("[data-close-project]", projectDialog);
    const returnLabel = data.professional.some((item) => item.id === project) ? "Back to professional work" : "Back to academic works";
    closeProject.setAttribute("aria-label", returnLabel);
    closeProject.lastChild.textContent = " " + returnLabel;
    projectDialog.showModal();
    closeProject.focus({ preventScroll: true });
    projectDialog.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.add("dialog-open");
    window.initPortfolioReveals?.();
    initFragaContentSwitch();
    if (project === "fragaligence") initFragaSketchMotion();
    if (project === "textile-surface") stopTextileMotion = initTextileMotion();
    projectHistoryEntry = true;
    if (!fromHistory) history.pushState({ ...history.state, portfolioOverlay: "project", project }, "", location.href);
  }
  function initTextileMotion() {
    const gallery = projectContent.querySelector(".project-gallery");
    const sections = [...gallery.querySelectorAll(".gallery-section")];
    if (!sections.length) return () => {};

    // Jump chips: every separate section is reachable without scrolling
    // through the images of the section before it.
    const nav = document.createElement("nav");
    nav.className = "textile-section-nav";
    nav.setAttribute("aria-label", "Textile and surface design sections");
    sections.forEach((section, index) => {
      const heading = section.querySelector("h3")?.textContent || `Section ${index + 1}`;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = heading;
      chip.addEventListener("click", () => {
        const top = projectDialog.scrollTop
          + section.getBoundingClientRect().top
          - projectDialog.getBoundingClientRect().top - 76;
        projectDialog.scrollTo({
          top,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      });
      nav.append(chip);
    });
    gallery.prepend(nav);

    const cleanups = sections.map((section, index) =>
      (section.querySelector("h3")?.textContent === "Embroidery"
        ? initEmbroideryShowcase(section, index, sections.length)
        : initTextileSectionMotion(section, index, sections.length)));
    return () => {
      nav.remove();
      cleanups.forEach(cleanup => cleanup());
    };
  }

  // Each separate textile section becomes one glassmorphism box. Its images
  // move sideways in a horizontal rail (side buttons, swipe, drag, keys);
  // ordinary vertical scrolling simply moves to the next box.

  // Embroidery is divided by type and design inside its one glass box:
  // details + design list on the left, the highlighted design (artwork +
  // garment) large on the right, and a moving model strip below that
  // pauses on hover/tap. Selecting a design or model updates the highlight.
  const embroideryDesigns = [
    { type: "All-Over Embroidery", name: "All-Over Hearts", images: [14] },
    { type: "All-Over Embroidery", name: "All-Over Bow and Hearts", images: [19, 20] },
    { type: "Placement Embroidery", name: "Bless Club", images: [15, 16] },
    { type: "Placement Embroidery", name: "Bohemian Florals", images: [17, 18] },
    { type: "Placement Embroidery", name: "Chain Embroideries", images: [24, 25, 26, 21, 22, 23] },
    { type: "Placement Embroidery", name: "Flower and Stem", images: [27, 28] },
    { type: "Placement Embroidery", name: "Oak Leaf", images: [29, 30, 32, 31] },
    { type: "Placement Embroidery", name: "Heart Pocket", images: [36, 33] },
    { type: "Placement Embroidery", name: "Golden Pocket", images: [35, 34] },
    { type: "Placement Embroidery", name: "See You Soon", images: [37, 38] },
    { type: "Placement Embroidery", name: "Tiny Flowers", images: [40, 41] },
    { type: "Stumpwork Embroidery", name: "Stumpwork Florals", images: [39] }
  ];
  function initEmbroideryShowcase(section, sectionIndex = 0, sectionTotal = 1) {
    const description = section.querySelector(".gallery-section-head p")?.textContent || "";
    const tiles = [...section.querySelectorAll(".gallery-tile")];
    if (!tiles.length) return () => {};
    const tileByIndex = new Map(tiles.map(tile => [Number(tile.dataset.imageIndex), tile]));
    const types = [...new Set(embroideryDesigns.map(design => design.type))];
    section.classList.add("textile-glass-section");
    section.innerHTML = `<div class="textile-glass-box embroidery-showcase">
      <header class="textile-glass-head">
        <span class="textile-glass-index">${String(sectionIndex + 1).padStart(2, "0")} / ${String(sectionTotal).padStart(2, "0")}</span>
        <div class="textile-glass-copy"><h3>Embroidery</h3>${description ? "<p></p>" : ""}</div>
        <span class="textile-glass-count">${tiles.length} images</span>
      </header>
      <nav class="embroidery-type-chips" aria-label="Embroidery types"></nav>
      <div class="embroidery-showcase-main">
        <div class="embroidery-details">
          <p class="embroidery-details-type"></p>
          <h4 class="embroidery-details-name"></h4>
          <p class="embroidery-details-copy"></p>
          <div class="embroidery-design-list" role="listbox" aria-label="Embroidery designs"></div>
        </div>
        <div class="embroidery-highlight" aria-live="polite">
          <p class="embroidery-highlight-label">Highlighted design</p>
          <div class="embroidery-highlight-images"></div>
        </div>
      </div>
      <p class="embroidery-strip-label">Garment &amp; model views — tap to select a design</p>
      <div class="embroidery-model-strip"><div class="embroidery-model-track"></div></div>
    </div>`;
    const copy = section.querySelector(".textile-glass-copy p");
    if (copy) copy.textContent = description;
    const chipsBox = section.querySelector(".embroidery-type-chips");
    const listBox = section.querySelector(".embroidery-design-list");
    const typeEl = section.querySelector(".embroidery-details-type");
    const nameEl = section.querySelector(".embroidery-details-name");
    const copyEl = section.querySelector(".embroidery-details-copy");
    const highlightBox = section.querySelector(".embroidery-highlight-images");
    const track = section.querySelector(".embroidery-model-track");
    let activeType = types[0];
    let activeDesign = embroideryDesigns[0];

    const cloneTile = (index, className) => {
      const source = tileByIndex.get(index);
      if (!source) return null;
      const tile = source.cloneNode(true);
      tile.removeAttribute("data-reveal");
      tile.removeAttribute("style");
      tile.classList.add(className);
      tile.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
      return tile;
    };
    const renderHighlight = () => {
      typeEl.textContent = activeDesign.type;
      nameEl.textContent = activeDesign.name;
      copyEl.textContent = `${activeDesign.images.length} image${activeDesign.images.length > 1 ? "s" : ""}`;
      highlightBox.replaceChildren(...activeDesign.images
        .map(index => cloneTile(index, "embroidery-highlight-tile")).filter(Boolean));
      highlightBox.classList.toggle("is-single", activeDesign.images.length < 2);
      highlightBox.dataset.count = String(activeDesign.images.length);
      listBox.querySelectorAll("button").forEach(button =>
        button.setAttribute("aria-selected", String(button.dataset.design === activeDesign.name)));
      track.querySelectorAll(".embroidery-strip-tile").forEach(tile =>
        tile.classList.toggle("is-active", tile.dataset.design === activeDesign.name));
    };
    const renderList = () => {
      listBox.replaceChildren(...embroideryDesigns
        .filter(design => design.type === activeType)
        .map(design => {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = design.name;
          button.dataset.design = design.name;
          button.setAttribute("role", "option");
          button.addEventListener("click", () => { activeDesign = design; renderHighlight(); });
          return button;
        }));
    };
    const renderChips = () => {
      chipsBox.replaceChildren(...types.map(type => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.textContent = type.replace(" Embroidery", "");
        chip.setAttribute("aria-pressed", String(type === activeType));
        chip.addEventListener("click", () => {
          activeType = type;
          activeDesign = embroideryDesigns.find(design => design.type === type);
          renderChips(); renderList(); renderHighlight();
        });
        return chip;
      }));
    };
    // Moving strip: every garment/model view, duplicated for a seamless loop.
    const stripTiles = embroideryDesigns.flatMap(design =>
      design.images.map(index => ({ design, index })));
    const buildStrip = () => stripTiles.map(({ design, index }) => {
      const tile = cloneTile(index, "embroidery-strip-tile");
      if (!tile) return null;
      tile.dataset.design = design.name;
      const caption = tile.querySelector(".gallery-caption");
      if (caption) caption.textContent = design.name;
      tile.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        activeType = design.type;
        activeDesign = design;
        renderChips(); renderList(); renderHighlight();
      });
      return tile;
    }).filter(Boolean);
    track.replaceChildren(...buildStrip(), ...buildStrip());
    const strip = section.querySelector(".embroidery-model-strip");
    const pauseStrip = () => track.classList.add("is-paused");
    const resumeStrip = () => track.classList.remove("is-paused");
    strip.addEventListener("pointerenter", pauseStrip);
    strip.addEventListener("pointerleave", resumeStrip);
    strip.addEventListener("touchstart", pauseStrip, { passive: true });
    strip.addEventListener("touchend", () => window.setTimeout(resumeStrip, 2500), { passive: true });
    renderChips(); renderList(); renderHighlight();
    return () => {};
  }

  function initTextileSectionMotion(section, sectionIndex = 0, sectionTotal = 1) {
    const sectionHeading = section.querySelector("h3")?.textContent || "Textile work";
    const description = section.querySelector(".gallery-section-head p")?.textContent || "";
    const tiles = [...section.querySelectorAll(".gallery-tile")];
    if (!tiles.length) return () => {};

    section.classList.add("textile-glass-section");
    section.innerHTML = `<div class="textile-glass-box">
      <header class="textile-glass-head">
        <span class="textile-glass-index">${String(sectionIndex + 1).padStart(2, "0")} / ${String(sectionTotal).padStart(2, "0")}</span>
        <div class="textile-glass-copy"><h3></h3>${description ? "<p></p>" : ""}</div>
        <span class="textile-glass-count">${tiles.length} images</span>
      </header>
      <div class="textile-rail-shell">
        <button type="button" class="textile-rail-button textile-rail-button--previous" aria-label="Previous ${esc(sectionHeading)} images" disabled>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="textile-horizontal-rail" role="region" tabindex="0" aria-label="${esc(sectionHeading)} images, scroll sideways"></div>
        <button type="button" class="textile-rail-button textile-rail-button--next" aria-label="Next ${esc(sectionHeading)} images">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <footer class="textile-rail-footer">
        <div class="textile-rail-progress" role="progressbar" aria-label="${esc(sectionHeading)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
        <span class="textile-rail-counter" aria-live="polite"></span>
      </footer>
    </div>`;

    const heading = section.querySelector("h3");
    if (window.setPortfolioHeadingText) window.setPortfolioHeadingText(heading, sectionHeading);
    else heading.textContent = sectionHeading;
    const copy = section.querySelector(".textile-glass-copy p");
    if (copy) copy.textContent = description;

    const rail = section.querySelector(".textile-horizontal-rail");
    const previous = section.querySelector(".textile-rail-button--previous");
    const next = section.querySelector(".textile-rail-button--next");
    const progress = section.querySelector(".textile-rail-progress");
    const progressFill = progress.querySelector("span");
    const counter = section.querySelector(".textile-rail-counter");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    tiles.forEach(tile => {
      tile.removeAttribute("data-reveal");
      tile.removeAttribute("style");
      tile.classList.add("textile-rail-tile");
      rail.append(tile);
    });

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const ratio = max > 0 ? rail.scrollLeft / max : 0;
      const visibleRatio = rail.scrollWidth > 0
        ? Math.min(1, rail.clientWidth / rail.scrollWidth) : 1;
      progressFill.style.width = `${Math.max(8, visibleRatio * 100)}%`;
      progressFill.style.transform = `translateX(${ratio * (100 / Math.max(visibleRatio, 0.01) - 100)}%)`;
      progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
      previous.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max - 2;

      const firstTile = tiles[0];
      const step = firstTile ? firstTile.offsetWidth + 14 : rail.clientWidth;
      const firstVisible = Math.min(
        tiles.length,
        Math.max(1, Math.round(rail.scrollLeft / Math.max(step, 1)) + 1)
      );
      counter.textContent = `${String(firstVisible).padStart(2, "0")} / ${String(tiles.length).padStart(2, "0")}`;
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const move = direction => {
      rail.scrollBy({
        left: direction * rail.clientWidth * 0.86,
        behavior: reduced.matches ? "auto" : "smooth"
      });
    };
    const onPrevious = () => move(-1);
    const onNext = () => move(1);
    const onKeydown = event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    };

    // Drag sideways with a mouse; a real drag must not open the viewer.
    let drag = null;
    let suppressClick = false;
    const onPointerDown = event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, left: rail.scrollLeft, moved: false };
    };
    const onPointerMove = event => {
      if (!drag) return;
      const delta = event.clientX - drag.x;
      if (Math.abs(delta) > 6) drag.moved = true;
      if (drag.moved) rail.scrollLeft = drag.left - delta;
    };
    const endDrag = () => {
      if (drag?.moved) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 0);
      }
      drag = null;
    };
    const onClickCapture = event => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClick = false;
    };

    previous.addEventListener("click", onPrevious);
    next.addEventListener("click", onNext);
    rail.addEventListener("scroll", scheduleUpdate, { passive: true });
    rail.addEventListener("keydown", onKeydown);
    rail.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    rail.addEventListener("click", onClickCapture, true);
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      previous.removeEventListener("click", onPrevious);
      next.removeEventListener("click", onNext);
      rail.removeEventListener("scroll", scheduleUpdate);
      rail.removeEventListener("keydown", onKeydown);
      rail.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      rail.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }
  function closeDialog(dialog) {
    if (dialog.open) dialog.close();
  }
  function dismissProject() {
    if (!projectDialog.open) return;
    if (projectHistoryEntry) history.back();
    else closeDialog(projectDialog);
  }
  function dismissLightbox() {
    if (!lightbox.open) return;
    if (lightboxHistoryEntry) history.back();
    else closeDialog(lightbox);
  }
  const apparelCutouts = new Map();

  function createApparelCutoutOnMainThread(image, knownWhiteBackdrop, backdrop = "") {
    const canvas = document.createElement("canvas");
    canvas.width = Math.min(96, image.naturalWidth);
    canvas.height = Math.min(96, image.naturalHeight);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return null;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let { width, height } = canvas;
    let pixels = context.getImageData(0, 0, width, height).data;
    const isNeutral = (offset, minimum) => {
      const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      return pixels[offset + 3] === 255 && low >= minimum && high - low <= 14;
    };
    // Warm beige/cream studio backdrop (Bohemian Floral Trousers flat lay):
    // bright, red above blue, unlike the dark denim garment.
    const isBeigeBackdrop = (offset) => {
      const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      return pixels[offset + 3] === 255 && low > 92 && pixels[offset] > pixels[offset + 2] && high - low < 85;
    };
    const isBackdrop = (offset, minimum) => backdrop === "beige" ? isBeigeBackdrop(offset) : isNeutral(offset, minimum);
    const neutralBorder = [];
    let neutralCount = 0;
    for (let step = 0; step < 32; step++) {
        const x = Math.round(step * (width - 1) / 31);
        const y = Math.round(step * (height - 1) / 31);
        for (const index of [x, (height - 1) * width + x, y * width, y * width + width - 1]) {
          const offset = index * 4;
          if (isNeutral(offset, 205)) neutralCount++;
          if (isNeutral(offset, 205)) neutralBorder.push(Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]));
        }
      }
    if (backdrop !== "beige" && !knownWhiteBackdrop && neutralCount < 116) return null;
    neutralBorder.sort((a, b) => a - b);
    const median = neutralBorder[Math.floor(neutralBorder.length / 2)] ?? 250;
    const backgroundFloor = Math.max(205, Math.min(242, median - 12));

    canvas.width = width = image.naturalWidth;
    canvas.height = height = image.naturalHeight;
    context.drawImage(image, 0, 0);
    const frame = context.getImageData(0, 0, width, height);
    pixels = frame.data;
    // Flood from the perimeter so highlights enclosed by the garment stay intact.
    const pending = new Uint32Array(width * height);
    let read = 0;
    let write = 0;
    function visit(index) {
      if (!isBackdrop(index * 4, backgroundFloor)) return;
      pixels[index * 4 + 3] = 0;
      pending[write++] = index;
    }
    for (let x = 0; x < width; x++) {
      visit(x);
      visit((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      visit(y * width);
      visit(y * width + width - 1);
    }
    while (read < write) {
      const index = pending[read++];
      const x = index % width;
      if (x > 0) visit(index - 1);
      if (x < width - 1) visit(index + 1);
      if (index >= width) visit(index - width);
      if (index < width * (height - 1)) visit(index + width);
    }
    if (!write) return null;
    if (backdrop === "beige") {
      // Shave the warm fringe/shadow hugging the garment outline.
      for (let pass = 0; pass < 30; pass++) {
        const fringe = [];
        for (let index = 0; index < width * height; index++) {
          const offset = index * 4;
          if (pixels[offset + 3] !== 255) continue;
          const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
          const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
          if (low <= 28 || pixels[offset] - pixels[offset + 2] <= 4 || high - low >= 70) continue;
          const x = index % width;
          const touchesClear = (x > 0 && pixels[(index - 1) * 4 + 3] === 0)
            || (x < width - 1 && pixels[(index + 1) * 4 + 3] === 0)
            || (index >= width && pixels[(index - width) * 4 + 3] === 0)
            || (index < width * (height - 1) && pixels[(index + width) * 4 + 3] === 0);
          if (touchesClear) fringe.push(index);
        }
        if (!fringe.length) break;
        fringe.forEach(index => { pixels[index * 4 + 3] = 0; });
      }
    }
    if (backdrop === "beige") {
      // Clear the enclosed backdrop shadow in the narrow gap between the
      // legs, which the perimeter flood cannot reach.
      const seedX = Math.round(width * 0.498);
      const seedY = Math.round(height * 0.48);
      const isGapShadow = (index) => {
        const offset = index * 4;
        if (pixels[offset + 3] !== 255) return false;
        const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        return low > 18 && pixels[offset + 2] - pixels[offset] < 12 && high - low < 75;
      };
      const stack = [seedY * width + seedX];
      while (stack.length) {
        const index = stack.pop();
        const x = index % width;
        const y = Math.floor(index / width);
        if (x < width * 0.42 || x > width * 0.58 || y < height * 0.36 || y > height * 0.66) continue;
        if (!isGapShadow(index)) continue;
        pixels[index * 4 + 3] = 0;
        stack.push(index - 1, index + 1, index - width, index + width);
      }
    }
    context.putImageData(frame, 0, 0);
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob ? URL.createObjectURL(blob) : null), "image/webp", .94);
    });
  }

  // Keep the pixel flood-fill off the UI thread so gallery scrolling stays
  // responsive while apparel photos receive their transparent cutouts.
  let apparelCutoutWorker = null;
  let apparelCutoutWorkerUnavailable = false;
  let apparelCutoutJobId = 0;
  const apparelCutoutJobs = new Map();
  function getApparelCutoutWorker() {
    if (apparelCutoutWorker || apparelCutoutWorkerUnavailable || !window.Worker || !window.createImageBitmap) return apparelCutoutWorker;
    try {
      apparelCutoutWorker = new Worker(new URL("apparel-cutout-worker.js?v=ashira-cutout-r5", document.baseURI));
      apparelCutoutWorker.onmessage = ({ data }) => {
        const job = apparelCutoutJobs.get(data.id);
        if (!job) return;
        apparelCutoutJobs.delete(data.id);
        if (data.error) job.reject(new Error(data.error));
        else job.resolve(data.blob || null);
      };
      apparelCutoutWorker.onerror = (event) => {
        apparelCutoutWorkerUnavailable = true;
        apparelCutoutJobs.forEach(({ reject }) => reject(event.error || new Error("Image worker failed")));
        apparelCutoutJobs.clear();
        apparelCutoutWorker?.terminate();
        apparelCutoutWorker = null;
      };
    } catch {
      apparelCutoutWorkerUnavailable = true;
    }
    return apparelCutoutWorker;
  }
  function createApparelCutout(image, knownWhiteBackdrop, backdrop = "") {
    const worker = getApparelCutoutWorker();
    if (!worker) return createApparelCutoutOnMainThread(image, knownWhiteBackdrop, backdrop);
    const jobId = ++apparelCutoutJobId;
    return createImageBitmap(image).then((bitmap) => new Promise((resolve, reject) => {
      apparelCutoutJobs.set(jobId, { resolve, reject });
      try {
        worker.postMessage({ id: jobId, bitmap, knownWhiteBackdrop, backdrop }, [bitmap]);
      } catch (error) {
        apparelCutoutJobs.delete(jobId);
        bitmap.close?.();
        reject(error);
      }
    })).then((blob) => blob ? URL.createObjectURL(blob) : null).catch(() => createApparelCutoutOnMainThread(image, knownWhiteBackdrop, backdrop));
  }

  // Precomputed alpha masks for textile images whose original background
  // (outdoor, wood floor, studio) must be removed. Mask data lives in
  // textile-cutout-masks.js as bit-packed, zlib+base64 alpha.
  async function applyTextileCutoutMask(image, entry) {
    const [maskWidth, maskHeight, encoded] = entry;
    const compressed = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate"));
    const bits = new Uint8Array(await new Response(stream).arrayBuffer());
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = maskWidth;
    maskCanvas.height = maskHeight;
    const maskContext = maskCanvas.getContext("2d", { willReadFrequently: true });
    const maskFrame = maskContext.createImageData(maskWidth, maskHeight);
    for (let index = 0; index < maskWidth * maskHeight; index++) {
      const on = (bits[index >> 3] >> (7 - (index & 7))) & 1;
      maskFrame.data[index * 4 + 3] = on ? 255 : 0;
    }
    maskContext.putImageData(maskFrame, 0, 0);
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const frame = context.getImageData(0, 0, canvas.width, canvas.height);
    const scaled = document.createElement("canvas");
    scaled.width = canvas.width;
    scaled.height = canvas.height;
    const scaledContext = scaled.getContext("2d", { willReadFrequently: true });
    scaledContext.imageSmoothingEnabled = true;
    scaledContext.drawImage(maskCanvas, 0, 0, canvas.width, canvas.height);
    const scaledAlpha = scaledContext.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let index = 0; index < canvas.width * canvas.height; index++) {
      frame.data[index * 4 + 3] = scaledAlpha[index * 4 + 3];
    }
    context.putImageData(frame, 0, 0);
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob ? URL.createObjectURL(blob) : null), "image/webp", .94);
    });
  }

  async function prepareApparelImage(image, knownWhiteBackdrop = false) {
    if (!image.naturalWidth || image.src.startsWith("blob:")) return;
    const source = image.src;
    // Bow placement artwork keeps its original denim fabric background.
    if (/embroidery-bow-and-heart-combo-embroidery-artwork-2-with-all\.jpg(?:\.webp)?$/i.test(source)) return;
    try {
      if (!apparelCutouts.has(source)) {
        const fileName = source.split("/").at(-1).replace(/\.webp$/i, "");
        const cutoutMask = window.TEXTILE_CUTOUT_MASKS?.[fileName];
        if (cutoutMask) {
          apparelCutouts.set(source, applyTextileCutoutMask(image, cutoutMask));
        } else {
        const pocketSample = /textile-surface\/embroidery-pocket-embroideries-closeup-sample\.jpg(?:\.webp)?$/i.test(source);
        const beigeBackdrop = /textile-surface\/embroidery-bohemian-flat-lay\.jpg(?:\.webp)?$/i.test(source);
        apparelCutouts.set(source, createApparelCutout(image, knownWhiteBackdrop || pocketSample, beigeBackdrop ? "beige" : ""));
        }
      }
      const cutout = await apparelCutouts.get(source);
      if (cutout && image.src === source && image.isConnected) {
        image.src = cutout;
      }
    } catch {
      // File previews may restrict canvas access. Use the original image and CSS fallback.
    }
  }
  projectContent.addEventListener("load", (event) => {
    if (event.target.matches?.("img.neutral-backdrop-candidate")) {
      const img = event.target;
      if (img.closest(".project-gallery--textile-surface") && !/embroidery-bow-and-heart-combo-embroidery-artwork-2-with-all/.test(img.src)) img.classList.add("cutout-pending");
      prepareApparelImage(img, img.classList.contains("apparel-gallery-cutout") || Boolean(img.closest(".project-gallery--textile-surface"))).finally(() => img.classList.remove("cutout-pending"));
    }
  }, true);

  function showImage(index, fromHistory = false) {
    if (!gallery.length) return;
    const requestedIndex = Number.isFinite(Number(index)) ? Number(index) : 0;
    activeIndex = (requestedIndex + gallery.length) % gallery.length;
    const image = gallery[activeIndex];
    const project = projectDialog.dataset.project;
    lightbox.dataset.project = project;
    const ashBlendArtwork = project === "geometry" || project === "neuromagination" ||
      (project === "fragaligence" && !String(image.group || "").startsWith("Lookbook / "));
    const technical = project === "technical-development";
    lightbox.classList.toggle("lightbox--technical-detail", technical);
    technicalDetails.hidden = !technical;
    if (technical) {
      const details = technicalImageDetails(image);
      technicalTitle.textContent = details.title;
      technicalDescription.textContent = details.description;
      const factRows = (facts) => facts.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("");
      technicalFacts.innerHTML = factRows(details.facts);
      technicalMeasurements.innerHTML = factRows(details.measurements);
      technicalMeasurements.hidden = !details.measurements.length;
    } else {
      technicalFacts.replaceChildren();
      technicalMeasurements.replaceChildren();
      technicalMeasurements.hidden = true;
    }
    const apparel = project === "garment-design";
    lightbox.classList.toggle("lightbox--apparel-detail", apparel);
    apparelDetails.hidden = !apparel;
    if (apparel) {
      const style = apparelStyleKey(image);
      const note = window.APPAREL_STYLE_NOTES?.[groupSlug(image.apparelStyle)];
      const productName = apparelStyleTitle(image.group, style);
      apparelTitle.textContent = productName;
      apparelDescription.textContent = note?.features || apparelStyleDescription(image.group, style);
      if (apparelThumbnails.dataset.style !== image.apparelStyle) {
        apparelThumbnails.dataset.style = image.apparelStyle;
        apparelThumbnails.innerHTML = apparelStyles.get(image.apparelStyle).map((candidate, index) => {
          const caption = apparelImageCaption(candidate);
          return `<button class="apparel-detail-thumb" type="button" style="--thumb-order:${index}" data-apparel-image-index="${candidate.index}"><img src="${esc(apparelImageSrc(candidate))}" alt="" loading="lazy" decoding="async"><span>${esc(caption)}</span></button>`;
        }).join("");
      }
      for (const button of apparelThumbnails.children) {
        button.setAttribute("aria-current", String(Number(button.dataset.apparelImageIndex) === activeIndex));
      }
    } else if (apparelThumbnails.childElementCount) {
      apparelThumbnails.replaceChildren();
      delete apparelThumbnails.dataset.style;
    }
    const lightboxSrc = image.src === campaignArtwork && matchMedia(campaignMedia).matches
      ? campaignLandscape
      : image.src;
    const lightboxImage = $("#lightboxImage");
    window.clearTimeout(imageClickTimer);
    lightboxPanStart = null;
    touchGesture = null;
    lastImageTap = null;
    setImageZoom(false);
    lightboxImage.classList.remove("is-changing", "is-panning");
    lightboxImage.classList.toggle("lightbox-image--ash-blend", ashBlendArtwork);
    lightboxImage.style.setProperty("--lightbox-pan-x", "0px");
    lightboxImage.style.setProperty("--lightbox-pan-y", "0px");
    lightboxImage.alt = apparel
      ? `${apparelStyleTitle(image.group, apparelStyleKey(image))} · ${apparelImageCaption(image)}`
      : image.displayLabel || image.label;
    lightboxImage.classList.toggle("lightbox-image--technical", project === "technical-development" && image.src.includes("source-pdf-pages/"));
    const directCutout = project === "textile-surface" ? textileDirectCutouts.get(image.src) : "";
    const preferredSources = apparel ? [apparelImageSrc(image, "detail"), apparelImageSrc(image)] : technical ? [image.src] : directCutout ? [directCutout] : [];
    const imageSources = [...new Set([...preferredSources, optimizedImageSrc(lightboxSrc), lightboxSrc, optimizedImageSrc(image.src), image.src])];
    let imageSourceIndex = 0;
    lightboxImage.onerror = () => {
      imageSourceIndex += 1;
      if (imageSourceIndex < imageSources.length) lightboxImage.src = imageSources[imageSourceIndex];
      else lightboxImage.onerror = null;
    };
    const textileMask = project === "textile-surface" ? textileMaskFor(image) : "";
    const textileArtwork = project === "textile-surface" && image.group !== "Textile Repeat Patterns" && !image.src.includes("embroidery-see-you-soon-on-fabric.jpg");
    const textileCutout = textileArtwork && !textileMask && !directCutout;
    const neutralBackdrop = textileArtwork || (project === "visual-communication" && image.group === "General Technical Drawings");
    lightboxImage.classList.toggle("textile-masked", Boolean(textileMask));
    if (textileMask) lightboxImage.style.setProperty("--textile-mask", 'url("'+textileMask+'")');
    else lightboxImage.style.removeProperty("--textile-mask");
    lightbox.classList.toggle("lightbox--neutral-art", neutralBackdrop);
    const darkGarment = apparel && /black-velvet-gown-(?:full|neckline|cuff)|pant-and-dress-gray-wide-leg-dress-pants|modest-wear-(?:black-velvet-gown|pant-and-dress)-image/.test(image.src);
    lightboxImage.classList.toggle("apparel-dark-cutout", darkGarment);
    lightboxImage.classList.toggle("capri-artifact-mask", technical && image.src.includes("capri-technical-drawing"));
    lightboxImage.classList.toggle("kick-flare-title-mask", technical && image.technicalProduct === "High-Rise Belted Kick Flare");
    lightboxImage.onload = (neutralBackdrop && !textileMask && !directCutout) || darkGarment ? () => prepareApparelImage(lightboxImage, darkGarment || textileCutout) : null;
    lightboxImage.src = imageSources[imageSourceIndex];
    if (!apparel) {
      requestAnimationFrame(() => {
        lightboxImage.classList.add("is-changing");
        window.setTimeout(() => lightboxImage.classList.remove("is-changing"), 190);
      });
    }
    const viewerCaption = $("#lightboxCaption");
    viewerCaption.hidden = project === "neuromagination" && image.group === "Fashion shoot";
    viewerCaption.textContent = viewerCaption.hidden ? "" : image.displayLabel || (project === "garment-design" ? apparelImageCaption(image) : image.label);
    $("#lightboxCount").textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`;
    if (!lightbox.open) {
      try {
        lightbox.showModal();
      } catch (error) {
        // A stale top-layer dialog state should never make an image appear
        // unclickable; the open attribute is a safe visual fallback.
        lightbox.setAttribute("open", "");
      }
      lightboxHistoryEntry = true;
      if (!fromHistory) history.pushState({ ...history.state, portfolioOverlay: "lightbox", project: projectDialog.open ? projectDialog.dataset.project : undefined, imageIndex: activeIndex }, "", location.href);
    } else if (lightboxHistoryEntry && history.state?.portfolioOverlay === "lightbox") {
      history.replaceState({ ...history.state, imageIndex: activeIndex }, "", location.href);
    }
  }
  featured.addEventListener("click", (event) => { const card = event.target.closest("[data-project]"); if (card) openProject(card.dataset.project, card); });
  professional.addEventListener("click", (event) => { const card = event.target.closest("[data-professional]"); if (card) openProject(card.dataset.professional, card); });
  projectContent.addEventListener("click", (event) => {
    const tile = event.target instanceof Element ? event.target.closest("button[data-image-index]") : null;
    if (!tile || !projectContent.contains(tile)) return;
    // Embroidery model-strip tiles select a design instead of opening the viewer.
    if (tile.classList.contains("embroidery-strip-tile")) return;
    if (suppressSketchTileClick && tile.classList.contains("fraga-sketch-tile")) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressSketchTileClick = false;
      return;
    }
    event.preventDefault();
    showImage(Number(tile.dataset.imageIndex));
  }, true);
  projectContent.addEventListener("click", (event) => { if (event.target.closest("[data-close-project-contact]")) { event.preventDefault(); contactAfterProjectClose = true; dismissProject(); } });
  $("[data-close-project]").addEventListener("click", dismissProject);
  projectDialog.addEventListener("cancel", (event) => { event.preventDefault(); dismissProject(); });
  projectDialog.addEventListener("click", (event) => { if (event.target === projectDialog) dismissProject(); });
  projectDialog.addEventListener("close", () => {
    stopFragaContentSwitch();
    stopFragaContentSwitch = () => {};
    stopFragaSketchMotion();
    stopFragaSketchMotion = () => {};
    stopTextileMotion();
    stopTextileMotion = () => {};
    projectHistoryEntry = false;
    document.body.classList.remove("dialog-open");
    if (contactAfterProjectClose) {
      contactAfterProjectClose = false;
      navigatePageView("contact", true);
    } else lastTrigger?.focus();
  });
  $("[data-close-lightbox]").addEventListener("click", dismissLightbox);
  apparelThumbnails.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-apparel-image-index]");
    if (thumb) showImage(Number(thumb.dataset.apparelImageIndex));
  });
  lightbox.addEventListener("cancel", (event) => { event.preventDefault(); dismissLightbox(); });
  $(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
  $(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
  const maxLightboxZoom = 10;
  const zoomControl = $("#lightboxZoom");
  const zoomOut = $("#lightboxZoomOut");
  const zoomIn = $("#lightboxZoomIn");
  let lightboxZoomScale = 1;
  let lightboxPan = { x: 0, y: 0 };
  let lightboxPanStart = null;
  let suppressImageClick = false;
  let imageClickTimer = null;
  let touchGesture = null;
  let lastImageTap = null;
  function applyImageZoom(scale) {
    const image = $("#lightboxImage");
    lightboxZoomScale = Math.max(1, Math.min(maxLightboxZoom, scale));
    const frame = image.parentElement;
    const limitX = Math.max(0, (image.clientWidth * lightboxZoomScale - frame.clientWidth) / 2);
    const limitY = Math.max(0, (image.clientHeight * lightboxZoomScale - frame.clientHeight) / 2);
    lightboxPan.x = Math.max(-limitX, Math.min(limitX, lightboxPan.x));
    lightboxPan.y = Math.max(-limitY, Math.min(limitY, lightboxPan.y));
    image.style.setProperty("--lightbox-zoom-scale", String(lightboxZoomScale));
    image.style.setProperty("--lightbox-pan-x", `${lightboxPan.x}px`);
    image.style.setProperty("--lightbox-pan-y", `${lightboxPan.y}px`);
    image.classList.toggle("is-zoomed", lightboxZoomScale > 1);
    const zoomed = lightboxZoomScale > 1;
    zoomControl.setAttribute("aria-pressed", String(zoomed));
    zoomControl.textContent = zoomed ? `Zoom ${Math.round(lightboxZoomScale * 100)}%` : "Zoom";
    zoomOut.disabled = !zoomed;
    zoomIn.disabled = lightboxZoomScale >= maxLightboxZoom;
  }
  function setImageZoom(zoomed) {
    applyImageZoom(zoomed ? 2 : 1);
  }
  function toggleImageZoom() {
    setImageZoom(!$("#lightboxImage").classList.contains("is-zoomed"));
  }
  const lightboxImage = $("#lightboxImage");
  lightboxImage.addEventListener("dragstart", (event) => event.preventDefault());
  lightboxImage.addEventListener("selectstart", (event) => event.preventDefault());
  const stage = lightboxImage.parentElement;
  new ResizeObserver(() => {
    if (lightbox.open) applyImageZoom(lightboxZoomScale);
  }).observe(stage);
  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    // Trackpad pinches arrive as Ctrl+wheel. Two-finger scrolling pans enlarged art.
    const scroll = event.deltaMode === 0 && (event.deltaX || Math.abs(event.deltaY) < 48);
    if (lightboxZoomScale > 1 && !event.ctrlKey && (event.shiftKey || scroll)) {
      lightboxPan.x -= event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (!event.shiftKey) lightboxPan.y -= event.deltaY;
      applyImageZoom(lightboxZoomScale);
      return;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1;
    applyImageZoom(lightboxZoomScale * Math.exp(-event.deltaY * unit * (event.ctrlKey ? 0.01 : 0.002)));
  }, { passive: false });
  lightboxImage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || lightboxZoomScale <= 1 || event.button !== 0) return;
    lightboxPanStart = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, panX: lightboxPan.x, panY: lightboxPan.y };
    lightboxImage.setPointerCapture(event.pointerId);
  });
  lightboxImage.addEventListener("pointermove", (event) => {
    if (!lightboxPanStart || event.pointerId !== lightboxPanStart.pointerId) return;
    const dx = event.clientX - lightboxPanStart.x;
    const dy = event.clientY - lightboxPanStart.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) lightboxImage.classList.add("is-panning");
    if (!lightboxImage.classList.contains("is-panning")) return;
    event.preventDefault();
    lightboxPan.x = lightboxPanStart.panX + dx;
    lightboxPan.y = lightboxPanStart.panY + dy;
    applyImageZoom(lightboxZoomScale);
  });
  const endLightboxPan = (event) => {
    if (!lightboxPanStart || event.pointerId !== lightboxPanStart.pointerId) return;
    if (lightboxImage.classList.contains("is-panning")) {
      suppressImageClick = true;
      window.setTimeout(() => { suppressImageClick = false; }, 0);
    }
    lightboxPanStart = null;
    lightboxImage.classList.remove("is-panning");
    if (lightboxImage.hasPointerCapture(event.pointerId)) lightboxImage.releasePointerCapture(event.pointerId);
  };
  lightboxImage.addEventListener("pointerup", endLightboxPan);
  lightboxImage.addEventListener("pointercancel", endLightboxPan);
  function touchPosition(touches) {
    const first = touches[0];
    const second = touches[1];
    if (!second) return { x: first.clientX, y: first.clientY, distance: 0 };
    return {
      x: (first.clientX + second.clientX) / 2,
      y: (first.clientY + second.clientY) / 2,
      distance: Math.max(1, Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY))
    };
  }
  function startTouchGesture(touches, moved = false) {
    touchGesture = {
      ...touchPosition(touches), panX: lightboxPan.x, panY: lightboxPan.y,
      scale: lightboxZoomScale, moved
    };
  }
  stage.addEventListener("touchstart", (event) => {
    if (event.touches.length === 1 && event.target !== lightboxImage) return;
    startTouchGesture(event.touches, event.touches.length > 1);
    if (event.touches.length > 1) {
      window.clearTimeout(imageClickTimer);
      lastImageTap = null;
    }
  }, { passive: true });
  stage.addEventListener("touchmove", (event) => {
    if (!touchGesture) return;
    const position = touchPosition(event.touches);
    const dx = position.x - touchGesture.x;
    const dy = position.y - touchGesture.y;
    if (Math.hypot(dx, dy) > 8) touchGesture.moved = true;
    if (position.distance && touchGesture.distance) {
      event.preventDefault();
      const frame = stage.getBoundingClientRect();
      const scale = Math.max(1, Math.min(maxLightboxZoom, touchGesture.scale * position.distance / touchGesture.distance));
      const ratio = scale / touchGesture.scale;
      const originX = touchGesture.x - (frame.left + frame.width / 2);
      const originY = touchGesture.y - (frame.top + frame.height / 2);
      lightboxPan.x = originX + dx - (originX - touchGesture.panX) * ratio;
      lightboxPan.y = originY + dy - (originY - touchGesture.panY) * ratio;
      applyImageZoom(scale);
    } else if (touchGesture.moved && lightboxZoomScale > 1) {
      event.preventDefault();
      lightboxPan.x = touchGesture.panX + dx;
      lightboxPan.y = touchGesture.panY + dy;
      applyImageZoom(lightboxZoomScale);
    }
  }, { passive: false });
  stage.addEventListener("touchend", (event) => {
    if (!touchGesture) return;
    const gesture = touchGesture;
    touchGesture = null;
    if (event.touches.length) {
      event.preventDefault();
      startTouchGesture(event.touches, true);
      return;
    }
    if (gesture.moved) {
      if (gesture.distance || gesture.scale > 1) event.preventDefault();
      return;
    }
    event.preventDefault();
    window.clearTimeout(imageClickTimer);
    const tap = event.changedTouches[0];
    const time = performance.now();
    if (lastImageTap && time - lastImageTap.time < 340 &&
        Math.hypot(tap.clientX - lastImageTap.x, tap.clientY - lastImageTap.y) < 28) {
      lastImageTap = null;
      toggleImageZoom();
    } else {
      lastImageTap = { time, x: tap.clientX, y: tap.clientY };
      imageClickTimer = window.setTimeout(() => {
        lastImageTap = null;
        toggleImageZoom();
      }, 340);
    }
  }, { passive: false });
  stage.addEventListener("touchcancel", () => { touchGesture = null; lastImageTap = null; });
  function bindZoomControl(button, action) {
    const activate = () => {
      if (button.disabled) return;
      window.clearTimeout(imageClickTimer);
      action();
    };
    button.addEventListener("click", activate);
    // A tap immediately after panning may not generate a synthetic click.
    let tapStart = null;
    button.addEventListener("touchstart", (event) => {
      tapStart = event.touches.length === 1 ? event.changedTouches[0] : null;
    }, { passive: true });
    button.addEventListener("touchcancel", () => { tapStart = null; });
    button.addEventListener("touchend", (event) => {
      const start = tapStart;
      const end = event.changedTouches[0];
      tapStart = null;
      if (!start || !end || start.identifier !== end.identifier || event.touches.length) return;
      if (Math.hypot(end.clientX - start.clientX, end.clientY - start.clientY) > 10) return;
      if (!button.contains(document.elementFromPoint(end.clientX, end.clientY))) return;
      event.preventDefault();
      activate();
    }, { passive: false });
  }
  bindZoomControl(zoomControl, toggleImageZoom);
  bindZoomControl(zoomOut, () => applyImageZoom(Math.ceil(lightboxZoomScale) - 1));
  bindZoomControl(zoomIn, () => applyImageZoom(Math.floor(lightboxZoomScale) + 1));
  lightboxImage.addEventListener("click", (event) => {
    if (suppressImageClick) { event.preventDefault(); suppressImageClick = false; return; }
    window.clearTimeout(imageClickTimer);
    imageClickTimer = window.setTimeout(toggleImageZoom, 340);
  });
  lightboxImage.addEventListener("dblclick", (event) => {
    event.preventDefault();
    window.clearTimeout(imageClickTimer);
    toggleImageZoom();
  });
  let lightboxTouchX = null;
  lightbox.addEventListener("touchstart", (event) => {
    lightboxTouchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  lightbox.addEventListener("touchend", (event) => {
    if (lightboxTouchX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? lightboxTouchX;
    const delta = endX - lightboxTouchX;
    lightboxTouchX = null;
    if (!event.defaultPrevented && Math.abs(delta) > 48 && lightboxZoomScale === 1) showImage(activeIndex + (delta < 0 ? 1 : -1));
  }, { passive: true });
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) dismissLightbox(); });
  lightbox.addEventListener("close", () => { lightboxHistoryEntry = false; });
  window.addEventListener("popstate", (event) => {
    const restoredView = event.state?.portfolioView || viewFromHash();
    if (restoredView !== activePageView) restorePageView(restoredView);
    else if (!event.state?.portfolioOverlay && !projectDialog.open) {
      updateWorkFilters(location.hash.slice(1));
      window.initPortfolioReveals?.();
      if (activePageView === "research") scheduleResearchFocus();
      initWorksSprings();
    }
    const overlay = event.state?.portfolioOverlay;
    if (lightbox.open && overlay !== "lightbox") {
      lightboxHistoryEntry = false;
      closeDialog(lightbox);
    }
    if (projectDialog.open && overlay !== "project" && overlay !== "lightbox") {
      projectHistoryEntry = false;
      closeDialog(projectDialog);
      return;
    }
    if (!projectDialog.open && (overlay === "project" || overlay === "lightbox")) {
      const trigger = document.querySelector(`[data-project="${CSS.escape(event.state.project)}"], [data-professional="${CSS.escape(event.state.project)}"]`);
      if (trigger) openProject(event.state.project, trigger, true);
    }
    if (projectDialog.open && !lightbox.open && overlay === "lightbox") {
      lightboxHistoryEntry = false;
      showImage(Number(event.state.imageIndex) || 0, true);
    }
  });
  lightbox.addEventListener("keydown", (event) => { if (event.key === "ArrowRight") showImage(activeIndex + 1); if (event.key === "ArrowLeft") showImage(activeIndex - 1); });
  const menuButton = $(".menu-toggle");
  const nav = $("#siteNav");
  const navLinks = [...nav.querySelectorAll("a[href^='#']")];
  const pageViews = new Map([...document.querySelectorAll("[data-page-view]")].map((view) => [view.dataset.pageView, view]));
  const viewHashes = { home: "top", academic: "work", professional: "practice", research: "research", about: "about", contact: "contact" };
  const academicFilters = [
    ["work", "All"], ["work-creative", "Creative and Design Projects"], ["work-studies", "Research and Academic Studies"]
  ];
  const researchCategories = [
    { hash: "research-art", label: "Art and Visual Culture Research", category: "Art & visual culture", cover: "assets/images/research-categories/art-and-visual-culture-research.jpeg" },
    { hash: "research-branding", label: "Branding and Marketing Research", category: "Branding & marketing research", cover: "assets/images/research-categories/branding-and-marketing-research.jpeg" },
    { hash: "research-fashion", label: "Fashion and Design Research", category: "Fashion & design research", cover: "assets/images/research-categories/fashion-and-design-research.jpeg" }
  ];
  const professionalFilters = [
    ["practice", "All"],
    ["practice-technical-development", "Apparel CAD And Technical Development"],
    ["practice-garment-design", "Apparel Design"],
    ["practice-visual-communication", "Graphic & Visual Communication"],
    ["practice-textile-surface", "Textile And Surface Design"]
  ];
  const researchFilters = [["research", "All"], ...researchCategories.map(({ hash, label }) => [hash, label])];
  const workFilterGroups = [
    [$("#academicFilters"), academicFilters, "academic"],
    [$("#professionalFilters"), professionalFilters, "professional"],
    [$("#researchFilters"), researchFilters, "research"]
  ];
  const filterRoutes = new Map();
  workFilterGroups.forEach(([container, filters, view]) => {
    container.innerHTML = filters.map(([hash, label]) => {
      filterRoutes.set(hash, view);
      return `<a href="#${hash}" data-view-target="${view}">${esc(label)}</a>`;
    }).join("");
  });
  $("#researchCategoryCards").innerHTML = researchCategories.map(({ hash, label, category, cover }) => {
    const reports = archiveReports.filter((report) => report.category === category);
    return `<a class="work-card work-card--reference-cover" href="#${hash}" data-view-target="research" data-reveal>
      <span class="work-card-visual"><img src="${esc(optimizedImageSrc(cover))}" alt="" loading="lazy" decoding="async"></span>
      <h4>${esc(label)}</h4><p>${reports.length} ${reports.length === 1 ? "report" : "reports"}</p>
    </a>`;
  }).join("");

  function updateWorkFilters(hash) {
    workFilterGroups.forEach(([container, filters]) => {
      const selected = filters.some(([key]) => key === hash) ? hash : filters[0][0];
      container.querySelectorAll("a").forEach((link) => {
        if (link.hash === `#${selected}`) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    });
    $("#creativeProjects").hidden = hash === "work-studies";
    $("#academicResearchCategories").hidden = hash === "work-creative";
    const professionalId = hash.startsWith("practice-") ? hash.slice("practice-".length) : "";
    professional.querySelectorAll("[data-professional]").forEach((card) => {
      card.hidden = Boolean(professionalId && card.dataset.professional !== professionalId);
    });
    const category = researchCategories.find((entry) => entry.hash === hash);
    researchItems.forEach((item) => {
      item.hidden = Boolean(category && item.dataset.researchCategory !== category.category);
    });
    researchTotal.textContent = String(researchItems.filter((item) => !item.hidden).length).padStart(2, "0");
    activeResearch = null;
    document.querySelectorAll(".work-index").forEach((index) => {
      const cards = [...index.querySelectorAll(".work-card, .practice-card")]
        .filter((card) => !card.closest("[hidden]"));
      index.querySelector(".work-filters").style.setProperty("--index-rows", String(Math.max(1, Math.ceil(cards.length / 2))));
      cards.forEach((card, position) => {
        card.toggleAttribute("data-index-offset", position % 2 === 1);
        card.style.setProperty("--card-column", position % 2 ? "3" : "1");
        card.style.setProperty("--card-row", String(Math.floor(position / 2) + 1));
      });
    });
  }
  const hashViews = Object.fromEntries(Object.entries(viewHashes).map(([view, hash]) => [hash, view]));
  const siteFooter = $(".site-footer");
  let activePageView = "home";
  const homepageViews = new Set(["home", "academic", "professional", "features"]);
  const homeNavSections = [
    ["top", "#top"], ["practice", "#practice"], ["work", "#work"],
    ["research", "#work"], ["about", "#about"], ["contact", "#contact"]
  ].map(([id, href]) => ({ section: document.getElementById(id), link: navLinks.find((item) => item.getAttribute("href") === href) })).filter(({ section, link }) => section && link);
  let navFrame = 0;
  const viewFromHash = () => filterRoutes.get(location.hash.slice(1)) || hashViews[location.hash.slice(1)] || "home";
  const updateActiveNav = () => {
    const showingHomepage = activePageView === "home";
    const activeHref = showingHomepage ? null : activePageView === "academic" ? "#work" : activePageView === "professional" ? "#practice" : activePageView === "research" ? "#work" : activePageView === "about" ? "#about" : "#contact";
    const scrolled = showingHomepage
      ? homeNavSections
        .filter(({ section }) => !section.closest("[hidden]") && section.getClientRects().length > 0)
        .filter(({ section }) => section.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .at(-1)?.link
      : null;
    const active = scrolled || navLinks.find((link) => link.getAttribute("href") === (activeHref || "#top"));
    navLinks.forEach((link) => {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  function restorePageView(view = "home", { preserveScroll = false } = {}) {
    activePageView = pageViews.has(view) ? view : "home";
    const showingHomepage = activePageView === "home";
    pageViews.forEach((element, key) => {
      element.hidden = showingHomepage ? !homepageViews.has(key) : key !== activePageView;
    });
    siteFooter.hidden = false;
    document.body.dataset.pageView = activePageView;
    updateActiveNav();
    updateWorkFilters(location.hash.slice(1));
    if (activePageView === "academic" || activePageView === "professional") {
      const cards = activePageView === "academic" ? featured : professional;
      const firstCover = [...cards.children].find((card) => !card.hidden)?.querySelector("img");
      if (firstCover) {
        firstCover.fetchPriority = "high";
        firstCover.loading = "eager";
      }
    }
    const section = activePageView === "academic" || activePageView === "professional"
      ? document.getElementById(viewHashes[activePageView])
      : null;
    const sectionTop = section
      ? section.getBoundingClientRect().top + window.scrollY - document.querySelector(".site-header").offsetHeight - 16
      : 0;
    window.scrollTo({ top: preserveScroll ? window.scrollY : sectionTop, behavior: "instant" });
    window.initPortfolioReveals?.();
    if (activePageView === "research") requestAnimationFrame(scheduleResearchFocus);
    initWorksSprings();
  }
  const navigationMotion = {
    academic: [".work-index", 12, 0],
    professional: [".work-index", 12, 0],
    research: [".research-layout", 10, 0],
    about: [".about-copy", 0, -16],
    contact: [".contact-inner", 20, 0]
  };
  const navigationSpringControls = new WeakMap();
  function animateNavigation(view, filterChange) {
    if (view === "home") return;
    const root = pageViews.get(view);
    const [selector, y, x] = navigationMotion[view] || [".work-index", 12, 0];
    const targets = filterChange
      ? [root.querySelector('.work-filters a[aria-current="page"]')].filter(Boolean)
      : [$(selector, root)].filter(Boolean);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = window.Motion;
    targets.forEach((target, index) => {
      navigationSpringControls.get(target)?.stop();
      if (!reduced && motion?.animate) {
        const offsetY = filterChange ? 8 : y;
        const properties = {opacity:[.001,1], y:[offsetY,0], ...(x ? {x:[x,0]} : {}), ...(view === "contact" ? {scale:[.99,1]} : {})};
        navigationSpringControls.set(target, motion.animate(target, properties, {type:"spring", stiffness:150, damping:30, delay:Math.min(index*.045,.18)}));
      } else {
        const fade = target.animate([{opacity:.35},{opacity:1}], {duration:220, delay:Math.min(index*20,80), easing:"ease-out", fill:"both"});
        fade.id = "portfolio-navigation";
      }
    });
  }
  const worksMotionSetup = new WeakSet();
  const worksMotionQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const worksHoverQuery = matchMedia("(hover: hover) and (pointer: fine)");

  function initWorksSprings() {
    const motion = window.Motion;
    if (!motion?.animate || !motion.inView) return;
    const viewport = { amount: "some", margin: "0px 0px -80px 0px" };
    const spring = (stiffness, damping, delay = 0) => ({ type: "spring", stiffness, damping, delay });
    const enter = (element, y, transition) => motion.animate(element, { opacity: [.001, 1], y: [y, 0] }, transition);
    const animateTabs = (element) => {
      element.classList.add("works-motion-tabs");
      const fade = () => element.animate([{opacity:.2},{opacity:1}], {duration:220, fill:"both", easing:"ease-out"});
      if (worksMotionQuery.matches) { if (worksMotionSetup.has(element)) fade(); else worksMotionSetup.add(element); return; }
      if (!element.getClientRects().length) {
        if (!worksMotionSetup.has(element)) {
          worksMotionSetup.add(element);
          const stop = motion.inView(element, () => { enter(element, 40, spring(150, 30, .1)); stop(); });
        }
        return;
      }
      enter(element, 40, spring(150, 30, .1));
    };
    document.querySelectorAll("#siteNav, .work-filters").forEach((tabs) => {
      if (!tabs.closest("[hidden]")) animateTabs(tabs);
    });
    document.querySelectorAll(".work-index :is(.work-card, .practice-card)").forEach((card) => {
      if (!card.getClientRects().length || card.closest("[hidden]")) return;
      card.removeAttribute("data-reveal");
      card.classList.add("works-motion-card");
      const frame = card.querySelector(".work-card-visual, .practice-visual");
      const image = frame?.querySelector("img");
      const title = card.querySelector("h3, h4");
      const meta = card.querySelector(".work-card-meta");
      if (!frame || !image) return;
      if (worksMotionQuery.matches) {
        card.animate([{opacity:.25},{opacity:1}], {duration:240, fill:"both", easing:"ease-out"});
        return;
      }
      const firstSetup = !worksMotionSetup.has(card);
      if (firstSetup) worksMotionSetup.add(card);

      const words = [];
      if (title && firstSetup) {
        const text = title.textContent;
        title.replaceChildren(...text.split(/(\s+)/).map((part) => {
          if (!part.trim()) return document.createTextNode(part);
          const word = document.createElement("span");
          word.className = "works-motion-word";
          word.textContent = part;
          words.push(word);
          return word;
        }));
      }
      enter(card, 80, spring(150, 30));
      frame.style.clipPath = "inset(0% 0% 100% 0%)";
      words.forEach((word) => { word.style.opacity = ".001"; });
      if (meta) meta.style.opacity = ".001";
      const reveal = () => {
        if (worksMotionQuery.matches) {
          frame.style.clipPath = "";
          words.forEach((word) => { word.style.opacity = ""; });
          if (meta) meta.style.opacity = "";
        } else {
          motion.animate(frame, { clipPath: ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"] }, spring(300, 60, .1));
          words.forEach((word, index) => enter(word, 20, spring(150, 40, .1 + index * .05)));
          if (meta) enter(meta, 20, spring(150, 30, .2));
        }
      };
      if (firstSetup) {
        const stop = motion.inView(card, () => { reveal(); stop(); }, viewport);
      } else reveal();
      let hoverAnimation;
      const setHover = (active) => {
        hoverAnimation?.stop();
        hoverAnimation = motion.animate(image, { scale: active ? 1.3 : 1, filter: active ? "grayscale(1)" : "grayscale(0)" }, spring(300, 60));
      };
      if (firstSetup) {
        card.addEventListener("pointerenter", (event) => {
          if (event.pointerType !== "touch" && worksHoverQuery.matches && !worksMotionQuery.matches) setHover(true);
        });
        card.addEventListener("pointerleave", () => { if (hoverAnimation) setHover(false); });
      }
    });
  }

  function navigatePageView(view, replace = false, hash = viewHashes[view]) {
    if (!pageViews.has(view)) return;
    const filterChange = activePageView === view && location.hash !== `#${hash}`;
    const state = { ...(history.state || {}), portfolioView: view };
    const url = `${location.pathname}${location.search}#${hash}`;
    if (replace) history.replaceState(state, "", url);
    else history.pushState(state, "", url);
    restorePageView(view, { preserveScroll: filterChange });
    animateNavigation(view, filterChange);
  }
  const scheduleActiveNav = () => {
    if (navFrame) return;
  navFrame = requestAnimationFrame(() => { navFrame = 0; if (activePageView === "home") updateActiveNav(); });
  };
  window.addEventListener("scroll", scheduleActiveNav, { passive: true });
  window.addEventListener("resize", scheduleActiveNav);
  history.replaceState({ ...(history.state || {}), portfolioView: viewFromHash() }, "", location.href);
  history.scrollRestoration = "manual";
  restorePageView(viewFromHash());
  document.addEventListener("click", (event) => {
    const routeLink = event.target.closest("a[data-view-target]");
    if (!routeLink || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigatePageView(routeLink.dataset.viewTarget, false, routeLink.hash.slice(1));
  });
  const setMenuOpen = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
  };
  menuButton.addEventListener("click", () => setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  $(".mobile-talk")?.addEventListener("click", () => setMenuOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
    setMenuOpen(false);
    menuButton.focus();
  });
  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `${form.get("enquiry")}: ${form.get("name")}`;
    const body = [`Name: ${form.get("name")}`, `Email: ${form.get("email")}`, `Organisation / University: ${form.get("organisation") || "—"}`, `Enquiry: ${form.get("enquiry")}`, "", form.get("message")].join("\n");
    $("#formNote").textContent = "Your email app should open with this message ready to send.";
    window.location.href = `mailto:omashee68@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
