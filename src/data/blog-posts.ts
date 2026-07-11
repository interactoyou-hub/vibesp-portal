// Cinematic color grading blog content

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  tags: string[];
  readTime: string;
  date: string;
  productCategories: string[];
}

export const blogPosts: BlogPost[] = [
  {
    "slug": "best-bmpcc-luts-cinematic-color-grading",
    "title": "The 9 Best BMPCC LUTs for Cinematic Color Grading in 2026",
    "category": "BMPCC",
    "excerpt": "A complete guide to choosing the right BMPCC LUTs for Blackmagic Pocket Cinema Camera 4K & 6K footage. From Film Gen 5 to BRAW-optimized looks, we break down the cinematic palette options that professional colorists actually use on indie films, music videos, and commercials.",
    "content": "When you shoot on a Blackmagic Pocket Cinema Camera (BMPCC) 4K or 6K, you capture incredibly rich BRAW or ProRes footage with massive dynamic range. But raw log footage looks flat and lifeless straight out of the camera — that's where LUTs come in. A LUT (Look-Up Table) transforms your log footage into a cinematic, finished look in a single click.\n\nIn this guide we walk through the most sought-after BMPCC LUT collections, what makes each one unique, and when to reach for which look. Whether you're grading a moody documentary, a vibrant commercial, or a teal-and-orange blockbuster style, the right LUT can save you hours of manual work and instantly elevate your project.",
    "tags": [
      "BMPCC",
      "LUTs",
      "Color Grading",
      "Blackmagic",
      "Cinematic"
    ],
    "readTime": "8 min",
    "date": "2026-06-12",
    "productCategories": [
      "bmpcc"
    ]
  },
  {
    "slug": "sony-s-log3-luts-complete-guide",
    "title": "Sony S-Log3 LUTs: The Complete Colorist's Guide",
    "category": "Sony",
    "excerpt": "S-Log3 is Sony's most flexible log curve — but unlocking its full cinematic potential requires the right LUT. We compare the top Sony S-Log3 LUT packs for the FX3, FX6, A7S III, and Venice, covering skin tones, dynamic range, and Rec.709 conversion accuracy.",
    "content": "Sony's S-Log3 gamma curve has become the default log workflow for FX3, FX6, A7S III, A1, and Venice shooters. It captures 14+ stops of dynamic range, but the flat, desaturated image it produces needs color grading to look cinematic.\n\nThe challenge: most generic LUTs crush S-Log3 highlights or push skin tones orange. The right S-Log3 LUT pack preserves the extended dynamic range Sony sensors are famous for, while adding a filmic color palette. In this guide we break down what to look for, common pitfalls, and the LUT collections trusted by working colorists.",
    "tags": [
      "Sony",
      "S-Log3",
      "LUTs",
      "Color Grading",
      "FX3",
      "A7S III"
    ],
    "readTime": "10 min",
    "date": "2026-06-08",
    "productCategories": [
      "sony-slog"
    ]
  },
  {
    "slug": "arri-alexa-log-c-luts-hollywood-look",
    "title": "How to Get the ARRI Alexa Hollywood Look with Log-C LUTs",
    "category": "ARRI",
    "excerpt": "ARRI's Log-C is the gold standard for digital cinema. We decode the science behind Arri's color science and show you which Log-C LUTs recreate the warm, organic, \"expensive\" look of Hollywood features shot on Alexa, Alexa Mini, and Amira.",
    "content": "There's a reason ARRI Alexa footage is described as \"expensive\" — it's the legendary highlight roll-off, natural skin tones, and organic color science that has dominated Academy Award-winning cinematography for over a decade. Log-C is ARRI's log curve, and the right LUT can either preserve that magic or destroy it.\n\nIn this article we explore how Log-C LUTs are engineered, why mathematical Rec.709 conversions differ from creative film-look LUTs, and how to choose the right pack for documentaries, commercials, and narrative work.",
    "tags": [
      "ARRI",
      "Alexa",
      "Log-C",
      "LUTs",
      "Cinematic",
      "Hollywood"
    ],
    "readTime": "12 min",
    "date": "2026-06-03",
    "productCategories": [
      "arri"
    ]
  },
  {
    "slug": "red-komodo-ipp2-luts-color-grading",
    "title": "RED Komodo IPP2 LUTs: From RAW to Cinematic in One Click",
    "category": "RED",
    "excerpt": "RED's IPP2 workflow gives you unmatched control over your R3D files — but the right LUT unlocks the cinematic look straight out of the camera. We compare the top RED Komodo, Ranger, and V-Raptor LUT packs for IPP2 and Rec.709 deliverables.",
    "content": "RED cameras have redefined digital cinema since the original RED One. Today's Komodo, V-Raptor, and Ranger lineup uses the IPP2 (Image Processing Pipeline 2) workflow, which offers unprecedented control over highlight roll-off, soft clip, and color science. But to get from flat log to cinematic, you need LUTs designed specifically for RED's IPP2 gamma.\n\nIn this guide we break down the best RED LUT collections for commercial, music video, and narrative workflows — including which LUTs preserve Komodo's famously clean shadows and which push warmer Alexa-like tones.",
    "tags": [
      "RED",
      "Komodo",
      "IPP2",
      "LUTs",
      "R3D",
      "Cinematic"
    ],
    "readTime": "11 min",
    "date": "2026-05-28",
    "productCategories": [
      "red"
    ]
  },
  {
    "slug": "panasonic-v-log-luts-gh5-gh6-s1",
    "title": "Panasonic V-Log LUTs: Cinematic Looks for GH5, GH6, and S1",
    "category": "Panasonic",
    "excerpt": "Panasonic V-Log is a powerful log curve hidden inside the GH5, GH5s, GH6, S1, S1H, and S5. With the right V-Log LUTs, your micro four-thirds mirrorless can deliver film-grade color. Here's the complete guide.",
    "content": "Panasonic's V-Log L curve is one of the most underrated log workflows in the industry. Hidden inside the GH5, GH5s, GH6, S1, S1H, S5, and S5II, V-Log gives you up to 12 stops of dynamic range in a tiny mirrorless body. But its unusual gamma curve means generic LUTs often miss the mark.\n\nIn this article we explore the best V-Log LUT packs engineered specifically for Panasonic color science — including looks optimized for skin tones, golden hour, moody interiors, and vibrant commercial grades.",
    "tags": [
      "Panasonic",
      "V-Log",
      "GH5",
      "GH6",
      "LUTs",
      "Mirrorless"
    ],
    "readTime": "9 min",
    "date": "2026-05-22",
    "productCategories": [
      "panasonic-vlog"
    ]
  },
  {
    "slug": "davinci-resolve-lut-workflow-pro-tips",
    "title": "DaVinci Resolve LUT Workflow: 7 Pro Tips for Faster Color Grading",
    "category": "Workflow",
    "excerpt": "DaVinci Resolve is the industry standard for color grading — but most editors use LUTs the wrong way. Learn how professional colorists structure their LUT folders, apply LUTs in nodes vs color page, and stack LUTs with manual grades for repeatable results.",
    "content": "DaVinci Resolve's color page is the most powerful grading environment in the industry. But the way you apply LUTs dramatically affects your speed and quality. In this guide we cover the workflow that professional colorists use on feature films and commercials: how to organize LUTs in the LUT browser, when to use LUTs in nodes versus the timeline, how to combine technical and creative LUTs, and how to版本 control your grades.",
    "tags": [
      "DaVinci Resolve",
      "LUTs",
      "Color Grading",
      "Workflow",
      "Tutorial"
    ],
    "readTime": "14 min",
    "date": "2026-05-15",
    "productCategories": []
  },
  {
    "slug": "cinematic-color-grading-beginner-to-pro",
    "title": "Cinematic Color Grading: From Beginner to Pro in 2026",
    "category": "Education",
    "excerpt": "What separates amateur color grading from cinematic? It's not just about LUTs. We break down the fundamentals — log vs Rec.709, color spaces, scopes, primary vs secondary correction — and show you the fastest path from flat footage to Hollywood-quality grades.",
    "content": "Color grading is the final layer of cinematic storytelling. Done right, it elevates a $2,000 camera to look like a $50,000 cinema body. Done wrong, it makes a $50,000 camera look amateur. In this comprehensive guide we walk through everything a filmmaker needs to know in 2026: log workflows, color spaces (Rec.709 vs Rec.2020 vs DCI-P3), reading scopes, primary correction, secondary grading, look development with LUTs, and exporting for streaming platforms.",
    "tags": [
      "Color Grading",
      "Cinematic",
      "Tutorial",
      "LUTs",
      "Education"
    ],
    "readTime": "18 min",
    "date": "2026-05-08",
    "productCategories": []
  },
  {
    "slug": "best-luts-for-wedding-videography",
    "title": "The Best LUTs for Wedding Videography in 2026",
    "category": "Wedding",
    "excerpt": "Wedding videography demands LUTs that flatter skin tones, preserve dress detail, and deliver consistent looks across changing light. We round up the most-loved LUT packs for wedding filmmakers — from golden hour ceremonies to moody receptions.",
    "content": "Wedding videography is one of the most demanding genres in filmmaking. You're chasing light that changes every 30 minutes, shooting white dresses next to black tuxedos, and your clients expect every shot to look like a fairytale. The right LUT pack can save you hours in post and give you a consistent signature look.\n\nIn this guide we cover the best wedding LUT collections — focusing on natural skin tones, romantic warm undertones, soft pastel highlights, and the clean vintage film looks that wedding clients love in 2026.",
    "tags": [
      "Wedding",
      "LUTs",
      "Videography",
      "Cinematic",
      "Skin Tones"
    ],
    "readTime": "10 min",
    "date": "2026-05-01",
    "productCategories": []
  },
  {
    "slug": "canon-log-luts-c200-r5-c70",
    "title": "Canon Log LUTs: Cinematic Looks for C200, R5, and C70",
    "category": "Canon",
    "excerpt": "Canon Log 2 and Log 3 give Canon shooters incredible latitude — but the wrong LUT can make Canon footage look oversaturated or magenta. We break down the best Canon Log LUT packs for the C200, C70, R5, R5C, and R6II.",
    "content": "Canon's cinema lineup — the C200, C70, C300 III, and the hybrid R5, R5C, R6II — all use Canon Log 2 or Canon Log 3. These log curves deliver 12+ stops of dynamic range with famously flattering skin tones. But Canon color science has a warm bias that fights with generic LUTs designed for Sony or ARRI footage.\n\nIn this guide we explore the best Canon Log LUT collections — engineered to preserve Canon's natural skin tones while delivering cinematic contrast and color.",
    "tags": [
      "Canon",
      "Canon Log",
      "LUTs",
      "C200",
      "R5",
      "C70"
    ],
    "readTime": "9 min",
    "date": "2026-04-24",
    "productCategories": [
      "canon-log"
    ]
  },
  {
    "slug": "dji-drone-luts-aerial-cinematic",
    "title": "DJI Drone LUTs: Cinematic Aerial Color Grading",
    "category": "Drones",
    "excerpt": "Aerial footage from DJI Mavic 3, Air 3, and Inspire 3 looks stunning in D-Log — but needs LUTs engineered for sky gradients, foliage, and the unique dynamic range of drone sensors. Here are the best DJI drone LUT packs for cinematic aerial work.",
    "content": "Drone footage is one of the most powerful cinematic tools of the last decade. But D-Log and D-Log M footage from DJI Mavic 3, Air 3, Mini 4 Pro, and Inspire 3 needs careful grading. Skies blow out easily, foliage shifts weird colors, and the small sensor limits shadow recovery. The right drone LUT pack is engineered for these specific challenges.",
    "content_extra": "",
    "tags": [
      "DJI",
      "Drones",
      "Aerial",
      "LUTs",
      "Cinematic"
    ],
    "readTime": "7 min",
    "date": "2026-04-18",
    "productCategories": [
      "dji-drones"
    ]
  }
];
