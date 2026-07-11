// SEO keyword dictionaries for massive sitemap generation
// Total combinations: 9 brands × ~30 models × 50 looks × 20 use-cases × 5 software = ~1.35M possible URLs
// We'll generate 500K+ of the most relevant ones

export interface Brand {
  slug: string;
  label: string;
  fullLabel: string;
  models: Model[];
  description: string;
}

export interface Model {
  slug: string;
  label: string;
  fullLabel: string;
  logProfile: string;
  year?: string;
}

export interface Look {
  slug: string;
  label: string;
  description: string;
  palette: string;
}

export interface UseCase {
  slug: string;
  label: string;
  description: string;
}

export interface Software {
  slug: string;
  label: string;
  extension: string;
}

// === 9 CAMERA BRANDS ===
export const brands: Brand[] = [
  {
    slug: "bmpcc",
    label: "BMPCC",
    fullLabel: "Blackmagic Pocket Cinema Camera",
    description:
      "Blackmagic Pocket Cinema Camera LUTs designed for BRAW and Blackmagic Film Gen 5 color science. Optimized for the BMPCC 4K, 6K, 6K Pro, and 6K G2.",
    models: [
      { slug: "bmpcc-4k", label: "BMPCC 4K", fullLabel: "Blackmagic Pocket Cinema Camera 4K", logProfile: "BRAW Film Gen 5" },
      { slug: "bmpcc-6k", label: "BMPCC 6K", fullLabel: "Blackmagic Pocket Cinema Camera 6K", logProfile: "BRAW Film Gen 5" },
      { slug: "bmpcc-6k-pro", label: "BMPCC 6K Pro", fullLabel: "Blackmagic Pocket Cinema Camera 6K Pro", logProfile: "BRAW Film Gen 5" },
      { slug: "bmpcc-6k-g2", label: "BMPCC 6K G2", fullLabel: "Blackmagic Pocket Cinema Camera 6K G2", logProfile: "BRAW Film Gen 5" },
      { slug: "bmpcc-4k-pro", label: "BMPCC 4K Pro", fullLabel: "Blackmagic Pocket Cinema Camera 4K Pro", logProfile: "BRAW Film Gen 5" },
    ],
  },
  {
    slug: "sony",
    label: "Sony",
    fullLabel: "Sony Cinema Line",
    description:
      "Sony S-Log2, S-Log3, and Hybrid Log-Gamma LUTs engineered for the FX3, FX6, FX9, A7S III, A1, A7IV, and Venice cinema cameras.",
    models: [
      { slug: "fx3", label: "FX3", fullLabel: "Sony FX3", logProfile: "S-Log3" },
      { slug: "fx6", label: "FX6", fullLabel: "Sony FX6", logProfile: "S-Log3" },
      { slug: "fx9", label: "FX9", fullLabel: "Sony FX9", logProfile: "S-Log3" },
      { slug: "a7s-iii", label: "A7S III", fullLabel: "Sony A7S III", logProfile: "S-Log3" },
      { slug: "a7s-ii", label: "A7S II", fullLabel: "Sony A7S II", logProfile: "S-Log3" },
      { slug: "a1", label: "A1", fullLabel: "Sony A1", logProfile: "S-Log3" },
      { slug: "a7-iv", label: "A7 IV", fullLabel: "Sony A7 IV", logProfile: "S-Log3" },
      { slug: "a7-iii", label: "A7 III", fullLabel: "Sony A7 III", logProfile: "S-Log3" },
      { slug: "venice", label: "Venice", fullLabel: "Sony Venice", logProfile: "S-Log3" },
      { slug: "venice-2", label: "Venice 2", fullLabel: "Sony Venice 2", logProfile: "S-Log3" },
      { slug: "zv-e1", label: "ZV-E1", fullLabel: "Sony ZV-E1", logProfile: "S-Log3" },
      { slug: "fx30", label: "FX30", fullLabel: "Sony FX30", logProfile: "S-Log3" },
    ],
  },
  {
    slug: "arri",
    label: "ARRI",
    fullLabel: "ARRI Alexa",
    description:
      "ARRI Alexa Log-C LUTs preserving the legendary ARRI color science, highlight roll-off, and natural skin tones. Built for Alexa, Alexa Mini, Amira, and Alexa 35.",
    models: [
      { slug: "alexa", label: "Alexa", fullLabel: "ARRI Alexa", logProfile: "Log-C" },
      { slug: "alexa-mini", label: "Alexa Mini", fullLabel: "ARRI Alexa Mini", logProfile: "Log-C" },
      { slug: "alexa-mini-lf", label: "Alexa Mini LF", fullLabel: "ARRI Alexa Mini LF", logProfile: "Log-C" },
      { slug: "alexa-35", label: "Alexa 35", fullLabel: "ARRI Alexa 35", logProfile: "Log-C4" },
      { slug: "amira", label: "Amira", fullLabel: "ARRI Amira", logProfile: "Log-C" },
      { slug: "alexa-lf", label: "Alexa LF", fullLabel: "ARRI Alexa LF", logProfile: "Log-C" },
      { slug: "alexa-sxt", label: "Alexa SXT", fullLabel: "ARRI Alexa SXT", logProfile: "Log-C" },
    ],
  },
  {
    slug: "red",
    label: "RED",
    fullLabel: "RED Digital Cinema",
    description:
      "RED IPP2 LUTs for Komodo, Komodo-X, V-Raptor, Ranger, and Epic-W. Engineered for REDCode RAW and the IPP2 image processing pipeline.",
    models: [
      { slug: "komodo", label: "Komodo", fullLabel: "RED Komodo 6K", logProfile: "REDLogFilm IPP2" },
      { slug: "komodo-x", label: "Komodo-X", fullLabel: "RED Komodo-X 6K", logProfile: "REDLogFilm IPP2" },
      { slug: "v-raptor", label: "V-Raptor", fullLabel: "RED V-Raptor 8K", logProfile: "REDLogFilm IPP2" },
      { slug: "v-raptor-xl", label: "V-Raptor XL", fullLabel: "RED V-Raptor XL 8K", logProfile: "REDLogFilm IPP2" },
      { slug: "ranger", label: "Ranger", fullLabel: "RED Ranger", logProfile: "REDLogFilm IPP2" },
      { slug: "epic-w", label: "Epic-W", fullLabel: "RED Epic-W 5K", logProfile: "REDLogFilm IPP2" },
      { slug: "monstro", label: "Monstro", fullLabel: "RED Monstro 8K", logProfile: "REDLogFilm IPP2" },
      { slug: "dragon-x", label: "Dragon-X", fullLabel: "RED Dragon-X 6K", logProfile: "REDLogFilm IPP2" },
    ],
  },
  {
    slug: "canon",
    label: "Canon",
    fullLabel: "Canon Cinema EOS",
    description:
      "Canon Log 2, Log 3, and C-Log LUTs for the C70, C200, C300 Mark III, C500 Mark II, R5, R5C, R6 Mark II, and R3. Preserves Canon's renowned skin tone science.",
    models: [
      { slug: "c70", label: "C70", fullLabel: "Canon EOS C70", logProfile: "Canon Log 3" },
      { slug: "c200", label: "C200", fullLabel: "Canon EOS C200", logProfile: "Canon Log 3" },
      { slug: "c300-mk3", label: "C300 Mark III", fullLabel: "Canon EOS C300 Mark III", logProfile: "Canon Log 3" },
      { slug: "c500-mk2", label: "C500 Mark II", fullLabel: "Canon EOS C500 Mark II", logProfile: "Canon Log 3" },
      { slug: "r5", label: "R5", fullLabel: "Canon EOS R5", logProfile: "Canon Log 3" },
      { slug: "r5c", label: "R5C", fullLabel: "Canon EOS R5C", logProfile: "Canon Log 3" },
      { slug: "r6-mk2", label: "R6 Mark II", fullLabel: "Canon EOS R6 Mark II", logProfile: "Canon Log 3" },
      { slug: "r3", label: "R3", fullLabel: "Canon EOS R3", logProfile: "Canon Log 3" },
      { slug: "1dx-mk3", label: "1DX Mark III", fullLabel: "Canon EOS 1DX Mark III", logProfile: "Canon Log 3" },
      { slug: "xc10", label: "XC10", fullLabel: "Canon XC10", logProfile: "Canon Log" },
    ],
  },
  {
    slug: "panasonic",
    label: "Panasonic",
    fullLabel: "Panasonic Lumix & Cinema",
    description:
      "Panasonic V-Log, V-Log L, and V709 LUTs for the GH5, GH5s, GH6, S1, S1H, S5, S5II, S5IIX, and BGH1. Engineered for the unique V-Log gamma curve.",
    models: [
      { slug: "gh5", label: "GH5", fullLabel: "Panasonic Lumix GH5", logProfile: "V-Log L" },
      { slug: "gh5s", label: "GH5s", fullLabel: "Panasonic Lumix GH5s", logProfile: "V-Log L" },
      { slug: "gh6", label: "GH6", fullLabel: "Panasonic Lumix GH6", logProfile: "V-Log" },
      { slug: "gh7", label: "GH7", fullLabel: "Panasonic Lumix GH7", logProfile: "V-Log" },
      { slug: "s1", label: "S1", fullLabel: "Panasonic Lumix S1", logProfile: "V-Log L" },
      { slug: "s1h", label: "S1H", fullLabel: "Panasonic Lumix S1H", logProfile: "V-Log" },
      { slug: "s5", label: "S5", fullLabel: "Panasonic Lumix S5", logProfile: "V-Log L" },
      { slug: "s5ii", label: "S5II", fullLabel: "Panasonic Lumix S5II", logProfile: "V-Log" },
      { slug: "s5iix", label: "S5IIX", fullLabel: "Panasonic Lumix S5IIX", logProfile: "V-Log" },
      { slug: "bgh1", label: "BGH1", fullLabel: "Panasonic BGH1", logProfile: "V-Log" },
    ],
  },
  {
    slug: "dji-drones",
    label: "DJI Drones",
    fullLabel: "DJI Aerial",
    description:
      "DJI D-Log and D-Log M LUTs engineered for aerial footage. Optimized for sky gradients, foliage, and the unique dynamic range of drone sensors.",
    models: [
      { slug: "mavic-3-cine", label: "Mavic 3 Cine", fullLabel: "DJI Mavic 3 Cine", logProfile: "D-Log" },
      { slug: "mavic-3-pro", label: "Mavic 3 Pro", fullLabel: "DJI Mavic 3 Pro", logProfile: "D-Log M" },
      { slug: "air-3", label: "Air 3", fullLabel: "DJI Air 3", logProfile: "D-Log M" },
      { slug: "mini-4-pro", label: "Mini 4 Pro", fullLabel: "DJI Mini 4 Pro", logProfile: "D-Log M" },
      { slug: "mini-5-pro", label: "Mini 5 Pro", fullLabel: "DJI Mini 5 Pro", logProfile: "D-Log M" },
      { slug: "inspire-3", label: "Inspire 3", fullLabel: "DJI Inspire 3", logProfile: "D-Log" },
      { slug: "fpv", label: "FPV", fullLabel: "DJI FPV", logProfile: "D-Log M" },
      { slug: "avata-2", label: "Avata 2", fullLabel: "DJI Avata 2", logProfile: "D-Log M" },
    ],
  },
  {
    slug: "gopro",
    label: "GoPro",
    fullLabel: "GoPro Action Cameras",
    description:
      "GoPro Protune and GoPro Log LUTs for Hero 11, Hero 12, Hero 13, and the Hero Black series. Built for action footage with flat Protune profile.",
    models: [
      { slug: "hero-13-black", label: "Hero 13 Black", fullLabel: "GoPro Hero 13 Black", logProfile: "GoPro Log" },
      { slug: "hero-12-black", label: "Hero 12 Black", fullLabel: "GoPro Hero 12 Black", logProfile: "GoPro Log" },
      { slug: "hero-11-black", label: "Hero 11 Black", fullLabel: "GoPro Hero 11 Black", logProfile: "GoPro Log" },
      { slug: "hero-10-black", label: "Hero 10 Black", fullLabel: "GoPro Hero 10 Black", logProfile: "Protune Flat" },
      { slug: "hero-9-black", label: "Hero 9 Black", fullLabel: "GoPro Hero 9 Black", logProfile: "Protune Flat" },
      { slug: "fusion", label: "Fusion", fullLabel: "GoPro Fusion 360", logProfile: "Protune Flat" },
    ],
  },
  {
    slug: "zcam",
    label: "Z CAM",
    fullLabel: "Z CAM Cinema",
    description:
      "Z CAM Z-Log2 LUTs for the E2, E2-F6, E2-F8, E2-S6, and E2-M4. Engineered for the Z-Log2 gamma and Z CAM's color science.",
    models: [
      { slug: "e2", label: "E2", fullLabel: "Z CAM E2", logProfile: "Z-Log2" },
      { slug: "e2-f6", label: "E2-F6", fullLabel: "Z CAM E2-F6", logProfile: "Z-Log2" },
      { slug: "e2-f8", label: "E2-F8", fullLabel: "Z CAM E2-F8", logProfile: "Z-Log2" },
      { slug: "e2-s6", label: "E2-S6", fullLabel: "Z CAM E2-S6", logProfile: "Z-Log2" },
      { slug: "e2-m4", label: "E2-M4", fullLabel: "Z CAM E2-M4", logProfile: "Z-Log2" },
    ],
  },
];

