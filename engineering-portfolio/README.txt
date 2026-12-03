ENGINEERING PORTFOLIO
=====================

1. Open index.html in a browser to see your website. No server or software install is required.
2. Put your real project photos/videos in the matching media subfolders. Each folder has a placeholder file so it stays in the ZIP.
3. Open index.html in a text editor (VS Code, TextEdit in plain-text mode, etc.). Search for PROJECT_MEDIA near the bottom.
4. Add each file's relative path to its project list. For example:

   "r6": ["media/r6/engine.jpg", "media/r6/rebuild.jpg", "media/r6/startup.mp4"],

   You can add captions/alternative text as objects instead:
   "r6": [{src: "media/r6/engine.jpg", alt: "Transmission replacement with engine cases separated"}],

   The first photo/video is the main gallery image. Additional files appear as thumbnails. Photos can be opened in a larger viewer. Use JPG/PNG/WebP for photos and MP4/WebM for videos; phone HEIC and MOV formats may need conversion. File names are case sensitive on most web hosts. Avoid spaces in file names if possible.
5. Edit your name in the title, navigation, and footer. Edit the simulator description and Ninja 1000 description when you have details. Confirm the motorcycle years and descriptions before publication.
6. To publish, upload index.html and the media folder together to a static host such as GitHub Pages or Netlify. A GitHub Pages repository can use the root folder as its publishing source. You do not need a database or build command.

The two ZX-6R entries are intentionally separate: the 2011 main-bearing rebuild and the 2009 ECU diagnosis. No actual media is included, and no contact details, social links, or resume were invented. The site is not hosted or publicly available until you publish it.

Two new featured galleries: doorway-counter and next-project. Only publish approved doorway-counter media or summaries; do not upload restricted course source code, schematics, or course materials. The next project is deliberately unselected; update its heading, description, and tags when you decide on the build.

PUBLISH FOR FREE WITH GITHUB PAGES
1. Create a public repository named YOUR-USERNAME.github.io on GitHub.
2. Upload the contents of this folder (not the enclosing folder): index.html, media/, and .nojekyll if visible. Commit the upload.
3. In repository Settings > Pages, select Deploy from a branch, main, /(root), and Save.
4. After deployment succeeds, your public URL will be https://YOUR-USERNAME.github.io/.
5. To make updates, commit revised files to the same repository. Do not upload restricted course materials.
Alternative: sign into Netlify and drag this extracted folder into https://app.netlify.com/drop. Use the generated public URL.
