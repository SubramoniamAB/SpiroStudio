// The handbook, contextual tooltips and studio tours share one control reference.
const chapters=[]
function chapter(group,id,title,intro,rows,tip='',also=''){
 const controls=rows.map(([key,name,detail])=>({key,name,detail}))
 chapters.push({group,id,title,intro,controls,tip,also:also.split(' ').filter(Boolean)})
}
const first='Start here',source='Ideas & references',math='Shapes & mechanisms',inkGroup='Colour & layers',files='My work',motion='Playback & export',fix='Troubleshooting'
chapter(first,'welcome','Welcome to SpiroStudio','Start with an editable pattern, build a curve from a mechanism, or borrow colours and repetition from a photograph. Every route leads to the same Designer.',[
 ['templates','Templates','Open the template library. Select a card to create an editable draft.'],
 ['new','Create new','Pick an inside or outside ring or one of six mathematical curves. The first drawing is ready to adjust.'],
 ['inspire','From inspiration','Choose a subject recipe or select an image from your device. Compare four variations.'],
 ['designer','Designer','Stop playback and show the entire composition. The last draft opens automatically when available.'],
 ['help','Help & About','Press F1 on a control, or point at it and press F1. Use Ctrl+F or ⌘F in Help to search. Escape returns you to the design.']
],'Try the guided tours below. Each highlight points to a real control. You make the changes.','templates machines inspiration rescue')
chapter(first,'rescue','Get help with an unfinished design','You can start on a pattern you already have. Save a copy first if you want to compare several finishes.',[
 ['manualChoice','Design it myself','Open the selected template or variation in the editor. All recipe layers stay editable.'],
 ['coach','Guide me','The four steps cover outline, loops, ink and finish. Show me previews a suggestion. Undo preview reverses it. Next keeps the current step.'],
 ['automatic','Design for me','Add a scaled version of the selected layer with contrasting ink and a half-repeat rotation. Undo removes the automatic change. Keep editing accepts it.'],
 ['finish','Finish for me','Use automatic finishing on the current pattern from Designer. For a lighter result choose Guide me and preview Delicate at the last step.'],
 ['restore','Restore starting design','Restores the layers from the beginning of this walkthrough. Use this before leaving the coach.']
],'Closing the coach discards an unaccepted preview. Save a copy at the last step to keep a separate version.','layers drafts ink')
chapter(source,'templates','Find a template','The library generates 11,520 editable variations. Each recipe combines curve settings, colours and one of five outlines. The first page samples different families.',[
 ['query','Search','Enter a collection name, outline or repeat count. For example try 13 repeats. Clear the field to remove a search.'],
 ['family','All collections','Limit results to one family. Combine this with a search. Botanical, geometric, lace and orbit variations use rolling gears.'],
 ['more','Load more','Add the next 24 results. If the list is empty, clear the search and return to All collections.'],
 ['tiles','Preview tiles','Choose one tile. Pick a manual, guided or automatic finish. Editing a copy keeps the built-in recipe available.']
],'For a simple beginning try eight repeats. For fine detail try a higher count with a narrow pen.','rescue machines repeat')
chapter(source,'inspiration','Choose an inspiration category','The built-in library is a set of offline colour and repeat recipes. Explore flowers, minerals, ocean life, architecture, textiles, space, birds, fruit, sound, glass, everyday objects and celebrations.',[
 ['category','Category','Choose the broad subject. Changing the category selects the first recipe in it.'],
 ['subject','Subject','Each subject supplies its own palette and repeat count. Try a sunflower and compare it with a snowflake.'],
 ['petals','Repeats','Use a whole number between 3 and 32. Increase it for more radial divisions.'],
 ['chips','Colour chips','Click one of the three swatches to replace the colour. Compare the fine lines, layered centre and halo below.'],
 ['variations','More variations','Generate four new choices by varying the pen distance. Choose one to open its layers.']
],'A recipe is a starting point. Try borrowing the colours of a sunset while using the repeats of a flower.','photo templates rescue')
chapter(source,'photo','Design from your own image','Select From inspiration and Choose my image. The app reads a centred square on your computer. A front-facing, evenly lit flower is a good first subject.',[
 ['photo','Choose my image','Open a local photo. Use a centred subject. Re-select a category recipe to return to built-in colours.'],
 ['reference','Reference preview','The square preview shows the sampled region. SpiroStudio selects common colours and looks for repeating brightness around the centre.'],
 ['repeats','Correct the estimate','Count one full circle of petals. Enter that count under Repeats if shadows or leaves confuse the estimate. A weak signal starts at eight.'],
 ['photoResult','Keep the result','Select a variation and choose a design mode. The project saves the generated geometry and colours. Keep the original image separately.']
],'For a landscape, pick the colours you like and set repeats by hand. Image analysis runs locally.','inspiration paper save')
chapter(math,'machines','Choose a mechanism','Create new offers eight starting points. Rolling gear has two directions. The other six use mathematical curves. Change the drawing mechanism of a layer to explore another family.',[
 ['machine','Drawing mechanism','Choose Rolling gear for the physical ring model. Choose another family to replace tooth counts with frequency controls.'],
 ['mode','Inside or outside','Inside gives inward-facing loops. Outside rolls on the outer edge and changes the direction of spin.'],
 ['shape','Outline','Circle preserves the underlying curve. Oval compresses its height. Diamond, rounded square and flower reshape its radius.'],
 ['random','Surprise me','Change the gear count and pen offset on the selected layer. Save a copy first to keep a favourite combination.']
],'Outline and mechanism work together. A rose curve can fit inside a diamond.','curves gear geometry')
chapter(math,'gear','How the rings rotate','The large ring stays fixed. The smaller gear travels around its centre and spins without slipping. Enable Guides, choose Circle and press Play. The gold dot is the pen.',[
 ['guides','Guides','Display the fixed ring, moving gear, centre line, spin marks and pen. Drag the trace slider to inspect their relationship. Only the art is exported.'],
 ['R','Ring teeth (R)','The fixed tooth count sets the scale of the gear ratio. A larger R can make more lobes.'],
 ['r','Gear teeth (r)','The gear must have fewer teeth than the fixed ring. Changing this count alters both the spin and the number of orbits before closure.'],
 ['spin','Spin and orbit','Inside, the centre travels at radius R − r and the gear turns backwards (R − r) ÷ r times per orbit. Outside, the radius is R + r and it turns forwards (R + r) ÷ r times.'],
 ['d','Pen offset','0% follows the gear centre. 100% places the pen on its rim. Beyond 100% the pen extends past the rim, often forming loops.']
],'The moving gears explain the circular construction. With a shaped outline the final dot follows the reshaped drawing.','repeat geometry motion')
chapter(math,'repeat','Predict repeats and closure','Try an inside ring with 96 ring teeth and 36 gear teeth. The largest number that divides both is 12. The pen completes its path after 36 ÷ 12 = 3 orbits, with 96 ÷ 12 = 8 repeats.',[
 ['stats','Complete cycle','For rolling gears the repeat count is R divided by the greatest common divisor of R and r. Divide r by the same number for the orbit count.'],
 ['repeatExample','Try six lobes','Use R = 96, r = 40 and offset = 88%. The common divisor is 8. The pen makes five orbits.'],
 ['phase','Half a repeat','Divide 180° by the repeat count. With six repeats, rotate a second layer by 30° to put its tips between the first six.']
],'A centred pen draws a circle. Different outlines can add extra symmetry, so visible lobes can differ from the gear count.','gear layers curves')
chapter(math,'geometry','Size, orientation and framing','These controls affect the selected layer. Zoom changes the view. Size changes the artwork.',[
 ['size','Size','Set the layer between 10% and 100% of the drawing area. Shrink a duplicate to create a centre ornament.'],
 ['angle','Rotation','Rotate the whole layer from 0° to 360°. This changes its starting orientation. The gear ratio governs spin during drawing.'],
 ['fit','Zoom and reset','Use minus and plus to inspect the canvas. Click the percentage to return to 100%. Paper and artwork export at their full frame.'],
 ['art','Canvas','Review the design at the current playback position. Select Designer to see the complete drawing again.']
],'For two identical-looking layers try changing the size and then rotating by half a repeat.','repeat layers ink')
chapter(math,'curves','Six alternatives to rolling gears','In Create new choose a mathematical family. Frequency A and B determine the rhythm of each axis or radial component. These curves have no moving gear. The trace slider still follows their pen.',[
 ['rose','Rose curve','Repeating radius forms petals. Change frequency A to alter the petal rhythm.'],
 ['liss','Lissajous','Horizontal and vertical oscillations form knots and loops. Try 50 and 40, then adjust the pen offset to shift their phase.'],
 ['harmonic','Harmonic','Two waves on each axis create a woven path. Pen offset changes the secondary wave strength.'],
 ['butterfly','Butterfly','A radial equation creates wings. Rotate to orient them and use a smaller offset for a gentler edge.'],
 ['star','Star weave','Opposing rotations create intersecting star points. Increase offset to strengthen the second rotation.'],
 ['ripple','Ripple','The tracing angle varies while the radius pulses. Adjust offset for deeper waves.']
],'Try a small ratio before increasing the frequencies. Large, unrelated whole numbers can produce dense meshes.','machines geometry motion')
chapter(inkGroup,'ink','Choose a readable line','Select a layer, then open Ink. Thin lines preserve detail at crossings. Increase thickness for a small animation.',[
 ['tone','Colour','Choose a swatch or open the colour picker. Use light ink on a dark background or dark ink on white.'],
 ['width','Line width','From 0.4 to 6.0. Try 0.8 for dense curves and 2.5 for a bold outline.'],
 ['opacity','Opacity','Between 5% and 100%. Reduce the upper layer to reveal an underlying line.'],
 ['colors','Swatches','Apply one of the supplied inks to the selected layer. Other layers keep their colours.']
],'If a GIF loses delicate detail, increase width before increasing the image dimensions.','paper layers gif')
chapter(inkGroup,'layers','Build a composition','Each layer has its own geometry, outline and pen. The selected layer is shown in Composition. Layers draw in list order.',[
 ['duplicate','Duplicate layer','Copy the selected layer. Its rotation advances by 15 degrees and its ink changes. The new layer is selected.'],
 ['layers','Select a layer','Open Layers and choose a name. Return to Ink to change its colour. Compare the canvas while changing size.'],
 ['remove','Remove selected','Remove only the selected layer. At least one must remain. Save a copy before removing a complex layer.'],
 ['summary','Composition','Check which layer you are editing and how many layers the project contains.']
],'For a two-colour bloom, duplicate the outer curve. Set its size to 72%, its rotation to 15° and use a warm accent.','ink paper order')
chapter(inkGroup,'paper','Change the paper','Paper is the shared background, visible behind every layer and included in the exported artwork.',[
 ['bg','Paper colour','Open Paper and pick a background. For a print test, try white paper and dark blue ink.'],
 ['paperPanel','Check the contrast','Compare the line against the paper at full size. A line with low opacity can disappear against a similar colour.']
],'A paper change affects the whole design. Check each layer before saving a copy.','ink still')
chapter(files,'drafts','Autosave and recovery','SpiroStudio saves drafts in local application storage. The latest draft normally opens next time. A local draft belongs to the current computer and profile.',[
 ['titleBox','Pattern name','Give each variation a recognisable name before you save it. This also supplies the default download name.'],
 ['draftStatus','Draft status','Look for the local save message. If it reports an unsaved draft, immediately download an editable project.'],
 ['save','Save to My projects','Create a separate saved copy. A saved copy preserves a version while the draft continues to change.'],
 ['gallery','My projects','Reopen a draft or saved copy by name, time and layer count. After a major edit, make another copy.']
],'For a backup outside application storage, download a .spiro file and keep it beside your source photograph.','save recovery')
chapter(files,'save','Transfer an editable project','Choose Export then Editable .spiro. The file contains named layers, colours, settings, timing, paper and the current preview position.',[
 ['exportProject','Download current project','Create a file you can reopen in SpiroStudio on another computer. Keep the .spiro extension.'],
 ['projectInput','Open .spiro file','In Templates or My projects, open a project file. SpiroStudio checks the data before loading an editable draft.'],
 ['saved','Saved copies','To verify a backup, reopen the file, inspect the layer count and play the trace. Rename the new draft to distinguish it.']
],'PNG, SVG, GIF and WebM are presentation formats. Keep the .spiro alongside them for later edits.','drafts recovery outputs')
chapter(motion,'motion','Replay a complete design','Choose Motion to start playback. The trace follows the pen from its first point to closure. Preview speed and export speed have separate settings.',[
 ['play','Play and pause','Press the triangle to start. Press again to pause. At the end, play starts from the beginning.'],
 ['progress','Trace progress','Drag to a crossing to inspect it. Moving the slider pauses playback. Designer shows the completed path.'],
 ['duration','Preview duration','Choose 6, 12 or 24 seconds. Select a long duration for watching the gear.'],
 ['loop','Loop','Repeat the live preview. The GIF loops independently.']
],'If you only see a tiny dot, drag progress to the right or choose Designer.','gear order gif')
chapter(motion,'outputs','Choose an export format','Open Export from Designer. Every artwork format uses the whole composition. Editing guides and interface controls stay out of the file.',[
 ['project','Editable .spiro','Continue designing later, share editable settings or keep a backup.'],
 ['png','PNG','A square 2400 × 2400 image for sharing, printing and other creative tools.'],
 ['svg','SVG','Scalable paths. Choose this for a vector editor or large format output.'],
 ['gifBtn','Animated GIF','A looping palette-based drawing for messages and presentations.'],
 ['recordBtn','WebM video','A square video from the first line to the completed design.']
],'For a complete handoff, save the editable file first and then export a viewing copy.','still gif video save')
chapter(motion,'order','Plan the drawing order','In Export, choose the order for GIF and WebM. The total drawing time covers the full stack.',[
 ['order','Drawing order','Layer by layer gives each layer equal time in list order. All layers together starts every line at the same moment.'],
 ['seconds','Drawing time','Choose 6, 12, 24 or 60 seconds. A one-second final hold follows. With three sequential layers in 12 seconds each gets four seconds.']
],'Try a shorter duration for sharing and a longer one to teach how the lines build up.','motion video gif')
chapter(motion,'gif','Make an animated GIF','Choose Export, set the drawing order and time, select a square size and press Export animated GIF. Watch the percentage until the download begins.',[
 ['gifSize','Animated GIF size','480 pixels is a good first test. 720 pixels gives finer details and larger files.'],
 ['gifBtn','Export animated GIF','The encoder draws 12 frames per second. Six seconds gives 72 drawing intervals and a final hold. The GIF repeats automatically.'],
 ['gifCancel','Cancel','Close the export window to stop an active export. Wait for cancellation before starting again.']
],'GIF uses a limited palette. Use higher contrast and wider strokes if details disappear. For continuous colour, try WebM.','video order fixes')
chapter(motion,'video','Make a full WebM video','Set the drawing order and time. Select Export video and keep the application visible. A six-second recording plus the hold takes about seven seconds.',[
 ['recordBtn','Export video','Records the full square drawing at 1080 × 1080 with a target of 30 frames per second. The actual rate depends on rendering speed.'],
 ['recordStatus','Recording status','Watch progress. Close the dialog to cancel. Wait until the export button becomes available again before retrying.']
],'For a first check, use six seconds, open the video in a WebM player and confirm that all layers appear at the end.','order gif fixes')
chapter(motion,'still','Prepare a still image','Pause wherever you like to inspect your design. Export uses the entire pattern even if the preview is paused halfway.',[
 ['png','PNG for sharing','Check the background and ink width. Each side has 2400 pixels. The file includes paper colour.'],
 ['svg','SVG for scaling','Each layer becomes a path with a stroke colour, width and opacity. Very dense patterns can make the file large.']
],'Open the downloaded image at its intended size. If a thin stroke vanishes, increase its width in the editable project.','outputs ink')
chapter(fix,'fixes','Something looks wrong','Try these checks in order. Make a copy before changing a design you like.',[
 ['blank','Blank or tiny pattern','Choose Designer, reset zoom to 100%, and check paper, ink, opacity and size. Try a pen offset of 110%.'],
 ['crowded','Too many lines','Start with 96 and 36, then adjust offset. Reduce opacity, line width or the number of layers.'],
 ['gearProblem','Guides do not match','Use Rolling gear and Circle to see an unwarped mechanism. Oval and flower modify the final coordinates.'],
 ['symmetry','Wrong number of petals','Centre the photograph before importing, then change Repeats by hand. Look at the first layer on its own.'],
 ['animation','Recording is slow','Try 6 seconds with fewer layers. Keep the app visible while WebM records. Close the export dialog to cancel.']
],'Use Guide me to try a reversible change before starting over.','recovery gear photo')
chapter(fix,'recovery','A file or draft will not open','First save the visible drawing as .spiro. Then open My projects and look for a saved copy with the correct name and layer count.',[
 ['missing','Missing draft','Check the original computer and profile. A browser preview and the installed app have separate storage. Reopen a downloaded project when moving devices.'],
 ['badFile','File rejected','Choose an editable .spiro project up to 10 MB. Check for an interrupted download. A screenshot cannot be reopened as layers.'],
 ['space','Storage full','Use Download current project, verify the file and keep it somewhere you can find. Avoid clearing application data before making copies.']
],'Help, the walkthrough and the developer portrait work offline. Find the app version under Help and About.','drafts save')
chapter(first,'keys','Keyboard and help shortcuts','Use the keyboard to explore controls without moving the pen.',[
 ['F1','F1','Open help for the focused control. If the canvas has focus, point to a control and press F1.'],
 ['searchHelp','Ctrl+F or ⌘F in Help','Focus the handbook search. Enter a phrase such as gear teeth, editable, galaxy or GIF.'],
 ['keyboard','Tab and arrows','Use Tab and Shift+Tab to travel between controls. Arrow keys move a focused slider. Enter activates a focused button.'],
 ['escape','Escape','Close help or the topmost dialog. During an export, closing its dialog cancels the recording.']
],'Choose Show in studio to find a control. The guided tours point to controls and let you edit them yourself.','welcome rescue')
const tours=[
 ['First drawing','welcome',[['new','Start from one of the eight drawing methods.'],['machine','Use Rolling gear to follow this example.'],['shape','Select Circle.'],['d','Set the pen to 110% and compare the loops.'],['save','Save a named copy in My projects.']]],
 ['A flower in two colours','layers',[['shape','Try a circular outline.'],['tone','Choose a cool first colour.'],['duplicate','Add a second layer.'],['size','Set the top layer to 72%.'],['tone','Choose a warm centre.'],['save','Save a separate version.']]],
 ['Inside and outside gears','gear',[['machine','Select Rolling gear.'],['shape','Choose Circle for an undistorted view.'],['mode','Choose the inside position.'],['guides','Enable Guides to see the two centres.'],['play','Play a cycle and watch the gold pen.'],['mode','Switch to outside and repeat the experiment.']]],
 ['Eight repeats','repeat',[['machine','Choose Rolling gear.'],['R','Set Ring teeth to 96.'],['r','Set Gear teeth to 36.'],['d','Try 110% and look for eight repeats.'],['stats','Confirm three revolutions.']]],
 ['Make a personal palette','ink',[['bg','Try a dark paper colour.'],['tone','Choose a pale ink.'],['width','Try a width of 1.5.'],['opacity','Reduce opacity to 75% and inspect the crossings.']]],
 ['Fix a crowded centre','fixes',[['designer','Return to the complete pattern.'],['size','Increase the selected layer to 90%.'],['d','Reduce the offset by 10%.'],['width','Reduce the line width to 0.8.'],['finish','Preview the automatic finish. Use Undo if you prefer the previous design.']]],
 ['Start from a template','templates',[['family','Select a collection.'],['query','Enter a repeat count.'],['tiles','Choose a thumbnail, then choose how you want to finish.']]],
 ['Borrow a photo palette','photo',[['photo','Choose a centred flower from your device.'],['petals','Correct the estimate by counting petals.'],['chips','Change a swatch if you prefer brighter ink.'],['variations','Compare the four thumbnails. Select one to edit it.']]],
 ['Use built-in inspiration','inspiration',[['category','Choose a subject category.'],['subject','Pick a subject in the category.'],['petals','Try 12 repeats.'],['variations','Generate variations and choose your favourite.']]],
 ['Review the trace','motion',[['duration','Choose 12 seconds.'],['play','Start the drawing.'],['progress','Drag slowly to inspect a crossing.'],['designer','Return to the complete pattern.']]],
 ['Keep a backup','save',[['titleBox','Give the pattern a clear name.'],['save','Save a copy locally.'],['exportProject','Download the editable .spiro file.']]],
 ['Send an animation','gif',[['order','Choose layer by layer.'],['seconds','Set six seconds.'],['gifSize','Select 480 pixels for a small file.'],['gifBtn','Start the GIF and wait for completion.']]],
 ['Record a video','video',[['order','Choose all layers together.'],['seconds','Try a 12-second drawing.'],['recordBtn','Start recording. Keep the window visible until the video is ready.']]],
 ['Print the pattern','still',[['bg','Choose the paper colour.'],['width','Check the stroke at your preferred width.'],['png','Export a 2400-pixel square image.']]]
]
const helpTargets={
 templates:'[onclick="route(0)"]',new:'[onclick="route(1)"]',inspire:'[onclick="route(2)"]',designer:'[onclick="full()"]',help:'[onclick="openHelp()"]',
 manualChoice:'[onclick*="openChoice(\'manual\')"]',automatic:'[onclick*="openChoice(\'auto\')"]',finish:'[onclick="autoFinish()"]',
 coach:'[onclick="walk(0)"]',photo:'[onclick="photo.click()"]',variations:'[onclick="variations()"]',
 duplicate:'[onclick="duplicate()"]',save:'[onclick="save()"]',gallery:'[onclick="gallery()"]',projectInput:'[onclick="projectInput.click()"]',
 exportProject:'#exportsBox [onclick="exportProject()"]',svg:'[onclick*="downloadArt(\'svg\')"]',png:'[onclick*="downloadArt(\'png\')"]',
 more:'#more button',remove:'#layers button:last-child',fit:'#fit',layers:'nav button:nth-child(2)',paperPanel:'nav button:nth-child(3)',random:'[onclick="randomize()"]',
 order:'#order',seconds:'#seconds',gifSize:'#gifSize',gifBtn:'#gifBtn',recordBtn:'#recordBtn',art:'#art',tiles:'#tiles'
}