// === 50 LUT LOOKS ===
export const looks: Look[] = [
  { slug: "cinematic", label: "Cinematic", description: "Hollywood-grade cinematic looks with film-style contrast and color.", palette: "Teal & Orange" },
  { slug: "moody", label: "Moody", description: "Dark, atmospheric grades with deep shadows and muted highlights.", palette: "Desaturated Cold" },
  { slug: "vintage", label: "Vintage", description: "Retro film emulation with warm tones and faded contrast.", palette: "Warm Amber" },
  { slug: "teal-orange", label: "Teal & Orange", description: "The blockbuster look with complementary teal shadows and orange skin tones.", palette: "Teal & Orange" },
  { slug: "film-emulation", label: "Film Emulation", description: "Authentic film stock emulations for Kodak, Fuji, and cinema stocks.", palette: "Film Stock" },
  { slug: "noir", label: "Noir", description: "High-contrast black and white cinematic grades.", palette: "Monochrome" },
  { slug: "warm", label: "Warm", description: "Golden warm tones perfect for golden hour and interior scenes.", palette: "Golden Warm" },
  { slug: "cool", label: "Cool", description: "Cool blue tones for winter, night, and moody scenes.", palette: "Cool Blue" },
  { slug: "natural", label: "Natural", description: "Subtle, natural Rec.709 conversions with faithful color reproduction.", palette: "Natural" },
  { slug: "documentary", label: "Documentary", description: "Realistic, broadcast-ready grades for documentary work.", palette: "Broadcast" },
  { slug: "wedding", label: "Wedding", description: "Romantic, soft, and warm grades optimized for wedding videography.", palette: "Romantic Warm" },
  { slug: "commercial", label: "Commercial", description: "Vibrant, polished looks for advertising and commercial work.", palette: "Vibrant Pop" },
  { slug: "music-video", label: "Music Video", description: "Bold, stylized grades with punchy contrast for music videos.", palette: "Stylized" },
  { slug: "narrative", label: "Narrative", description: "Story-driven cinematic grades for narrative filmmaking.", palette: "Cinematic" },
  { slug: "horror", label: "Horror", description: "Dark, desaturated, eerie grades for horror and thriller content.", palette: "Desaturated Cold" },
  { slug: "sci-fi", label: "Sci-Fi", description: "Futuristic looks with cyan and magenta tones for sci-fi content.", palette: "Cyan Magenta" },
  { slug: "western", label: "Western", description: "Dusty, sepia-tinged grades evoking classic western films.", palette: "Sepia Dust" },
  { slug: "noir-film", label: "Film Noir", description: "Classic film noir with deep blacks and high contrast.", palette: "Monochrome" },
  { slug: "anamorphic", label: "Anamorphic", description: "Anamorphic lens emulation with characteristic flares and bokeh.", palette: "Cinematic Warm" },
  { slug: "kodak-portra", label: "Kodak Portra", description: "Kodak Portra 400 film stock emulation with skin-tone-optimized warmth.", palette: "Kodak Warm" },
  { slug: "kodak-2383", label: "Kodak 2383", description: "Kodak 2383 film print emulation for authentic cinema look.", palette: "Film Print" },
  { slug: "fuji-eterna", label: "Fuji Eterna", description: "Fuji Eterna 500T film emulation with muted greens and warm skin.", palette: "Fuji Muted" },
  { slug: "fuji-provia", label: "Fuji Provia", description: "Fuji Provia 100F slide film emulation with vivid saturation.", palette: "Fuji Vivid" },
  { slug: "cinestill-800t", label: "CineStill 800T", description: "CineStill 800T tungsten film emulation for night photography.", palette: "Tungsten Warm" },
  { slug: "bleach-bypass", label: "Bleach Bypass", description: "Bleach bypass film process with desaturated, high-contrast look.", palette: "Desaturated Contrast" },
  { slug: "orange-teal", label: "Orange & Teal", description: "The classic orange and teal blockbuster grade reversed.", palette: "Orange & Teal" },
  { slug: "pastel", label: "Pastel", description: "Soft pastel tones for dreamy, ethereal visuals.", palette: "Soft Pastel" },
  { slug: "matte", label: "Matte", description: "Matte, low-contrast filmic look with lifted blacks.", palette: "Matte Film" },
  { slug: "hdr", label: "HDR", description: "High dynamic range grades optimized for HDR delivery.", palette: "HDR Wide" },
  { slug: "rec709", label: "Rec.709 Conversion", description: "Technical Rec.709 conversion LUTs for accurate monitoring.", palette: "Rec.709" },
  { slug: "hlg", label: "HLG", description: "Hybrid Log-Gamma LUTs for broadcast HDR delivery.", palette: "HLG HDR" },
  { slug: "dcip3", label: "DCI-P3", description: "DCI-P3 digital cinema color space LUTs for theatrical delivery.", palette: "DCI Cinema" },
  { slug: "abc", label: "ABC Broadcast", description: "ABC broadcast-safe LUTs for television delivery.", palette: "Broadcast Safe" },
  { slug: "netflix", label: "Netflix Spec", description: "Netflix delivery specification LUTs with proper color space.", palette: "Netflix Spec" },
  { slug: "youtube", label: "YouTube Optimized", description: "YouTube-optimized grades for vibrant playback on all devices.", palette: "Vibrant Web" },
  { slug: "instagram", label: "Instagram Ready", description: "Instagram-ready grades that pop on mobile screens.", palette: "Mobile Pop" },
  { slug: "tiktok", label: "TikTok Vertical", description: "TikTok-optimized grades for vertical mobile content.", palette: "Mobile Vivid" },
  { slug: "travel", label: "Travel", description: "Vibrant, saturated grades for travel and lifestyle content.", palette: "Vibrant Travel" },
  { slug: "lifestyle", label: "Lifestyle", description: "Clean, modern lifestyle grades with natural skin tones.", palette: "Clean Natural" },
  { slug: "fashion", label: "Fashion", description: "Editorial fashion grades with high-end skin tones.", palette: "Editorial" },
  { slug: "beauty", label: "Beauty", description: "Beauty-focused grades with flawless skin reproduction.", palette: "Beauty Soft" },
  { slug: "sports", label: "Sports", description: "Punchy, saturated grades for sports and action content.", palette: "Punchy" },
  { slug: "news", label: "News Broadcast", description: "Broadcast-ready grades for news and live production.", palette: "Broadcast" },
  { slug: "corporate", label: "Corporate", description: "Clean, professional grades for corporate video.", palette: "Corporate Clean" },
  { slug: "real-estate", label: "Real Estate", description: "Real estate grades with vibrant interiors and exteriors.", palette: "Real Estate" },
  { slug: "food", label: "Food", description: "Food photography grades with appetizing warm tones.", palette: "Food Warm" },
  { slug: "automotive", label: "Automotive", description: "Automotive grades with metallic shine and deep blacks.", palette: "Automotive" },
  { slug: "drone-aerial", label: "Drone Aerial", description: "Aerial-optimized grades for drone landscape footage.", palette: "Aerial" },
  { slug: "night", label: "Night", description: "Low-light night grades with clean shadow detail.", palette: "Night Cool" },
  { slug: "golden-hour", label: "Golden Hour", description: "Golden hour enhancement LUTs for warm, magical light.", palette: "Golden Warm" },
];

