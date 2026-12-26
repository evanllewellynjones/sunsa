/* =====================================================================
   SUNSA — site settings
   This is the ONLY code file you normally need to edit.
   ===================================================================== */

window.SUNSA = {

  /* Cloudinary "cloud name" — shown on your Cloudinary dashboard (top left). */
  cloudName: "vycwgmay",

  /* Links file in this repo — columns Link, Title, Category.
     Edit it on github.com (pencil icon) or in Excel, then upload. */
  linksFile: "links.csv",
  /* Home-page link groups use these Category values in links.csv:
       Artists — one card each. Column Image = picture path (e.g. assets/artists/hill_1.png),
                 column Workshop = link shown as "Online workshops" under the name (optional)
       Courses — listed in the Study Guides box
       <Artist name> (e.g. John Singer Sargent) — extra links listed under that artist's card */

  photosPerPage: 50,

  /* ---------------------------------------------------------------
     STUDIES — pages with notes + links + photos.
       slug    : short name used in the web address; notes live in content/<slug>.md
       title   : name shown on the site (also what you type in links.csv's Category column)
       tag     : the Cloudinary TAG on this study's photos (capitals don't matter)
       pigment : just decoration — the swatch colour on the card
     --------------------------------------------------------------- */
  studies: [
    { slug: "human-imagery", title: "Human Imagery", tag: "human_imagery", pigment: ["#c98f72", "Flesh Tint"] },
    { slug: "portraits",     title: "Portraits",     tag: "portraits",     pigment: ["#b5735a", "Transparent Red Oxide"] },
    { slug: "mountains",     title: "Mountains",     tag: "mountains",     pigment: ["#5d6b7a", "Payne's Grey"] },
    { slug: "beaches",       title: "Beaches",       tag: "beaches",       pigment: ["#d9b77a", "Naples Yellow"] },
    { slug: "alleyways",     title: "Alleyways",     tag: "alleyways",     pigment: ["#8a4b3a", "Venetian Red"] },
    { slug: "sky-clouds",    title: "Sky / Clouds",  tag: "sky_clouds",    pigment: ["#7fa8c9", "Cerulean"] },
    { slug: "rocks",         title: "Rocks",         tag: "rocks",         pigment: ["#8b7d6b", "Raw Umber"] },
    { slug: "trees",         title: "Trees",         tag: "trees",         pigment: ["#4f6b35", "Sap Green"] },
    { slug: "water",         title: "Water",         tag: "water",         pigment: ["#2f6f73", "Phthalo Turquoise"] },
    { slug: "flowers",       title: "Flowers",       tag: "flowers",       pigment: ["#b03a6e", "Quinacridone Magenta"] },
    { slug: "landscape",     title: "Landscape",     tag: "landscape",     pigment: ["#7a8a4a", "Terre Verte"] }
  ],

  /* ---------------------------------------------------------------
     TECHNICAL — how-to pages for a method (impasto, glazing…).
     Same fields as Studies; notes live in content/<slug>.md,
     optional cover: picture path for the home-page card (else first Cloudinary photo),
     links.csv uses the title as Category, photos use the tag.
     --------------------------------------------------------------- */
  techniques: [
    { slug: "edges",         title: "Edges",         tag: "edges",         pigment: ["#5a3a24", "Burnt Umber"] },
    { slug: "shadows",       title: "Shadows",       tag: "shadows",       pigment: ["#26305e", "Ultramarine"] },
    { slug: "impasto", title: "Impasto", tag: "impasto", pigment: ["#c9a24a", "Yellow Ochre"] },
    { slug: "glazing", title: "Glazing & Washes", tag: "glazing", pigment: ["#4a3470", "Dioxazine Purple"] },
    { slug: "underpainting", title: "Underpainting & Toned Ground", tag: "underpainting", pigment: ["#a0522d", "Burnt Sienna"] },
    { slug: "impressionism", title: "Impressionism", tag: "impressionism", pigment: ["#6f7fc0", "Cobalt Blue"] },
    { slug: "drawing", title: "Drawing", tag: "drawing", pigment: ["#3a3a3a", "Graphite"], cover: "assets/techniques/drawing.jpg" },
    { slug: "top-tips", title: "Top Tips", tag: "top_tips", pigment: ["#1d1d1d", "Ivory Black"], cover: "assets/techniques/top-tips.jpg" },
    { slug: "oil-painting", title: "Oil Painting Specifically", tag: "oil_painting", pigment: ["#c9a24a", "Yellow Ochre"], cover: "assets/techniques/oil-painting.jpg" }
  ],

  /* ---------------------------------------------------------------
     COLOR WORK — its own home-page section (like Technical).
     Same fields; notes live in content/<slug>.md,
     links.csv uses the title as Category, photos use the tag.
     --------------------------------------------------------------- */
  colorWork: [
    { slug: "brown-grey",    title: "Brown & Grey Neutral Modifiers", tag: "brown_grey",   pigment: ["#6e6258", "Raw Umber + Grey"] },
    { slug: "color-harmony", title: "Color Harmony",                  tag: "color_work",   pigment: ["#c8562a", "Cadmium Orange"] },
    { slug: "muted-colors",  title: "De-Saturated / Muted Colors",    tag: "muted_colors", pigment: ["#a49a8c", "Unbleached Titanium"] },
    { slug: "greens",        title: "Greens",                         tag: "greens",       pigment: ["#3f6b4a", "Hooker's Green"] }
  ],

  /* ---------------------------------------------------------------
     CURRICULUM — "Fundamental Painting Curriculum" (curriculum.html).
     Table of contents lives in content/curriculum.md.
     Each phase page lives in content/curriculum-phase-<n>.md
     (missing file = "coming soon"). Links for a phase: put
     "Phase <n>" in links.csv's Category column.
     --------------------------------------------------------------- */
  curriculumTitle: "Fundamental Painting Curriculum",
  curriculum: [
    { n: 1, title: "Materials, Mechanics & Surface Prep" },
    { n: 2, title: "Value, Tonal Structure & Underpainting" },
    { n: 3, title: "Color Theory, Mixing & Temperature" },
    { n: 4, title: "Brushwork, Edges & Acrylic-Specific Techniques" },
    { n: 5, title: "Composition, Perspective & Spatial Depth" },
    { n: 6, title: "Subject-Specific Application Modules" },
    { n: 7, title: "Critique, Revision & Archival Finishing" }
  ],

  /* NEXT UP — the "to paint next" photo folder shown under Courses on the home page.
     tag = the Cloudinary TAG(s) on those photos — either next_up or to_do works. */
  nextUp: { slug: "next-up", title: "Next Up", label: "Paintings to do", tag: "next_up, to_do" },

  /* PAINTINGS DONE — same kind of box, directly under Next Up.
     Tag a photo paint_done in Cloudinary and it appears here. */
  paintDone: { slug: "paintings-done", title: "Paintings Done", label: "Finished work", tag: "paint_done" },

  /* ---------------------------------------------------------------
     PHOTO-ONLY folders — photos, no notes.
     tag = the Cloudinary TAG on those photos.
     --------------------------------------------------------------- */
  collections: [
    { slug: "asia-africa",   title: "Asia & Africa",  tag: "asia_africa" },
    { slug: "other-artists", title: "Other Artists",  tag: "other_artists" },
    { slug: "travel",        title: "Travel",         tag: "travel_pics" },
    { slug: "treetop-ridge", title: "Treetop Ridge",  tag: "treetop_ridge" }
  ],

  /* Used only if links.csv can't be read. */
  fallbackLinks: [
    ["https://www.patreon.com/cw/paintwithkevin", "Kevin Hill", "Artists"],
    ["https://www.patrickokrasinski.com/", "Patrick Okrasinski", "Artists"],
    ["https://www.patreon.com/cw/staycreativepainting", "Ryan O'Rourke", "Artists"],
    ["https://www.patreon.com/cw/johnsilverart", "John Silver", "Artists"],
    ["https://www.youtube.com/@philstarke.artist", "Phil Starke", "Artists"],
    ["https://www.udemy.com/topic/acrylic-painting/", "Udemy — Acrylic Painting Courses", "Courses"],
    ["https://youtu.be/ma-knl2Bu6s", "Hard & Soft Edges in Portraits", "Edges"],
    ["https://www.youtube.com/watch?v=giUACK8XwDI&t=228s", "5 Tips to Hard & Soft Edges", "Edges"],
    ["https://www.youtube.com/watch?v=C0YkHg52k-4", "5 Methods of Blending", "Edges"],
    ["https://www.youtube.com/watch?v=8g-_7OWQTQw", "Glazing — How To", "Glazing"],
    ["https://www.youtube.com/watch?v=kNN2dHWKKaQ", "Blending Using Layers", "Edges"]
  ]
};
