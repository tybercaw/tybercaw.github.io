ENGINEERING PORTFOLIO — MULTI-PAGE VERSION

Open index.html in Safari or Chrome. All seven project pages work locally and on GitHub Pages.

EDIT PROJECT DESCRIPTIONS
Each project has its own HTML file in the root folder. Edit the Overview and Scope of work sections in a text editor. The index.html file controls the homepage cards and smaller motorcycle galleries.

ADD PHOTOS AND VIDEOS
1. Copy files into the matching folder inside media/. Use simple filenames such as engine.jpg or test.mp4.
2. Open assets/media.js. Add each file to the corresponding array. For example:
   "r6": [
     {src: "media/r6/engine.jpg", alt: "Engine teardown", caption: "Crankcase separation."},
     {src: "media/r6/test.mp4", alt: "Engine running", caption: "Testing after reassembly."}
   ],
3. Save and reload index.html. The first image becomes the homepage cover. Use coverOnly: true on an image to exclude it from the dedicated project gallery. All photos and videos appear on the relevant project page. For compact motorcycle projects, media is displayed in the homepage gallery.
4. Prefer JPG/WebP images and H.264 MP4 videos. Large videos may exceed GitHub upload limits; compress them before uploading.

GITHUB PAGES
Replace the old index.html and upload the seven project HTML files, assets/ and media/. Upload the CONTENTS of this folder, not the outer folder. Keep index.html at the repository root. Keep the repository private until ready; then make it public and enable Pages under Settings. No build command required.

The future project is an intentional placeholder. The doorway counter description is high-level; confirm all public content is permitted by course rules. Motorcycle cover photos are included; more project photos and videos can be added using assets/media.js.

HOMEPAGE HEADSHOT
Save your headshot as media/profile/headshot.jpg. In index.html, change the portrait-image src from media/profile/headshot.svg to media/profile/headshot.jpg and change its alt text to "Tyler Bercaw". The CSS automatically crops the photo into a portrait frame. The name, degree title and introduction are editable in the personal-hero section of index.html.