// === 40 USE CASES (expanded for max keyword coverage) ===
export const useCases: UseCase[] = [
  { slug: "wedding", label: "Wedding", description: "Wedding videography and cinematography" },
  { slug: "documentary", label: "Documentary", description: "Documentary filmmaking" },
  { slug: "commercial", label: "Commercial", description: "Commercial and advertising production" },
  { slug: "music-video", label: "Music Video", description: "Music video production" },
  { slug: "narrative", label: "Narrative Film", description: "Narrative and short film production" },
  { slug: "corporate", label: "Corporate Video", description: "Corporate video production" },
  { slug: "real-estate", label: "Real Estate", description: "Real estate videography" },
  { slug: "travel", label: "Travel", description: "Travel and lifestyle content" },
  { slug: "vlog", label: "Vlog", description: "Vlogging and YouTube content" },
  { slug: "short-film", label: "Short Film", description: "Short film production" },
  { slug: "feature-film", label: "Feature Film", description: "Feature film color grading" },
  { slug: "tv-show", label: "TV Show", description: "Television show production" },
  { slug: "broadcast", label: "Broadcast", description: "Broadcast television" },
  { slug: "live-event", label: "Live Event", description: "Live event videography" },
  { slug: "sports", label: "Sports", description: "Sports production" },
  { slug: "fashion", label: "Fashion Film", description: "Fashion film and editorial" },
  { slug: "beauty", label: "Beauty Content", description: "Beauty and cosmetics content" },
  { slug: "food", label: "Food Content", description: "Food and restaurant content" },
  { slug: "automotive", label: "Automotive", description: "Automotive content" },
  { slug: "drone-aerial", label: "Drone Aerial", description: "Drone aerial cinematography" },
  { slug: "youtube", label: "YouTube", description: "YouTube content creation" },
  { slug: "instagram", label: "Instagram", description: "Instagram content creation" },
  { slug: "tiktok", label: "TikTok", description: "TikTok vertical video content" },
  { slug: "instagram-reels", label: "Instagram Reels", description: "Instagram Reels short-form video" },
  { slug: "youtube-shorts", label: "YouTube Shorts", description: "YouTube Shorts vertical content" },
  { slug: "podcast", label: "Podcast", description: "Podcast video production" },
  { slug: "interview", label: "Interview", description: "Interview and talking head content" },
  { slug: "conference", label: "Conference", description: "Conference and event coverage" },
  { slug: "education", label: "Educational", description: "Educational and tutorial content" },
  { slug: "tutorial", label: "Tutorial", description: "Tutorial video production" },
  { slug: "product-video", label: "Product Video", description: "Product demonstration videos" },
  { slug: "amazon-listing", label: "Amazon Listing", description: "Amazon product listing videos" },
  { slug: "facebook-ads", label: "Facebook Ads", description: "Facebook advertising video content" },
  { slug: "google-ads", label: "Google Ads", description: "Google advertising video content" },
  { slug: "explainer", label: "Explainer Video", description: "Animated and live-action explainer videos" },
  { slug: "non-profit", label: "Non-Profit", description: "Non-profit and cause-driven content" },
  { slug: "church", label: "Church", description: "Church and religious service production" },
  { slug: "gaming", label: "Gaming", description: "Gaming content and stream production" },
  { slug: "fitness", label: "Fitness", description: "Fitness and workout video content" },
  { slug: "crypto", label: "Crypto & Web3", description: "Cryptocurrency and Web3 content" },
];

