#!/usr/bin/env node
// One-time script: adds symbolism, howToRecreate, and similar fields to flags/data.js
// Run once: node flags/add-fields.js  — then delete this file

const fs   = require('fs');
const path = require('path');

const enhancements = {
  france: {
    symbolism: [
      'Blue, white, and red each carry deep political weight beyond mere aesthetics. The blue represents liberty and the values of the French Enlightenment; the white a desire for peace and, historically, the purity of the Bourbon monarchy; and the red stands for the courage and sacrifice of those who gave their lives for the Republic.',
      'Taken together, the tricolour has become the visual embodiment of <em>liberté, égalité, fraternité</em> — freedom, equality, and fraternity. These values were not merely declared in 1789; they were written into the flag itself, carried across Europe by Napoleon\'s campaigns, and imitated by nations seeking their own democratic awakening.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer to the canvas.',
      'Configure three equal-weight bands from hoist to fly: French Blue <code>#002395</code>, White <code>#FFFFFF</code>, French Red <code>#ED2939</code>.',
      'Set each band\'s weight to <strong>1</strong> in the layer panel to give perfectly equal thirds.',
      'Export as SVG or PNG — the flag is complete.',
    ],
    similar: ['ireland', 'italy', 'belgium'],
  },

  germany: {
    symbolism: [
      'Black, red, and gold have been read in many ways across German history. The most common interpretation links them to the uniform of the Lützow Free Corps of 1813: black coats, red facings, and gold buttons — soldiers who fought under a pan-German banner during the Napoleonic Wars. Another reading assigns: black for determination and strength, red for bravery and the blood of patriots, and gold for generosity and prosperity.',
      'In the liberal nationalist movement of 1848, the Frankfurt Parliament adopted these colours as symbols of a unified, democratic Germany. After the Nazi era erased them, the Federal Republic reclaimed the tricolour in 1949 — consciously rejecting imperial black-white-red and linking the new Germany to its democratic predecessors.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas (Germany\'s official ratio is 3:5, the closest standard preset).',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Configure three equal-weight bands from top to bottom: Black <code>#000000</code>, Red <code>#DD0000</code>, Gold <code>#FFCE00</code>.',
      'Set each band\'s weight to <strong>1</strong> for equal thirds.',
      'Export as SVG or PNG.',
    ],
    similar: ['netherlands', 'austria', 'hungary'],
  },

  italy: {
    symbolism: [
      'Italy\'s green, white, and red have been given multiple symbolic readings. The most widely cited interpretation links green to the verdant hills and plains of the peninsula, white to the snow-covered Alps, and red to the blood shed by patriots during the Risorgimento — the 19th-century movement that united the Italian states.',
      'An earlier tradition, rooted in the flag\'s Napoleonic origins, connects the colours to the theological virtues: hope (green), faith (white), and charity (red). Both interpretations coexist in Italian cultural memory, giving the Tricolore an unusually layered symbolic heritage.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three equal-weight bands from hoist to fly: Fern Green <code>#009246</code>, White <code>#FFFFFF</code>, Flame Red <code>#CE2B37</code>.',
      'All band weights should be <strong>1</strong> for equal thirds.',
      'Export as SVG or PNG.',
    ],
    similar: ['france', 'ireland', 'mexico'],
  },

  spain: {
    symbolism: [
      'Red and yellow (gold) are Spain\'s heraldic colours, shared by several former kingdoms of the Iberian Peninsula. Red historically symbolises courage and bravery in Spanish heraldry; gold represents generosity and wealth — qualities reflected in the country\'s name for the flag, <em>La Rojigualda</em>, which literally means "the red-and-yellow."',
      'The coat of arms at the centre holds multiple layers of meaning: the quartered shields represent the historic crowns of Castile, León, Aragon, and Navarre; the Pillars of Hercules on either side reference Spain\'s classical-era gateway to the Atlantic; and the crown above represents the constitutional monarchy. Together they compress six centuries of history into a single emblem.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three bands: Red <code>#AA151B</code> (top, weight <strong>1</strong>), Golden Yellow <code>#F1BF00</code> (middle, weight <strong>2</strong>), Red <code>#AA151B</code> (bottom, weight <strong>1</strong>).',
      'The 1:2:1 ratio gives the yellow centre stripe double the height of each red stripe.',
      'Export as SVG or PNG. To add a coat of arms, use the emblem layer.',
    ],
    similar: ['colombia', 'ukraine', 'belgium'],
  },

  netherlands: {
    symbolism: [
      'The Dutch tricolour carries colours that began as a personal heraldic statement and evolved into a national identity. Orange — the colour of William of Orange — was the original field colour of the Prince\'s Flag, representing the House of Orange-Nassau and its leading role in Dutch independence. Over time, as orange dye faded and was replaced, red came to represent the blood and bravery of the Dutch people; white symbolises peace, honesty, and purity; and blue stands for loyalty, justice, and the sea.',
      'The orange connection was never entirely severed: on Liberation Day (5 May) and during major sporting events, Dutch crowds and buildings display orange streamers and decorations alongside the red-white-blue flag, maintaining the symbolic link to the founding dynasty. The national colour for sport and celebration remains orange to this day.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three equal-weight bands from top to bottom: Vermilion Red <code>#AE1C28</code>, White <code>#FFFFFF</code>, Cobalt Blue <code>#21468B</code>.',
      'Each band weight is <strong>1</strong> for equal thirds.',
      'Export as SVG or PNG.',
    ],
    similar: ['france', 'germany', 'ukraine'],
  },

  belgium: {
    symbolism: [
      'Belgium\'s black, yellow, and red derive directly from the heraldry of the Duchy of Brabant: a golden lion with red claws on a black field. When revolutionaries improvised a flag during the 1830 uprising, they tore strips from the Brabantian colours and fashioned a cockade. The vertical orientation was chosen to distinguish the new Belgian state from the Dutch horizontal tricolour — a pointed political statement of separation.',
      'The colour sequence (black at hoist, yellow centre, red at fly) deliberately preserves the heraldic reading: black for the Brabantian field, gold for the lion\'s body, and red for the lion\'s claws and tongue. Though the flag carries no official written symbolism, Belgians widely associate black with the soil of Belgium, yellow with the wealth of its fields, and red with the blood shed for independence.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three equal-weight bands from hoist to fly: Sable Black <code>#000000</code>, Or Yellow <code>#FAE042</code>, Gules Red <code>#EF3340</code>.',
      'All band weights should be <strong>1</strong>.',
      'Export as SVG or PNG. Note: Belgium\'s official ratio is 13:15 (nearly square) — adjust the canvas proportions if precision matters.',
    ],
    similar: ['france', 'germany', 'netherlands'],
  },

  sweden: {
    symbolism: [
      'Sweden\'s azure blue and golden yellow are among the oldest heraldic colour combinations in Europe, appearing in the Swedish coat of arms as far back as the 13th century. Blue traditionally represents loyalty, vigilance, and the sky; gold symbolises the sun, prosperity, and generosity. The golden cross on a blue field visually evokes the Swedish landscape — a sky over golden grain fields — reinforcing both the natural and heraldic readings.',
      'The Nordic cross design itself carries a religious dimension: the cross is a Christian symbol, and Sweden\'s flag reflects the intertwining of Lutheran Christianity with Swedish national identity. The cross is offset to the hoist in all Nordic flags, a tradition that began with the Danish Dannebrog and was adopted by Sweden, Norway, Finland, and Iceland, creating a visual family of flags that expresses shared Scandinavian heritage.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single band set to Azure Blue <code>#006AA7</code>.',
      'Add a <strong>Nordic Cross</strong> overlay layer on top.',
      'Set the cross colour to Golden Yellow <code>#FECC02</code> and opacity to <strong>100%</strong>.',
      'Use the overlay controls to adjust thickness (try ~20%) and horizontal offset (try ~40%) to match the standard Nordic cross position.',
    ],
    similar: ['norway', 'denmark', 'finland'],
  },

  norway: {
    symbolism: [
      'Norway\'s red, white, and blue Nordic cross combines the colours of three neighbouring nations in a single emblem. The red field echoes Denmark\'s Dannebrog, from which all Nordic flags descend; the white cross border references the Scandinavian unity of the cross design; and the blue inner cross evokes Swedish colours and Norwegian aspirations for independence. This three-colour combination was a deliberate political statement in 1821, expressing Norway\'s distinct identity within (and later outside of) the Swedish union.',
      'Red symbolises the blood and valour of the Norwegian people; white stands for peace and the purity of winter snow; and blue represents the fjords, the sky, and Norway\'s deep connection to the sea. The layered cross — white surrounding blue — creates a visually striking depth that mirrors the landscape: pale peaks above dark water.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Scarlet Red <code>#EF2B2D</code> band.',
      'Add a <strong>Nordic Cross</strong> overlay — set colour to White <code>#FFFFFF</code>, thickness ~28%.',
      'Add a second <strong>Nordic Cross</strong> overlay on top — set colour to Navy Blue <code>#002868</code>, thickness ~18%.',
      'The white outer cross and blue inner cross together create the characteristic Norwegian double-cross. Adjust the offset on both to match (around 36–41%).',
    ],
    similar: ['sweden', 'denmark', 'iceland'],
  },

  denmark: {
    symbolism: [
      'The Dannebrog is built on just two colours — crimson red and white — that have held consistent meaning throughout its centuries of use. Red has long symbolised bravery, courage, and the vigour of the Danish people; white represents peace, purity, and the Christian faith. Together they create a flag of striking clarity: simple, ancient, and immediately recognisable.',
      'The cross itself is the central symbolic element: a Christian symbol that places faith at the heart of Danish national identity. The offset position of the vertical arm — closer to the hoist than the fly — is a practical maritime convention that became a defining feature, ensuring the flag reads correctly when hanging from a mast or carried in a procession. All Scandinavian nations adopted this offset for their own crosses, making the Dannebrog the ancestor of an entire family of flags.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Dannebrog Red <code>#C60C30</code> band.',
      'Add a <strong>Nordic Cross</strong> overlay layer on top.',
      'Set the cross colour to White <code>#FFFFFF</code> and opacity to <strong>100%</strong>.',
      'Adjust the cross thickness (~20%) and horizontal offset (~40%) to give the vertical arm a hoist-side offset.',
    ],
    similar: ['sweden', 'norway', 'finland'],
  },

  finland: {
    symbolism: [
      'Finland\'s blue-on-white palette is a direct expression of the Finnish landscape: white for the deep snow that blankets the country for months each year, and blue for the thousands of lakes that scatter across the interior and the vast sky above them. The colours appeared in Finnish civic organisations and student associations long before independence — they were already felt as "Finnish" colours by the population.',
      'The Nordic cross links Finland to its Scandinavian neighbours, acknowledging historical ties and shared cultural heritage. But uniquely among the Nordic flags, Finland inverts the usual colour scheme — a dark cross on a light field — giving the Suomen Lippu a distinctive, airy quality that sets it apart. The deep blue (Pantone 294 C) is specifically darker than those used by Sweden or Iceland, asserting a subtle visual independence.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single White <code>#FFFFFF</code> band.',
      'Add a <strong>Nordic Cross</strong> overlay layer.',
      'Set the cross colour to Blue <code>#003580</code> and opacity to <strong>100%</strong>.',
      'Adjust thickness (~20%) and horizontal offset (~40%) to position the cross arm toward the hoist.',
    ],
    similar: ['sweden', 'norway', 'iceland'],
  },

  switzerland: {
    symbolism: [
      'Switzerland\'s red field and white cross carry both religious and civic meaning. The white cross on red is a Christian symbol rooted in the medieval history of the Swiss cantons, whose soldiers carried the emblem into battle as a mark of faith and common purpose. Red, in Swiss heraldry, has long represented courage and steadfastness; white embodies purity, honesty, and peace.',
      'Beyond its heraldic origins, the Swiss cross has become inseparable from the concept of neutrality. Switzerland\'s persistent non-alignment in European conflicts since 1815 has made the flag a symbol of impartiality and humanitarian values worldwide — a connotation reinforced when Henry Dunant founded the International Red Cross in 1863 and adopted the flag\'s inverted colours (red cross on white) as the emblem of his new organisation.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>1:1 square</strong> canvas — Switzerland is one of only two square national flags.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Red <code>#FF0000</code> band.',
      'Add a <strong>Cross</strong> overlay layer on top.',
      'Set the cross colour to White <code>#FFFFFF</code>.',
      'Adjust the cross arm thickness (~25%) until the arms look bold and square. The Swiss cross arms are equal in length.',
    ],
    similar: ['austria', 'denmark', 'greece'],
  },

  austria: {
    symbolism: [
      'Austria\'s red-white-red is one of the simplest and most ancient colour combinations in European heraldry. Red symbolises bravery and the blood of warriors; white represents purity, peace, and honour. The triband — with matching colours at top and bottom — creates a symmetric design that communicates balance and stability, values central to Austrian imperial self-image across centuries.',
      'The flag\'s legendary origin story, whether historically accurate or not, has become part of Austrian national identity: a battle-stained surcoat leaving a white stripe, transforming bloodshed into a flag. This narrative casts the red-white-red not as a heraldic convenience but as a earned emblem — a mark won through sacrifice. Austria\'s flag carries this weight across its nearly eight-centuries-long history.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three bands: Red <code>#ED2939</code> (top, weight <strong>1</strong>), White <code>#FFFFFF</code> (middle, weight <strong>1</strong>), Red <code>#ED2939</code> (bottom, weight <strong>1</strong>).',
      'The triband uses equal thirds — no weight adjustment needed beyond setting all to <strong>1</strong>.',
      'Export as SVG or PNG.',
    ],
    similar: ['germany', 'poland', 'spain'],
  },

  poland: {
    symbolism: [
      'White and red are the heraldic colours of the Polish national emblem: the White Eagle (Orzeł Biały) on a red shield, used by Polish monarchs since the 13th-century Piast dynasty. The flag\'s upper white stripe represents the eagle — light, purity, and the ideals of the Polish state; the lower red stripe represents the shield — strength, courage, and the defence of the nation.',
      'Because both white and red appear in the flags of many neighbouring nations, the Polish bicolour is intentionally simple and timeless. The absence of additional symbols or emblems on the civil flag reflects a desire to anchor national identity in a colour heritage that predates modern statehood — a visual continuity stretching back through the republic, the partitions, the empire, and the medieval kingdom.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set two equal-weight bands: White <code>#FFFFFF</code> (top) and Red <code>#DC143C</code> (bottom), both at weight <strong>1</strong>.',
      'The civil flag uses only the bicolour — no eagle emblem.',
      'Export as SVG or PNG.',
    ],
    similar: ['indonesia', 'austria', 'ukraine'],
  },

  portugal: {
    symbolism: [
      'Green and red were chosen by the Republican Party that led the 1910 revolution, with explicit symbolic intent. Green represents hope — a forward-looking Republican faith in Portugal\'s renewal — while red represents the blood of those who fought and died for the republic. The asymmetric split (green at two-fifths, red at three-fifths) deliberately departed from the neat symmetry of tricolours, asserting a new Portuguese identity distinct from the monarchist era\'s blue and white.',
      'The coat of arms synthesises Portugal\'s entire history. The five blue shields arranged in a cross (each bearing five white discs) recall a 12th-century royal vision and victories over the Moors. The seven gold castles surrounding the shields represent fortresses conquered from the Moors. The armillary sphere — an astronomical navigation instrument — commemorates the Age of Discovery, when Portuguese explorers mapped the world. Together, the emblem compresses medieval, imperial, and republican Portugal into a single heraldic image.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set two bands: Dark Green <code>#006600</code> (hoist, weight <strong>2</strong>), Scarlet Red <code>#FF0000</code> (fly, weight <strong>3</strong>).',
      'The 2:3 split means the green band covers 2/5 of the width and red covers 3/5.',
      'Export as SVG or PNG. The coat of arms falls over the colour border and is best added as a custom emblem.',
    ],
    similar: ['italy', 'ireland', 'nigeria'],
  },

  greece: {
    symbolism: [
      'Blue and white have been Greece\'s national colours since the War of Independence (1821). Blue represents the sea — the Aegean, the Ionian, the Mediterranean — that defines the Greek landscape and enabled centuries of trade, exploration, and culture. White represents the purity of the struggle for freedom and the clarity of the Greek sky. The nine stripes are said to represent the nine syllables of the Greek motto <em>Ελευθερία ή Θάνατος</em> ("Freedom or Death"), though this is a later folk etymology.',
      'The canton cross carries a more specific meaning: the Greek Orthodox cross represents the central role of religion in preserving Greek identity through 400 years of Ottoman rule. The Church maintained the Greek language, education, and cultural memory when the Greek state did not exist — the cross on the flag acknowledges this as a founding act of national survival. For many Greeks, blue and white are inseparable from the sea, the sky, and the faith.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with nine bands alternating Greek Blue <code>#0D5EAF</code> and White <code>#FFFFFF</code>, starting and ending with blue.',
      'Add a <strong>Canton</strong> overlay and set it to Blue <code>#0D5EAF</code>. Adjust width to ~37% and height to ~55%.',
      'Add a <strong>Cross</strong> overlay inside the canton area, coloured White <code>#FFFFFF</code>.',
      'Adjust the cross thickness (~10%) to fit within the canton square.',
    ],
    similar: ['usa', 'malaysia', 'finland'],
  },

  ireland: {
    symbolism: [
      'The Irish Tricolour was designed from the outset as a flag of reconciliation. Green represents Ireland\'s Catholic nationalist tradition — the colour associated with Gaelic Ireland, the United Irishmen, and generations of republican movements. Orange represents the Protestant Unionist community and their allegiance to William of Orange, whose victory at the Battle of the Boyne in 1690 is still commemorated each year. White between them represents the hoped-for peace — a bridge between traditions that remain in tension to this day.',
      'The symbolism is aspirational rather than descriptive: the white stripe expresses a wish for unity rather than a reflection of achieved harmony. When Thomas Francis Meagher introduced the flag in 1848, he explicitly stated this meaning — making the Tricolour one of the few national flags whose symbolism was declared at the moment of introduction. This intentionality gives the Irish flag an unusually clear and poignant meaning.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three equal-weight bands from hoist to fly: St. Patrick\'s Green <code>#169B62</code>, White <code>#FFFFFF</code>, Orange <code>#FF883E</code>.',
      'All band weights should be <strong>1</strong> for equal thirds.',
      'Note: Ireland\'s official ratio is 1:2 (narrower than typical 2:3 tricolours). Set canvas proportions to match if precision matters.',
    ],
    similar: ['france', 'italy', 'nigeria'],
  },

  ukraine: {
    symbolism: [
      'Ukraine\'s blue and gold bicolour is one of the most visually evocative national flags in the world: the two stripes together paint a single image of the Ukrainian landscape — a clear azure sky stretching above an endless field of golden wheat. This reading is not imposed after the fact; it reflects how Ukrainians have described their flag since its adoption, connecting the colours directly to the country\'s character as a great agricultural nation at the heart of Europe.',
      'Blue has been associated with Ukrainian identity since the medieval Principality of Galicia–Volhynia used gold and blue in its heraldry. Gold represents prosperity, the generosity of the land, and the light of the sun. Together, the colours carry a message of abundance and openness — a stark contrast to the fortified, symbolic flags of many nations. Since Russia\'s full-scale invasion in 2022, the flag has acquired an additional layer of meaning as a global symbol of resistance and survival.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set two equal-weight bands: Azure Blue <code>#005BBB</code> (top) and Golden Yellow <code>#FFD500</code> (bottom), both at weight <strong>1</strong>.',
      'The design is complete — no additional layers needed.',
      'Export as SVG or PNG.',
    ],
    similar: ['sweden', 'finland', 'brazil'],
  },

  iceland: {
    symbolism: [
      'Iceland\'s flag is a geological poem: the three colours represent the fundamental forces that shaped the island and define its landscape. Blue stands for the Atlantic Ocean surrounding Iceland on all sides — the same ocean that made settlement possible and isolation inevitable. White represents the ice and snow that cover the interior glaciers year-round, an ever-present reminder of the landscape\'s extremes. Red represents the volcanic fire beneath the surface — the geothermal activity, lava fields, and volcanoes that make Iceland one of the most geologically active places on Earth.',
      'The colour arrangement — blue field, white cross border, red inner cross — creates a layered visual that mirrors the flag\'s elemental symbolism: ocean at the base, then ice, then fire at the core. The Nordic cross also links Iceland to its Scandinavian and Norse heritage, acknowledging the Viking settlers who arrived in the 9th century and the centuries of Danish rule that followed.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Bright Blue <code>#003897</code> band.',
      'Add a <strong>Nordic Cross</strong> overlay — set colour to White <code>#FFFFFF</code>, thickness ~28%.',
      'Add a second <strong>Nordic Cross</strong> overlay on top — set colour to Crimson Red <code>#D72828</code>, thickness ~18%.',
      'Align both cross offsets (~36–41%) so the vertical arm is hoist-side. The double cross gives the characteristic white-bordered red cross.',
    ],
    similar: ['norway', 'sweden', 'finland'],
  },

  hungary: {
    symbolism: [
      'Hungary\'s red, white, and green tricolour has carried different symbolic meanings at different points in history. The colours derive from medieval Hungarian coats of arms: red and silver (white) from the Árpád dynasty\'s striped shield, green from the hills of Hungary. A later interpretive tradition assigns: red for strength and courage, white for faithfulness and purity, and green for hope and the fertility of the land.',
      'More than their individual meanings, the three colours carry collective historical weight. They flew at the barricades of the 1848 revolution against Habsburg rule, were cut from the centre during the 1956 uprising (the emblem was removed and the holed flag became an enduring symbol of resistance), and were restored as a plain tricolour after communism ended in 1989. For Hungarians, red-white-green is inseparable from the memory of uprising and renewal.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three equal-weight bands from top to bottom: Red <code>#CE2939</code>, White <code>#FFFFFF</code>, Green <code>#477050</code>.',
      'All band weights should be <strong>1</strong>.',
      'Export as SVG or PNG. Note: Hungary\'s official ratio is 1:2.',
    ],
    similar: ['italy', 'france', 'ireland'],
  },

  'czech-republic': {
    symbolism: [
      'The Czech flag\'s three colours draw from the heraldic traditions of the lands that make up the country. White and red are the colours of Bohemia — the historic kingdom whose coat of arms features a white lion on a red field. Blue is taken from the arms of Moravia, the country\'s eastern region. Together they represent the union of Bohemia, Moravia, and Silesia under a single Czechoslovak and later Czech state.',
      'The blue triangle was added specifically to distinguish the Czech flag from Poland\'s white-and-red bicolour — an act of differentiation that became its defining design feature. The triangle reaches exactly to the flag\'s midpoint, creating a dynamic compositional balance between the static horizontal stripes and the wedge cutting into them from the hoist. This geometry has made the Czech flag one of the most recognisable and imitated designs in Central Europe.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with two equal bands: White <code>#FFFFFF</code> (top) and Red <code>#D7141A</code> (bottom).',
      'Add a <strong>Triangle</strong> overlay at the hoist — set colour to Blue <code>#11457E</code>.',
      'Set the triangle depth to <strong>50%</strong> so the tip reaches the exact midpoint of the fly edge.',
      'Export as SVG or PNG.',
    ],
    similar: ['cuba', 'philippines', 'chile'],
  },

  usa: {
    symbolism: [
      'The colours of the American flag were assigned symbolic meaning retroactively — the original Flag Resolution of 1777 described the design but not the symbolism. The Great Seal of the United States, however, provides the standard interpretation: white for purity and innocence, red for hardiness and valour, and blue for vigilance, perseverance, and justice. This reading has been applied to the flag by extension and is now widely accepted.',
      'The 13 stripes represent the original colonies that declared independence and formed the Union; the 50 stars represent the current states. The flag\'s capacity to evolve — a star added each time a state joins — makes it unusual among national flags, encoding the ongoing expansion and self-definition of a nation rather than a fixed founding moment. Each version of the Stars and Stripes is numbered and dated; the current 50-star design has been in use since 1960, making it the longest-serving version.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with 13 alternating bands: Old Glory Red <code>#B22234</code> and White <code>#FFFFFF</code>, starting and ending with red (7 red, 6 white).',
      'Add a <strong>Canton</strong> overlay — set colour to Old Glory Blue <code>#3C3B6E</code>. Set width to ~40% and height to ~54%.',
      'The 50 stars can be approximated with the emblem tool, or the design reads clearly as the US flag with just the stripe-and-canton structure.',
      'Export as SVG or PNG.',
    ],
    similar: ['malaysia', 'greece', 'chile'],
  },

  canada: {
    symbolism: [
      'Red and white are Canada\'s official national colours, proclaimed by royal proclamation in 1921 and derived from the arms of England (red cross on white) and France (white cross on blue), reflecting Canada\'s dual colonial heritage. On the Maple Leaf flag, the red panels frame a white square — a composition that places purity and openness at the centre, flanked by strength and sacrifice.',
      'The maple leaf itself is the flag\'s defining symbol: a natural emblem drawn from the landscape rather than heraldry, religion, or warfare. Canadians had used the maple leaf informally since the 18th century; by the 1860s it appeared on regimental badges and civic symbols. The 1965 flag transformed it into an unmistakably modern, clean national symbol — eleven points that cast no shadow of empire, monarchy, or conquest.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three bands: Canadian Red <code>#FF0000</code> (hoist, weight <strong>1</strong>), White <code>#FFFFFF</code> (centre, weight <strong>2</strong>), Canadian Red <code>#FF0000</code> (fly, weight <strong>1</strong>).',
      'The white centre square is twice the width of each red bar — set band weights to 1:2:1.',
      'Add a maple leaf emblem to the white centre. Export as SVG or PNG.',
    ],
    similar: ['peru', 'japan', 'denmark'],
  },

  brazil: {
    symbolism: [
      'Brazil\'s flag is a layered symbol that speaks simultaneously to landscape, wealth, and ideology. The green field represents Brazil\'s vast forests — the Amazon and the Atlantic Forest — that cover more than half the country\'s territory. The yellow rhombus recalls the gold that made Brazil the economic engine of the Portuguese Empire and the Habsburg dowry that the dynasty brought to the Brazilian Imperial House. The blue sphere represents the sky over Rio de Janeiro at the moment of independence.',
      'The 27 stars mapped onto the sphere correspond to actual Brazilian constellations as visible on the night of 15 November 1889 — the moment the Republic was proclaimed. Each state is represented by a specific star in a specific constellation, making the flag a kind of astronomical record of a founding moment. The white banner reading "ORDEM E PROGRESSO" (Order and Progress) expresses the positivist philosophy that guided Brazil\'s republican founders: an Enlightenment faith in rational progress over revolutionary chaos.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Vera Cruz Green <code>#009C3B</code> band.',
      'The yellow rhombus and blue sphere require the emblem tool or custom layers — add a diamond/rhombus overlay in Ouro Yellow <code>#FFDF00</code>, then a circle overlay in Azul Blue <code>#002776</code>.',
      'For a quick version, the green field alone reads as a starting point for a Brazilian-inspired flag.',
      'Export as SVG or PNG.',
    ],
    similar: ['south-africa', 'ukraine', 'mexico'],
  },

  mexico: {
    symbolism: [
      'Mexico\'s green, white, and red — inspired by the French tricolour — were originally tied to the Plan of Iguala (1821) and its "Three Guarantees": green for independence from Spain, white for the Roman Catholic religion, and red for the union of Mexicans of all origins (Spanish-born, Creole, and indigenous). These meanings were explicit political commitments at the moment of independence, written into the flag as much as into policy.',
      'Modern interpretations have shifted the symbolic reading: green for hope and independence, white for unity (or the Catholic faith), and red for the blood of national heroes who died in the struggle for independence and later in the Revolution of 1910–1920. The eagle-and-serpent emblem at the centre adds a third layer: the Aztec founding myth of Tenochtitlan, connecting the republic to a pre-Columbian identity that predates European contact by centuries.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three equal-weight bands from hoist to fly: Vert Green <code>#006847</code>, White <code>#FFFFFF</code>, Red <code>#CE1126</code>.',
      'All band weights should be <strong>1</strong>.',
      'The eagle emblem can be added using the emblem/heraldic tool, centred on the white stripe. Export as SVG or PNG.',
    ],
    similar: ['italy', 'ireland', 'nigeria'],
  },

  argentina: {
    symbolism: [
      'Sky blue and white are Argentina\'s national colours, with a lineage reaching back to the Buenos Aires revolution of 1810. Sky blue (celeste) in Argentine heraldry represents the sky — open, vast, and promising freedom. White represents the silver that gave the country its name (Argentina from the Latin <em>argentum</em>) and the snow-covered peaks of the Andes that form the country\'s western border.',
      'The Sol de Mayo — the sun centred on the state flag — is a direct reference to the May Revolution of 25 May 1810, the first step toward independence. The sun has 32 rays (16 straight, 16 wavy) representing the Inca sun deity Inti and connecting Argentina\'s republican identity to the pre-Columbian civilisations of the Andes. The human face in the sun\'s centre, though sometimes omitted in simplified versions, gives the emblem a personal, almost divine quality.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three equal-weight bands: Sky Blue <code>#74ACDF</code> (top), White <code>#FFFFFF</code> (middle), Sky Blue <code>#74ACDF</code> (bottom).',
      'All band weights should be <strong>1</strong>.',
      'The Sun of May emblem can be added in Gold <code>#F6B40E</code> using the emblem tool centred on the white stripe. Export as SVG or PNG.',
    ],
    similar: ['greece', 'finland', 'ukraine'],
  },

  colombia: {
    symbolism: [
      'Colombia\'s yellow, blue, and red trace directly to Francisco de Miranda\'s 1806 vision for a liberated Spanish America. Miranda\'s description — often quoted — explains the symbolism: yellow represents the golden riches of the new world; blue represents the ocean separating the continent from Spain; and red represents the blood of patriots who died to achieve separation. Though Miranda was Venezuelan, this colour scheme was adopted by Colombia, Venezuela, and Ecuador — all successors to Gran Colombia — creating a flag family across the northern Andes.',
      'Colombia distinguishes itself from Venezuela and Ecuador by making its yellow stripe double height: the top half of the flag is entirely yellow, with blue and red in equal bands below. This unequal proportion gives yellow visual dominance, reinforcing Colombia\'s role as one of the richest nations in natural resources among its neighbours. The asymmetry is a deliberate political differentiation from Venezuela and Ecuador, which use the same three colours in equal stripes.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set three bands: Yellow <code>#FCD116</code> (top, weight <strong>2</strong>), Blue <code>#003087</code> (middle, weight <strong>1</strong>), Red <code>#CE1126</code> (bottom, weight <strong>1</strong>).',
      'The 2:1:1 band weights give yellow the top half of the flag.',
      'Export as SVG or PNG.',
    ],
    similar: ['brazil', 'spain', 'ukraine'],
  },

  chile: {
    symbolism: [
      'Chile\'s three colours read the landscape of the country from north to south. White represents the Andes mountains and their permanent snow — the spine of Chile running the full length of the country. Blue represents the sky over the Atacama Desert in the north and the Pacific Ocean to the west. Red represents the blood of those who fought for Chilean independence from Spain, particularly the patriots of the 1810–1818 wars.',
      'The lone star — La Estrella Solitaria — carries the most symbolic weight. It represents a guide, specifically the values of honour and progress that the new republic was founded upon. Some readings connect it to the Mapuche people\'s traditions, in which stars were navigational guides for the indigenous nations of the Andes. The star\'s isolation in the blue canton, set apart from the flag\'s horizontal field, emphasises its role as a singular guiding principle rather than a collective symbol.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with two equal bands: White <code>#FFFFFF</code> (top) and Red <code>#D52B1E</code> (bottom).',
      'Add a <strong>Canton</strong> overlay at the top hoist — set colour to Blue <code>#0039A6</code>, width ~33%, height ~50%.',
      'The lone star can be added as an emblem inside the canton area.',
      'Export as SVG or PNG.',
    ],
    similar: ['usa', 'cuba', 'greece'],
  },

  jamaica: {
    symbolism: [
      'Jamaica\'s flag is built from a philosophy rather than a heraldic tradition. The original motto — "Hardships there are but the land is green and the sun shineth" — describes the three colours directly: black for the hardships that the Jamaican people have endured and overcome; gold for the sunlight that bathes the island; green for the land\'s natural richness. This frank acknowledgement of hardship alongside beauty gives the flag an unusual emotional honesty.',
      'The saltire (diagonal cross) rather than a horizontal or vertical design was a deliberate compositional choice: the diagonal lines create a sense of dynamism and energy, appropriate for a young nation charting its own course. Jamaica is also notable for being one of the very few national flags that contains neither red, white, nor blue — the dominant colours of post-colonial flags. This absence is itself a statement of independence from both European heraldry and Pan-African colour traditions.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Green <code>#007B40</code> band.',
      'Add a <strong>Saltire</strong> overlay — set colour to Black <code>#000000</code>, thickness ~28%.',
      'Add a second <strong>Saltire</strong> overlay on top — set colour to Yellow <code>#FED100</code>, thickness ~15%.',
      'The yellow inner saltire over the black outer creates the characteristic bordered diagonal cross.',
    ],
    similar: ['south-africa', 'kenya', 'ireland'],
  },

  cuba: {
    symbolism: [
      'Cuba\'s flag carries a precise symbolic programme assigned at the moment of its design in 1849. The three blue stripes represent the three original administrative regions (departments) of colonial Cuba. The two white stripes represent the purity of the independence movement\'s ideals. The red triangle at the hoist stands for the bloodshed required to achieve liberty, equality, and fraternity — the values of the French Revolution that inspired Cuba\'s independence fighters.',
      'The lone white star inside the red triangle is called <em>La Estrella Solitaria</em> — the Lone Star — representing the independent state that Cuba aspired to become. The five-pointed star, used long before Cuba achieved independence, was a statement of intent: Cuba would one day stand alone, free of Spanish colonial rule. The fact that this design, created by independence exiles in New York in 1849, became the flag of the republic in 1902 without alteration testifies to its power as a symbol of aspiration.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with five equal bands: Cobalt Blue <code>#002A8F</code>, White <code>#FFFFFF</code>, Blue, White, Blue — alternating.',
      'Add a <strong>Triangle</strong> overlay at the hoist — set colour to Red <code>#CF142B</code>, depth ~40%.',
      'Add a star emblem inside the red triangle.',
      'Export as SVG or PNG.',
    ],
    similar: ['czech-republic', 'philippines', 'chile'],
  },

  peru: {
    symbolism: [
      'Peru\'s red and white vertical tricolour carries the same symbolic weight as many flags born from independence wars. Red represents the blood shed by patriots in the wars of independence (1810–1824) — a colour of sacrifice and courage found across Latin American flags of this era. White represents peace, the purity of the independence cause, and the rightness of the new republic\'s founding ideals.',
      'The flag is deliberatly minimal — no emblem appears on the civil flag, only the state flag carries the coat of arms. This restraint gives the Peruvian flag a timeless quality. The legend of General San Martín designing the flag after seeing flamingos take flight at Paracas — their red and white wings suggesting the colours — is widely loved even if historically uncertain. It connects the flag to the Peruvian coastline and to the natural world rather than to heraldry or politics alone.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three bands: Red <code>#D91023</code> (hoist, weight <strong>1</strong>), White <code>#FFFFFF</code> (centre, weight <strong>1</strong>), Red <code>#D91023</code> (fly, weight <strong>1</strong>).',
      'All band weights are equal — the design is a symmetric vertical triband.',
      'Export as SVG or PNG.',
    ],
    similar: ['france', 'canada', 'austria'],
  },

  japan: {
    symbolism: [
      'Japan\'s Hinomaru — the Circle of the Sun — is one of the most elemental national symbols on Earth. White represents purity, honesty, and the unwritten code of Japanese aesthetic sensibility: the principle of <em>ma</em> (negative space), where emptiness carries as much meaning as content. The crimson disc represents the sun, and by extension the warmth, energy, and life-giving power of Amaterasu, the sun goddess from whom Japan\'s imperial family traces its divine lineage.',
      'The flag\'s minimal design — a single circle on a plain field — achieves a visual power through contrast and proportion rather than complexity. The disc is not centred on the flag but positioned very slightly toward the hoist when displayed flat, creating a subtle asymmetry that animates an otherwise static design. The official crimson (Pantone 1795 C) is a warm, slightly blue-tinged red that feels both ancient and precise — a colour tied to lacquerware, shrine gates, and the torii of Shinto tradition.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single White <code>#FFFFFF</code> band.',
      'The crimson sun disc requires a circle emblem or overlay. Add a <strong>circle</strong> emblem centred on the canvas and set its colour to Crimson <code>#BC002D</code>.',
      'Size the disc to approximately 60% of the flag\'s shorter dimension.',
      'Export as SVG or PNG.',
    ],
    similar: ['south-korea', 'singapore', 'canada'],
  },

  china: {
    symbolism: [
      'China\'s flag colour symbolism was explicitly stated at the time of its adoption. Red represents the communist revolution and the blood of those who died for it — a universal colour of socialist movements worldwide. The large yellow star represents the leadership of the Communist Party of China; the four smaller stars represent the four social classes united under the party: the working class, the peasantry, the urban petty bourgeoisie, and the national bourgeoisie.',
      'The arrangement of stars — one large and four small arranged in a curved arc to its right — creates a visual of the people (four) gathered around and guided by the party (one). Yellow was chosen both for its visibility against red and for its traditional Chinese cultural significance: yellow is the imperial colour, associated with the soil of the Yellow River valley and the civilisational heart of China. The five-star design transformed a symbol of empire into a symbol of the people.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single China Red <code>#DE2910</code> band.',
      'Add a large star emblem in China Yellow <code>#FFDE00</code> to the upper hoist area.',
      'Add four smaller star emblems in the same yellow, arranged in a curved arc to the right of the large star.',
      'Export as SVG or PNG.',
    ],
    similar: ['vietnam', 'singapore', 'turkey'],
  },

  india: {
    symbolism: [
      'India\'s Tiranga assigns specific meaning to each stripe and to the central emblem. Saffron (top) represents courage, sacrifice, and the spirit of renunciation — qualities associated with the sages and saints of Indian tradition. White (middle) represents peace, truth, and purity — the ideal of <em>satya</em> (truth) that Gandhi placed at the heart of the independence movement. Green (bottom) represents faith, chivalry, and the fertility of the land.',
      'The Ashoka Chakra — the navy blue 24-spoked wheel at the flag\'s centre — holds the deepest meaning. It is taken from the Lion Capital of Ashoka, a 3rd-century BC imperial column erected by Emperor Ashoka to mark sites of Buddhist significance. The wheel (<em>dharmachakra</em>) represents the eternal cycle of dharma — righteous conduct, the law of cause and effect. Its 24 spokes are said to represent the 24 hours of a day, the ongoing movement of time and virtue. By adopting Ashoka\'s wheel, independent India claimed continuity with one of its greatest rulers — a reforming emperor who renounced violence and championed ahimsa (non-violence) across the subcontinent.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with three equal bands: India Saffron <code>#FF9933</code> (top), White <code>#FFFFFF</code> (middle), India Green <code>#138808</code> (bottom).',
      'All band weights are <strong>1</strong>.',
      'The Ashoka Chakra (24-spoked wheel) can be added as a custom emblem in Navy Blue <code>#000080</code> centred on the white stripe.',
      'Export as SVG or PNG.',
    ],
    similar: ['ireland', 'italy', 'hungary'],
  },

  'south-korea': {
    symbolism: [
      'The Taegukgi is a philosophy made visible. The central Taeguk symbol — a stylised yin-yang in red and blue — represents the balance of cosmic opposites: positive and negative, heaven and earth, fire and water, activity and rest. Red (yang) represents positive cosmic forces; blue (eum) represents negative cosmic forces. Neither is superior — their perpetual rotation symbolises the dynamic balance that sustains the universe.',
      'The four trigrams (geon, gon, gam, ri) in the corners represent the four natural elements: sky/heaven, earth, water, and fire respectively. White, the field colour, represents purity, peace, and the Korean people. The flag as a whole encodes a Taoist and Confucian worldview that has shaped Korean philosophy, medicine, and aesthetics for centuries. It is one of the few national flags that is explicitly a cosmological diagram — a map of the universe rather than a heraldic emblem.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single White <code>#FFFFFF</code> band — the Taegukgi\'s field.',
      'The Taeguk symbol (yin-yang) and four trigrams require custom emblem work — add a circular emblem and use the heraldic tools to place the red-blue Taeguk in the centre.',
      'For a simplified version, the white field alone is the base from which the flag\'s detailed symbolism is built.',
      'Export as SVG or PNG.',
    ],
    similar: ['japan', 'singapore', 'china'],
  },

  thailand: {
    symbolism: [
      'Thailand\'s five-stripe flag carries a triple symbolism that King Rama VI himself articulated: red represents the nation — the Thai people and their territory; white represents the purity of Buddhism, the state religion that has shaped Thai culture, ethics, and aesthetics for over a millennium; and blue represents the monarchy — specifically the King, the constitutional centre of Thai society. The three colours together express the Thai national ideology of <em>Nation, Religion, King</em> (ชาติ ศาสนา พระมหากษัตริย์).',
      'The double-width blue centre stripe is a compositional choice that elevates the monarchy visually above the other elements while keeping the symmetry of the design. This balance mirrors the Thai constitutional structure: religion and people flank and support the institution of the monarchy, which occupies the flag\'s — and the country\'s — centre. The flag is also designed with the Allied powers in mind: red, white, and blue align Thailand visually with France, Britain, and the United States during World War I.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set five bands from top to bottom: Thai Red <code>#A51931</code> (weight 1), White <code>#FFFFFF</code> (weight 1), Thai Blue <code>#2D2A4A</code> (weight 2), White <code>#FFFFFF</code> (weight 1), Thai Red <code>#A51931</code> (weight 1).',
      'The 1:1:2:1:1 weight ratio gives blue a double-height centre stripe.',
      'Export as SVG or PNG.',
    ],
    similar: ['france', 'netherlands', 'australia'],
  },

  indonesia: {
    symbolism: [
      'Red and white are among the oldest colour combinations in Southeast Asian heraldry, carried forward from the Majapahit Empire\'s red-and-white banner of the 13th–15th centuries. Red represents courage, physical vitality, and the human body; white represents purity, spiritual clarity, and the human soul. Together they represent the completeness of the Indonesian people — body and spirit in unity.',
      'The colours were consciously chosen by Indonesian nationalists in the late colonial period as a link to this pre-colonial heritage — a way of asserting that Indonesian identity existed before the Dutch arrived and would continue after they left. The 1928 Youth Pledge (Sumpah Pemuda), in which Indonesian nationalists from across the archipelago declared themselves "one people, one nation, one language," flew the red-and-white banner, cementing its role as the banner of independence rather than merely one faction\'s flag.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer.',
      'Set two equal-weight bands: Red <code>#CE1126</code> (top) and White <code>#FFFFFF</code> (bottom).',
      'The design is complete — no additional layers needed.',
      'Export as SVG or PNG. Note: Indonesia and Monaco share this design; Indonesia\'s proportion is 2:3, Monaco\'s is 4:5.',
    ],
    similar: ['poland', 'singapore', 'austria'],
  },

  philippines: {
    symbolism: [
      'The Philippines flag carries a layered symbolism across its four colours. Blue (top stripe) represents peace, truth, and justice; red (bottom stripe) represents patriotism and valour. White (the triangle) represents purity and equality. Gold represents the sun and the wealth of the islands. The golden sun with eight rays represents the eight provinces that first revolted against Spanish rule in 1896 — each ray commemorates a people who took the first step toward independence.',
      'The three golden stars at the triangle\'s corners represent the three main geographical divisions of the Philippines: Luzon, Visayas, and Mindanao. Uniquely, the flag is reversed — flown with red on top — during times of war, transforming a flag of peace into a flag of conflict with a single act. This built-in reversibility makes the Philippine flag one of the most thoughtfully designed national symbols in the world.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with two equal bands: Philippine Blue <code>#0038A8</code> (top) and Philippine Red <code>#CE1126</code> (bottom).',
      'Add a <strong>Triangle</strong> overlay at the hoist — set colour to White <code>#FFFFFF</code>, depth ~40%.',
      'Add star and sun emblems in Gold <code>#FCD116</code> inside the triangle.',
      'Export as SVG or PNG.',
    ],
    similar: ['cuba', 'czech-republic', 'chile'],
  },

  vietnam: {
    symbolism: [
      'Vietnam\'s flag carries the symbolism of revolution, unity, and struggle. Red represents the revolution, the blood of the Vietnamese people shed in decades of anti-colonial and anti-imperialist struggle, and the communist ideology that guided the independence movement. The golden star represents the Vietnamese people — specifically the five classes of society whose unity the star\'s five points embody: workers, peasants, intellectuals, traders, and soldiers.',
      'Each point of the star stands for one group, and the star as a whole represents the Vietnamese nation as the sum of these united constituencies. This symbol predates the founding of the Democratic Republic of Vietnam in 1945 — it was designed in 1940 as a banner of resistance under French rule, making it one of the most historically charged flag designs in Southeast Asia. The simplicity of the design — one star on a field — gives it a visual immediacy that has made it one of the world\'s most recognisable flags.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Vietnamese Red <code>#DA251D</code> band.',
      'Add a large five-pointed star emblem centred on the canvas in Vietnamese Gold <code>#FFFF00</code>.',
      'Size the star to approximately 60% of the flag\'s shorter dimension.',
      'Export as SVG or PNG.',
    ],
    similar: ['china', 'singapore', 'south-korea'],
  },

  malaysia: {
    symbolism: [
      'Malaysia\'s Jalur Gemilang (Stripes of Glory) draws its symbolism from multiple sources. The 14 alternating red and white stripes represent the equal standing of the 13 states and the federal government. Red represents courage; white represents purity. The blue canton represents the unity of the Malaysian people. Yellow — the colour of the crescent, the star, and the traditionally associated with Malay royalty — represents the constitutional monarchs (the Yang di-Pertuan Agong and state Sultans).',
      'The crescent represents Islam as the official state religion; the 14-pointed star (Bintang Persekutuan — the Federal Star) mirrors the 14 stripes, representing the same 13 states and federal government in star form. The deliberate visual echo between stripes and star points creates a coherent symbolic language across the flag. The design\'s resemblance to the American flag is intentional — both draw from a British colonial maritime flag tradition, though Malaysia adapted the form for its own distinct geography and politics.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with 14 alternating bands: Red <code>#CC0001</code> and White <code>#FFFFFF</code>, starting with red.',
      'Add a <strong>Canton</strong> overlay — set colour to Blue <code>#010066</code>, width ~50%, height ~57%.',
      'Add a crescent and 14-pointed star in Yellow <code>#FFCC00</code> inside the canton.',
      'Export as SVG or PNG.',
    ],
    similar: ['usa', 'greece', 'australia'],
  },

  singapore: {
    symbolism: [
      'Singapore\'s flag assigns an unusually clear and stated symbolism to each of its five elements. Red represents the universal brotherhood of man and equality among all people regardless of race or religion. White represents the purity and virtue of an enduring civilisation — the aspiration that Singapore\'s values will outlast its founding generation. The crescent represents a young nation on the ascent — waxing, not yet full, still growing. The five stars represent five shared ideals: democracy, peace, progress, justice, and equality.',
      'The five ideals expressed in the stars are also the ideals of Singapore\'s national pledge (Ikrar Negara Singapura), recited by schoolchildren every day. This deliberate alignment between flag symbolism and civic pledge creates a coherent national narrative: the flag is not just a symbol of the state but a daily reminder of its aspirational values. Singapore designed its flag in 1959 when it had existed as a self-governing state for less than a year — the symbolism reflects optimism rather than history.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with two equal bands: Red <code>#EF3340</code> (top) and White <code>#FFFFFF</code> (bottom).',
      'Add a crescent moon emblem and five small star emblems in White <code>#FFFFFF</code> to the upper hoist area of the red stripe.',
      'The five stars are arranged in a pentagon pattern to the right of the crescent.',
      'Export as SVG or PNG.',
    ],
    similar: ['indonesia', 'poland', 'turkey'],
  },

  turkey: {
    symbolism: [
      'Turkey\'s crescent and star carry meanings that predate Islam, predate the Ottoman Empire, and even predate the Turkish presence in Anatolia. The crescent was associated with Constantinople (Byzantium) centuries before the city became Istanbul — it appeared on Byzantine coins as a symbol of the city\'s patron goddess. The Ottoman Empire adopted the crescent-and-star symbol extensively, and it became associated worldwide with the Islamic faith through Ottoman power and cultural reach.',
      'Red has been associated with Turkish identity and military power since the pre-Islamic period. In Ottoman heraldry, red was the colour of blood, courage, and sovereignty. The brilliant, vivid red of the Turkish flag (Pantone 032 C) is one of the most saturated of any national flag, maximising visual impact at sea — the flag\'s original purpose. White represents purity and peace. The specific placement of the crescent and star — the five-pointed star positioned in the opening of the crescent — is precisely codified by law.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Turkish Red <code>#E30A17</code> band.',
      'Add a crescent moon emblem in White <code>#FFFFFF</code>, positioned to the left of centre.',
      'Add a five-pointed star in White <code>#FFFFFF</code> inside the crescent\'s opening, slightly to the right.',
      'Export as SVG or PNG.',
    ],
    similar: ['singapore', 'malaysia', 'saudi-arabia'],
  },

  israel: {
    symbolism: [
      'Israel\'s flag derives its symbolism directly from Jewish religious practice. The two horizontal blue stripes on a white field replicate the pattern of the tallit (the Jewish prayer shawl), worn during morning prayers and on holy days. By choosing this ancient garment as the flag\'s visual basis, the designers — working from a design first presented at the First Zionist Congress in 1897 — connected the new Jewish state to millennia of religious practice rather than to a particular political programme.',
      'The Star of David (Magen David — Shield of David) at the flag\'s centre has been a symbol of Jewish identity since the 17th century, when it became widely used as a marker on Jewish books, buildings, and communities. The Zionist movement adopted it in the 1890s as the emblem of the national revival project. The hexagram formed by two overlapping triangles can be read as the union of heaven and earth, the masculine and feminine, or simply as the geometric symbol that has come to represent Jewish peoplehood across the world.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single White <code>#FFFFFF</code> band.',
      'Add a <strong>Border</strong> overlay and configure it to show only the top and bottom stripes in Blue <code>#0038B8</code>.',
      'Add a Star of David emblem in Blue <code>#0038B8</code> centred on the white field.',
      'Export as SVG or PNG.',
    ],
    similar: ['greece', 'finland', 'ukraine'],
  },

  uae: {
    symbolism: [
      'The UAE flag uses the four Pan-Arab colours — green, white, black, and red — that appear in many flags of the Arab world, all derived from a 13th-century Arabic poem: "White are our deeds, black are our battles, green are our fields, red are our swords." These colours were adopted by the Arab Revolt (1916) against Ottoman rule and subsequently became the symbolic vocabulary of Arab nationalism. The UAE\'s use of all four colours places it squarely within this tradition of shared Arab heritage.',
      'The UAE gives each colour a specific contemporary meaning: green represents prosperity, fertility, and hope; white stands for peace and honesty; black symbolises strength and the region\'s petroleum wealth; and red represents courage, hardiness, and the blood of those who died to establish the federation. The vertical red stripe on the hoist, spanning the full height of the flag, ensures red — the colour of unity — anchors the entire design from the left.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with three equal bands: Green <code>#009A44</code> (top), White <code>#FFFFFF</code> (middle), Black <code>#000000</code> (bottom).',
      'Add a <strong>Canton</strong> overlay at the hoist — set colour to Red <code>#FF0000</code>, width ~25%, height 100%.',
      'The red stripe spans the full height of the flag.',
      'Export as SVG or PNG.',
    ],
    similar: ['egypt', 'saudi-arabia', 'malaysia'],
  },

  'saudi-arabia': {
    symbolism: [
      'Saudi Arabia\'s flag is unique among national flags in displaying a religious declaration — the Shahada — as its primary visual element. "There is no god but God; Muhammad is the messenger of God" is the central affirmation of Islamic faith, repeated five times daily in prayer. Its presence on the flag declares that the Kingdom of Saudi Arabia is not merely a state that recognises Islam but one founded on and defined by Islamic principles.',
      'Green is Islam\'s most sacred colour — traditionally associated with paradise, the Prophet Muhammad\'s cloak, and the colour of hope and renewal in the desert. The Arabian sword beneath the Shahada represents the military strength used to establish and protect the faith and the state. Due to the religious text, the Saudi flag is never flown at half-staff (doing so would lower the name of God), it is never used as a commercial backdrop, and great care is taken in its production — it must be readable from both sides, requiring a doubled layer of fabric.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Islamic Green <code>#006C35</code> band.',
      'The Shahada (Arabic calligraphy) and the sword are intricate emblems that require custom artwork. For a simplified version, the green field alone captures the flag\'s essential character.',
      'If your design tool supports text layers, add the Shahada in white Arabic script centred above a simplified sword outline.',
      'Export as SVG or PNG.',
    ],
    similar: ['turkey', 'malaysia', 'uae'],
  },

  'south-africa': {
    symbolism: [
      'South Africa\'s six-colour flag is deliberately non-symbolic in the conventional sense. When state herald Fred Brownell designed it in one weekend in 1994, no single colour was assigned to any single group or tradition — a conscious decision to avoid privileging one historical narrative over another in a country with layered and sometimes painful colour symbolism. Instead, the six colours draw from multiple sources: green and gold from the ANC; red, white, and blue from the former Boer Republics and British colonial flag; and black from multiple African political traditions.',
      'The Y-shape (pall) is the design\'s key symbolic element: two separate streams converging into one. This convergence represents the meeting and unification of South Africa\'s diverse elements into a single national identity — the moment of democratic transition in 1994. The flag was initially designed as a temporary measure for the first democratic election, but proved so compelling that it was retained permanently. It has been called "the flag that South Africa grew into."',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with two equal bands: Red <code>#DE3831</code> (top) and Blue <code>#002395</code> (bottom).',
      'Add a <strong>Triangle</strong> overlay at the hoist — set colour to Black <code>#000000</code>, depth ~55%.',
      'Add a narrower <strong>Triangle</strong> overlay over the black one — set colour to Green <code>#007A4D</code>. The gold and white outlines of the pall require additional overlay layers.',
      'The full six-colour pall is a complex design — experiment with multiple overlay layers and colour stops.',
    ],
    similar: ['kenya', 'jamaica', 'brazil'],
  },

  egypt: {
    symbolism: [
      'Egypt\'s red, white, and black are the Pan-Arab colours, shared with Syria, Iraq, Yemen, and others — all drawing from the same 13th-century Arabic verse that assigns political meaning to each colour. For Egypt, red represents the period before the 1952 revolution: the blood shed against British occupation and domestic tyranny. White represents the bloodless nature of the revolution itself, the peace that followed, and the bright future that the Free Officers envisioned. Black represents the oppression of the dark past — colonialism and monarchy — that the revolution ended.',
      'The Eagle of Saladin at the flag\'s centre connects modern Egypt to its Islamic golden age. Saladin (Ṣalāḥ ad-Dīn al-Ayyūbī) was the 12th-century Kurdish-born sultan who unified Egypt and Syria, defeated the Crusaders, and recaptured Jerusalem in 1187. By placing his eagle on the national flag, Egypt claims both Arab nationalist identity and a heroic Islamic past. The eagle holds a scroll bearing the country\'s official Arabic name, adding a layer of text — like Saudi Arabia\'s flag — that makes Egypt\'s emblem a declaration as well as a symbol.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with three equal bands: Red <code>#CE1126</code> (top), White <code>#FFFFFF</code> (middle), Black <code>#000000</code> (bottom).',
      'Add the Eagle of Saladin as an emblem in Gold <code>#C09300</code> centred on the white stripe.',
      'All band weights are <strong>1</strong> for equal thirds.',
      'Export as SVG or PNG.',
    ],
    similar: ['uae', 'saudi-arabia', 'malaysia'],
  },

  nigeria: {
    symbolism: [
      'Nigeria\'s green-white-green is one of Africa\'s most minimal national flags — no emblem, no additional colours, no coat of arms. This simplicity was intentional. The winning entry in the 1959 design competition was submitted by a 23-year-old student, Michael Taiwo Akinkunmi, who had originally included a red rising sun. The British committee overseeing independence removed the sun, leaving only the bicolour — a decision that, in retrospect, gave Nigeria\'s flag a timeless clarity.',
      'Green represents Nigeria\'s extraordinary agricultural wealth and the forests that cover much of the south — Nigeria is one of the world\'s largest producers of cocoa, palm oil, and groundnuts. White represents peace and unity between the country\'s more than 250 ethnic groups and two major religious traditions. The flag\'s symmetry — identical at hoist and fly — reinforces the ideal of equality and balance among Nigeria\'s constituent peoples.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Vertical Stripes</strong> layer.',
      'Set three equal-weight bands: Green <code>#008751</code> (hoist), White <code>#FFFFFF</code> (centre), Green <code>#008751</code> (fly).',
      'All band weights should be <strong>1</strong>.',
      'Export as SVG or PNG.',
    ],
    similar: ['ireland', 'italy', 'portugal'],
  },

  kenya: {
    symbolism: [
      'Kenya\'s flag derives directly from the banner of the Kenya African National Union (KANU), the political party that led the independence movement — a heritage that roots the flag in a specific anti-colonial struggle. Black represents the people of Kenya and the African continent; red represents the blood shed in the struggle for independence; green represents the country\'s fertile land and natural wealth; white represents peace and unity among all Kenyans.',
      'The Maasai shield and two crossed spears at the flag\'s centre are the most distinctive element. The Maasai are one of Kenya\'s most iconic ethnic groups, famous for their warrior tradition, and the shield represents not just the Maasai but the defence of all Kenyan freedom. The colours of the shield — red, black, and white — echo the flag\'s own colours, creating an internal coherence: the flag\'s shield is literally made of the same palette as the flag itself.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with five bands: Black <code>#000000</code> (weight 3), White <code>#FFFFFF</code> (weight 1), Red <code>#BB0000</code> (weight 4), White <code>#FFFFFF</code> (weight 1), Green <code>#006600</code> (weight 3).',
      'The 3:1:4:1:3 weight ratio gives the red middle stripe the most prominence.',
      'Add the Maasai shield and spears as a custom emblem centred on the red stripe.',
      'Export as SVG or PNG.',
    ],
    similar: ['south-africa', 'jamaica', 'nigeria'],
  },

  australia: {
    symbolism: [
      'Australia\'s flag carries meaning across all three of its major elements. The Union Jack in the upper hoist acknowledges the country\'s British colonial history, its legal system rooted in English common law, and the constitutional monarchy still shared with the United Kingdom. For many Australians this represents the foundations of the nation; for others it marks an ongoing colonial relationship that the flag should transcend.',
      'The seven-pointed Commonwealth Star below the Union Jack represents Australia\'s six states (one point each) and its territories (the seventh point, added in 1908). The Southern Cross on the fly represents geographic position — the constellation is visible only from the Southern Hemisphere and has guided Pacific navigators for millennia. For Australians, the Southern Cross is the sky of home, a navigational anchor and an emblem of southern identity shared with New Zealand, Papua New Guinea, and several Pacific nations.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Commonwealth Blue <code>#00008B</code> band.',
      'Add a <strong>Canton</strong> overlay for the Union Jack — set colour to Blue <code>#00008B</code>, width ~50%, height ~50%.',
      'Add the Union Jack cross elements (red and white crosses) inside the canton using overlay layers.',
      'Add the Commonwealth Star and Southern Cross stars in white on the remaining blue field. Export as SVG or PNG.',
    ],
    similar: ['new-zealand', 'malaysia', 'usa'],
  },

  'new-zealand': {
    symbolism: [
      'New Zealand\'s flag shares its broad structure with Australia\'s — both are Blue Ensigns with the Union Jack and the Southern Cross — but the differences are significant. New Zealand\'s Southern Cross uses only four stars (the five most prominent minus the faintest), and those stars are red with white borders rather than plain white. The shade of blue is slightly darker, and the overall flag is more compact. These differences mark New Zealand as a distinct nation while acknowledging shared heritage.',
      'The Union Jack represents New Zealand\'s historical ties to Britain — the Treaty of Waitangi (1840) and the constitutional monarchy — and the British legal and institutional traditions that shaped the country. The Southern Cross represents New Zealand\'s location in the Southern Hemisphere, its connection to the Pacific, and the navigation traditions of the Māori, who called the Southern Cross <em>Te Punga</em> (The Anchor), because it appears to anchor the sky. The 2016 referendum\'s rejection of a new flag showed how deeply the existing design — with all its tensions — is embedded in national identity.',
    ],
    howToRecreate: [
      'Open Quick Flags and choose the <strong>3:2 rectangle</strong> canvas.',
      'Add a <strong>Horizontal Stripes</strong> layer with a single Blue <code>#00247D</code> band.',
      'Add a <strong>Canton</strong> overlay for the Union Jack — set colour to Blue <code>#00247D</code>, width ~50%, height ~50%.',
      'Add the Union Jack (red and white crosses) inside the canton using overlay layers.',
      'Add four red-with-white-border stars on the right side of the flag in the Southern Cross pattern. Export as SVG or PNG.',
    ],
    similar: ['australia', 'malaysia', 'usa'],
  },
};

// Read and patch data.js
const flags = require('./data.js');

flags.forEach(flag => {
  const e = enhancements[flag.slug];
  if (e) {
    flag.symbolism    = e.symbolism;
    flag.howToRecreate = e.howToRecreate;
    flag.similar       = e.similar;
  } else {
    console.warn(`  ⚠ No enhancement found for: ${flag.slug}`);
  }
});

// Serialise back — JSON is valid JS, all existing data is serialisable
const header = `// Flag data for 50 world countries
// Fields: slug, isoCode, name, officialName, category, continent, proportion, adopted, designType,
//         metaDescription, keywords, colors[], svg, design{}, breakdown[], history[], ctaHeadline,
//         ctaBody, symbolism[], howToRecreate[], similar[]

module.exports = `;

const output = header + JSON.stringify(flags, null, 2) + ';\n';
const outPath = path.join(__dirname, 'data.js');
fs.writeFileSync(outPath, output, 'utf8');
console.log(`Updated data.js — ${flags.filter(f => f.symbolism).length} flags enhanced`);
