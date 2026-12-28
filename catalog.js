(() => {
  const pageNumbers = [2, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27];
  const fragaPages = pageNumbers.map((number) => ({
    src: `assets/images/fragaligence/pages/page-${String(number).padStart(2, "0")}.jpg`,
    label: `Portfolio page ${String(number).padStart(2, "0")}`,
    group: "Portfolio pages"
  }));

  const fragaShoot = [
    ["vulnerability", "Vulnerability", 7], ["anxiety", "Anxiety", 11],
    ["insecurity", "Insecurity", 9], ["resilience", "Resilience", 9],
    ["healing", "Healing", 10], ["acceptance", "Acceptance", 11]
  ].flatMap(([key, title, count]) => Array.from({ length: count }, (_, index) => ({
    src: `assets/images/fragaligence/looks/${key}/photo-${String(index + 1).padStart(2, "0")}.jpg`,
    label: `${title} — photoshoot ${String(index + 1).padStart(2, "0")}`,
    group: `Lookbook / ${title}`
  })));
  const fragaSketches = Array.from({ length: 5 }, (_, index) => ({
    src: `assets/images/fragaligence/sketches/sketch-${String(index + 1).padStart(2, "0")}.png`,
    label: `Thumbnail Sketch ${String(index + 1).padStart(2, "0")}`,
    group: "Sketchbook"
  }));
  const geometrySequence = [
    ["01-front.jpg", "Front"], ["02-concept-board.jpg", "Concept Board"],
    ["09-collection-lineup-detail.webp", "Collection Lineup Detail"],
    ["03-brand-board.jpg", "Brand Board"], ["04-consumer-board.jpg", "Consumer Board"],
    ["05-mood-board.jpg", "Mood Board"], ["06-season-board.jpg", "Season Board"],
    ["07-colour-palette.jpg", "Colour Palette"], ["08-collection-lineup.jpg", "Collection Lineup"]
  ].map(([file, label]) => ({ src: `assets/images/geometry/${file}`, label, group: "Collection Development" }));

  const neuroSequence = [
    ["01-concept-board.jpg", "Concept Board"], ["04-makara-texture-study.jpg", "Architectural Lace and Makara Texture Study"],
    ["02-makara-motif-extraction.jpg", "Makara Motif Extraction"], ["03-material-direction.jpg", "Material Direction"],
    ["05-makara-pattern.jpg", "Makara Tail-Inspired Organic Pattern"], ["06-fabric-manipulation.jpg", "Fabric Manipulation Moodboard"],
    ["07-fabric-experiments.jpg", "Fashion Fabric Experimentation"], ["08-sketches.jpg", "Thumbnail Sketches"],
    ["09-collection-lineup.jpg", "Range Board"], ["10-development-board.jpg", "Collection Development"],
    ["11-development-look.jpg", "Look Development Board"], ["12-look-03-cad.jpg", "Look 03 Technical Development"],
    ["13-look-05-cad.jpg", "Look 05 Technical Development"]
  ].map(([file, label]) => ({ src: `assets/images/neuromagination/${file}`, label, group: "Concept and development" }));
  const neuroPhotos = Array.from({ length: 10 }, (_, index) => ({
    src: `assets/images/neuromagination/photoshoot-${String(index + 1).padStart(2, "0")}.jpg`,
    label: `Neuromagination photoshoot ${String(index + 1).padStart(2, "0")}`,
    group: "Fashion shoot"
  }));

  const visualCommunicationSections = [
    {
      title: "Pure Xpressions",
      description: "Skincare campaign artwork and its outdoor placement.",
      cards: [
        { title: "Always with you Honey.", images: [
          {"src": "assets/images/visual-communication/pure-xpressions-always-with-you.png", "view": "Campaign Artwork"},
          {"src": "assets/work/visual-communication/skincare-brand-billboar-mockup.jpg", "view": "Outdoor Placement"}
        ] }
      ]
    },
    {
      title: "Fiberglass Brand",
      description: "Product advertising and company profile design for Machlens.",
      cards: [
        { title: "Luxury Bathtub Promotion", images: [
          {"src": "assets/work/visual-communication/fiberglass-brand-instgram-post-bath-tub-2.jpg", "view": "Bathtub Advertisement"}
        ] },
        { title: "Company Profile", images: [
          {"src": "assets/images/visual-communication/fiberglass/profile-01.jpg", "view": "Cover"},
          {"src": "assets/images/visual-communication/fiberglass/profile-16.jpg", "view": "Closing Page"}
        ] },
        { title: "Company Story", images: [
          {"src": "assets/images/visual-communication/fiberglass/profile-04.jpg", "view": "About the Company"},
          {"src": "assets/images/visual-communication/fiberglass/profile-05.jpg", "view": "Vision, Mission and Values"}
        ] },
        { title: "Objectives and Strengths", images: [
          {"src": "assets/images/visual-communication/fiberglass/profile-07.jpg", "view": "Company Objectives"},
          {"src": "assets/images/visual-communication/fiberglass/profile-08.jpg", "view": "Company Strengths"}
        ] },
        { title: "Fiberglass Products", images: [
          {"src": "assets/images/visual-communication/fiberglass/profile-09.jpg", "view": "Product Range"}
        ] },
        { title: "Fiberglass Services", images: [
          {"src": "assets/images/visual-communication/fiberglass/profile-10.jpg", "view": "Services Overview"}
        ] }
      ]
    },
    {
      title: "Bag Technical Drawings",
      description: "Construction drawings for four bag designs.",
      cards: [
        { title: "Backpack", images: [
          {"src": "assets/work/visual-communication/other-technical-cads-back-pack.jpg", "view": "Front, Back and Interior"}
        ] },
        { title: "Duffel Bags", images: [
          {"src": "assets/work/visual-communication/other-technical-cads-bags.jpg", "view": "Exterior and Open View"},
          {"src": "assets/work/visual-communication/other-technical-cads-duffel-bag.jpg", "view": "Front, Top and Interior"}
        ] },
        { title: "Convertible Duffel Backpack", images: [
          {"src": "assets/work/visual-communication/other-technical-cads-duffle-back-pack.jpg", "view": "Front, Strap and Interior Views"}
        ] }
      ]
    },
    {
      title: "Skincare Brand",
      description: "Packaging, stationery, merchandise and digital design for Pure Xpressions.",
      cards: [
        { title: "Brand Brochure", images: [
          {"src": "assets/work/visual-communication/skincare-brand-brochure-mockup.jpg", "view": "Brochure Presentation"},
          {"src": "assets/work/visual-communication/skincare-brand-front-design.jpg", "view": "Front Design"},
          {"src": "assets/work/visual-communication/skincare-brand-back-design.jpg", "view": "Back Design"}
        ] },
        { title: "Product Packaging", images: [
          {"src": "assets/work/visual-communication/skincare-brand-front.jpg", "view": "Front Panel"},
          {"src": "assets/work/visual-communication/skincare-brand-back.jpg", "view": "Back Panel"}
        ] },
        { title: "Business Cards", images: [
          {"src": "assets/work/visual-communication/skincare-brand-mockup-1-of-brand.jpg", "view": "Front and Back"},
          {"src": "assets/work/visual-communication/skincare-brand-mock-up-with-design.jpg", "view": "Card Presentation"},
          {"src": "assets/work/visual-communication/skincare-brand-mockup-2-of-brand.jpg", "view": "Card Detail"}
        ] },
        { title: "Letterhead", images: [
          {"src": "assets/work/visual-communication/skincare-brand-letter-head.jpg", "view": "Letterhead Design"}
        ] },
        { title: "Notebook", images: [
          {"src": "assets/work/visual-communication/skincare-brand-diary.jpg", "view": "Notebook Cover"}
        ] },
        { title: "Branded Tote Bags", images: [
          {"src": "assets/work/visual-communication/skincare-brand-bag.jpg", "view": "Kraft Tote"},
          {"src": "assets/work/visual-communication/skincare-brand-pure-xpressions-mockup-2.jpg", "view": "Canvas Tote"}
        ] },
        { title: "Cap and T-Shirt", images: [
          {"src": "assets/work/visual-communication/skincare-brand-cap-mockup-with-design.jpg", "view": "Embroidered Cap"},
          {"src": "assets/work/visual-communication/skincare-brand-mockup-of-t-shirt-and-cap-with-design.jpg", "view": "Cap and T-Shirt Worn Together"},
          {"src": "assets/work/visual-communication/skincare-brand-mockup-with-design.jpg", "view": "Printed T-Shirt"}
        ] },
        { title: "Ceramic Mugs", images: [
          {"src": "assets/work/visual-communication/skincare-brand-mug-mockup.jpg", "view": "Branded Mug Pair"}
        ] },
        { title: "Skincare Banner", images: [
          {"src": "assets/work/visual-communication/skincare-brand-banner.jpg", "view": "Banner Design"}
        ] },
        { title: "Honey Print Advertisement", images: [
          {"src": "assets/work/visual-communication/skincare-brand-poster.jpg", "view": "Print Artwork"}
        ] },
        { title: "Editorial Advertising", images: [
          {"src": "assets/work/visual-communication/skincare-brand-paper-advertisment-mock-up.jpg", "view": "Print Advertisement"},
          {"src": "assets/work/visual-communication/skincare-brand-pure-xpressions.jpg", "view": "Magazine Spread"}
        ] },
        { title: "Website Design", images: [
          {"src": "assets/work/visual-communication/skincare-brand-mockup-with-design-web-page.jpg", "view": "Website on a Laptop"},
          {"src": "assets/work/visual-communication/skincare-brand-web-page-layout.jpg", "view": "Homepage Layout"}
        ] }
      ]
    }
  ];

  // Keep each design inside the client's requested Pure Xpressions sequence.
  const pureXpressions = visualCommunicationSections.find((section) => section.title === "Pure Xpressions");
  const skincare = visualCommunicationSections.find((section) => section.title === "Skincare Brand");
  const card = (title) => skincare.cards.find((item) => item.title === title);
  pureXpressions.description = "Skincare branding, stationery, merchandise, advertising and digital design.";
  pureXpressions.cards[0].title = "Billboards";
  pureXpressions.cards[0].images[0].view = "Always with you Honey.";
  card("Brand Brochure").title = "Brochure";
  const businessCard = card("Product Packaging");
  businessCard.title = "Business Card";
  businessCard.images[0].view = "Front";
  businessCard.images[1].view = "Back";
  const fileFolder = card("Business Cards");
  const leafCard = fileFolder.images.find((image) => image.src.endsWith("skincare-brand-mock-up-with-design.jpg"));
  businessCard.images.push({ ...leafCard, view: "Cards on a Leaf" });
  fileFolder.title = "File Folder";
  fileFolder.images = fileFolder.images.filter((image) => image !== leafCard);
  fileFolder.images[0].view = "Folder and Insert";
  fileFolder.images[1].view = "Folder Detail";
  card("Branded Tote Bags").title = "Tote Bags";
  const capAndShirt = card("Cap and T-Shirt");
  capAndShirt.images = [capAndShirt.images[1], capAndShirt.images[2], capAndShirt.images[0]];
  card("Ceramic Mugs").title = "Mug";
  card("Skincare Banner").title = "Banner";
  const printAd = card("Honey Print Advertisement");
  const editorial = card("Editorial Advertising");
  editorial.images.unshift(...printAd.images);
  pureXpressions.cards.push(...skincare.cards.filter((item) => item !== printAd));
  visualCommunicationSections.splice(visualCommunicationSections.indexOf(skincare), 1);
  visualCommunicationSections.find((section) => section.title === "Bag Technical Drawings").title = "General Technical Drawings";

  window.SITE_DATA = {
    projects: [
      {
        id: "fragaligence", title: "Fragaligence", category: "Womenswear collection / Kintsugi",
        cover: "assets/images/fragaligence-home-card.jpg",
        alt: "Fragaligence concept artwork pairing a blurred fashion figure with circular silhouette studies",
        summary: "A conceptual womenswear collection exploring emotional imperfection through Kintsugi. Vulnerability, anxiety, insecurity, resilience, healing and acceptance become experimental silhouettes, distressed surfaces and expressive fabric details.",
        cardSummary: "A Kintsugi-inspired collection about emotional healing.",
        images: [...fragaPages, ...fragaShoot, ...fragaSketches],
        links: [
          { label: "View the interactive lookbook", href: "https://heyzine.com/flip-book/e895ae4bf4.html", external: true },
          { label: "Download the lookbook PDF", href: "assets/reports/fragaligence-lookbook.pdf", download: true }
        ]
      },
      {
        id: "geometry", title: "Geometry", category: "Concept collection / Silhouette",
        cover: "assets/images/geometry-home-card.jpg",
        alt: "Geometry concept collage with sculptural form studies, contrasting colour rings and portrait details",
        summary: "This project explores the relationship between geometry, exaggerated silhouettes, sculptural volumes and unconventional forms, inspired by Gareth Pugh’s avant-garde design philosophy. Drawing on bold shapes, dramatic proportions and contrasting dark tones, the conceptual collection comes to life through fashion illustration, watercolour, mixed media and experimental drawing techniques.",
        cardSummary: "A concept collection exploring bold geometry and sculptural silhouettes.",
        images: geometrySequence
      },
      {
        id: "neuromagination", title: "Neuromagination", category: "Concept collection / Cultural research",
        cover: "assets/images/neuromagination/01-concept-board.jpg",
        alt: "Opening concept board for Neuromagination, exploring the Makara motif and collection direction",
        summary: "A conceptual fashion collection exploring Neuromagination through the reinterpretation of the traditional Sri Lankan Makara motif. It blends cultural heritage, contemporary luxury aesthetics, batik techniques and experimental textile manipulations to create imaginative, sculptural silhouettes for the avant-garde fashion label Eclipse.",
        cardSummary: "Sri Lankan Makara heritage reimagined through experimental fashion.",
        images: [...neuroSequence, ...neuroPhotos]
      }
    ],
    professional: [
      {
        id: "garment-design", title: "Commercial Apparel Design", category: "Garment concepts / Collection development",
        description: "Commercial garment concepts for fashion brands, spanning denims and hypertwills, modest wear and streetwear. The work develops silhouettes, embellishment, fabric detail and product presentation from client direction.",
        cardDescription: "Womenswear concepts across denim, modest wear and contemporary streetwear.",
        cover: "assets/images/commercial-apparel-design.png",
        coverAlt: "Selected commercial apparel design from Ashira’s client work"
      },
      {
        id: "technical-development", title: "Apparel CAD & Technical Development", category: "Technical drawings / Tech packs",
        description: "Technical garment drawings, colourways and product-development pages prepared for review and production. The archive includes denim, sportswear, casualwear, cycling and sample work.",
        cardDescription: "Apparel drawings, colourways and technical packs for product development.",
        cover: "assets/images/apparel-cad-range-plan.png",
        coverAlt: "Technical apparel CAD and development sheet"
      },
      {
        id: "textile-surface", title: "Textile & surface design", category: "Appliqué / Embroidery / Print",
        description: "Surface ideas developed across appliqué placement, embroidery, repeat patterns and garment graphics. The collection view keeps style groups together so details can be compared at a useful scale.",
        cardDescription: "Surface work across embroidery, print, repeat patterns and appliqué.",
        cover: "assets/images/textile-surface-design.png",
        coverAlt: "Appliqué and textile surface design sample"
      },
      {
        id: "visual-communication", title: "Graphic & Visual Communication", category: "Branding / Digital content",
        description: "Visual systems and campaign material for brand communication, including skincare branding, digital layouts, business-profile work and product graphics.",
        cardDescription: "Brand identities, campaign systems and digital communication across print and screen.",
        coverAlt: "Pure Xpressions skincare brand communication sample",
        artworkSections: visualCommunicationSections,
        links: [{ label: "Download the Fiberglass Company Profile PDF", href: "assets/work/pdf/fiberglass-business-profile.pdf", download: true }]
      }
    ],
    reports: [
      {
        title: "The Nodes of Emotion and Fashion",
        subtitle: "Psychological Influences of Clothing Choices",
        description: "An exploration of the psychological, emotional and social factors that influence how people choose and interact with clothing.",
        type: "Fashion psychology / Consumer behaviour / Fashion design",
        cover: "assets/reports/covers/nodes-of-emotion.jpg", pdf: "assets/reports/nodes-of-emotion.pdf", category: "Fashion & design research"
      },
      {
        title: "Fashion and Textile Practices",
        subtitle: "Historical to contemporary contexts",
        description: "A study of clothing and textile practices as they develop from historical traditions into contemporary design and innovation.",
        type: "Fashion / Textile practice / Historical research",
        cover: "assets/reports/covers/fashion-and-textile-practices.jpg", pdf: "assets/reports/fashion-and-textile-practices.pdf", category: "Fashion & design research"
      },
      {
        title: "Influence of Cubism on Modern Art",
        subtitle: "Pablo Picasso and the contexts around Cubism",
        description: "An investigation of Cubism’s influence on modern art and the historical, social and cultural contexts that shaped the movement.",
        type: "Art history / Visual culture / Contextual research",
        cover: "assets/reports/covers/influence-of-cubism.jpg", pdf: "assets/reports/influence-of-cubism.pdf", category: "Art & visual culture"
      },
      {
        title: "Balenciaga",
        subtitle: "Brand identity, strategy and market position",
        description: "A brand study covering Balenciaga’s history, identity, creative direction, products, marketing, audiences and seasonal positioning.",
        type: "Fashion brand research / Marketing / Consumer analysis",
        cover: "assets/reports/covers/balenciaga-research.jpg", pdf: "assets/reports/balenciaga-research.pdf", category: "Fashion & design research"
      },
      {
        title: "Nike’s Digital Marketing Techniques",
        subtitle: "Engagement and brand-building online",
        description: "A secondary-research case study of social media, online advertising, customer engagement and digital brand-building.",
        type: "Digital marketing / Qualitative / Case study",
        cover: "assets/reports/covers/nike-digital-marketing.jpg", pdf: "assets/reports/nike-digital-marketing.pdf", category: "Branding & marketing research"
      },
      {
        title: "Branding and Identity",
        subtitle: "Personal, international and local brands",
        description: "A mixed-methods comparison of brand histories, visual identities, marketing and consumer perceptions using secondary research, questionnaires and an interview.",
        type: "Brand identity / Comparative analysis / Primary & secondary research",
        cover: "assets/reports/covers/brand-identity-research.jpg", pdf: "assets/reports/brand-identity-research.pdf", category: "Branding & marketing research"
      }
    ]
  };
})();