// === 12 SOFTWARE COMPATIBILITY ===
export const software: Software[] = [
  { slug: "davinci-resolve", label: "DaVinci Resolve", extension: ".cube" },
  { slug: "premiere-pro", label: "Adobe Premiere Pro", extension: ".cube" },
  { slug: "final-cut-pro", label: "Final Cut Pro X", extension: ".cube" },
  { slug: "lumafusion", label: "LumaFusion", extension: ".cube" },
  { slug: "after-effects", label: "Adobe After Effects", extension: ".cube" },
  { slug: "davinci-resolve-studio", label: "DaVinci Resolve Studio", extension: ".cube" },
  { slug: "premiere-rush", label: "Adobe Premiere Rush", extension: ".cube" },
  { slug: "fcpx", label: "Final Cut Pro", extension: ".cube" },
  { slug: "edius", label: "Grass Valley EDIUS", extension: ".cube" },
  { slug: "vegas-pro", label: "Vegas Pro", extension: ".cube" },
  { slug: "filmora", label: "Wondershare Filmora", extension: ".cube" },
  { slug: "assimilate-scratch", label: "Assimilate Scratch", extension: ".cube" },
];

// === 12 ADDITIONAL LOOKS (50 → 62) ===
export const additionalLooks: Look[] = [
  { slug: "dramatic", label: "Dramatic", description: "High-impact dramatic grades with deep contrast and rich color.", palette: "Dramatic Rich" },
  { slug: "soft-pastel", label: "Soft Pastel", description: "Soft, dreamy pastel tones for romantic and ethereal visuals.", palette: "Soft Pastel" },
  { slug: "bold-vibrant", label: "Bold Vibrant", description: "Bold, vibrant colors with punchy saturation for eye-catching content.", palette: "Bold Vibrant" },
  { slug: "matte-film", label: "Matte Film", description: "Matte filmic look with lifted blacks and subdued highlights.", palette: "Matte Film" },
  { slug: "clean-crisp", label: "Clean Crisp", description: "Clean, crisp grades with natural contrast and faithful color.", palette: "Clean Natural" },
  { slug: "summer-vibes", label: "Summer Vibes", description: "Warm, sun-kissed summer grades with golden tones.", palette: "Summer Golden" },
  { slug: "winter-wonder", label: "Winter Wonder", description: "Cool, crisp winter grades with blue undertones.", palette: "Winter Cool" },
  { slug: "fall-autumn", label: "Fall Autumn", description: "Warm autumn grades with orange, red, and brown tones.", palette: "Autumn Warm" },
  { slug: "spring-fresh", label: "Spring Fresh", description: "Fresh, vibrant spring grades with green and floral tones.", palette: "Spring Fresh" },
  { slug: "desert-mood", label: "Desert Mood", description: "Desert-inspired grades with dusty warm tones.", palette: "Desert Dust" },
  { slug: "ocean-deep", label: "Ocean Deep", description: "Ocean-inspired grades with deep teal and aqua tones.", palette: "Ocean Teal" },
  { slug: "forest-mood", label: "Forest Mood", description: "Forest-inspired grades with deep green and earth tones.", palette: "Forest Green" },
];

// Merge looks
export const allLooks: Look[] = [...looks, ...additionalLooks];

// === HELPERS ===
export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getModel(brand: Brand, slug: string): Model | undefined {
  return brand.models.find((m) => m.slug === slug);
}

export function getLook(slug: string): Look | undefined {
  return looks.find((l) => l.slug === slug);
}

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}

export function getSoftware(slug: string): Software | undefined {
  return software.find((s) => s.slug === slug);
}

// Total counts
export const TOTAL_BRANDS = brands.length;
export const TOTAL_MODELS = brands.reduce((acc, b) => acc + b.models.length, 0);
export const TOTAL_LOOKS = looks.length;
export const TOTAL_USE_CASES = useCases.length;
export const TOTAL_SOFTWARE = software.length;

// Combination counts
export const COMBOS_BRAND_MODEL_LOOK = brands.reduce(
  (acc, b) => acc + b.models.length * looks.length,
  0
); // ~1500
export const COMBOS_BRAND_MODEL_LOOK_USECASE = COMBOS_BRAND_MODEL_LOOK * useCases.length; // ~30K
export const COMBOS_BRAND_MODEL_LOOK_SOFTWARE = COMBOS_BRAND_MODEL_LOOK * software.length; // ~7.5K
export const COMBOS_ALL =
  COMBOS_BRAND_MODEL_LOOK * useCases.length * software.length; // ~150K

// Total sitemap URLs target: 500K+
// Strategy: include brand/model/look/use-case (30K) + brand/model/look/software (7.5K)
// + brand/model/look/use-case/software (150K) + brand/look (450) + look/use-case (1000)
// + modifier-based keyword variations (300K+) + blog variations + product pages
