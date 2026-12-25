# Import des cartes de Root — rapport

Fichier produit par `pnpm import:cards` (story 9.1). Ne pas le modifier à la main.

**420 cartes** dans 35 sets ; **336 jouables** ; 99 capacités à traduire ; 19 valeurs à préciser ; 352 lectures à vérifier sur les cartes.

| Set | Cartes | Jouables | Capacités à traduire | À préciser | À vérifier |
|---|---|---|---|---|---|
| Le Cinquième Élément (`5eme-element`) | 15 | 11 | 5 | 3 | 18 |
| Harold et Kumar chassent le burger (`harold-et-kumar`) | 9 | 6 | 3 | 0 | 7 |
| Astérix (`asterix`) | 4 | 3 | 1 | 0 | 2 |
| Blame! (`blame`) | 3 | 3 | 0 | 2 | 7 |
| Case départ (`case-depart`) | 5 | 4 | 1 | 0 | 2 |
| Casper (`casper`) | 18 | 10 | 9 | 4 | 14 |
| Chérie, j'ai rétréci les gosses (`cheri-j-ai-retreci-les-gosses`) | 11 | 11 | 0 | 0 | 8 |
| Denis la Malice (`denis-la-malice`) | 4 | 3 | 1 | 0 | 8 |
| Edge of Tomorrow (`edge-of-tomorrow`) | 4 | 3 | 1 | 0 | 3 |
| Die Hard (`die-hard`) | 26 | 22 | 5 | 2 | 8 |
| H (`h`) | 10 | 9 | 1 | 0 | 5 |
| Elysium (`elysium`) | 18 | 14 | 4 | 1 | 23 |
| How High (`how-high`) | 5 | 4 | 1 | 0 | 5 |
| Indiana Jones (`indiana-jones`) | 14 | 11 | 4 | 0 | 29 |
| Jumanji (`jumanji`) | 9 | 5 | 5 | 1 | 9 |
| L'Histoire sans fin (`l-histoire-sans-fin`) | 19 | 17 | 2 | 0 | 9 |
| L'Île magique (`l-ile-magique`) | 12 | 10 | 3 | 0 | 13 |
| Les Princes de la ville (`les-princes-de-la-ville`) | 7 | 7 | 0 | 0 | 6 |
| Les Visiteurs (`les-visiteurs`) | 8 | 7 | 1 | 0 | 0 |
| Maman, j'ai raté l'avion (`maman-j-ai-rate-l-avion`) | 19 | 16 | 3 | 1 | 3 |
| Pascal Selem (`pascal-selem`) | 3 | 3 | 0 | 0 | 2 |
| Super Mario Bros. (`mario-bros`) | 19 | 18 | 1 | 0 | 0 |
| Pinocchio (`pinocchio`) | 5 | 5 | 0 | 0 | 4 |
| Postman (`postman`) | 15 | 11 | 4 | 0 | 11 |
| Qui veut la peau de Roger Rabbit (`roger-rabbit`) | 14 | 12 | 4 | 2 | 14 |
| Rasta Rockett (`rasta-rocket`) | 1 | 1 | 0 | 0 | 1 |
| Rien à perdre (`rien-a-perdre`) | 7 | 5 | 2 | 0 | 7 |
| Shanghai Kid (`shanghai-kid`) | 8 | 7 | 3 | 0 | 9 |
| Spoof Movie (`spoof-movie`) | 11 | 9 | 2 | 0 | 14 |
| Terrains (`terrains`) | 5 | 5 | 0 | 0 | 0 |
| The Mask (`the-mask`) | 9 | 9 | 0 | 0 | 7 |
| Willow (`willow`) | 23 | 16 | 9 | 0 | 26 |
| xXx (`xxx`) | 11 | 7 | 6 | 0 | 11 |
| Yamakasi (`yamakasi`) | 8 | 4 | 5 | 0 | 7 |
| Divers (`divers`) | 61 | 48 | 13 | 3 | 60 |

## Valeurs à préciser

Ce que l'import n'a pas pu lire comme une valeur de jeu (PV multiples, ATQ absente, icône inconnue…). À corriger dans `content/import/encodings/<set>.json`.

### Le Cinquième Élément

- **Le taxi à Corben** (`ce-le-taxi-a-corben`, Le taxi a corben.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **Lilou a.k.a le 5ème élément** (`ce-lilou`, Lilou le 5 eme element.jpg) : icône d'élément inconnue : « five icons: bolt, blue drop, leaf, red flame, star »
- **Terrain - Floston Paradise** (`ce-terrain-floston-paradise`, Terrain Floston Paradise.jpg) : pas d'icône d'élément

### Blame!

- **BLON** (`bl-blon`, BLON.jpg) : pas d'icône d'élément
- **Silicates** (`bl-silicates`, Silicates.jpg) : pas d'icône d'élément

### Casper

- **La demeure Applegate** (`cp-la-demeure-applegate`, La demeure applegate.jpg) : pas d'icône d'élément
- **La demeure Applegate** (`cp-la-demeure-applegate`, La demeure applegate.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **Le Lazar** (`cp-le-lazar`, Le Lazar.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **Tim-Carson** (`cp-tim-carson`, Tim Carson.jpg) : personnage sans PV lisibles : PV mis à 0, à préciser

### Die Hard

- **Charlie** (`dh-charlie`, Charlie.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **Hans-Grüber** (`dh-hans-gruber`, Hans gruber.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)

### Elysium

- **Terrain - Elysium** (`el-terrain-elysium`, Terrain Elysium.jpg) : pas d'icône d'élément

### Jumanji

- **Coffret Jumanji** (`ju-coffret-jumanji`, Coffret Jumanji.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)

### Maman, j'ai raté l'avion

- **Coffre à jouets de Duncan** (`ma-coffre-a-jouets-de-duncan`, Duncan.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)

### Qui veut la peau de Roger Rabbit

- **Benny a.k.a vieux taco** (`rr-benny`, Benny.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **La machine infernale du Juge** (`rr-la-machine-infernale-du-juge`, La machine infernale du juge.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)

### Divers

- **Carte-Fusion Niv.1** (`dv-carte-fusion-niv-1`, Carte fusion Niv 1.jpg) : pas d'icône d'élément
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`, L'oeil de Sauron.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)
- **Yojimbo** (`dv-yojimbo`, Yojimbo.jpg) : personnage sans ATQ imprimée : ATQ mise à 0 (il n'attaque pas)

## Lectures à vérifier sur les cartes

Doutes notés pendant la transcription des images (en anglais, tels que notés).

### Le Cinquième Élément

- **Aknot Squad** (`ce-aknot-squad`, Aknot.jpg) : 5 fist icons are stacked evenly in the left column; the 3 / 2 split between the two abilities is by vertical position
- **Chang le vieux cuisto** (`ce-chang-le-vieux-cuisto`, Chang le vieux cuisto.jpg) : In the title the word "n'ouvrez" is hyphenated across two lines ("n'ou-" / "vrez"); joined here without the hyphen
- **Korben Dallas** (`ce-korben-dallas`, Korben Dallas.jpg) : First ability text: the "1" in "il donne 1 arme" sits at the right edge of the text box and is partly cut off
- **Le mal** (`ce-le-mal`, Le mal.jpg) : The "Famille :" box literally shows "???"
- **Le mal** (`ce-le-mal`, Le mal.jpg) : The final "( terrain compris )" is printed in italic at the end of the rules text; kept inside text
- **Le taxi à Corben** (`ce-le-taxi-a-corben`, Le taxi a corben.jpg) : Footer is two overlapping prints and not cleanly legible; it looks like "Carte légendaire" (matches the orange border)
- **Le taxi à Corben** (`ce-le-taxi-a-corben`, Le taxi a corben.jpg) : No crossed swords / ATQ number is printed although the card has 850 PV
- **Le taxi à Corben** (`ce-le-taxi-a-corben`, Le taxi a corben.jpg) : The 4 bolt icons are arranged in a 2x2 grid instead of a vertical stack
- **Lilou a.k.a le 5ème élément** (`ce-lilou`, Lilou le 5 eme element.jpg) : Top right shows 5 small element icons instead of one: bolt, blue drop, leaf, red flame, star
- **Lilou a.k.a le 5ème élément** (`ce-lilou`, Lilou le 5 eme element.jpg) : Icons next to the abilities are all different: ability 1 = bolt + blue drop, ability 2 = leaf + red flame, ability 3 = purple eye (the eye is not among the top-right icons, and the star has no ability icon)
- **Lilou a.k.a le 5ème élément** (`ce-lilou`, Lilou le 5 eme element.jpg) : In the name bar "Lilou" is large and "a.k.a le 5ème élément" is in smaller type
- **Lilou a.k.a le 5ème élément** (`ce-lilou`, Lilou le 5 eme element.jpg) : In ability 3 the word "élément" is hyphenated across two lines ("élé-" / "ment"); joined here without the hyphen
- **Ruby-Rhod** (`ce-ruby-rhod`, Ruby Rhod.jpg) : The second ability has no regular-weight rules text; the only line under its title is the italic "Super Green X_X ..." at the bottom of the box, recorded as subtitle (it could also be read as flavour)
- **ZF1 - équipement** (`ce-zf1-equipement`, ZF1.jpg) : Layout differs from other cards: one bold quote block (smaller bold type, no rules text) followed by six lines of the form "bold name : regular text" on the same line; each is recorded as an ability, the " : " separator is dropped
- **ZF1 - équipement** (`ce-zf1-equipement`, ZF1.jpg) : The 4 bolt icons form one stack beside the top of the box (next to the quote, "Bouton replay" and "Lance rockette"); all 4 are attributed to the first entry because they seem to belong to the card as a whole
- **ZF1 - équipement** (`ce-zf1-equipement`, ZF1.jpg) : In the name bar "ZF1 -" is large and "équipement" is in smaller type; the Famille box says "sort"
- **ZF1 - équipement** (`ce-zf1-equipement`, ZF1.jpg) : The parentheses "(jusqu'à ce qu'elle meurt)" and "(il ne peut faire d'action)" are printed in smaller type
- **Zorg** (`ce-zorg`, Zorg.jpg) : 3 bolt icons are stacked above the swords and 2 below; the 2 / 1 / 2 split between the three abilities is by vertical position

### Harold et Kumar chassent le burger

- **Bitcher** (`hk-bitcher`, Bitcher.jpg) : The two bottom lines ("* J'veux un avocat * ... 5ème amendement.") are printed in smaller regular (not italic) type, separated from the rules text by a gap; recorded as flavor
- **C'est votre buisson ?!** (`hk-c-est-votre-buisson`, Cest votre buisson.jpg) : The italic "-attaque chenille-" is printed on the same line as the end of the first title (after "vous ?"), recorded as subtitle
- **C'est votre buisson ?!** (`hk-c-est-votre-buisson`, Cest votre buisson.jpg) : "(coûte -50 PV)" at the end of the second rules text is printed in italic; kept inside text
- **Face de cul** (`hk-face-de-cul`, Face de cul.png) : A green poison-bottle (skull) icon sits in the left column next to the italic note line; it is not an element icon and is not counted
- **Face de cul** (`hk-face-de-cul`, Face de cul.png) : "(usage unique)" is printed in small italic on its own line under the first rules text; kept inside text
- **LA Extreme Squad** (`hk-la-extreme-squad`, La extreme Squad.jpg) : The third ability has no regular-weight rules text; the only line under its title is the italic "Extrême Cheetos ." at the bottom of the box, recorded as subtitle (it could also be read as flavour)
- **LA Extreme Squad** (`hk-la-extreme-squad`, La extreme Squad.jpg) : First rules text reads "Lancez de dés" (word "de", no number of dice printed)

### Astérix

- **Le cuisto** (`ax-le-cuisto`, Le cuisto.jpg) : "( x10 cartes max )" at the end of the rules text is printed in small italic; kept inside text
- **Mais écoutez nous sommes des fantômes** (`ax-mais-ecoutez-nous-sommes-des-fantomes`, Mais ecoutez nous sommes des fantomes.jpg) : The bottom line is printed in small regular (not italic) type; recorded as flavor

### Blame!

- **BLON** (`bl-blon`, BLON.jpg) : No element icon at the top right and none next to the ability
- **BLON** (`bl-blon`, BLON.jpg) : No footer text is visible on the bottom edge
- **SAUVEGARDES** (`bl-sauvegardes`, Sauvegardes.jpg) : The cost coin shows "-" (no cost)
- **SAUVEGARDES** (`bl-sauvegardes`, Sauvegardes.jpg) : No footer text is visible on the bottom edge
- **Silicates** (`bl-silicates`, Silicates.jpg) : The cost coin shows "-" (no cost)
- **Silicates** (`bl-silicates`, Silicates.jpg) : No element icon at the top right and none next to the ability
- **Silicates** (`bl-silicates`, Silicates.jpg) : No footer text is visible on the bottom edge

### Case départ

- **Gédéon** (`cd-gedeon`, Gedeon.jpg) : Exact count of repeated letters/dots in the second title ("LIBERTEEEE", "EGALITEEEEEEE", "OOohh.....") may be off by one
- **Mr Jourdain** (`cd-mr-jourdain`, Mr jourdain.jpg) : Footer is two different texts printed on top of each other: one reads "Carte commune", the other is shorter and looks like "Carte épic" (the border is purple, like the other "Carte épic" cards); footer set to null

### Casper

- **Casper-1995 r.i.p** (`cp-casper-1995-r-i-p`, Casper.jpg) : Name bar: 'Casper-1995' in normal size followed by 'r.i.p' in smaller type
- **Dr.James-Harvey** (`cp-dr-james-harvey`, Dr_James_Harvey.jpg) : 'Papa de Kate : stats doublés pour "Harvey-Katlin"' is one bold-italic line with 1 star icon next to it and no separate rules text; transcribed as an ability name with text null
- **Dr.James-Harvey** (`cp-dr-james-harvey`, Dr_James_Harvey.jpg) : '( cadre bleu )' is printed in italic at the end of the second rules text; kept inside text
- **La demeure Applegate** (`cp-la-demeure-applegate`, La demeure applegate.jpg) : No element icon in the top right (nothing after the heart); the 4 icons next to the ability are purple eyes
- **La demeure Applegate** (`cp-la-demeure-applegate`, La demeure applegate.jpg) : Footer is two texts printed on top of each other, apparently 'Carte commune' and 'Carte légendaire'; footer set to null
- **La demeure Applegate** (`cp-la-demeure-applegate`, La demeure applegate.jpg) : No swords/ATQ printed
- **Le Lazar** (`cp-le-lazar`, Le Lazar.jpg) : '( ne fonctionne pas avec les sorts )' is printed in italic at the end of the rules text; kept inside text
- **Le Lazar** (`cp-le-lazar`, Le Lazar.jpg) : No swords/ATQ printed
- **Sheila Fistergraff** (`cp-sheila-fistergraff`, Sheila Fistergraff.jpg) : Exact number of exclamation marks after 'Sheila Fistergraff' in the first title (read as 7)
- **Tim-Carson** (`cp-tim-carson`, Tim Carson.jpg) : PV is printed as '50 (-100)'
- **Carrigan (transformée)** (`cp-carrigan-transformee`, carrigan transformee.jpg) : Cost coin shows '-'
- **Carrigan (transformée)** (`cp-carrigan-transformee`, carrigan transformee.jpg) : '(transformée)' in the name bar is in smaller type
- **Carrigan (transformée)** (`cp-carrigan-transformee`, carrigan transformee.jpg) : Footer read as 'Carte transformée' (tiny white text on black)
- **Crapule** (`cp-crapule`, crapule.jpg) : '(les places sur le terrain)' is printed in italic at the end of the last rules text; kept inside text

### Chérie, j'ai rétréci les gosses

- **Ferme là** (`cg-ferme-la`, Ferme la.jpg) : '(annule ses effets)' is an italic line right after the rules text; kept inside text
- **La tondeuse** (`cg-la-tondeuse`, La tondeuse.jpg) : Exact number of 'e' in 'teeeeeerre' (read as 6 e before 'rre')
- **La tondeuse** (`cg-la-tondeuse`, La tondeuse.jpg) : '*Kaboum*' is an italic line directly under the rules text (not at the bottom of the box); put in flavor
- **Le lazer - équipement** (`cg-le-lazer-equipement`, Le Lazer.jpg) : '- équipement' in the name bar is in smaller type
- **Le lazer - équipement** (`cg-le-lazer-equipement`, Le Lazer.jpg) : The last parenthesis '(Vous ne pouvez viser ... porteur meurt)' is printed in italic right after the rules text; kept inside text
- **Le cookie** (`cg-le-cookie`, Le cookie.jpg) : '(bléssées ou non)' is an italic line right after the rules text; kept inside text
- **Nicky extrême abeille** (`cg-nicky-extreme-abeille`, Nicky extreme abeille.jpg) : Exact number of 'y' in 'Nickyyyyyy' in the flavour line (read as 6)
- **Zalinski** (`cg-zalinski`, Zalinski.jpg) : Famille box says 'commune' while border is blue and footer says 'Carte rare'

### Denis la Malice

- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`, Denis la malice.jpg) : 'a.k.a yung tornado' in the name bar is in smaller type
- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`, Denis la malice.jpg) : Famille box reads 'héros/casse -couilles' (a small gap before '-couilles')
- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`, Denis la malice.jpg) : '(usage unique)' is small bold text on the same line as the title 'Kit à malice x)', not an italic line under it; put in subtitle
- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`, Denis la malice.jpg) : In the second ability the four item names (Détergent pour narrines, Aspirine en fond d'gorge, Haricots bouillants, Aspi peinture) are printed in bold inside the rules text; the 4 flame icons are stacked beside these four lines, possibly one per item
- **Le cambrioleur** (`dm-le-cambrioleur`, Le cambrioleur.jpg) : '*Une pomme*' is smaller bold-italic text on the title line; kept in the title
- **Le cambrioleur** (`dm-le-cambrioleur`, Le cambrioleur.jpg) : '(sans regarder sa main.)' is in italic at the end of the first rules text; kept inside text
- **Le cambrioleur** (`dm-le-cambrioleur`, Le cambrioleur.jpg) : Exact letters/capitals of 'GniiIIieeuuUuh' (some of the middle letters may be capital I or lower-case l)
- **Mr.Willson** (`dm-mr-willson`, Mr.Willson.jpg) : Exact number of 'I' in 'PLAIIIE' (read as 3)

### Edge of Tomorrow

- **Sergent Maitre Pharel** (`et-sergent-maitre-pharel`, Sergent maitre pharel.jpg) : The line above the first ability ('Cette carte se joue face cachée') is small regular-weight text, not italic; put in note
- **Soldat Cage - humain bleu bite** (`et-soldat-cage-humain-bleu-bite`, Soldat cage humain.jpg) : '- humain bleu bite' in the name bar is in smaller type
- **Soldat Cage - humain bleu bite** (`et-soldat-cage-humain-bleu-bite`, Soldat cage humain.jpg) : '(Les cartes présentes conservent leur ATQ)' is a smaller regular-weight line after the rules text; kept inside text

### Die Hard

- **Connie** (`dh-connie`, Connie.jpg) : "Lieutenant-Mc-Clane" is split over two lines after 'Mc-'; the hyphen may be a line-break hyphen ("Lieutenant-McClane").
- **Harry-Ellis** (`dh-harry-ellis`, Harry-Ellis.jpg) : The italic last line '(Ne s'applique qu'1 fois / 3tours).' is stored in flavor but reads as a rule belonging to the ability text.
- **Jerry le camioneur** (`dh-jerry-le-camioneur`, Jerry le camioneur.jpg) : '(même si vous êtes à 10 cartes)' is printed in italics at the end of the first rules text; kept inside the text.
- **J'suis dans votre camp** (`dh-j-suis-dans-votre-camp`, Jsuis dans votre camp.jpg) : The italic flavour 'C-4 dans ta face !' is printed on the same line as the end of the rules text, after a gap.
- **Le frère de Karl** (`dh-le-frere-de-karl`, Le frere de Karl.jpg) : The italic line 'Technicien de la Nakatomi Squad.' is the last line of the box, under the second title (which has no rules text); stored as subtitle, could be card flavour.
- **Sergent Al Powell** (`dh-sergent-al-powell`, Sergent Al Powell.jpg) : 'indigestion' is printed hyphenated over a line break ('indiges-' / 'tion'); joined without the hyphen.
- **Targo** (`dh-targo`, Targo.jpg) : The italic line 'Tu veux me passer les menottes ?' is the last line of the box, under the second title (which has no rules text); stored as subtitle, could be card flavour.
- **Théo** (`dh-theo`, Theo.jpg) : 'repasse' is printed hyphenated over a line break ('re-' / 'passe'); joined without the hyphen.

### H

- **Aimé Césair.v1** (`hh-aime-cesair-v1`, Aime Cesair.jpg) : The name ends with a small-size suffix '.v1' after 'Aimé Césair'.
- **Aimé Césair.v1** (`hh-aime-cesair-v1`, Aime Cesair.jpg) : '( usage unique )' is printed in small italics at the end of the first rules text; kept inside the text.
- **Tonio r.i.p** (`hh-tonio-r-i-p`, Tonio.jpg) : The name is 'Tonio' followed by a smaller-size 'r.i.p'.
- **Tonio r.i.p** (`hh-tonio-r-i-p`, Tonio.jpg) : 'vraiment' is printed hyphenated over a line break ('vrai-' / 'ment'); joined without the hyphen.
- **Tonio r.i.p** (`hh-tonio-r-i-p`, Tonio.jpg) : The card has a title only and no rules text.

### Elysium

- **Agent Krüger ( transformé )** (`el-agent-kruger-transforme`, Agent Kruger transforme.jpg) : The rules text is 5 separate lines (Bouclier / Vol de vie / Provocation / Insensible / Râle d'agonie), each separated by a blank line; joined here into one text.
- **Agent Krüger ( transformé )** (`el-agent-kruger-transforme`, Agent Kruger transforme.jpg) : Left column: 5 star icons stacked from the title down to the 'Insensible' line, then a blue shield icon (not an element icon, not counted) next to the 'Râle d'agonie' line, above the swords.
- **Agent Krüger ( transformé )** (`el-agent-kruger-transforme`, Agent Kruger transforme.jpg) : No footer text visible on the black border (it may be black on black).
- **Agent Krüger** (`el-agent-kruger`, Agent Kruger.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **Agent Krüger** (`el-agent-kruger`, Agent Kruger.jpg) : Next to the first ability's rules text there is an extra non-element pictogram (a knight on horseback with a lance); not counted in icons.
- **Jhon Carlyle a.k.a PDG d'Armadin** (`el-jhon-carlyle`, Jhon Carlyle.jpg) : In the name bar, 'a.k.a PDG d'Armadin' is printed smaller than 'Jhon Carlyle'.
- **Max DaCosta ( transformé )** (`el-max-dacosta-transforme`, Max Dacosta transforme.jpg) : No footer text visible on the black border (it may be black on black).
- **Max DaCosta** (`el-max-dacosta`, Max Dacosta.jpg) : Flavor: 't'envoyer' is hyphenated across two lines ('t'en-' / 'voyer'); joined here.
- **Robot d'Armadin - Doc** (`el-robot-d-armadin-doc`, Robot darmadin Doc.jpg) : Serial number read as '#' + nine zeros + '1' after zooming; the exact count of zeros could be off by one.
- **Robot d'Armadin - Doc** (`el-robot-d-armadin-doc`, Robot darmadin Doc.jpg) : Under the swords/ATQ there is an extra non-element pictogram (a pink person with green plus signs, i.e. healing), next to the 'Lors de votre arrivé...' paragraph; not counted in icons.
- **Robot d'Armadin - Doc** (`el-robot-d-armadin-doc`, Robot darmadin Doc.jpg) : The rules text is two paragraphs separated by a blank line; joined here.
- **Robot d'Armadin - Doré** (`el-robot-d-armadin-dore`, Robot darmadin Dore.jpg) : Serial number '#8743dz})*22d': the two characters after 'dz' look like '}' then ')' but could be '))' or '})'.
- **Robot d'Armadin - Doré** (`el-robot-d-armadin-dore`, Robot darmadin Dore.jpg) : The rules text is two paragraphs separated by a blank line; joined here.
- **Robot d'Armadin - Noir** (`el-robot-d-armadin-noir`, Robot darmadin Noir.jpg) : Title: 'principalement' is hyphenated across two lines ('principale-' / 'ment...'); joined here.
- **Robot d'Armadin - Noir** (`el-robot-d-armadin-noir`, Robot darmadin Noir.jpg) : Under the swords/ATQ there is an extra blue shield pictogram (not an element icon), next to the rules text; not counted in icons.
- **Robot d'Armadin - Rouge** (`el-robot-d-armadin-rouge`, Robot darmadin Rouge.jpg) : The rules text is two paragraphs separated by a blank line; joined here.
- **Sandro** (`el-sandro`, Sandro.jpg) : '(usage unique)' is printed in small italics on its own line after the first ability's rules text; appended to that text here.
- **Sandro** (`el-sandro`, Sandro.jpg) : Family box says 'commune' while the border is blue and the footer says 'Carte rare'.
- **Spider** (`el-spider`, Spider.jpg) : Second title: 'transpondeurs' is hyphenated across two lines ('transpond-' / 'eurs'); joined here.
- **Terrain - Elysium** (`el-terrain-elysium`, Terrain Elysium.jpg) : The rules text is three paragraphs separated by blank lines; joined here.
- **Terrain - Elysium** (`el-terrain-elysium`, Terrain Elysium.jpg) : 'Robots D'Armadin' is hyphenated across two lines ('D'Arma-' / 'din'); joined here.
- **P'tite mousse** (`el-p-tite-mousse`, ptite mousse.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **P'tite mousse** (`el-p-tite-mousse`, ptite mousse.jpg) : 'Fuck MACRON' is printed in small italics on the same line as the start of the second rules text ('Fuck MACRON  Corruption 2.0 , ...'); recorded as subtitle.

### How High

- **Agent de vigilance Biglestein** (`ho-agent-de-vigilance-biglestein`, Agent de vigilance Biglestein.jpg) : Family is printed with a capital: 'Snitch'.
- **Agent de vigilance Biglestein** (`ho-agent-de-vigilance-biglestein`, Agent de vigilance Biglestein.jpg) : 'Rche' is printed exactly like that (probably short for 'recherche'); confirmed after zooming.
- **Oh merde ma beuh !** (`ho-oh-merde-ma-beuh`, Oh merde ma beuh.jpg) : '(11 cartes max)': read as 11 after zooming; in this font the two '1' are plain vertical strokes, so it could in theory be read as 'll'.
- **Proviseur adjoint Powell** (`ho-proviseur-adjoint-powell`, Proviseur adjoint Powell.jpg) : Element icon is a dark drop/swirl on a blue disc (not one of the five standard icons).
- **Proviseur adjoint Powell** (`ho-proviseur-adjoint-powell`, Proviseur adjoint Powell.jpg) : In the second title, the quoted part ("quoi ce vieux tapis là ?! J'connais une meuf elle les faits à 5$ !") is bold but printed much smaller than the rest of the title; kept as part of the name.

### Indiana Jones

- **Demi-Lune** (`ij-demi-lune`, Demi-Lune perso.jpg) : Element icon is a dark drop/swirl on a blue disc (not one of the five standard icons).
- **Demi-Lune** (`ij-demi-lune`, Demi-Lune perso.jpg) : First rules text ends with an inline picture of the same blue drop element icon after 'de type :'; written here as '[blue drop icon]'.
- **Demi-Lune** (`ij-demi-lune`, Demi-Lune perso.jpg) : '( usage unqiue )' is printed with that spelling, in regular weight at the end of the second rules text.
- **Sort - Demi-Lune** (`ij-sort-demi-lune`, Demi-Lune.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`, Dr Jones.jpg) : Name bar really reads 'Indiana Jomes' (with an m), printed smaller than 'Dr.Jones'; confirmed after zooming.
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`, Dr Jones.jpg) : Footer is printed twice, overlapping (blurred double print); read as 'Carte légendaire' but not fully legible.
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`, Dr Jones.jpg) : The line 'PROVOCATION' above the first ability is in regular capitals (not clearly italic); recorded as note.
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`, Dr Jones.jpg) : Next to the first ability's rules text there is an extra blue shield pictogram (not an element icon); not counted in icons.
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`, Dr Jones.jpg) : '300 PVJ' is printed like that (PV followed by J) in the third rules text.
- **La brute** (`ij-la-brute`, La brute.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **La brute** (`ij-la-brute`, La brute.jpg) : Flavor 'NuuUUuuurGghhhHh !!!!!': the exact mix of upper/lower-case letters and the number of '!' (read as 5) are hard to tell in italics.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`, Le culte des Thugs.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **Le culte des Thugs** (`ij-le-culte-des-thugs`, Le culte des Thugs.jpg) : Title second line is a long row of bold dots (about 30, exact count not certain) followed by a gap and ':('.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`, Le culte des Thugs.jpg) : The rules text is a list: an intro line, a blank line, then 5 lines each starting with '_'; joined here.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`, Le culte des Thugs.jpg) : 'Banco' is printed in regular weight at the end of the last line after a wide gap ('sur le terrain.    Banco'); it may be meant as flavour.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`, Le culte des Thugs.jpg) : 'terrain' is hyphenated across two lines in the third list item ('ter-' / 'rain'); joined here.
- **Le repas maudit** (`ij-le-repas-maudit`, Le repas maudit.jpg) : Element icon is a dark drop/swirl on a blue disc (not one of the five standard icons).
- **Le repas maudit** (`ij-le-repas-maudit`, Le repas maudit.jpg) : 'nstantanément' is printed without its initial 'i' (start of a line).
- **MOLAHAM !!!!** (`ij-molaham`, Molaham.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **MOLAHAM !!!!** (`ij-molaham`, Molaham.jpg) : 7 flame icons are stacked down the left column, going well below the end of the text; all attributed to the single ability.
- **Pierres de Sankara** (`ij-pierres-de-sankara`, Pierre de Sankara.jpg) : The 4 bolt icons are laid out in a 2x2 block left of the title (not a single column).
- **Pierres de Sankara** (`ij-pierres-de-sankara`, Pierre de Sankara.jpg) : The rules text is a centred column of three options ('+150 PV', '+100 ATQ', '+50 ATQ / +90 PV') separated by 'ou choisissez' in bold italics between red up/down arrows; joined here on one line.
- **Le sang de Kalima** (`ij-le-sang-de-kalima`, Sang de Kalima.jpg) : The rules text is two paragraphs separated by a blank line; joined here.
- **Le sang de Kalima** (`ij-le-sang-de-kalima`, Sang de Kalima.jpg) : Flavor is 4 italic lines, a blank line, then 'RIP Dr.Jones' on its own line; joined here.
- **Village pauvre** (`ij-village-pauvre`, Village pauvre.jpg) : Element icon is a dark drop/swirl on a blue disc (not one of the five standard icons).
- **Village pauvre** (`ij-village-pauvre`, Village pauvre.jpg) : '(méfiez vous des odeurs)' is printed in light italics on the same line as the end of the second title, right after '*Apoltokan*'; recorded as subtitle.
- **WA SA LEEE !** (`ij-wa-sa-leee`, WA SA LE.jpg) : Element icon is a black flame on a red disc (not one of the five standard icons).
- **WA SA LEEE !** (`ij-wa-sa-leee`, WA SA LE.jpg) : Title: the number of 'E' after 'L' (read as 11) and of '!' after it (read as 5) could be off by one.
- **WA SA LEEE !** (`ij-wa-sa-leee`, WA SA LE.jpg) : 5 flame icons are stacked down the left column, going below the end of the text; all attributed to the single ability.

### Jumanji

- **CALEB ! 5 a.m** (`ju-caleb-5-a-m`, Caleb.jpg) : Name bar: 'CALEB !' in large type followed by '5 a.m' in small type
- **CALEB ! 5 a.m** (`ju-caleb-5-a-m`, Caleb.jpg) : First title line '1748... XVIII ... Sale époque ....' is bold but printed smaller than the two following title lines; kept as part of the title
- **CALEB ! 5 a.m** (`ju-caleb-5-a-m`, Caleb.jpg) : The rules text is two paragraphs separated by a blank line (second starts at 'Vous pouvez enfermer'); the 3 icons run down the left of the title and first paragraph
- **Coffret Jumanji** (`ju-coffret-jumanji`, Coffret Jumanji.jpg) : Footer: two tiny texts printed on top of each other; one looks like 'Carte commune', the other is unreadable (possibly 'Carte épique')
- **Coffret Jumanji** (`ju-coffret-jumanji`, Coffret Jumanji.jpg) : No crossed swords / ATQ number printed
- **Peter (transformé)** (`ju-peter-transforme`, Peter transforme.jpg) : Bold 'T_T ....' is printed on its own line, separated by a blank line from the three title lines above; kept as the end of the same title
- **Peter (transformé)** (`ju-peter-transforme`, Peter transforme.jpg) : Name bar: 'Peter' in large type, '(transformé)' in smaller type
- **Peter (transformé)** (`ju-peter-transforme`, Peter transforme.jpg) : No footer text visible on the black border
- **Van Pelt** (`ju-van-pelt`, Van Pelt.jpg) : First ability: the italic part spans 4 lines and the regular text 'Quand il meurt, ...' continues on the same line right after the italic 'la fin du jeu.'

### L'Histoire sans fin

- **Bastien's Revenge** (`hf-bastien-s-revenge`, Bastien revenge.jpg) : The rules text is two paragraphs separated by a blank line (second starts at 'De plus, TOUTES')
- **Escargot de course** (`hf-escargot-de-course`, Escargot de course.jpg) : The parenthesis '( vous piochez 1 carte ... 11 PO )' is printed in a smaller type than the rest of the rules text
- **L'OOOOrine** (`hf-l-oooorine`, L'Orine.jpg) : The rules text is four paragraphs separated by blank lines: (1) 'Cette carte ne fonctionne ... "L'Imperatrice".' (2) 'Son porteur ... bléssée.' (3) 'Vous réssuscitez ... votre terrain' (no final full stop) (4) 'Vous pouvez sacrifier ... votre choix.'
- **Le néant** (`hf-le-neant`, Le neant.jpg) : '( Mains et Terrain compris )' is printed in italics inside the regular rules text
- **Le préfet** (`hf-le-prefet`, Le prefet.jpg) : The italic flavour line is printed just under the rules text (middle of the box), not at the very bottom
- **Les marécages de la mélancolie** (`hf-les-marecages-de-la-melancolie`, Les marecages de la melancolie.jpg) : The last line of the rules text, '(cette carte ne fonctionne qu'avec "Atreyu")', is printed in italics
- **Morla le vénérable** (`hf-morla-le-venerable`, Morla le venerable.jpg) : Second title: the three letters between 'UurWL' and the apostrophe cannot be told apart (capital I or lower-case l): read as 'UurWLll'TCHOuUuUM'
- **Morla le vénérable** (`hf-morla-le-venerable`, Morla le venerable.jpg) : '(effet permanent)' at the end of the second rules text is printed in italics
- **Le contrôle de Maths** (`hf-le-controle-de-maths`, le  controle de math.jpg) : The italic flavour block is 7 lines long, in the same large size as the rules text, filling the bottom half of the box

### L'Île magique

- **Barbe Noire** (`im-barbe-noire`, Barbe Noire.jpg) : Second rules text ends with an inline element icon (black/grey star) instead of a word; transcribed as '[star icon]'
- **Barbe Noire** (`im-barbe-noire`, Barbe Noire.jpg) : Element icon is a blue circle with a dark drop/swirl shape, described as 'blue drop'
- **Beusasse magique** (`im-beusasse-magique`, Beusasse magique.jpg) : The rules text is laid out as a 3-item list, each item starting with '_' and its effect on the next line
- **Beusasse magique** (`im-beusasse-magique`, Beusasse magique.jpg) : The italic bottom line reads like a rule (not flavour); printed 'sou-haite' with a line-break hyphen, joined as 'souhaite'
- **Dumas** (`im-dumas`, Dumas.jpg) : The italic 'Vous avez charge.' is printed on the same line as the end of the first title, right after 'nos frayeurs !'
- **Dumas** (`im-dumas`, Dumas.jpg) : '( usage unique )' is printed in italics inside the first rules text
- **L'équipage de MadJack** (`im-l-equipage-de-madjack`, Equipage.jpg) : 'ne s'applique que sur 1 carte de votre choix' (inside the parentheses) is printed in italics
- **L'équipage de MadJack** (`im-l-equipage-de-madjack`, Equipage.jpg) : Element icon is a blue circle with a dark drop/swirl shape, described as 'blue drop'
- **Lacritia** (`im-lacritia`, Lacritia.jpg) : The italic '" Y t'faut combien ? "' is printed on the same line as the end of the second title, right after '*Ah Lacritia*'
- **MadJack** (`im-madjack`, MadJack.jpg) : The italic 'American prototype...' is printed on the same line as the end of the second title, right after 'regarde MTV'
- **Requin des sables 5:30 a.m** (`im-requin-des-sables-5-30-a-m`, Requin des sables.jpg) : Name bar: 'Requin des sables' in large type followed by '5:30 a.m' in small type
- **Sapperstein** (`im-sapperstein`, Sapperstein.jpg) : Second rules text: 'qu"il' is printed with a double quote mark instead of an apostrophe
- **Sapperstein** (`im-sapperstein`, Sapperstein.jpg) : Element icon is a blue circle with a dark drop/swirl shape, described as 'blue drop'

### Les Princes de la ville

- **Cotelette pourrie** (`pv-cotelette-pourrie`, Cotelette pourrie.png) : 3 red flame icons in the left column: the first sits next to the italic note line, the other two next to the bold title; all 3 counted for the single ability
- **Cotelette pourrie** (`pv-cotelette-pourrie`, Cotelette pourrie.png) : Family box says 'piège' while the footer says 'Carte sort'
- **Directeur adjoint** (`pv-directeur-adjoint`, Directeur adjoint.png) : A blue shield icon (not an element icon) sits in the left column next to the italic line 'PROVOCATION'; it is not counted in icons
- **Directeur adjoint** (`pv-directeur-adjoint`, Directeur adjoint.png) : 'cuisine' is the word 'cuisine' hyphenated across a line break in the title
- **Jeronimo** (`pv-jeronimo`, Jeronimo.png) : A mounted-knight icon (not an element icon) sits in the left column next to the italic line 'CHARGE'; it is not counted in icons
- **Rony** (`pv-rony`, Rony.png) : Flavor: the words read 'line vu' are tiny italics and not certain

### Maman, j'ai raté l'avion

- **Johny le mafieu** (`ma-johny-le-mafieu`, Johny le mafieu.jpg) : The italic line 'Cette carte se joue face cachée.' is printed right after the rules text at the bottom; it reads like a rule, stored in flavor because of its position
- **Johny le mafieu** (`ma-johny-le-mafieu`, Johny le mafieu.jpg) : 3 star icons: 2 next to the top of the title, 1 next to its last line; all counted for the single ability
- **Johny le mafieu** (`ma-johny-le-mafieu`, Johny le mafieu.jpg) : Family box says 'commune' while the border is blue and the footer says 'Carte rare'

### Pascal Selem

- **Pascal Sellem** (`ps-pascal-sellem`, Pascal sellem.jpg) : The italic flavor line 'Oh ma pizza' sits right under the rules text (middle of the box), not at the bottom edge
- **Sainte Catherine** (`ps-sainte-catherine`, Sainte Catherine.jpg) : Title: in 'CaTherIIInE' the three vertical strokes are read as capital I's; they could be lower-case l's

### Pinocchio

- **Gepetto a.k.a le vieux sec** (`pi-gepetto`, Gepetto.jpg) : In the name bar, "Gepetto" is in large type and "a.k.a le vieux sec" in smaller type.
- **Lorenzini (transformé)** (`pi-lorenzini-transforme`, Lorenzini transforme.jpg) : Cost coin shows "-".
- **Lorenzini (transformé)** (`pi-lorenzini-transforme`, Lorenzini transforme.jpg) : Exact letters of the growl "GhNaaAarGGGHhh" (G vs C) are not certain.
- **Pinocchio** (`pi-pinocchio`, Pinocchio.jpg) : "(transformé ou humain)" is italic and "effet permanent" is a smaller italic aside, both at the end of the second rules text.

### Postman

- **Bill a.k.a le mulet** (`pm-bill`, Bill le mulet.jpg) : The word read as "Olnistes" could be "OInistes" (capital I vs lower-case l indistinguishable in this font).
- **Bill a.k.a le mulet** (`pm-bill`, Bill le mulet.jpg) : "*SUPERMULET-2*" is italic, on its own line at the end of the first rules text.
- **Bill a.k.a le mulet** (`pm-bill`, Bill le mulet.jpg) : In the name bar, "Bill" is in large type and "a.k.a le mulet" in smaller type.
- **Courrier 18** (`pm-courrier-18`, Courrier 18.jpg) : "Ford-Lincoln-Mercury" is split by a line-break hyphen ("Mer-" / "cury"); joined here.
- **Ford-Lincoln-Mercury** (`pm-ford-lincoln-mercury`, Ford Lincoln Mercury.jpg) : The word read as "Olnistes" could be "OInistes" (capital I vs lower-case l indistinguishable in this font).
- **Le gars sûr** (`pm-le-gars-sur`, Le gars sur.jpg) : The second ability has no regular-weight rules text: its title is followed only by 3 italic lines at the bottom of the box, recorded here as flavor (could instead be meant as that ability's subtitle/text).
- **Le traitre** (`pm-le-traitre`, Le traitre.jpg) : The second ability has no regular-weight rules text: its title is followed only by one small italic line at the bottom of the box, recorded here as flavor (could instead be meant as that ability's text).
- **Lieutnant du 8** (`pm-lieutnant-du-8`, Lieutenant du 8.jpg) : The second ability has no regular-weight rules text: its title is followed only by one italic line at the bottom of the box, recorded here as flavor.
- **Lieutnant du 8** (`pm-lieutnant-du-8`, Lieutenant du 8.jpg) : Exact count of repeated e/a letters in "Shakespeeeeeeaaaaaare" is not certain.
- **Shakespear a.k.a The Postman** (`pm-shakespear`, Shakespear.jpg) : In the name bar, "Shakespear" is in large type and "a.k.a The Postman" in smaller type.
- **Térébenthine** (`pm-terebenthine`, Terebenthine.jpg) : Icons are laid out in two columns here: 2 side by side next to ability 1, and a 2x2 block of 4 next to ability 2.

### Qui veut la peau de Roger Rabbit

- **Angelo** (`rr-angelo`, Angelo.jpg) : Family is printed with a capital: "Sort".
- **Sort - Baby-Erman** (`rr-sort-baby-erman`, Baby Erman.jpg) : Between the two abilities, a small bold italic "OU CHOISISSEZ" with a red arrow pointing up and one pointing down (choose one of the two abilities); not stored in any field.
- **Sort - Baby-Erman** (`rr-sort-baby-erman`, Baby Erman.jpg) : Exact upper/lower case of the letters in "OuUiiIiiInnNNnnNn" is not certain (i, I and l look alike).
- **Benny a.k.a vieux taco** (`rr-benny`, Benny.jpg) : ATQ: crossed swords are printed with "-" under them (no attack value).
- **Benny a.k.a vieux taco** (`rr-benny`, Benny.jpg) : In the name bar, "a.k.a vieux taco" is printed smaller than "Benny".
- **Eddie Vaillant** (`rr-eddie-vaillant`, Eddie Vaillant.jpg) : The accent in "pèriode" (first ability title) looks like a grave accent; could be "période".
- **La machine infernale du Juge** (`rr-la-machine-infernale-du-juge`, La machine infernale du juge.jpg) : Family box literally shows "???".
- **La machine infernale du Juge** (`rr-la-machine-infernale-du-juge`, La machine infernale du juge.jpg) : Footer: two texts are printed on top of each other, apparently "Carte commune" and "Carte légendaire"; the orange border suggests légendaire.
- **La machine infernale du Juge** (`rr-la-machine-infernale-du-juge`, La machine infernale du juge.jpg) : No crossed swords / ATQ printed on this card.
- **La trempette** (`rr-la-trempette`, La trempette.jpg) : Exact number of T in "TREMPETTTTTTTE" (read as 7) is not certain.
- **Le Juge de mort (humain)** (`rr-le-juge-de-mort-humain`, Le juge humain.jpg) : In the name bar, "(humain)" is printed smaller than the rest.
- **Le Juge de mort (transformé)** (`rr-le-juge-de-mort-transforme`, Le juge toon.jpg) : Cost coin shows "-".
- **Le Juge de mort (transformé)** (`rr-le-juge-de-mort-transforme`, Le juge toon.jpg) : ATQ is printed as 5000 (clearly four digits).
- **Le Juge de mort (transformé)** (`rr-le-juge-de-mort-transforme`, Le juge toon.jpg) : Family box shows "toon / boss" (two words separated by a slash).

### Rasta Rockett

- **Un type fier** (`rk-un-type-fier`, Un type fier.png) : The only rules texts are "CONTRE SORT" and "COURBE SORT", printed in regular-weight capitals under each title.

### Rien à perdre

- **Le dépaneur fou** (`rp-le-depaneur-fou`, Depaneur.jpg) : Exact number of "é" in "En-cUléééééééés" (read as 9) is not certain.
- **Gardien de nuit** (`rp-gardien-de-nuit`, Gardien de nuit.jpg) : First title: the first "I"m" is printed with a double quote mark, the second "I'm" with a single apostrophe.
- **Gardien de nuit** (`rp-gardien-de-nuit`, Gardien de nuit.jpg) : Exact number of "i" in "Giiiiiirl" (read as 6) and "Giiirl" (read as 3) is not certain.
- **Nick Beam** (`rp-nick-beam`, Nick Beam.jpg) : The crossed swords / ATQ 100 sit between the two abilities (next to the first ability's text), not at the bottom.
- **Terrens a.k.a T** (`rp-terrens`, Terrens.jpg) : Exact number of "E" in "MEEEEEEEEEEEEEERDE" (read as 14 before "RDE") is not certain.
- **Terrens a.k.a T** (`rp-terrens`, Terrens.jpg) : In the name bar, "a.k.a T" is printed smaller than "Terrens".
- **Zippy** (`rp-zippy`, Zippy.jpg) : The text really reads "PAR cations de Zippy" (probably meant "PAR actions"); copied as printed.

### Shanghai Kid

- **Attaque de diligeance** (`sk-attaque-de-diligeance`, Attaque de diligeance.jpg) : Family is "piège" while the footer says "Carte sort".
- **Lao Fang** (`sk-lao-fang`, Lao Fang.jpg) : The crossed swords / ATQ 120 sit next to the first ability, not at the bottom.
- **Le chef de tribu** (`sk-le-chef-de-tribu`, Le chef de tribu.jpg) : In the rules text, "Shangai-Kid" may be printed with a diaeresis ("Shangaï-Kid"); the dot(s) on the i are not clear.
- **Roy O'bannon** (`sk-roy-o-bannon`, Roy Obannon.jpg) : Icon split between the first two abilities is a judgement call: three icons are stacked from the first title down to the second title (counted 2 for the first ability, 1 for the second).
- **Roy O'bannon** (`sk-roy-o-bannon`, Roy Obannon.jpg) : The dice text really reads "1-3 = attaque 2 FOIS/ 1-6 = inflige ..." (second range printed as 1-6, probably meant 4-6); copied as printed.
- **Roy O'bannon** (`sk-roy-o-bannon`, Roy Obannon.jpg) : Exact number of "e" in "Eeeeeeeeh" (read as E + 7 e) is not certain.
- **Roy O'bannon** (`sk-roy-o-bannon`, Roy Obannon.jpg) : The crossed swords / ATQ 90 sit next to the second ability, not at the bottom.
- **Shangaï-Kid** (`sk-shangai-kid`, Shangai Kid.jpg) : In both rules texts the parenthesised part is printed in italics: "( Chipi Chawa ? )" and "( 1/3 tours, vous infligez le double de vos dégâts )"; kept inside the text.
- **Shangaï-Kid** (`sk-shangai-kid`, Shangai Kid.jpg) : The crossed swords / ATQ 100 sit next to the first ability's text, not at the bottom.

### Spoof Movie

- **Cendare** (`sm-cendare`, Cendare.jpg) : Family is "commune" while the border is purple and the footer says "Carte épic".
- **Cendare** (`sm-cendare`, Cendare.jpg) : The crossed swords / ATQ 100 sit next to the first ability's text, not at the bottom.
- **Co-détenu fou** (`sm-co-detenu-fou`, Codetenu.jpg) : The italic flavour is a 5-line block followed, after a blank line, by a separate italic line "AUSECOUR !!!"; both joined in flavor.
- **Cure dent** (`sm-cure-dent`, Cure dent.jpg) : Family is "commune" while the border is blue and the footer says "Carte rare".
- **Cure dent** (`sm-cure-dent`, Cure dent.jpg) : In the title, "combien" is hyphenated across lines twice ("combi-en", "Combi-en"); joined here.
- **Cure dent** (`sm-cure-dent`, Cure dent.jpg) : "p"tite" is printed with a double quote mark instead of an apostrophe.
- **Cure dent** (`sm-cure-dent`, Cure dent.jpg) : The crossed swords / ATQ 70 sit next to the title, under the two icons.
- **Le daron à Cendare** (`sm-le-daron-a-cendare`, Le daron a cendare.jpg) : The card has no regular-weight rules text: only the bold title and, under it, the italic line "Vous êtes les Daron à Cendare" (stored as subtitle; it could also be read as flavour).
- **Le keuf de Spoof-Movie** (`sm-le-keuf-de-spoof-movie`, Le keuf de Spoof Movie.jpg) : "N*" is printed twice exactly like that (letter N followed by an asterisk).
- **Lock-Dog "le cauchemar de l'amérique"** (`sm-lock-dog-le-cauchemar-de-l-amerique`, Lock Dog.jpg) : In the name bar, "le cauchemar de l'amérique" (in quotes) is printed smaller than "Lock-Dog".
- **Lock-Dog "le cauchemar de l'amérique"** (`sm-lock-dog-le-cauchemar-de-l-amerique`, Lock Dog.jpg) : Family is "commune" while the border is purple and the footer says "Carte épic".
- **Lock-Dog "le cauchemar de l'amérique"** (`sm-lock-dog-le-cauchemar-de-l-amerique`, Lock Dog.jpg) : The third ability has a bold title only, no rules text.
- **Pate Folle** (`sm-pate-folle`, Pate Folle.jpg) : The crossed swords / ATQ 20 sit next to the first ability's text, not at the bottom.
- **Le pasteur** (`sm-le-pasteur`, le pasteur.jpg) : Exact letters in "n'Diiilites" are not certain (i and l look alike in the bold font).

### The Mask

- **Dorian (humain)** (`tm-dorian-humain`, Dorian humain.jpg) : The name bar prints 'Dorian' in large type and '(humain)' in smaller type.
- **Dorian (humain)** (`tm-dorian-humain`, Dorian humain.jpg) : Element icon is a red flame on a red disc (not one of the five standard icons).
- **Dorian (transformé)** (`tm-dorian-transforme`, Dorian transforme.jpg) : The bottom line (put in flavor) is printed in small regular type, not italic; it reads as a rule for the whole card.
- **Dorian (transformé)** (`tm-dorian-transforme`, Dorian transforme.jpg) : The name bar prints 'Dorian' in large type and '(transformé)' in smaller type.
- **The Mask (transformé)** (`tm-the-mask-transforme`, The Mask transforme.jpg) : Ability 1: the italic lines (put in subtitle) are printed AFTER the regular rules text, not directly under the title.
- **The Mask (transformé)** (`tm-the-mask-transforme`, The Mask transforme.jpg) : Ability 1 title: exact count of 's' in 'SsssssssssPLENDIDE' not certain (read as one capital S + 9 lower-case s).
- **The Mask (transformé)** (`tm-the-mask-transforme`, The Mask transforme.jpg) : The name bar prints 'The Mask' in large type and '(transformé)' in smaller type.

### Willow

- **Baguette de Sherlyne Drea** (`wi-baguette-de-sherlyne-drea`, Baguette de Sherlyne Drea.jpg) : Element icon is a red flame on a red disc (not one of the five standard icons).
- **Baguette de Sherlyne Drea** (`wi-baguette-de-sherlyne-drea`, Baguette de Sherlyne Drea.jpg) : Last sentence of the rules text contains two inline element icons instead of words: 'Dégâts doublés contre (purple eye icon) et (black/grey star icon) .' - transcribed as [eye icon] and [star icon].
- **Baguette de Sherlyne Drea** (`wi-baguette-de-sherlyne-drea`, Baguette de Sherlyne Drea.jpg) : The rules text is three separate paragraphs (works only with... / Vol de vie... / Dégâts doublés...), joined here with spaces.
- **Burglekutt** (`wi-burglekutt`, Burglekutt.jpg) : Ability 2 has no regular-weight rules text: only the bold title and three italic lines (put in subtitle; they could also be read as the card's bottom flavour).
- **Fées des bois** (`wi-fees-des-bois`, Fees des bois.jpg) : The rules text is four separate paragraphs (main text / 'Lancez de dés :' / '1-3 : ...' / '4-6 : ...'), joined here with spaces.
- **Fin-Razel** (`wi-fin-razel`, Fin Razel.jpg) : Footer: two texts are printed on top of each other, apparently 'Carte épic' and 'Carte commune'; the border is violet (like the 'Carte épic' Hydre vorace).
- **Fin-Razel** (`wi-fin-razel`, Fin Razel.jpg) : Ability 1 title: number of 'TA' repetitions in 'TATATATATATATA' read as 7, not fully certain.
- **Général-Kael** (`wi-general-kael`, General Kael.jpg) : Ability 1: '(max ou moins)' is printed in italic inside the regular rules text.
- **Grand-Aldwin** (`wi-grand-aldwin`, Grand-Aldwin.jpg) : Ability 1: '<PASSIF>' is printed in small italic on the same line as the end of the title (after 's'avancent.'), put in subtitle.
- **Grand-Aldwin** (`wi-grand-aldwin`, Grand-Aldwin.jpg) : Ability 1: 'Ne peut s'appliquer 2x sur la même carte' (inside the parentheses) is printed in italic within the rules text.
- **Le lac** (`wi-le-lac`, Le lac.jpg) : Element icon is a black drop on a light-blue disc (not one of the five standard icons).
- **Malédiction de Tirasline** (`wi-malediction-de-tirasline`, Malediction de Tirasline.jpg) : The rules text is two separate paragraphs, joined here with a space.
- **Nellwins-Rock-Band** (`wi-nellwins-rock-band`, Nellwins Rock Band.jpg) : The title is printed in bold italic (the only bold line of the card), taken as the ability name.
- **Reine-Bavmorda (normale)** (`wi-reine-bavmorda-normale`, Reine Bavmorda normale.jpg) : The name bar prints 'Reine-Bavmorda' in large type and '(normale)' in smaller type.
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`, Reine Bavmorda transformee.jpg) : The italic line put in flavor ('Vous êtes immunisés contre les expulsions de terrain.') is printed directly after ability 2's rules text with no gap; it reads as a rule (possibly part of ability 2), not as flavour.
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`, Reine Bavmorda transformee.jpg) : Ability 1: '(ces cartes subissent la moitié de ses dégâts)' is printed in italic at the end of the rules text.
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`, Reine Bavmorda transformee.jpg) : The name bar prints 'Reine-Bavmorda' in large type and '(transformée)' in smaller type, with no space between them.
- **Sorsha** (`wi-sorsha`, Sorsha.jpg) : Border is a pinkish purple (magenta), different from the violet of Fin Razel / Hydre vorace; footer reads 'Carte épic'.
- **Sorsha** (`wi-sorsha`, Sorsha.jpg) : The six fist icons are evenly stacked; the 3 / 2 / 1 split between the three abilities is by vertical position.
- **Troll** (`wi-troll`, Troll.jpg) : The rules text is three separate paragraphs, joined here with spaces.
- **Vohnkar** (`wi-vohnkar`, Vohnkar.jpg) : Border is a pinkish purple (magenta); footer reads 'Carte épique' (other cards of this colour read 'Carte épic').
- **Vohnkar** (`wi-vohnkar`, Vohnkar.jpg) : Ability 1 title: 'icî' appears to carry a circumflex on the last i.
- **Vohnkar** (`wi-vohnkar`, Vohnkar.jpg) : Ability 2 text: '1/3 tours' is printed as a fraction-like '1/3' (presumably 1 turn out of 3), copied as printed.
- **WIllow-Uffgood** (`wi-willow-uffgood`, Willow.jpg) : Name bar: the second letter looks like a capital I ('WIllow-Uffgood'), copied as printed.
- **WIllow-Uffgood** (`wi-willow-uffgood`, Willow.jpg) : Ability 3 is a bold title only, with no icon and no rules text.
- **Les ossements** (`wi-les-ossements`, les ossements.jpg) : The rules text is a list of three choices, each on its own paragraph starting with '_', joined here with spaces.

### xXx

- **Augustus Gibons a.k.a beauté fatal** (`xx-augustus-gibons`, Augustus Gibons.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **Augustus Gibons a.k.a beauté fatal** (`xx-augustus-gibons`, Augustus Gibons.jpg) : "a.k.a beauté fatal" is printed in smaller type inside the name bar, after "Augustus Gibons".
- **Fumeur à Yorgi** (`xx-fumeur-a-yorgi`, fumeur a yorgi.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **Granda cascade** (`xx-granda-cascade`, granda cascade.jpg) : The 3 icons next to the ability are three different elements, top to bottom: bolt, red flame, star; the top-right icon is a star.
- **Illiana** (`xx-illiana`, Illiana.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **Illiana** (`xx-illiana`, Illiana.jpg) : The line above the first ability ("Cette carte se joue face cachée") is printed in small regular type, not italic; recorded as note.
- **Le flingue de XXX** (`xx-le-flingue-de-xxx`, Le flingue de XXX.jpg) : The rules text is 5 separate paragraphs (Fléchette 1 to 4, then a general rule), joined here into one text.
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`, lieutenant de Yorgi.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`, lieutenant de Yorgi.jpg) : Third ability title is in Cyrillic capitals in a different (serif) font, read as "Б ЛДЙДЯ"; letters and the gap after the first letter are not certain.
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`, lieutenant de Yorgi.jpg) : Exact count of repeated letters in "IPPBBLLIIIIIYSSSS" is not certain.
- **Yorgi** (`xx-yorgi`, Yorgi.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".

### Yamakasi

- **Aller casse toi j'men occupe** (`ya-aller-casse-toi-j-men-occupe`, Aller casse toi jemn occupe.jpg) : The subtitle is two separate italic lines ("Avec ma grosse moustache" / "Eh ! ... Tu l'as vu ma grosse moustache"), joined with a space.
- **Inspecteur Asmine** (`ya-inspecteur-asmine`, Inspecteur Asmine.jpg) : After the second rules text, two star icons are printed inline with an equals sign between them (star = star); not transcribed in the text and not counted in icons.
- **L'arbre de Yamakasi** (`ya-l-arbre-de-yamakasi`, Larbre de Yamakasi.jpg) : The italic line "Jamel est trop faible pour grimper sur l'arbre." sits right under the second title, which has no rules text; recorded as subtitle, it could be the card's flavour line.
- **L'arbre de Yamakasi** (`ya-l-arbre-de-yamakasi`, Larbre de Yamakasi.jpg) : Exact count of repeated letters in "Jaaaaaameeeeeeel" is not certain.
- **Le comissaire** (`ya-le-comissaire`, Le comissaire.jpg) : Exact count of exclamation marks in "SUFFIT ASMINE !!!!!!!!!!!" (read as 11) is not certain.
- **Médecin Yamakasi a.k.a fdp** (`ya-medecin-yamakasi`, Medecin Yamakasi.jpg) : "a.k.a fdp" is printed in smaller type inside the name bar, after "Médecin Yamakasi".
- **Sac de cambriolage de Yamakasi** (`ya-sac-de-cambriolage-de-yamakasi`, Sac de cambriolage de yamakasi.jpg) : "(mdr)" at the end of the title is bold but in smaller type than the rest of the title.

### Divers

- **Anakin** (`dv-anakin`, Anakin.jpg) : Element icon is a dark drop/swirl on a blue disc; recorded as "blue drop".
- **Anakin** (`dv-anakin`, Anakin.jpg) : 5 icons in a column; split read as 3 for the first ability and 2 for the second (the third icon sits next to the first rules text).
- **Barris** (`dv-barris`, Barris.jpg) : "(celle de votre choix)" at the end of the first rules text is printed in italic; kept inside the text.
- **Borat** (`dv-borat`, Borat.jpg) : "je borat je kazakstan" is small italic printed on the same line as the start of the first rules text; recorded as subtitle.
- **Borat** (`dv-borat`, Borat.jpg) : The italic line "azaaamaat fidel producteur." is right under the second title, which has no rules text; recorded as subtitle, it could be the card's flavour line.
- **Carte-Fusion Niv.1** (`dv-carte-fusion-niv-1`, Carte fusion Niv 1.jpg) : PV is printed as "000" in outlined digits.
- **Carte-Fusion Niv.1** (`dv-carte-fusion-niv-1`, Carte fusion Niv 1.jpg) : No element icon in the top right; no ATQ.
- **Carte-Fusion Niv.1** (`dv-carte-fusion-niv-1`, Carte fusion Niv 1.jpg) : The whole card background is a lava picture (black/red/yellow), no plain border colour; recorded as black.
- **C'est PAYNE !** (`dv-c-est-payne`, cest payne.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **C'est PAYNE !** (`dv-c-est-payne`, cest payne.jpg) : "Ingram Mac-10 Ofn" is small italic printed at the end of the line "+50 ATQ/+80 PV."; kept inside the text at that place. The last word ("Ofn") is hard to read.
- **C'est PAYNE !** (`dv-c-est-payne`, cest payne.jpg) : "-30 PV/-30 ATQ sur TOUTES les cartes de types "flics"." is a separate paragraph of the same text.
- **Cousin Skeeter** (`dv-cousin-skeeter`, Cousin Skeeter.jpg) : Element icon is a dark drop/swirl on a blue disc; recorded as "blue drop".
- **Cousin Skeeter** (`dv-cousin-skeeter`, Cousin Skeeter.jpg) : Exact letters/case in "BuuuUUuuuUuurp" are not certain.
- **Didier** (`dv-didier`, Didier.jpg) : Element icon is a dark drop/swirl on a blue disc; recorded as "blue drop".
- **Didier** (`dv-didier`, Didier.jpg) : Second ability has only a title and an italic line (no regular rules text); the italic line is recorded as subtitle.
- **Éclopé de cul de jatte** (`dv-eclope-de-cul-de-jatte`, Eclope de cul de jatte.jpg) : Exact count of repeated "i" in "l'aiiiiiiiiiiide" is not certain.
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`, Eddy Malou.jpg) : "( aka.le savoir )" is printed in smaller type inside the name bar, after "Eddy-Malou".
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`, Eddy Malou.jpg) : "1fois" inside the brackets is printed in italic, both times.
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`, Eddy Malou.jpg) : Exact count of repeated "I" in "CLAIIIIIIIR" is not certain.
- **Fire in the booth** (`dv-fire-in-the-booth`, Fire in the booth.jpg) : Element icon is a flame on a red disc (not the fist icon); recorded as "red flame".
- **Fire in the booth** (`dv-fire-in-the-booth`, Fire in the booth.jpg) : The rules text is an intro line then two list items each starting with "_"; joined into one text.
- **François l'embrouille** (`dv-francois-l-embrouille`, Francois lembrouille.jpg) : ATQ is printed as "30" with a smaller "x2" right under it.
- **I'M A BANANA** (`dv-i-m-a-banana`, Im a banana.jpg) : PV is printed as "?".
- **I'M A BANANA** (`dv-i-m-a-banana`, Im a banana.jpg) : ATQ is printed as "?".
- **I'M A BANANA** (`dv-i-m-a-banana`, Im a banana.jpg) : The bracket opened before "vous concervez" is never closed on the card.
- **Jarod a.k.a Le caméléon** (`dv-jarod`, Jarod.jpg) : PV is printed as "?".
- **Jarod a.k.a Le caméléon** (`dv-jarod`, Jarod.jpg) : ATQ is printed as "?".
- **Jarod a.k.a Le caméléon** (`dv-jarod`, Jarod.jpg) : "a.k.a Le caméléon" is printed in smaller type inside the name bar, after "Jarod".
- **Jarod a.k.a Le caméléon** (`dv-jarod`, Jarod.jpg) : The bracket opened before "vous concervez" is never closed on the card.
- **Je veux de l'ordre** (`dv-je-veux-de-l-ordre`, je veux de lordre.jpg) : Element icon is a dark drop/swirl on a blue disc; recorded as "blue drop".
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`, L'oeil de Sauron.jpg) : Family box shows '???' as printed
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`, L'oeil de Sauron.jpg) : Footer is blurred, two tiny texts seem printed on top of each other ('Carte commune' over 'Carte légendaire'); 'Carte légendaire' kept (orange border)
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`, L'oeil de Sauron.jpg) : No swords / ATQ number printed
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`, L'oeil de Sauron.jpg) : Rules text is four paragraphs separated by blank lines (after 'chaque tour.', 'face cachée.', 'adverses.'), joined here with spaces
- **Lascars.2** (`dv-lascars-2`, Lascars2.jpg) : Word printed 'splifl' (could be 'spliff' with a ligature), kept as it looks
- **Lascars.2** (`dv-lascars-2`, Lascars2.jpg) : Dice ranges are printed '1 - 3' and '3 - 6' (3 appears in both)
- **Le B A L L O N** (`dv-le-b-a-l-l-o-n`, Le ballon.jpg) : The two '_' items of the rules text are on separate lines; '(10 cartes max)' and '(10 cartes)' are printed in smaller type
- **Le méchant** (`dv-le-mechant`, Le mechant.jpg) : The parenthesis '( vous ne pouvez pas vous retrouver avec 0 cartes en mains )' is printed in small italic right after the rules text; kept inside text
- **Milliardaire russe** (`dv-milliardaire-russe`, Milliardaire russe.jpg) : Family box says 'commune' while the border is blue and the footer reads 'Carte rare' (footer is tiny)
- **Mr.Bean** (`dv-mr-bean`, Mr Bean.jpg) : '*grognements incompréhensibles*' is printed in small bold (not italic) right under the third title; recorded as subtitle
- **Mr.Kouchnoukof** (`dv-mr-kouchnoukof`, mr kouchnoukof.jpg) : Family box says 'commune' while the border is blue and the footer reads 'Carte rare' (footer is tiny)
- **Ong Bak - Yïn** (`dv-ong-bak-yin`, Ong bak Yin.jpg) : Name: the letter after 'Y' carries a diaeresis ('Yïn'), small and hard to confirm
- **Quinn-Mallory** (`dv-quinn-mallory`, Quinn Mallory.jpg) : Second ability has only the italic line 'Attaque temporelle.' under its title (recorded as subtitle, no rules text)
- **Quinn-Mallory** (`dv-quinn-mallory`, Quinn Mallory.jpg) : Family box says 'commune' while the border is blue and the footer reads 'Carte rare' (footer is tiny)
- **Raoul & Jack Bouillon** (`dv-raoul-jack-bouillon`, Raoul et Jack Bouillon.jpg) : 'vrai-' / 'ment' is one word hyphenated at a line break (vraiment); kept as 'vraiment'
- **Raoul & Jack Bouillon** (`dv-raoul-jack-bouillon`, Raoul et Jack Bouillon.jpg) : 'Séduiiliiiit': the exact run of i / l letters is not certain (bold i's touch each other)
- **Raoul & Jack Bouillon** (`dv-raoul-jack-bouillon`, Raoul et Jack Bouillon.jpg) : The asterisk opened before 'Oh ouais sympas' is never closed
- **Scania** (`dv-scania`, Scania.jpg) : Flavor read as 'Yanick deita !' (small italic; 'deita' could be 'delta')
- **Schneider** (`dv-schneider`, Schneider.jpg) : The swords / ATQ 70 sit between the first and second ability icons (not at the bottom)
- **Stew** (`dv-stew`, Stew.jpg) : Family box says 'commune' while the border is orange and the footer reads 'Carte légendaire'
- **Super C-13** (`dv-super-c-13`, Super C13.jpg) : '(ne peux se cumuler 2x sur la même carte)' is printed in italic on the line right after the rules text; kept inside text
- **Sylvain Durriffe** (`dv-sylvain-durriffe`, Sylvain Durriffe.jpg) : First ability: 3 bolt icons laid out as two side by side next to the title and one below
- **Sylvain Durriffe** (`dv-sylvain-durriffe`, Sylvain Durriffe.jpg) : Border is magenta/purple; footer tiny, read as 'Carte épic'
- **Tilk** (`dv-tilk`, Tilk.jpg) : The italic flavour 'Laissez moi rentrer sur Tchoulak...' is printed on the same line as the end of the last rules text
- **U.S.S Alabama** (`dv-u-s-s-alabama`, USS alabama.jpg) : Flavor: 'Delra' may be 'Delta' (small italic, the 4th letter looks like an r)
- **WarBoys Squad** (`dv-warboys-squad`, WarBoys Squad.jpg) : First rules text contains an inline yellow lightning (bolt) element icon after 'type'; written as '[bolt icon]'
- **Yojimbo** (`dv-yojimbo`, Yojimbo.jpg) : ATQ: a '-' is printed under the swords
- **Yojimbo** (`dv-yojimbo`, Yojimbo.jpg) : 'CHARGE' is printed in regular capitals (not italic) above the first ability, next to a special icon (a knight on a horse with a lance) in the icon column; recorded as note
- **Yojimbo** (`dv-yojimbo`, Yojimbo.jpg) : The '( coûte N PO )' mentions are printed in small regular type on the same line as each bold title; recorded as subtitle
- **Yojimbo** (`dv-yojimbo`, Yojimbo.jpg) : Footer is blurred, two tiny texts seem printed on top of each other ('Carte commune' over 'Carte légendaire'); 'Carte légendaire' kept (orange border)

## Capacités à traduire

Capacités dont l'effet n'est pas encore décrit pour le moteur : la carte reste hors des decks tant qu'il en reste une.

### Le Cinquième Élément

- **Barrage de keufs** (`ce-barrage-de-keufs`) — « Contrôle total, coupez le contact svp » : Vous regardez la main de votre adversaire, vous regardez les 5 prochaines cartes de son deck ainsi que celles du vôtre, toutes les cartes sur le terrain coûtant 3 PO ou moins sont exclues, vous prenez un pot-de-vin dans la banque adverse de 1 PO DÉFINITIF augmentant votre plafond de +1 PO. (le joueur adverse, lui, retrouve son PO au tour suivant mais reste à un plafond de 11 PO)
- **Lilou a.k.a le 5ème élément** (`ce-lilou`) — « Moi être suprême, moi protéger toi » : Miroir, renvoie les dégâts que votre prochaine carte doit subir.
- **Lilou a.k.a le 5ème élément** (`ce-lilou`) — « Lilou Dallas Multi Pass » : Vous allez chercher la carte « Pierres du 5ème élément » dans votre deck tout en ramenant la carte suivante de celle-ci dans votre main.
- **Pierres du 5ème élément** (`ce-pierres-du-5eme-element`) — « Règle de la carte » : Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver.
- **Zorg** (`ce-zorg`) — « Jean Baptiste.. Emanuel.. Zorg ! » : Vous inversez les EFFETS des FAMILLES des cartes adverses.

### Harold et Kumar chassent le burger

- **Agent P.P.Pa.Palombo** (`hk-agent-p-p-pa-palombo`) — « OUAIS KUUUMAR !! Ça s'écrit avec 2 n comme mon cul ! » : Vous doublez les stats des cartes de type flics sur le terrain.
- **Neil Patrick Harris** (`hk-neil-patrick-harris`) — « Au revoir, je t'aime ! J'suis l'meilleur ! » : Neil fait un trip aux acides avant de s'en aller sur sa licorne magique.
- **Petite chialeuse** (`hk-petite-chialeuse`) — « On a 2 planeurs au 3ème *j'veux juste discuter* » : Envoie toutes les cartes adverses coûtant 3 PO ou moins dans votre cimetière.

### Astérix

- **Mais écoutez nous sommes des fantômes** (`ax-mais-ecoutez-nous-sommes-des-fantomes`) — « *Mais nous n'avons pas dormi ! * Mais écoutez, nous sommes des fantômes .. * SILEEEEENCE ! * AaaHh * POF * » : Expulse TOUS les fantômes du terrain et les prive de leurs passifs.

### Case départ

- **Le trésors des Grosdésirs** (`cd-le-tresors-des-grosdesirs`) — « Aaaaah ! ... Arlette ! Josiane.. Joséphine ! Gladys ! Murielle =).. Bernard.. Lucienne ! » : Je vais vous transmettre le trésor des Grosdésirs : DOUBLE les stats de tous les personnages féminins, de plus place les plafonds des 2 joueurs à 12 PO tandis que votre adversaire repasse à 6 PO quand même.

### Casper

- **Casper-1995 r.i.p** (`cp-casper-1995-r-i-p`) — « Mon trésor... Y'a pas de trésor calla boka casper. » : Lorsque Casper arrive sur le terrain il meurt. Mais il peut hanter le terrain pendant 10 tours.
- **Dr.James-Harvey** (`cp-dr-james-harvey`) — « Votre..thérapeute. D'toute façon vous pouvez faire ce que vous voulez c'est votre séance. » : Tant que le Dr.James-H est sur le terrain, les fantômes reviennent sur le terrain AVEC 100% de leurs effets/stats !
- **La gare du cortège** (`cp-la-gare-du-cortege`) — « Où est-c'que j'me trouve ? * C'est simple, petit brouillard trop près d'moi ! * OuaaahwWw !!! » : Ramène TOUS les fantômes des 2 cimetières sur votre terrain.
- **Les cleons de Casper** (`cp-les-cleons-de-casper`) — « Trio fantomatique » : Si vous possédez 3 cartes de type fantôme sur le terrain elles DOUBLENT leurs STATS.
- **L'uniforme du jour** (`cp-l-uniforme-du-jour`) — « L'uniforme du jour est heu ... Le T-shirt X-FILES !!! » : Lancer de dés : 1-3 : DOUBLE dégâts contre les fantômes. 4-6 : DOUBLE l'ATQ des fantômes.
- **Sheila Fistergraff** (`cp-sheila-fistergraff`) — « MILITANTS ?! Mais il s'agit de notre patrimoine !! Quelle fripouille, quelle fouine ! Écoute-moi gaillard, tu n'as pas encore entendu parler de Sheila Fistergraff !!!!!!! » : Sheila est vnr, Féminisme-Power : -100 ATQ à tous les hommes.
- **Sheila Fistergraff** (`cp-sheila-fistergraff`) — « Tu vas laisser cette ville tranquille pauvre type ! » : Tant que Sheila est sur le terrain vous piochez 1 carte supplémentaire pour chaque personnage masculin sur le terrain adverse.
- **Tim-Carson** (`cp-tim-carson`) — « On est une famille, tu as raison Casper ! On s'aime tous les deux ! Mais c'était le maire ! *J'suis ton fils !* » : Si « Chris-Carson » ou « Casper » sont sur le terrain les PV - de Tim passent à +. De plus, Tim & Chris gagnent : +20 ATQ / +40 PV.
- **Crapule** (`cp-crapule`) — « Leur coller une batterie d'cuisine à leur cul d'granite ! » : Prend possession de TOUS les fantômes et RAMÈNE ceux morts. (les places sur le terrain)

### Denis la Malice

- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`) — « Kit à malice x) » : (usage unique). Détergent pour narrines : retire -20 ATQ/t à une carte jusqu'à un minimum de 40. Aspirine en fond d'gorge : choisissez 1 carte, elle perd la moitié de ses STATS pendant 2 tours. Haricots bouillants : inflige -60 PV à 1 carte ainsi que -20 PV pendant 2 tours. Aspi peinture : pendant les 2 prochaines tours les cartes ayant pour but de soigner infligent des dégâts.

### Edge of Tomorrow

- **Soldat Cage - humain bleu bite** (`et-soldat-cage-humain-bleu-bite`) — « C'est l'escouade J c'est ça ? Vous vous vous appelez Pibble. euh ! Kimel ! Vous combattez les couilles à l'air, littéralement. Griff ! Ford ! Euh ... Y euh .. Y parle pas beaucoup .. Mais je sais que y'a un jeu d'cartes planqué là dessous * T'es une putain d'balance ! * « C'est pas des boutons d'manchettes d'officier en tout cas » » : L'ATQ des cartes des 2 JOUEURS est réunie au milieu du terrain, lancer de dés : 1-3 l'ATQ est pour vous, 4-6 pour votre adversaire. (Les cartes présentes conservent leur ATQ)

### Die Hard

- **Fort Knox** (`dh-fort-knox`) — « C'est ça l'or de votre Fort Knox ? » : Placez cette carte aux côtés de vos terrains, elle vous permet de prendre 1 PIÈCE supplémentaire par tour jusqu'à un maximum de 20 PIÈCES ; la carte « Fort Knox » rejoint alors le cimetière.
- **Hans-Grüber** (`dh-hans-gruber`) — « Tudu tuduuu.. Joli costume.. John Phillips, de Londres J'ai moi-même 2 costumes de Phillips Il paraît qu'il habille également Harafat J'ai lu l'article dans le Phorbs » : Choisissez 2 cartes, vous copiez la somme des 2 ATQ.
- **Hans-Grüber** (`dh-hans-gruber`) — « Joseph Yashinobu Takagi.. Né en 57 à Tokyo.. Diplômé Harvard ! Président du groupe Nakatomi.. » : Votre adversaire vous montre les cartes qu'il pioche pour les 3 prochains tours.
- **John au Nakatomi** (`dh-john-au-nakatomi`) — « Viens m'voir à Los Angeles on f'ra Noël en famille on f'ra la fête » : Vous pouvez placer autant de cartes sur le terrain que vous le souhaitez.
- **Lieutenant Mc-Clane** (`dh-lieutenant-mc-clane`) — « Donne-moi de l'aspirine plutôt .. R'mets encore 1 .. » : McClane prend des stéroïdes, quand vous attaquez, vos adversaires perdent -50 ATQ.

### H

- **Le parrain** (`hh-le-parrain`) — « T'es pas comme ce p'tit prétentieux.. Il a fait du mal à ma fille.. Y voulait la quitter ! Alors moi j'ai PAS AIMÉ ! T'inquiète pas fils, t'es pas pianiste C'est l'humour ça ! T'es un marrant toi C'est bien j'aime bien, il a arrêté l'piano depuis Mais... on jette on jette ;) » : Vous ne pouvez pas attaquer les personnages féminins MAIS vous doublez vos dégâts sur les cartes de type flics.

### Elysium

- **Jhon Carlyle a.k.a PDG d'Armadin** (`el-jhon-carlyle`) — « Robots, je crois qu'il y a 2.. nan 3 assaillants dehors que j'aimerais bien voir morts » : Lancer de dés : 1-2 : -30 PV adverse / 3-4 : -70 PV / 5-6 : -120 PV.
- **Miporol** (`el-miporol`) — « Miporol, extrêmement puissant, vous permettra de fonctionner normalement jusqu'à votre décès » : Choisissez 1 carte, DOUBLE ses stats avant qu'elle n'explose et DÉTRUISE toutes les cartes présentes sur son terrain. Si « Max » est sur le terrain il obtient TRIPLE stats, et s'il est dans un cimetière il revient pendant 2 tours.
- **Sandro** (`el-sandro`) — « * MAIS PUTAIIIN TU VAS OÙÙ SAANDROOOOOO ??!!??!!! * » : Vous détalez du terrain lorsqu'il vous reste moins de 30 PV pour revenir en pleine forme. (usage unique)
- **Terrain - Elysium** (`el-terrain-elysium`) — « Elysium citadelle des riches et privilégiés » : « Terrain - Elysium » confère à TOUTES vos cartes du monde de : ELYSIUM : +50 PV / +30 ATQ. De plus, si vous possédez 2 terrains Elysium vous pouvez jouer les cartes « Robots D'Armadin » GRATUITEMENT.

### How High

- **Oh merde ma beuh !** (`ho-oh-merde-ma-beuh`) — « Rien qu'à l'odeur de ta beuh j'suis d'jà défoncé, j'm'appelle Jamal » : Vous remplissez votre main (11 cartes max) moitié de votre deck, moitié du deck adverse.

### Indiana Jones

- **Le Maradja** (`ij-le-maradja`) — « J'ai entendu parler de la secte du culte des thugs .. Je sais que ce qu'ils ont fait est atroce.. Mais cela ne se reproduira plus tant que je régnerai ! » : TANT que le « Maradja » est sur le terrain : « Indiana-Jones », « Demi-Lune », « Willy » perdent -30 PV/tour jusqu'à ce qu'ils meurent. De plus : -100 PV aux cartes de type « héros ». Les effets et stats des cartes du Culte des Thugs sont DOUBLÉS.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`) — « Règle de la carte » : Cette carte se place à côté de votre deck pendant 5 tours.
- **Le culte des Thugs** (`ij-le-culte-des-thugs`) — « KALIMA SHOKTÎDE §§!*/**! KALIMAAA .............................. :( » : Pendant 5 tours vous pouvez sacrifier : _ 3 cartes communes pour en placer 1 épique sur le terrain. _ 2 cartes communes pour en placer 1 rare sur le terrain. _ 2 cartes rares pour en placer 1 épique sur le terrain. _ 2 cartes épiques pour en placer 1 légendaire sur le terrain. _ 1 carte légendaire pour en placer 1 transformée sur le terrain. Banco
- **Pierres de Sankara** (`ij-pierres-de-sankara`) — « Sankara, Sankara ! » : +150 PV ou choisissez +100 ATQ ou choisissez +50 ATQ / +90 PV

### Jumanji

- **CALEB ! 5 a.m** (`ju-caleb-5-a-m`) — « 1748... XVIII ... Sale époque .... CAAALEB !!! IL EN A APRÈS MOIII !!! Puisse Dieu avoir pitié de lui ! » : Votre adversaire perd 10 PVJ par carte présente dans son cimetière. Vous pouvez enfermer jusqu'à 8 cartes max dans le « Coffret Jumanji ».
- **Les barjos singes** (`ju-les-barjos-singes`) — « Ouh Ouh Ouuuuh !!! Arrête-toi ! :) » : Les 2 joueurs mélangent leurs mains avec les cartes de la table et les redistribuent de manière aléatoire, chaque joueur doit retrouver son nombre de cartes initial sur le terrain avant l'utilisation de cette carte.
- **Peter & Judy** (`ju-peter-judy`) — « TANTE NORA !! » : Booste TOUS les personnages féminins : +50 PV / +50 ATQ.
- **Peter (transformé)** (`ju-peter-transforme`) — « Règle de la carte » : Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver.
- **Peter (transformé)** (`ju-peter-transforme`) — « *POURQUOI T'AS LÂCHÉ LE JEU PETER ?!!!* Tricheur ! Sale tricheur ! Espèce de GROS TRICHEUR ! T_T .... » : Vous pouvez TRICHER pendant ce tour, excepté piocher + de 15 cartes dans le deck adverse, inventer ou rajouter des EFFETS à vos cartes, voler des cartes sur le terrain adverse, voler 4 cartes MAX dans la main adverse.

### L'Histoire sans fin

- **Sort - Le libraire chelou** (`hf-sort-le-libraire-chelou`) — « Dehors ! J'aime pas les enfants. On vend des livres ici, ce n'sont pas des appareils qui font des Bibi Di Bi Dips ! » : Votre adversaire vient de se faire jeter de la librairie méchamment, choisissez deux de ses cartes (sur le terrain OU dans sa main) avant de les sortir.
- **Terrain - Fantasia** (`hf-terrain-fantasia`) — « L'Orine » : « Terrain-Fantasia » confère à TOUTES vos cartes du monde de : HISTOIRE SANS FIN : +50 ATQ et vous octroie +10 PV de soin par tour.

### L'Île magique

- **Géant de pierre** (`im-geant-de-pierre`) — « Protecteur du trésor » : Le géant protège le trésor, lorsqu'il meurt, placez le « Géant de pierre » à côté de votre banque, vos pièces sont protégées jusqu'à la FIN de la partie.
- **Requin des sables 5:30 a.m** (`im-requin-des-sables-5-30-a-m`) — « Au secours à moi ! J'vais m'faire becqueter par un requin des sables ! » : Le requin des sables reste sous terre jusqu'à ce que vous attaquiez. Après avoir attaqué, il doit attendre 1 tour avant de pouvoir retourner sous terre.
- **Requin des sables 5:30 a.m** (`im-requin-des-sables-5-30-a-m`) — « Eh tête à pointes, tu veux t'faire les crocs là dessus » : Pizza au chewing-gum... TOUTES les cartes que vous blessez ne peuvent recevoir de SOINS ou de BUFF ni sortir du terrain.

### Les Visiteurs

- **Les visiteurs** (`vi-les-visiteurs`) — « Les couloirs du temps » : Godefroy et Jacquouille voyagent dans le temps. S'ils commettent une erreur fatale, ils peuvent revenir sur leur décision.

### Maman, j'ai raté l'avion

- **Jeff-McCallister** (`ma-jeff-mccallister`) — « Larguezzz les BOMBES ! » : Vous infligez -60 PV à 1 carte adverse de votre choix et -60 ATQ à 1 autre.
- **Johny le mafieu** (`ma-johny-le-mafieu`) — « En attendant j'vais quand même te filer quelque chose Snakes, tu vas avoir droit à dix p'tites secondes, pour déplacer ton Gros Cul dégueulasse ! Hors de chez moi ! Ou j'te plombe les boyaux avec du calibre 12 1..2..10 ! Ahhaahhaha ! » : La prochaine fois que votre adversaire souhaite soigner/réanimer/augmenter une de ses cartes, vous l'en empêchez et prenez le contrôle de celle-ci.
- **Le livreur de pizza** (`ma-le-livreur-de-pizza`) — « Et pour mon argent ? *quel pognon?* Bah y faut bien que vous payiez votre pizza *Tu peux garder la monnaie ça m'dérange pas* Sale rapiat!.. *Eh ! Tu vas avoir droit à 10 p'tites secondes pour déplacer ton gros cul dégueulasse Hors de chez moi ! Ou j'te plombe les boyaux avec du calibre 12 1..2..10 ! Ah AahAhah Aaah ! » : Cette carte gagne +20 ATQ pour chaque carte avec UN ou PLUSIEURS effets sur le terrain, de plus si « Johny le mafieu » est mort : « Snakes » et « Le livreur de Pizza » voient leurs stats DOUBLÉES.

### Super Mario Bros.

- **Les miracles de l'unnivers** (`mb-les-miracles-de-l-unnivers`) — « Mario Mario r'garde ça ! Les miracles de l'univers le type dit qu'il s'est retrouvé dans une autre dimension *Euh oui je crois ...* Le seul miracle ici c'est qu'on arrive encore à bouffer alors qu'on a de - en - d'blé *On a plus un radis oui..* » : Au hasard vous ramenez 3 cartes de votre cimetière sur le terrain, s'il s'agit d'un sort, il s'activera directement.

### Postman

- **Aby** (`pm-aby`) — « Femme forte » : À l'aide de son M4, Aby vise habilement 2 adversaires, s'ils sont du « 8 » les dégâts sont doublés.
- **Bill a.k.a le mulet** (`pm-bill`) — « Non ! Putain d'merde Bill ! C'est affreux, t'as des dents affreuses » : L'hygiène buccale du pauvre Bill laisse à désirer. Les Olnistes ne laisseront pas passer une telle chiotte. Bill gagne dégâts x2 face aux « 8 ».
- **Cuisto du 8** (`pm-cuisto-du-8`) — « Pourquoi tu dis pas à Shakespear quelle viande c'est ? * Du mulet * Le rejeton stérile d'un ch'val et d'un âne, Nan mais t'imagines ça ?! Y'a pas d'place dans ce nouveau monde pour un bâtard comme ça ! » : Fait disparaître « Bill » du terrain, enlève la moitié des stats de « Postman », BOOSTE toutes les cartes du « 8 » : +50 ATQ/+50 PV.
- **Shakespear a.k.a The Postman** (`pm-shakespear`) — « Mr Postman, Mr Postman Look and See ! Give the fairy letter a letter for me Mr ... Ouiii ? » : Lancer de dés pour CHAQUE dégât subi (ATQ).

### Qui veut la peau de Roger Rabbit

- **Sort - Baby-Erman** (`rr-sort-baby-erman`) — « J'te paierai » : Grâce aux relations de Baby-Erman vous pouvez ajouter une nouvelle carte de 70 PV max sur le terrain.
- **Les gosses du tram** (`rr-les-gosses-du-tram`) — « Attendez-moi Attendez-moi ! » : La prochaine carte que vous jouerez pourra être accompagnée d'une carte coûtant 3 PO max gratuitement.
- **Les gosses du tram** (`rr-les-gosses-du-tram`) — « Eh m'sieur vous avez pas une voiture ? * une voiture à Los Angeles pourquoi faire ? * » : Ramène des cimetières toutes les cartes de type « véhicule » dans votre main.
- **Les gosses du tram** (`rr-les-gosses-du-tram`) — « Vous avez pas 1 clope m'sieur ? » : Vous grattez 70 PVJ.

### Rien à perdre

- **Charly** (`rp-charly`) — « Allez regarde où tu marches, allez avance ma puce ! Fais attention jambes de coton ! » : Tant que Charly est sur le terrain vos adversaires subissent -20 PV/action.
- **Le dépaneur fou** (`rp-le-depaneur-fou`) — « En-cUléééééééés ! » : Le dépanneur fou n'en a plus rien à foutre, il vous fonce dessus armé de son canon scié, infligeant un max de dégâts sur son passage.

### Shanghai Kid

- **Roy O'bannon** (`sk-roy-o-bannon`) — « Eh ! Eeeh ! Eeeeeeeeh ! » : Vous appelez à l'aide, vous faites entrer 1 carte sur le terrain ayant 100 PV ou moins. De plus vous avez Charge.
- **Roy O'bannon** (`sk-roy-o-bannon`) — « Mais regarde ces arbres ! John, je n'connais pas le nom d'ces arbres, il faut qu'j'apprenne le nom d'ces arbres » : Roy veut se cultiver, il invoque la puissance de ses ancêtres en copiant les STATS d'une carte de VOTRE cimetière.
- **Roy O'bannon** (`sk-roy-o-bannon`) — « J'ai calculé la vitesse du train et celle de nos chevaux *c'est ça l'train ?* » : Lancer de dés : 1-3 = attaque 2 FOIS / 1-6 = inflige vos dégâts à vos POINTS DE VIE PERSONNELS.

### Spoof Movie

- **Le keuf de Spoof-Movie** (`sm-le-keuf-de-spoof-movie`) — « Espèce de N* ! J'vous hais ! Vous PUEZ ! Je hais votre peau noire ! Je hais la couleur noire ! Je hais les touches noires sur le piano ! Je hais les lèvres de Woopy Goldberg ! Je hais la nuque de Forest Witeker AH ! Et par-dessus tout, je hais ce N* de Wesley Snipes ! DÉGAGE !!!! » : Les cartes de type noires perdent 50 PV / 50 ATQ et leurs effets.
- **Guns&Liquor** (`sm-guns-liquor`) — « *Eh eh ! Madame la bridée.. OH J'te Parle !* Vous aimez pas, vous achetez pas ! » : Votre alcool est mauvais, au prochain tour l'adversaire avec le plus d'ATQ fera un lancer de dés.

### Willow

- **Fin-Razel** (`wi-fin-razel`) — « Je vais me battre ! » : Vous ciblez 1 attaque sur 2 les PV JOUEUR.
- **Fin-Razel** (`wi-fin-razel`) — « Nous devons briser le sortilège de Bavmorda la maléfique ! » : Fait perdre la moitié de ses stats à Bavmorda, de plus BOOSTE les « Nellwins » : +50 ATQ / +80 PV.
- **Général-Kael** (`wi-general-kael`) — « Madmartigan Kael et son armée ! *Ils arrivent !* *Les soldats de Nokmaar* » : Lorsque « Kael » rentre sur le terrain, il peut être accompagné de 2 cartes (max ou moins) ayant 100 PV max.
- **Général-Kael** (`wi-general-kael`) — « Ma reine, j'ai détruit le château de Galathorn » : Si Kael est SEUL sur le terrain, il devient alors extrêmement dangereux, gagnant : +100 ATQ / ET fait disparaître TOUS les « Nellwins » présents.
- **Le lac** (`wi-le-lac`) — « Et son outre de lait *Y'a du lait d'dans ?* C'est pour ELLE ! » : Vous volez le lait d'Elora, choisissez 1 carte adverse, vous lui ôtez 50 PV et les distribuez.
- **Madmartigan** (`wi-madmartigan`) — « Je sers la cause des Nellwins » : TRIPLE les stats de TOUS les Nellwins et fait revenir ceux morts.
- **Mims & Ranon** (`wi-mims-ranon`) — « Et les brownies ? Et les dragons ? Et les Trolls ? Les Trolls qui t'arrachent la figure *Ranon ! Tu sais bien qu'j'ai horreur des trolls* » : Vous doublez le lancer de dés de « Nellwins RockBand » en plus d'augmenter vos stats de +50 PAR « Nellwins » présents sur le terrain.
- **Nellwins-Rock-Band** (`wi-nellwins-rock-band`) — « Tin nin ninnin Tin nin ninnin » : Ce soir c'est soirée spéciale Nellwins, même Ranon est sur le dance floor : + de joie de vivre / jet de dés (1= +10 PV / 6= +60 PV).
- **WIllow-Uffgood** (`wi-willow-uffgood`) — « Dou avgati Veron VERON ! Tou atta ... LOCTUHO ! Wouhou ! » : Vous utilisez la magie de Fin-Razel qui booste TOUS les « Nellwins » : +70 ATQ / +70 PV.

### xXx

- **Augustus Gibons a.k.a beauté fatal** (`xx-augustus-gibons`) — « Ou est-c'que va t'faire mettre Scarface est votre dernier mot ? » : Si « Xender Cage » est sur le terrain vous lui mettez la pression au cul, lui permettant d'attaquer 2 fois/tour.
- **Fumeur à Yorgi** (`xx-fumeur-a-yorgi`) — « Donne-moi ton manteau ! » : Vous êtes amoureux et gagnez +30 PV/ATQ pour CHAQUE personnage féminin présent sur le terrain ; cependant vous ne pouvez pas les attaquer et l'effet est doublé si « Illiana » est présente.
- **Fumeur à Yorgi** (`xx-fumeur-a-yorgi`) — « Si je pouvais je fumerais en dormant et quand elle aura eu ma peau je fumerai encore » : Tabagisme passif, vous emportez avec vous votre dernière cible.
- **Kolia** (`xx-kolia`) — « *Est-c'que j'rêve ou est-c'que c'mec vient d'se soulager sur ma jambe ?* » : Kolia est un grand fan de Xender Cage : s'il est sur le terrain, Kolia gagne le TRIPLE de ses stats.
- **Kolia** (`xx-kolia`) — « Place aux Pétasses ! » : Les personnages féminins des 2 cimetières reviennent sur leurs terrains.
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`) — « C'est un voyou au coeur d'artichaut... MmMmheuHaar ! » : Après 1 bouteille de Wodka vous infligez -50 PV lors de votre arrivée.

### Yamakasi

- **Inspecteur Asmine** (`ya-inspecteur-asmine`) — « * ASMINE ! (rappel à l'ordre) * J'ai qu'un pouvoir de décision mais tout PeTit PeTiT... T_T » : Les cartes de « YAMAKASI » perdent la moitié de leurs STATS et : +50 PV / +50 ATQ aux cartes de type « FLIC ».
- **Le chef du GIGN** (`ya-le-chef-du-gign`) — « On sera pas de trop pour faire contrepoids, le rapport du ministre risque d'être salé, Allez les gars ! » : DOUBLEZ vos dégâts sur les MEMBRES du groupe « YAMAKASI ».
- **Médecin Yamakasi a.k.a fdp** (`ya-medecin-yamakasi`) — « BON ÇA SUFFIT MAINTENANT ! Vous dégagez d'ici ou j'appelle la police ! *La police ? Elle est d'jà là* » : Ramène toutes les cartes « flics » des mains et cimetières sur votre terrain.
- **Médecin Yamakasi a.k.a fdp** (`ya-medecin-yamakasi`) — « Ils ont fait une nouvelle offre à 500.000 francs.. je les ai retenus jusqu'à 12h.. Il est 12h10.. » : L'heure est passée pour le petit Jamel, dans 4 tours toutes les cartes « flics » gagnent : DOUBLE STATS.
- **Sac de cambriolage de Yamakasi** (`ya-sac-de-cambriolage-de-yamakasi`) — « La cagnotte du p'tit Jamel ... $_$ TOUS LES ESPOIRS ! * 416.227 francs ! * (mdr) » : Pendant les 10 prochains tours, l'argent utilisé pour jouer les cartes se retrouvera versé dans la cagnotte de Las-Vegas. Au bout des 10 tours, lancer de dés : 1-3 pour vous, 4-6 : pour votre adversaire.

### Divers

- **Barris** (`dv-barris`) — « T'es le leader de nos chiottes ! » : L'expérience a commencé. « Barris » gagne +40 PV/ alliés BLESSÉS + vous choisissez 1 carte adverse qui se fera attaquer par une carte de son camp au prochain tour. (celle de votre choix)
- **C'est PAYNE !** (`dv-c-est-payne`) — « Qu'est-c'que c'est ? * C'est PAYNE ! * Tuez-le ! » : Remet à NEUF la carte « Max-Payne » et la ramène des cimetières, de plus lui donne : +50 ATQ/+80 PV. Ingram Mac-10 Ofn -30 PV/-30 ATQ sur TOUTES les cartes de type « flics ».
- **Éclopé de cul de jatte** (`dv-eclope-de-cul-de-jatte`) — « À l'aiiiiiiiiiiide putain ! » : Vous permet de jouer une autre carte pendant ce tour.
- **Etienne le bolideur** (`dv-etienne-le-bolideur`) — « Ça n'y paraît pas ! Quand vous avez un client qui vous dit je dois être à telle heure ici, ça pousse ! Ici vous avez .. les hauts vents, les béqués.. » : Pendant les 3 prochains tours les cartes ayant pour but de soigner infligent des dégâts, les cartes de type dégât soignent.
- **Gohou** (`dv-gohou`) — « L'oiseau rare ! *Monsieur svp* Laissez-moi travailler ! » : Gohou vient de recevoir un mail plutôt hot, une sorte de gazelle : il gagne +10 ATQ pour chaque carte de type « féminin » sur le terrain.
- **Je veux de l'ordre** (`dv-je-veux-de-l-ordre`) — « JE VEUX DE L'ORDRE ICI ! J'AI DIT JE VEUX DE L'ORDRE » : Équilibre la table de jeu en ramenant le nombre de cartes adverses à votre nombre de cartes présentes sur votre terrain. (jets de dés pour choisir 1 carte) En cas de nombre impair, 1 carte adverse est sortie.
- **L'oeil de Sauron** (`dv-l-oeil-de-sauron`) — « L'Oeil maléfique du puissant Sauron s'abat sur la table » : Tant que l'Oeil de Sauron est présent, vous pouvez voir 1 carte dans la main de votre adversaire à chaque tour. Les terrains adverses sont neutralisés et retournés face cachée. SUPPRIME les effets des FAMILLES adverses. Les cartes adverses perdent -60 PV / -30 ATQ.
- **Le B A L L O N** (`dv-le-b-a-l-l-o-n`) — « Que voulez-vous le plus dans ce jeu ? Et ce n'est pas Jumanji attention ... » : À part la victoire, voici ce que nous vous proposons : _ Remplir votre table de cartes provenant à 50 % de votre deck et à 50 % du deck adverse. (10 cartes max) _ Piocher jusqu'à remplir votre main (10 cartes) et obtenir une bourse d'Harvard +60 PO.
- **Le keuf de The Mask** (`dv-le-keuf-de-the-mask`) — « Des petites lunettes de soleil, un canard en caoutchouc, un bazooka ? *J'ai un permis pour ça* Madame Kelawet en photo *Margarette ! Où t'as eu ça fumier ?!* » : Lancer de dés : 1-2 : Lunettes de soleil, vos ennemis ont 1 chance sur 2 de vous toucher. (1-3 réussi / 4-6 fail) 3-4 : Le canard, vous absorbez les dégâts à la place d'une de vos cartes. 5-6 : Bazooka, vous infligez la moitié de vos dégâts aux cartes adjacentes de votre cible.
- **Le méchant** (`dv-le-mechant`) — « J'AI DIT TOUT L'MOOONNDE !!!! » : Placez autant de cartes sur le terrain que vous le désirez. (vous ne pouvez pas vous retrouver avec 0 carte en main)
- **Les barjos Punk** (`dv-les-barjos-punk`) — « Calmos la picouse ! Barjo-Ville est à nous ! Tire-lui dans la gueule pour jamais ! » : Tant que vous êtes sur le terrain les cartes de type « flics » subissent le DOUBLE de dégâts.
- **Mimissiku** (`dv-mimissiku`) — « Beau foufouillon toi ! » : Mimi a la dalle et intimide les personnages féminins, tribunal dans 2 semaines : les cartes FEMMES perdent la moitié de leurs STATS.
- **Squalala** (`dv-squalala`) — « SQUALALA ! Nous sommes partis ! Tous à Whippstaff » : Vous pouvez placer jusqu'à 3 cartes sur votre terrain pendant ce tour.

## Noms cités entre guillemets

Un nom cité ouvre la carte qui porte ce nom ou cet alias. À confirmer ou corriger par Root.

### Alias ajoutés (autre nom sous lequel une carte est citée)

- **Aknot Squad** (`ce-aknot-squad`) : « Aknot »
- **Korben Dallas** (`ce-korben-dallas`) : « Korben », « Corben »
- **Lilou a.k.a le 5ème élément** (`ce-lilou`) : « Lilou »
- **Terrain - Floston Paradise** (`ce-terrain-floston-paradise`) : « Terrain-Floston Paradise », « Floston Paradise »
- **Agent P.P.Pa.Palombo** (`hk-agent-p-p-pa-palombo`) : « Agent Palombo », « Palombo »
- **Neil Patrick Harris** (`hk-neil-patrick-harris`) : « Neil »
- **Mr Jourdain** (`cd-mr-jourdain`) : « Mr.Jourdain »
- **Bill-Case** (`cp-bill-case`) : « Bill »
- **Casper-1995 r.i.p** (`cp-casper-1995-r-i-p`) : « Casper »
- **Chris Carson** (`cp-chris-carson`) : « Chris-Carson », « Chris »
- **Dr.James-Harvey** (`cp-dr-james-harvey`) : « Dr.James-H »
- **Sheila Fistergraff** (`cp-sheila-fistergraff`) : « Sheila »
- **Tim-Carson** (`cp-tim-carson`) : « Tim »
- **Le lazer - équipement** (`cg-le-lazer-equipement`) : « Le Lazer »
- **Zalinski** (`cg-zalinski`) : « Mr.Zalinski »
- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`) : « Denis »
- **Escouade-J** (`et-escouade-j`) : « Escouade J »
- **Hans-Grüber** (`dh-hans-gruber`) : « Hans »
- **Lieutenant Mc-Clane** (`dh-lieutenant-mc-clane`) : « Lieutenant-Mc-Clane », « Lieutenant-McClane », « Lieutnant-McClane », « John-McClane », « John-McClaine », « McClane »
- **Simon-Peter-Gruber** (`dh-simon-peter-gruber`) : « Simon »
- **Le samaritain** (`dh-le-samaritain`) : « Zeus »
- **Inspecteur Walter-Cobb** (`dh-inspecteur-walter-cobb`) : « Walter »
- **Harry-Ellis** (`dh-harry-ellis`) : « Ellis »
- **Sergent Al Powell** (`dh-sergent-al-powell`) : « Powell »
- **Jerry le camionneur** (`dh-jerry-le-camioneur`) : « Jerry »
- **Aimé Césair.v1** (`hh-aime-cesair-v1`) : « Aimé Césair », « Aimé »
- **Jamel.1** (`hh-jamel-1`) : « Jamel »
- **Tonio r.i.p** (`hh-tonio-r-i-p`) : « Tonio »
- **Agent Krüger** (`el-agent-kruger`) : « Krüger »
- **Max DaCosta** (`el-max-dacosta`) : « Max »
- **Terrain - Elysium** (`el-terrain-elysium`) : « Terrain- Elysium »
- **Agent de vigilance Biglestein** (`ho-agent-de-vigilance-biglestein`) : « Biglestein »
- **Demi-Lune** (`ij-demi-lune`) : « Demi Lune »
- **Dr.Jones a.k.a Indiana Jones** (`ij-dr-jones`) : « Indiana-Jones », « Indiana Jones », « Indy »
- **Alan Parrish** (`ju-alan-parrish`) : « Allan-Parrish », « Alan », « Allan »
- **Peter & Judy** (`ju-peter-judy`) : « Peter&Judy », « Peter »
- **Engywok & Urgl** (`hf-engywok-urgl`) : « Engywok », « Urgl »
- **Terrain - Fantasia** (`hf-terrain-fantasia`) : « Terrain-Fantasia »
- **Euzebius l'enchanteur** (`vi-euzebius-l-enchanteur`) : « Euzebius »
- **Buzz-McCallister** (`ma-buzz-mccallister`) : « Buzz », « Buzz-McCallister »
- **Coffre à jouets de Duncan** (`ma-coffre-a-jouets-de-duncan`) : « Coffre à jouet de Duncan », « Le coffre à jouet de Duncan »
- **Fuller** (`ma-fuller`) : « Fuller-McCallister »
- **Johny le mafieu** (`ma-johny-le-mafieu`) : « Johny »
- **Kévin-McCallister** (`ma-kevin-mccallister`) : « Kévin »
- **Linnie-McCallister** (`ma-linnie-mccallister`) : « Linnie »
- **Marley a.k.a la pelle sanglante** (`ma-marley`) : « Le père Marley », « Père Marley »
- **Mario & Luigi** (`mb-mario-luigi`) : « Frères Mario », « Mario&Luigi », « Luigi & Mario »
- **Princesse Daisy** (`mb-princesse-daisy`) : « Daisy »
- **Roi-Koopa** (`mb-roi-koopa`) : « Koopa »
- **Lorenzini (humain)** (`pi-lorenzini-humain`) : « Lorenzini »
- **Colonel Guetti** (`pm-colonel-guetti`) : « Colonel-Guetti », « C.Guetti »
- **Ford-Lincoln-Mercury** (`pm-ford-lincoln-mercury`) : « Ford »
- **Général-Bethléem** (`pm-general-bethleem`) : « Général-Béthleem », « Béthléem »
- **Shakespear a.k.a The Postman** (`pm-shakespear`) : « Postman », « The Postman »
- **Sheriff Brisco** (`pm-sheriff-brisco`) : « Sherif Briscot »
- **Sort - Baby-Erman** (`rr-sort-baby-erman`) : « Baby-Erman »
- **Eddie Vaillant** (`rr-eddie-vaillant`) : « Vaillant », « Eddie »
- **Le Juge de mort (humain)** (`rr-le-juge-de-mort-humain`) : « Le Juge », « Juge de Mort »
- **Nick Beam** (`rp-nick-beam`) : « Nick »
- **Marchal Natan Van Cleef** (`sk-marchal-natan-van-cleef`) : « Van Cleef »
- **Roy O'Bannon** (`sk-roy-o-bannon`) : « Roy O'Banon », « Roy »
- **Shangaï-Kid** (`sk-shangai-kid`) : « Shangai Kid », « Shangaï Kid »
- **Cendare** (`sm-cendare`) : « Cendar »
- **Lock-Dog « le cauchemar de l'Amérique »** (`sm-lock-dog-le-cauchemar-de-l-amerique`) : « Lock-Dog »
- **Terrain - Désert** (`te-terrain-desert`) : « Terrain-Désert »
- **Terrain - Ville** (`te-terrain-ville`) : « Terrain-Ville »
- **Terrain - Forêt** (`te-terrain-foret`) : « Terrain-Forêt », « Terrain-Fôret »
- **Terrain - Maison** (`te-terrain-maison`) : « Terrain-Maison »
- **Terrain - Toon-Ville** (`te-terrain-toon-ville`) : « Terrain-Toon-Ville »
- **Dorian (humain)** (`tm-dorian-humain`) : « Dorian »
- **Stanley Ipkiss** (`tm-stanley-ipkiss`) : « Stanley », « Ipkiss »
- **The Mask (transformé)** (`tm-the-mask-transforme`) : « The Mask »
- **Burglekutt** (`wi-burglekutt`) : « Burgelkut »
- **Des Brownies** (`wi-des-brownies`) : « Brownies »
- **Fin-Razel** (`wi-fin-razel`) : « Fin Razel », « Razel »
- **Général-Kael** (`wi-general-kael`) : « Kael », « Général-Khaël »
- **Grand-Aldwin** (`wi-grand-aldwin`) : « Aldwin »
- **Mims & Ranon** (`wi-mims-ranon`) : « Mims », « Ranon »
- **Nellwins-Rock-Band** (`wi-nellwins-rock-band`) : « Nellwins RockBand »
- **Reine-Bavmorda (normale)** (`wi-reine-bavmorda-normale`) : « Bavmorda »
- **Willow-Uffgood** (`wi-willow-uffgood`) : « Willow »
- **Inspecteur Asmine** (`ya-inspecteur-asmine`) : « Asmine »
- **Bilal Sparky** (`dv-bilal-sparky`) : « Bilal »
- **Eddy-Malou (a.k.a le savoir)** (`dv-eddy-malou`) : « Eddy », « Eddy-Malou »
- **François l'embrouille** (`dv-francois-l-embrouille`) : « François »
- **Mimissiku** (`dv-mimissiku`) : « Mimi »
- **Mr.Kouchnoukof** (`dv-mr-kouchnoukof`) : « Mr.K »
- **Quinn-Mallory** (`dv-quinn-mallory`) : « Quinn »
- **Sylvain Durriffe** (`dv-sylvain-durriffe`) : « Sylvain »
- **WarBoys Squad** (`dv-warboys-squad`) : « WarBoys »

### Citations qui ne sont pas une carte (monde, rôle, réplique, carte qui n'existe pas)

- Le Cinquième Élément : « sort »
- Harold et Kumar chassent le burger : « casse-couilles »
- Case départ : « rare »
- Casper : « rare »
- Chérie, j'ai rétréci les gosses : « Chérie, j'ai rétréci les gosses »
- Edge of Tomorrow : « commune »
- Die Hard : « Die Hard »
- Die Hard : « Y a énormément de gens ici on a pas l'intention de fuir »
- H : « casse-couilles »
- H : « commune »
- Elysium : « Robots d'Armadin »
- Elysium : « Robots D'Armadin »
- Elysium : « BLAME »
- Indiana Jones : « épique »
- Indiana Jones : « héros »
- Indiana Jones : « Willy »
- Indiana Jones : « Willie »
- Jumanji : « Jumanji »
- Jumanji : « JUMANJI »
- L'Histoire sans fin : « L'Impératrice »
- L'Île magique : « soins »
- L'Île magique : « Y t'faut combien ? »
- Les Visiteurs : « snitch »
- Maman, j'ai raté l'avion : « Maman, j'ai raté l'avion »
- Pascal Selem : « commune »
- Super Mario Bros. : « charge »
- Postman : « 8 »
- Qui veut la peau de Roger Rabbit : « Roger-Rabbit »
- Qui veut la peau de Roger Rabbit : « Roger Rabbit »
- Qui veut la peau de Roger Rabbit : « toon »
- Qui veut la peau de Roger Rabbit : « TOON »
- Qui veut la peau de Roger Rabbit : « transformées »
- Qui veut la peau de Roger Rabbit : « véhicule »
- Shanghai Kid : « Shangai-Kid »
- The Mask : « canin »
- Willow : « WILLOW »
- Willow : « Nelwins »
- Willow : « Nellwins »
- xXx : « Xender Cage »
- xXx : « Xender-Cage »
- xXx : « héros »
- Yamakasi : « YAMAKSI »
- Yamakasi : « YAMAKASI »
- Yamakasi : « FLIC »
- Yamakasi : « flics »
- Divers : « communes »
- Divers : « commune »
- Divers : « COMMUNE »
- Divers : « rare »
- Divers : « flics »
- Divers : « féminin »
- Divers : « transformée »
- Divers : « Canin »
- Divers : « Max-Payne »

### Citations sans carte trouvée, à décider

Aucune.

## Capacités traduites

Capacités dont l'effet est décrit pour le moteur : texte de Root → déclencheur et effets. Une carte est jouable quand toutes ses capacités sont traduites.

### Le Cinquième Élément

- **Aknot Squad** (`ce-aknot-squad`) — « Dis à Aknot que le plan A a foiré on passe au Plan B *Okay !* » : Lorsque Aknot meurt, la prochaine carte de votre pioche ENTRE sur le terrain. (s'il s'agit d'un « sort », il s'exécute aussitôt !) → onDeath [{"op":"playTop"}]
- **Aknot Squad** (`ce-aknot-squad`) — « Nous avons risqué nos vies pour vous on a droit à une petite compensation il me semble ! Blyark ! » : Vous encaissez la VALEUR des cartes que VOUS tuez. → onKill [{"op":"coinBonus","amount":{"eventCost":1},"keep":true}]
- **Aziz Lumière** (`ce-aziz-lumiere`) — « LUMIÈRE D'AZIZ ! » : Choisissez 1 carte, elle soignera TOUTES vos cartes de 70 PV à chaque fois qu'elle attaquera, jusqu'à ce qu'elle meurt. → active [{"op":"watch","target":"chosenAlly","on":"onAllyAttack","effects":[{"op":"heal","target":"allAllies","amount":70}]}]
- **Chang le vieux cuisto** (`ce-chang-le-vieux-cuisto`) — « Règle de la carte » : Carte piège - se joue face cachée. → passive [{"op":"faceDown"}]
- **Chang le vieux cuisto** (`ce-chang-le-vieux-cuisto`) — « Vous avez un courrier et vous n'ouvrez pas ? Bonne nouvelle garantie, je parie votre lunch ! Donnez-moi ! ... Vous êtes licencié ! Vraiment navré.. WoOoh-yo-yo .. » : La prochaine carte que votre adversaire jouera ira directement dans VOTRE cimetière. → onEnemyPlayed [{"op":"trap"},{"op":"counterPlay","to":"enemyGraveyard"}]
- **Korben Dallas** (`ce-korben-dallas`) — « T'as un.. T'as un chapeau extra * Y vous plaît ?!! Uu Uurgh* » : Vous avez la charge. Korben a un putain d'arsenal chez lui, il donne 1 arme à chacune de vos cartes : +70 ATQ. → passive [{"op":"haste"},{"op":"aura","who":"allies","atk":70}]
- **Korben Dallas** (`ce-korben-dallas`) — « J'ai reçu une lettre de ma femme pour me dire qu'elle me quittait, et une de mon avocat pour me dire que lui aussi me quittait, avec ma femme » : Tant que Korben reste sur le terrain les adversaires perdent -70 ATQ. → passive [{"op":"aura","who":"enemies","atk":-70}]
- **Korben Dallas** (`ce-korben-dallas`) — « 1m85 la peau douce.. doux *Et cette perfection a un nom?* Oui LiLou... » : STATS doublés pour Korben & Lilou. → passive [{"op":"aura","who":"self","hp":350,"atk":140},{"op":"aura","who":"allies","filter":{"ids":["ce-lilou"]},"hp":190,"atk":100}]
- **Le mal** (`ce-le-mal`) — « Est-c'que j'vous dérange ? Je n'suis plus très loin maintenant.. Je veux les pierres ! ... » : Le mal approche dangereusement du terrain et menace de tout faire disparaître. S'il n'est pas tué au bout de 6 tours, TOUTE la table est balayée. (terrain compris) → onPlay [{"op":"schedule","in":6,"while":"onBoard","effects":[{"op":"destroy","target":"allBoard"}]}]
- **Le taxi à Corben** (`ce-le-taxi-a-corben`) — « Salut, bien dormi ? J'ai fait un cauchemar .. *Bienvenue Mr.Corben il vous reste 5 points sur votre permis, bonne journée Mr.Corben* Ouais on lui dira » : Corben est intouchable pendant le tour adverse tant qu'il est dans son Taxi, de plus il peut prendre jusqu'à 2 passagers dans son Taxi jusqu'à ce qu'il soit détruit. → onPlay [{"op":"status","target":"allAllies","status":"untouchable","filter":{"ids":["ce-korben-dallas"]},"while":"onBoard"},{"op":"status","target":"chosenAlly","status":"untouchable","count":2,"filter":{"notIds":["ce-korben-dallas","ce-le-taxi-a-corben"]},"while":"onBoard"}]
- **Lilou a.k.a le 5ème élément** (`ce-lilou`) — « EKTO GAMAT ! » : Confère un bouclier de 100 PV à TOUTE votre table. → onPlay [{"op":"status","target":"allAllies","status":"shield","amount":100}]
- **Major & Frigo** (`ce-major-frigo`) — « Major Major !!! *quoi ?!* Il n'y a pas assez de place pour 3 là d'dans ! *Mais si, vous allez voir !* AaaAahh ! » : Pendant 3 tours, limite le nombre de cartes sur le terrain adverse à 3 MAXIMUM. → active [{"op":"limitBoard","max":3,"turns":3}]
- **Pierres du 5ème élément** (`ce-pierres-du-5eme-element`) — « Elle a dit « le vent » .. le vent souffle.. Le feu pour le feu l'eau pour l'eau la terre pour la terre allez allez ! » : Lorsque Lilou et les pierres sont réunis vous activez les forces du cosmos : détruisent la carte « Le Mal », créent un champ de force sur votre table qui booste vos cartes : +100 ATQ / +150 PV. → passive [{"op":"aura","who":"allies","atk":100,"hp":150,"if":{"allyOnBoard":"ce-lilou"}}]
- **Ruby-Rhod** (`ce-ruby-rhod`) — « KORBEN DALLAS !!! » : Vous êtes le grand gagnant du concours Gémini-Croquette de Floston Paradise. Choisissez 1 carte, elle gagne +40 PV / +20 ATQ. → onPlay [{"op":"modify","target":"chosen","hp":40,"atk":20}]
- **Terrain - Floston Paradise** (`ce-terrain-floston-paradise`) — « Bienvenue à FLOSTON PARADISE ! Le grand concours Gémini Croquettes vous attend » : « Terrain-Floston Paradise » confère à TOUTES vos cartes du monde de : 5ème ÉLÉMENT : charge. → onPlay [{"op":"status","target":"allAllies","filter":{"set":"5eme-element"},"status":"haste"}]
- **Vito Cornelius** (`ce-vito-cornelius`) — « *Le Père Vito Cornelius expert en astro-phénomène* » : À chaque tour vous pouvez dissiper les effets néfastes (poison, sommeil, silence, ..) d'une carte. → startOfTurn [{"op":"cleanse","target":"chosen"}]
- **Vito Cornelius** (`ce-vito-cornelius`) — « Les mariages c'est à l'étage en dessous mon fils, félicitations. » : Vous soignez 1 carte blessée de 70 PV à chaque tour. → startOfTurn [{"op":"heal","target":"chosen","amount":70}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Bouton replay » : Permet à 1 de vos cartes d'attaquer 2 fois. → active [{"op":"extraAttack","target":"chosenAlly","count":1,"turns":1}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Lance-roquettes » : Inflige -100 PV à 1 carte et -50 PV aux cartes adjacentes. → active [{"op":"damage","target":"chosen","amount":100,"adjacent":50}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Arbalète à flèches empoisonnées » : Inflige -30 PV/t à 1 carte (jusqu'à ce qu'elle meure) → active [{"op":"status","target":"chosen","status":"poison","amount":30}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Célèbre lance-filet » : Entrave 1 adversaire pendant 2 tours. (il ne peut faire d'action) → active [{"op":"status","target":"chosenEnemy","status":"stunned","turns":2}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Lance-flammes » : -70 PV à TOUS les adversaires. → active [{"op":"damage","target":"allEnemies","amount":70}]
- **ZF1 - équipement** (`ce-zf1-equipement`) — « Ice Cube Système » : Gèle la pioche adverse au prochain tour. → active [{"op":"lockDraw","turns":1}]
- **Zorg** (`ce-zorg`) — « Mes frais ont déjà triplés ! ... T_T » : Tant que vous êtes sur le terrain les cartes adverses coûteront le TRIPLE. → passive [{"op":"costMod","who":"enemies","multiplier":3}]
- **Zorg** (`ce-zorg`) — « VOUS SAVEZ COMPTER NAN ?! Regardez bien Aknot regardez.. *slap* 4 pierres, 0 pierres, 0 CONTAINERS » : Dans 2 tours vous piocherez 4 cartes. → onPlay [{"op":"schedule","in":2,"effects":[{"op":"draw","count":4}]}]

### Harold et Kumar chassent le burger

- **Bitcher** (`hk-bitcher`) — « Quand est-c'que vous allez .. M.M'montrer... Ces Ffoutus dossiers ?! » : Vous réorganisez les 5 prochaines cartes de la pioche adverse. → onPlay [{"op":"reorder","who":"opponentPile","look":5}]
- **C'est votre buisson ?!** (`hk-c-est-votre-buisson`) — « Ça m'semblait être un bon buisson pour pisser, pourquoi vous pissez d'sus vous ? » : -attaque chenille-. Vous prenez le contrôle des cartes adverses du MÊME type que celle-ci. → onPlay [{"op":"control","target":"allEnemies","filter":{"element":"same"}}]
- **C'est votre buisson ?!** (`hk-c-est-votre-buisson`) — « Ooh vous êtes le roi d'la forêt ? Espèce d'enculeur d'arbres ! Est-c'que c'est votre BUISSON SPÉCIAL ?! » : Choisissez une carte adverse du MÊME type avant de la renvoyer dans son deck (coûte -50 PV). → active [{"op":"returnToDeck","target":"chosenEnemy","filter":{"element":"same"}},{"op":"damage","target":"self","amount":50}]
- **Face de cul** (`hk-face-de-cul`) — « Règle de la carte » : Passif - POISON : vos attaquants subissent -10PV/t, méga pustule sordide. → onAttacked [{"op":"status","target":"attacker","status":"poison","amount":10}]
- **Face de cul** (`hk-face-de-cul`) — « Enchanté cuni, j'm'appelle Randy mais tout le monde m'appelle face de cul » : Chouette rencontre, vous piochez 1 carte. (usage unique) → onPlay [{"op":"draw","count":1}]
- **Face de cul** (`hk-face-de-cul`) — « Vous pouvez v'nir chez moi et baiser ma femme mais ne faites rien qui pourrait m'offenser » : +10 PV / +10 ATQ à TOUTES les cartes « casse-couilles ». → onPlay [{"op":"modify","target":"all","filter":{"role":"casse-couilles"},"atk":10,"hp":10}]
- **Goldstein & Rosenberg** (`hk-goldstein-rosenberg`) — « Très bien Mr.RosenbErg... Mr... GoldSTEIN ! » : L'interrogatoire a commencé, choisissez 1 carte adverse sur le terrain, elle voit ses PV / ATQ diminuer de 10/t. (jusqu'à 0) → onPlay [{"op":"schedule","times":99,"target":"chosenEnemy","effects":[{"op":"modify","target":"previous","atk":-10,"hp":-10}]}]
- **Goldstein & Rosenberg** (`hk-goldstein-rosenberg`) — « L'or de Juif de Kyle » : Goldstein & Rosenberg volent 5 pièces à votre adversaire lors de leur arrivée, vous pouvez les utiliser pendant ce tour. Votre adversaire sera privé de 5 pièces au prochain tour. → onPlay [{"op":"stealCoins","amount":5},{"op":"nextIncome","who":"opponent","lose":5}]
- **LA Extreme Squad** (`hk-la-extreme-squad`) — « WOUAWWW !! EXTREMEEE ! WEE !! » : Lancer de dés : 1-3 = les STATS de VOS cartes sont doublés / 4-6 = les STATS de votre ADVERSAIRE sont doublés. → onPlay [{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"scale","target":"allAllies","atkPct":100,"hpPct":100}]},{"min":4,"max":6,"effects":[{"op":"scale","target":"allEnemies","atkPct":100,"hpPct":100}]}]}]
- **LA Extreme Squad** (`hk-la-extreme-squad`) — « Sur une échelle de 1 à 10, 10 étant le plus Extreme, ça valait au moins 8 ! » : Vous jetez 2 dés : si vous obtenez moins de 10 vous piochez 1 carte/10 ou plus JACKPOT vous obtenez +10 PIÈCES au prochain tour. → onPlay [{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"dice","branches":[{"min":1,"max":6,"effects":[{"op":"draw","count":1}]}]}]},{"min":4,"max":4,"effects":[{"op":"dice","branches":[{"min":1,"max":5,"effects":[{"op":"draw","count":1}]},{"min":6,"max":6,"effects":[{"op":"nextIncome","add":10}]}]}]},{"min":5,"max":5,"effects":[{"op":"dice","branches":[{"min":1,"max":4,"effects":[{"op":"draw","count":1}]},{"min":5,"max":6,"effects":[{"op":"nextIncome","add":10}]}]}]},{"min":6,"max":6,"effects":[{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"draw","count":1}]},{"min":4,"max":6,"effects":[{"op":"nextIncome","add":10}]}]}]}]}]
- **Neil Patrick Harris** (`hk-neil-patrick-harris`) — « Avez-vous vu cette licorne ?! Sa corne étincelait » : Elle brillait tellement que Neil fait une faveur à 1 de vos cartes : +20 PV / +20 ATQ. → onPlay [{"op":"modify","target":"chosenAlly","hp":20,"atk":20}]
- **Petite chialeuse** (`hk-petite-chialeuse`) — « *Et que j't'y reprenne plus !* Oui promis j'le f'rais plus Agent Palombo « fessée ! » » : Pendant ce tour vous pouvez jouer gratuitement les cartes coûtant 3 PO ou moins. → active [{"op":"playFree","maxCost":3}]
- **Chef de la police chipster** (`hk-chef-de-la-police-chipster`) — « *J'peux avoir une chips ?* Scrunch .. NooN ! » : TOUTES les cartes adverses sont privées de SOINS pendant 3 tours. → active [{"op":"healRule","mode":"none","who":"enemies","turns":3}]

### Astérix

- **César** (`ax-cesar`) — « Avez-vous entendu parler d'Hercule ? * Hercule Minus le marchand d'enforts ? * NON ! noon.. Le DIEU Hercule » : César va vous donner une petite leçon de mythologie, choisissez 1 de vos cartes sur le terrain, elle incarne désormais HERCULE et gagne : +100 ATQ / +200 PV de manière permanente. → active [{"op":"modify","target":"chosenAlly","atk":100,"hp":200}]
- **Le cuisto** (`ax-le-cuisto`) — « *Il a tout mangé ?* TOUT TOUT !! Il ne me reste RIEN dans ma cuisine ! » : Vous êtes gourmand et cherchez de nouvelles saveurs, vous piochez jusqu'à ce que votre main soit pleine. (x10 cartes max) → onPlay [{"op":"draw","fill":true}]
- **La maison qui rend fou** (`ax-la-maison-qui-rend-fou`) — « Qui vous a permis d'entrer dans mon bureau ?! » : Le ministre de la maison qui rend fou attaque de sa balançoire. Il peut esquiver 1 attaque sur 2. → passive [{"op":"dodge","oneIn":2}]

### Blame!

- **BLON** (`bl-blon`) — « Règle de la carte » : Passif LATENCE : les cartes du monde de BLAME sont accompagnées des cartes de leur famille lors de leur arrivée sur le terrain. → onPlay [{"op":"token","ids":["bl-silicates"]}]
- **BLON** (`bl-blon`) — « BLON est le plus faible des lieutenants de Davine Lu Linvega, cependant c'est un colosse imposant et résistant qui inflige de lourds dégâts, il peut aussi se transformer » : LATENCE x2. → onPlay [{"op":"token","ids":["bl-silicates"]}]
- **SAUVEGARDES** (`bl-sauvegardes`) — « Règle de la carte » : Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver. → passive [{"op":"tokenOnly"}]
- **Silicates** (`bl-silicates`) — « Règle de la carte » : Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver. → passive [{"op":"tokenOnly"}]

### Case départ

- **Gaspard** (`cd-gaspard`) — « Mais mon père, si Dieu a fait l'homme à son image pourquoi ne pas vivre sur un pied d'égalité ? » : Vos cartes copient les PV et l'ATQ de la ou des secondes cartes les plus fortes de la table adverse. → onPlay [{"op":"copyStats","target":"allAllies","model":{"target":"strongestEnemy","rank":2}}]
- **Gaspard** (`cd-gaspard`) — « Mr.Jourdain m'a confié la réparation du pont, alors faites le sérieusement ! Allez, remets-toi au travail, Gédéon ! ... » : Force 1 carte adverse ayant 90 PV ou moins à passer sur votre terrain pendant 1 tour. → onPlay [{"op":"control","target":"chosenEnemy","filter":{"maxHp":90},"turns":1}]
- **Gédéon** (`cd-gedeon`) — « Ahahaha.. on a fait un gros trip..:) Mais tais-toi !! Tu vois pas que c'est des mecs de la BAC déguisés en clochard !! » : Les 2 cartes les plus faibles du terrain se battent. → onPlay [{"op":"fight","target":"weakest","count":2}]
- **Gédéon** (`cd-gedeon`) — « LIBERTEEEE !! ÉGALITEEEEEEE !! NIQUE TA MÈRE !! OOohh..... (bruit du fouet) » : TOUTES les cartes de type « rare » (bleu) gagnent : +30 PV / +30 ATQ. → onPlay [{"op":"modify","target":"all","filter":{"rarity":"rare"},"hp":30,"atk":30}]
- **Mr.Henry** (`cd-mr-henry`) — « Quand un blanc te parle tu n'lui réponds pas sans qu'il te donne l'autorisation, tu baisses les yeux.. Avec ta grosse bite *pardon?* qu'est-c'que j'viens d'te dire, baisse les yeux .. Qu'est-c'que tu regardes là ? C'est mon sexe que tu regardes comme ça .. *Mais vous m'avez dit de..* » : Toutes les cartes de la même énergie perdent -150 PV. → onPlay [{"op":"damage","target":"all","filter":{"element":"same","notIds":["cd-mr-henry"]},"amount":150}]
- **Mr Jourdain** (`cd-mr-jourdain`) — « Conduisez le mulâtre aux cuisines et mettez l'autre au champ qu'il travaille le plus vite possible, et trouvez-leur des tenues correctes pour remplacer leur accoutrement de sauvage » : Vos plantations vous rapportent beaucoup, benco vous passez à un plafond de 12 PO jusqu'à la FIN de la partie. → onPlay [{"op":"raiseCap","amount":2,"who":"me"}]

### Casper

- **Bill-Case** (`cp-bill-case`) — « *Est-c'que c'est un vrai ?* AFFIRMATIF » : Lorsque vous attaquez vous infligez -20 PV à TOUS les adversaires. → onAttack [{"op":"damageEnemies","amount":20}]
- **Bill-Case** (`cp-bill-case`) — « Négatoire ! Tas de lopettes libérales et pleurnicheuses ! Ma bombe a un défaut de mécanisme » : Bill veut tout faire péter, lorsqu'il meurt TOUTES les cartes seront détruites. → onDeath [{"op":"destroy","target":"allBoard"}]
- **Brok Squad** (`cp-brok-squad`) — « Eh, r'gardez les mecs ! C'est Chris Carson le déjanté. *Y paraît qu'il élève les araignées* « Oh ouais ? J'parie qu'il les mange ! » » : La squad en a après Bastien, s'il est sur le terrain il perd ses effets. → onPlay [{"op":"status","target":"all","filter":{"ids":["hf-bastien"]},"status":"silence"}]
- **Brok Squad** (`cp-brok-squad`) — « On va t'emmener à la demeure Applegate givré, ouais avec les araignées ! » : Choisissez 1 carte, elle ne peut plus faire d'action pendant 3 tours. → onPlay [{"op":"status","target":"chosen","status":"stunned","turns":3}]
- **Carrigan** (`cp-carrigan`) — « Est-ce que vous avez de la glace Häagen-Dazs ? Vous n'avez pas d'vaches dans votre coin ? Jours, possible Semaines, possible Mois, non Années, vous oubliez ! *Vous oubliez!* Dibs le chèque et le bouquet ! » : Huissier, notaire, comptable, Casper passe à la caisse. Il n'y a pas assez d'argent même .. TOUTES vos cartes sur le terrain coûtant moins que « Carrigan » retournent dans votre main. → onPlay [{"op":"returnToHand","target":"allAllies","filter":{"maxCost":6}}]
- **Casper-1995 r.i.p** (`cp-casper-1995-r-i-p`) — « Et ça je connais ça. Teuf teuf » : Vous regardez la main de votre adversaire. → onPlay [{"op":"lookAtHand"}]
- **Chris Carson** (`cp-chris-carson`) — « CASPER ! Pourquoi t'as fait ça ?! Naan! Il faut manger le petit déjeuner » : Chris est vnr et veut casser des gueules ! À chaque attaque, Chris gagne : +30 ATQ. → onAttack [{"op":"modify","target":"self","atk":30}]
- **Chris Carson** (`cp-chris-carson`) — « Les banshees ! Elles font plein d'bruits et personne ne peut les entendre, elles sont seules vous savez ... Il lui avait craché de la bile ! » : Tous les 2 tours, Chris peut se réfugier dans la demeure Applegate et devient invulnérable pendant 1 tour. → passive [{"op":"cycleInsensible","every":2}]
- **Dibs** (`cp-dibs`) — « Boucanier et PUtain d'or, Whipstaff détient un trésor *Un trésor ? DIBS ! Espèce d'idiot, retirez-Le ! Mais retirez-Le !* » : Votre adversaire vous donne sa carte la plus forte de sa main. → active [{"op":"stealFromHand","order":"strongest"}]
- **Dr.James-Harvey** (`cp-dr-james-harvey`) — « Je vais te tuer.. toi, ta maman et toutes ses copines de bridge ! » : Tant que vous êtes sur le terrain, TOUTES vos cartes infligent le DOUBLE de leurs dégâts contre les cartes de type « rare ». (cadre bleu) → passive [{"op":"attackBonusVs","who":"allies","filter":{"rarity":"rare"},"multiplier":2}]
- **La classe de Kate** (`cp-la-classe-de-kate`) — « Et où habitez-vous ? * Dans l'espace * » : Toute l'école est invitée à passer une soirée au manoir Whipstaff à côté du cimetière. Vous piochez une carte dans votre cimetière. → active [{"op":"lookAndPick","from":"graveyard","pick":1}]
- **La demeure Applegate** (`cp-la-demeure-applegate`) — « Patrimoine de la ville de Dipstown, avant c'était l'ancienne mairie » : Tant que la demeure Applegate est sur le terrain le passif de TOUS les fantômes devient permanent ; de plus si « Chris Carson » est sur le terrain il peut se réfugier dans la demeure à chaque tour. → onPlay [{"op":"status","target":"allAllies","status":"untouchable","filter":{"ids":["cp-chris-carson"]},"while":"onBoard"}]
- **Le Lazar** (`cp-le-lazar`) — « Le lazar ! Invention folle du père de Casper » : Le Lazar vous permet de ressusciter la DERNIÈRE carte de votre cimetière tous les 3 tours. (ne fonctionne pas avec les sorts) → attack [{"op":"cooldown","every":3},{"op":"revive","count":1,"from":"graveyard","to":"board","order":"last"}]
- **Le proviseur** (`cp-le-proviseur`) — « Ça sera noté sur ton BullEtiN ScolairE » : Le proviseur vous a attrapé, vous échangez votre main avec celle de votre adversaire CEPENDANT vous devez lui en laisser 2. → active [{"op":"pickCards","who":"opponent","count":2,"exactly":true},{"op":"swapHands","keep":"previous"}]
- **Les cleons de Casper** (`cp-les-cleons-de-casper`) — « Eh ! Ce sol était tellement sale qu'on aurait pu manger dessus ! * mais on a d'la compagnie :')* Et bien il n'est de bonne compagnie qui ne se quitte ! » : Renvoie 1 carte blessée dans la main de son propriétaire. → onPlay [{"op":"returnToHand","target":"chosen","filter":{"wounded":true}}]
- **Les cleons de Casper** (`cp-les-cleons-de-casper`) — « La ferme tas d'bidoche !! » : Réduit 1 carte au silence définitivement. → onPlay [{"op":"status","target":"chosen","status":"silence"}]
- **Carrigan (transformée)** (`cp-carrigan-transformee`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Carrigan » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["cp-carrigan"]}]
- **Carrigan (transformée)** (`cp-carrigan-transformee`) — « Règle de la carte » : Fantôme : vous hantez le terrain et restez 5 tours de plus après votre mort avec la moitié de vos STATS. → passive [{"op":"surviveDeath","times":1,"statsPct":-50,"turns":5}]
- **Carrigan (transformée)** (`cp-carrigan-transformee`) — « Tu veux dire mon trésor ! » : Oblige votre adversaire à payer 1 pièce par attaque. → passive [{"op":"attackTax","amount":1}]
- **Carrigan (transformée)** (`cp-carrigan-transformee`) — « Je n'ai pas d'oeuvre inachevée » : Tant que le fantôme de Carrigan est sur le terrain, TOUTES les cartes COMMUNES et RARES fuient dans les mains de leur propriétaire. → onPlay [{"op":"returnToHand","target":"all","filter":{"rarity":["common","rare"]}}]
- **Carrigan (transformée)** (`cp-carrigan-transformee`) — « Je suis absolument parfaite ! » : Vous pouvez attaquer pendant le tour adverse. → reaction [{"op":"counterAttack"}]
- **Crapule** (`cp-crapule`) — « Quoi ?! Tu as dit qu'il en manquait 1 ?! DÉGAGE ! » : Lorsque vous jouez « Crapule » vous pouvez jouer 1 carte gratuitement. → onPlay [{"op":"playFree"}]
- **Crapule** (`cp-crapule`) — « C'est moi qui commande ICI et PERSONNE n'échappe à l'entraînement ! » : Vous choisissez 1 carte au hasard dans la main de votre adversaire. → onPlay [{"op":"stealFromHand","count":1}]

### Chérie, j'ai rétréci les gosses

- **Donald & Gloria** (`cg-donald-gloria`) — « Y'a tellement d'poissons dans l'lac ! Étiquetiquetiquetiqueti et le poi-sson Vapeur ? .. Le grand Ross Thomson n'est plus c'qu'il était » : Si « Rossel » est sur le terrain il dégage fissa ! → onPlay [{"op":"destroyWhere","ids":["cg-rossel"]}]
- **Ferme là** (`cg-ferme-la`) — « Oh toi, ça va hein, retourne sur ta planète et ferme-la ! » : Réduit une carte adverse au SILENCE. (annule ses effets) → active [{"op":"status","target":"chosenEnemy","status":"silence"}]
- **Kwark** (`cg-kwark`) — « OUAF OUAF !! *couché Kwark !* » : Lorsque « Kwark » arrive sur le terrain TOUTES les cartes adverses sont étourdies pendant 1 tour. → onPlay [{"op":"status","target":"allEnemies","status":"stunned","turns":1}]
- **La tondeuse** (`cg-la-tondeuse`) — « *Un tremblement d'teeeeeerre !* NON pire que ça ! ... C'EST LA TONDEUSE ! » : Détruit TOUTES les cartes sur le terrain. → active [{"op":"destroy","target":"allBoard"}]
- **Le lazer - équipement** (`cg-le-lazer-equipement`) — « C'est le Lazer ! Emmy .. Nick ! .. » : Équipez cette carte sur une de votre choix, à chaque attaque vous infligez -20 PV/ATQ supplémentaires au 1er tour, 2ème tour = x2, etc.. jusqu'à un MAXIMUM de -320 PV/ATQ. (5 tours) (Vous ne pouvez viser une autre cible jusqu'à ce qu'elle meure ; le Lazer est détruit si son porteur meurt) → onPlay [{"op":"equip","target":"chosenAlly","exactly":true,"abilities":[0]}]
- **Le cookie** (`cg-le-cookie`) — « Nick c'est un de tes cookies ! » : Rend +80 PV à TOUTES vos cartes. (blessées ou non) → active [{"op":"modify","target":"allAllies","hp":80}]
- **Les banstein** (`cg-les-banstein`) — « Monsieur Zalinski, nous sommes les Banstein *ne marchez pas sur la pelouse ! Enlevez-vous de là !* » : Vous pouvez négocier un échange de 1 carte avec votre adversaire. S'il refuse, lancer de dés : 1/3 = lancer nul - 3/6 = vous choisissez 1 carte au hasard dans la main adverse. → onPlay [{"op":"chooseOne","who":"opponent","labels":["Accepter d’échanger une carte","Refuser (un dé décide)"],"options":[[{"op":"pickCards","count":1,"exactly":true},{"op":"give","target":"previous"},{"op":"pickCards","who":"opponent","count":1,"exactly":true,"except":"previous"},{"op":"take","target":"previous"}],[{"op":"dice","branches":[{"min":4,"max":6,"effects":[{"op":"stealFromHand"}]}]}]]}]
- **Nicky extrême abeille** (`cg-nicky-extreme-abeille`) — « J'regrette mais non, d'abord le pognon après la balle » : Au prochain tour, votre adversaire vous donne la somme des pièces de la 1ère carte qu'il jouera. → onPlay [{"op":"watch","on":"onEnemyPlayed","times":1,"turns":1,"effects":[{"op":"coinBonus","amount":{"eventCost":1},"keep":true}]}]
- **Nicky extrême abeille** (`cg-nicky-extreme-abeille`) — « J'ai revu tout le film de ma vie, c'était un tout p'tit film.. :) » : Elles ont beau être faibles, les misérables cartes communes peuvent être efficaces en nombre, pour chacune d'entre elles sur TOUT le terrain : +10 ATQ/PV. → onPlay [{"op":"modify","target":"self","atk":{"n":10,"per":{"who":"all","filter":{"role":"commune"}}},"hp":{"n":10,"per":{"who":"all","filter":{"role":"commune"}}}}]
- **Ross Thomson** (`cg-ross-thomson`) — « Alors.. tu aimes danser ? :) *Tu m'as vu hein ?!* Nan Nan j't'espionnais pas tu sais ! .. » : Vous regardez la prochaine carte que pioche votre adversaire. → onPlay [{"op":"lookAndPick","who":"opponentPile","look":1,"pick":0}]
- **Rossel** (`cg-rossel`) — « Ce type est tombé sur la tête c'est pas possible .. » : Vous êtes troublé par votre adversaire, « Rossel » gagne +20 ATQ / +20 PV au prochain tour. → onPlay [{"op":"schedule","in":1,"while":"onBoard","effects":[{"op":"modify","target":"self","atk":20,"hp":20}]}]
- **Rossel** (`cg-rossel`) — « Zalinski mettez les pouces on est SAMEDI ! Aïe » : Renvoie 1 carte blessée dans la main de son propriétaire. → onPlay [{"op":"returnToHand","target":"chosen","filter":{"wounded":true}}]
- **Zalinski** (`cg-zalinski`) — « Où est mon divan ? Mon divan de cogitation a disparu » : Zalinski cherche son divan, vous piochez 3 cartes. → onPlay [{"op":"draw","count":3}]
- **Zalinski** (`cg-zalinski`) — « C'est le Lazer... » : Si la carte « Le Lazer » se trouve dans un cimetière ou sur le terrain adverse, il passe dans votre main. → onPlay [{"op":"fetch","ids":["cg-le-lazer-equipement"],"zones":["anyGraveyard","enemyBoard"]}]
- **Zalinski** (`cg-zalinski`) — « « Mr.Zalinski vous n'êtes pas Einstein » » : Vous venez de vous faire rabaisser, vous boostez TOUTES les cartes du monde de « Chérie, j'ai rétréci les gosses » : STATS x2. → onPlay [{"op":"scale","target":"all","filter":{"set":"cheri-j-ai-retreci-les-gosses"},"atkPct":100,"hpPct":100}]

### Denis la Malice

- **Denis la malice a.k.a yung tornado** (`dm-denis-la-malice`) — « Bonjour.. J'm'appelle Monsieur :') .. Denis ! .. Ouvrez la bouche et dites Aaaaah .. Oh Oh ... » : Vous paralysez la table adverse lors de votre arrivée. → onPlay [{"op":"status","target":"allEnemies","status":"stunned","turns":1}]
- **Le cambrioleur** (`dm-le-cambrioleur`) — « Qu'est-c'que tu manges là mon pote .. Mmh ? *Une pomme* » : Choisissez 1 carte dans la main de votre adversaire (sans regarder sa main). → active [{"op":"stealFromHand","count":1}]
- **Le cambrioleur** (`dm-le-cambrioleur`) — « *Dépêchez-vous de manger les bons haricots, Allez, Allez, Allez* GniiIIieeuuUuh ! » : Vous forcez 1 carte adverse à manger vos haricots périmés et trop chauds, elle pète partout et gaze le terrain : -30 PV à TOUS. → active [{"op":"damage","target":"all","amount":30}]
- **Mickey** (`dm-mickey`) — « Se lam.. Se l.. se lamen.. Se lam.. Se lamentai.. Se lamentais, Se lamentais Huffy ! » : Attaque bégayante : vous infligez la moitié de vos dégâts PENDANT le tour de votre adversaire à la dernière carte que vous venez d'attaquer. → afterAttack [{"op":"schedule","who":"opponent","in":1,"while":"onBoard","target":"defender","effects":[{"op":"damage","target":"previous","amount":{"pct":50,"stat":"atk","of":"self"}}]}]

### Edge of Tomorrow

- **Bleu bite** (`et-bleu-bite`) — « LÈVE TON CUL BLEU BITE !!! BOUGE AVANT QUE J'T'ÉCLATE LA GUEULE AVEC MES RANGERS BLEU BITE !!! J'ESSAIE D'ÊTRE GENTIL AVEC TOI ALORS BOUGE BLEU BITE !!! » : Ça y est, l'instructeur est là, fini l'entraînement, les cartes de type « commune » DOUBLENT leurs STATS. → onPlay [{"op":"scale","target":"all","filter":{"role":"commune"},"atkPct":100,"hpPct":100}]
- **Escouade-J** (`et-escouade-j`) — « Ce sont des soldats de votre envergure qui mèneront la charge demain, le haut du panier ! La crème de la crème :) .. la RAIE DE MON CUL ! » : L'escouade J ne subit que la moitié des dégâts LORSQU'ELLE attaque. → passive [{"op":"damageTaken","who":"self","when":"attacking","multiplier":0.5}]
- **Escouade-J** (`et-escouade-j`) — « Eh mon pote ! J'crois qu'y a un truc bizarre avec ton armure, ouais, y'a un cadavre dedans Ahahaha :) » : Baisse de 60 l'ATQ d'une carte adverse ayant 100 d'ATQ ou plus. → onPlay [{"op":"modify","target":"chosenEnemy","filter":{"minAtk":100},"atk":-60}]
- **Sergent Maitre Pharel** (`et-sergent-maitre-pharel`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Sergent Maitre Pharel** (`et-sergent-maitre-pharel`) — « Sergent maître Pharel.. *Vous êtes américain* Nan ! Je viens du Kentucky, mais il y a de l'espoir pour vous, le creuset torride, là où seuls les vrais hommes sont forgés tous logés à la même enseigne *Pourquoi ça s'appelle Silent Hill ?* Rien à cirer ! jamais d'mander ! Soldat, est-c'que vous venez de me couper la parole ? » : La prochaine carte que votre adversaire jouera retournera dans sa main sans récupérer ses PO. → onEnemyPlayed [{"op":"trap"},{"op":"counterPlay","to":"hand"}]

### Die Hard

- **Argyle** (`dh-argyle`) — « *Argyle ?* Vous êtes là ? Allo ? Bon vous avez mon numéro alors rappelez-moi » : Choisissez 1 carte, elle sort du terrain. → active [{"op":"destroy","target":"chosenCard"}]
- **Argyle** (`dh-argyle`) — « Y faut m'excuser, j'ai donné congé à la cuisinière et j'savais pas que vous monteriez d'vant. À moins qu'il soit marié ? *Il est marié* D'ACCORD » : Argyle vous a trouvé quelques mignonnes oursonnes : +30 PV à TOUTES vos cartes / +50 PV au monde de « Die Hard ». → active [{"op":"modify","target":"allAllies","hp":30},{"op":"modify","target":"allAllies","filter":{"set":"die-hard"},"hp":20}]
- **Cassez vous bande de ripoux** (`dh-cassez-vous-bande-de-ripoux`) — « C'est bon lâche-moi Putain d'ta Race ! *Sois poli tu veux* Eh y sont tous occupés ailleurs les keufs comment tu veux qu'y m'chopent ? Et pour braquer une banque aujourd'hui ce s'rait cool ! » : Le môme est vnr, vous pouvez choisir 1 carte ; elle perd ses effets et se retrouve à 60 PV mais conserve son ATQ. SI celle-ci meurt pendant le tour, vous pouvez piocher 2 cartes au prochain tour. → active [{"op":"status","target":"chosen","status":"silence"},{"op":"setStats","target":"previous","hp":60},{"op":"watch","on":"onEnemyDeath","target":"previous","who":"opponent","turns":1,"times":1,"effects":[{"op":"schedule","in":1,"effects":[{"op":"draw","count":2}]}]},{"op":"watch","on":"onAllyDeath","target":"previous","who":"opponent","turns":1,"times":1,"effects":[{"op":"schedule","in":1,"effects":[{"op":"draw","count":2}]}]}]
- **Charlie** (`dh-charlie`) — « Sans audace, pas de gloire .. Allez ma belle, entrons dans la danse » : Si « Charlie » n'est pas tué avant 3 tours, il gagne +40 ATQ. → onPlay [{"op":"schedule","in":3,"while":"onBoard","effects":[{"op":"modify","target":"self","atk":40}]}]
- **Charlie** (`dh-charlie`) — « C'est d'la super came, Attention ! BOOM *Charlie t'étais obligé d'le balancer comme ça ?* » : Si « Charlie » n'est pas tué avant 6 tours, il fera sauter la bombe sur le terrain, détruisant TOUTES les cartes présentes. → onPlay [{"op":"schedule","in":6,"while":"onBoard","effects":[{"op":"destroy","target":"allBoard"}]}]
- **Connie** (`dh-connie`) — « Très flattée ! *Donne-moi une aspirine.. Donne-m'en encore une..* » : Connie DOUBLE les stats du « Lieutenant-Mc-Clane », « Walter-Cobb », « Lambert », « Charlie » ; de plus elle peut rendre 80 PV à 1 carte lors de son arrivée et enlever les effets néfastes (poison, sommeil, ..) d'une carte 1 seule fois. → onPlay [{"op":"scale","target":"all","filter":{"ids":["dh-lieutenant-mc-clane","dh-inspecteur-walter-cobb","dh-lambert","dh-charlie"]},"atkPct":100,"hpPct":100},{"op":"heal","target":"chosen","amount":80},{"op":"cleanse","target":"chosen"}]
- **Harlem-Squad** (`dh-harlem-squad`) — « *J'ai une migraine j..* Putain mais tu vas la fermer ! T'es en train d'faire une connerie monumentale « Vas-y bousi le ! » Eh les meeecs ! » : Lorsque le mob attaque, ils rackettent la cible : -10 PV / -20 ATQ en + de leurs dégâts. → onAttack [{"op":"modify","target":"defender","hp":-10,"atk":-20}]
- **Harry-Ellis** (`dh-harry-ellis`) — « Allez fais-lui voir ! C'est une Rolex.. Salut mon vieux * Ellis ? * » : Ellis est une petite fouine qui est prête à tout pour arriver à ses fins et sauver sa peau. Il n'hésitera pas à laisser une de vos cartes sur le terrain mourir à sa place s'il doit subir des dégâts fatals. → passive [{"op":"surviveDeath","sacrifice":true,"times":99,"hp":10}]
- **Inspecteur Walter-Cobb** (`dh-inspecteur-walter-cobb`) — « Il ne parlait pas en notre nom à tous, McClane est une mouche à merde » : Walter tacle « John-McClane », s'il est sur le terrain Walter lui vole la moitié de ses PV. → onPlay [{"op":"drain","target":"all","filter":{"ids":["dh-lieutenant-mc-clane"]},"hpPct":50}]
- **Inspecteur Walter-Cobb** (`dh-inspecteur-walter-cobb`) — « Nan mais ça va pas v'z'êtes malade ?!! » : Walter pète un câble contre Charlie, si celui-ci est sur le terrain il lui vole ses effets. → onPlay [{"op":"copyEffects","target":"all","filter":{"ids":["dh-charlie"]}},{"op":"loseEffects","target":"previous"}]
- **Inspecteur Walter-Cobb** (`dh-inspecteur-walter-cobb`) — « Vous pouvez dire à cette bande d'orangs-outans d'la mettre en veilleuse ?! *Un peu d'silence derrière* » : Vous réduisez 1 carte au silence. → onPlay [{"op":"status","target":"chosen","status":"silence"}]
- **Jerry le camioneur** (`dh-jerry-le-camioneur`) — « On en est à 10km de long sous roche, 10x plus que le mont Kentky ! Et tu sais pas c'est quoi le plus important ? *Nan Jerry* Les valves ! Les vaalves ! » : Jerry vous montre le chemin, vous piochez 3 cartes. (même si vous êtes à 10 cartes) → active [{"op":"draw","count":3,"overLimit":true}]
- **Jerry le camioneur** (`dh-jerry-le-camioneur`) — « Nan dans l'aqueduc pour amener l'eau l'Aqueduc ! *l'Aqueduc ?* » : Jerry booste « Lieutenant-McClane » & « Le samaritain » : +80 ATQ / +100 PV. → active [{"op":"modify","target":"allAllies","filter":{"ids":["dh-lieutenant-mc-clane","dh-le-samaritain"]},"atk":80,"hp":100}]
- **John au Nakatomi** (`dh-john-au-nakatomi`) — « Maintenant je sais, c'qu'éprouve un lapin dans son terrier » : Votre adversaire est à l'étroit, ses cartes perdent la MOITIÉ de leur ATQ. → active [{"op":"scale","target":"allEnemies","atkPct":-50}]
- **J'suis dans votre camp** (`dh-j-suis-dans-votre-camp`) — « J'suis dans votre camp... BANDE DE CONS !!! » : OBLIGE TOUTES les cartes adverses à s'attaquer aux POINTS DE VIE de votre adversaire directement ! → active [{"op":"hitOwnPlayer","target":"allEnemies"}]
- **Karl** (`dh-karl`) — « C'est Einrich il est mort ! *Dites à Karl que son frère a été tué* » : Si « Le frère de Karl » se trouve dans un des cimetières, « Karl » DOUBLE son ATQ. → passive [{"op":"aura","who":"self","atkPct":100,"if":{"inGraveyard":["dh-le-frere-de-karl"]}}]
- **Karl** (`dh-karl`) — « J'AURAI SA PEAU ! *Tu l'auras ! Mais d'abord récupérons les détonateurs !* » : Karl rentre dans une colère noire... BERSERK (1/3 tours vous infligez le DOUBLE de vos dégâts). → passive [{"op":"aura","who":"self","atkPct":100,"every":3},{"op":"aura","who":"self","atkPct":100,"every":3,"if":{"inGraveyard":["dh-le-frere-de-karl"]}}]
- **Karl** (`dh-karl`) — « *Karl köm so faürt* Wiste scheisen *Quoi ?!* T'as entendu c'que j't'ai dit, les VITRES ! » : Si McClane est sur le terrain il perd -50 PV/tour jusqu'à ce qu'il meure. → onPlay [{"op":"status","target":"all","filter":{"ids":["dh-lieutenant-mc-clane"]},"status":"poison","amount":50}]
- **La cabine téléphonique** (`dh-la-cabine-telephonique`) — « Tu essaies de me dire qu'une grosse femme était au téléphone et qu'il t'a fallu 5 min pour la faire RACCROCHER Maintenant écoute-moi .. une grosse quantité d'explosif est placée sous la poubelle sur laquelle est assis le samaritain, si vous tentez de fuir elle explosera » : « Y a énormément de gens ici on a pas l'intention de fuir ». Dans 2 tours TOUTES les cartes adverses subiront -200 PV. → active [{"op":"schedule","in":2,"effects":[{"op":"damage","target":"allEnemies","amount":200}]}]
- **Lambert** (`dh-lambert`) — « *Lambert ! Vous savez où c'qu'on peut trouver McClane ?* En tout cas sûrement pas dans un monastère. *Trouvez où il se terre et ramenez-le-moi !* » : Lambert va chercher McClane, si celui-ci est sur le terrain il lui enlève sa gueule de bois. Ce qui lui donne +50 PV. → onPlay [{"op":"modify","target":"all","filter":{"ids":["dh-lieutenant-mc-clane"]},"hp":50}]
- **Le frère de Karl** (`dh-le-frere-de-karl`) — « Links.. Recht.. Dann Links ! On vient d'renvoyer les pompiers, pas d'chance » : Vous pouvez trafiquer les informations des cartes adverses. Vous enlevez -80 PV OU ATQ à celle de votre choix. → onPlay [{"op":"chooseOne","options":[[{"op":"damage","target":"chosenEnemy","amount":80}],[{"op":"modify","target":"chosenEnemy","atk":-80}]]}]
- **Le samaritain** (`dh-le-samaritain`) — « S'il est si bien huilé ton plan tu sais où tu peux t'le carrer » : Zeus provoque « Simon », s'il est sur le terrain il perd 1 de ses effets + la moitié de ses PV/ATQ. → onPlay [{"op":"loseEffects","target":"all","filter":{"ids":["dh-simon-peter-gruber"]},"choose":true},{"op":"scale","target":"all","filter":{"ids":["dh-simon-peter-gruber"]},"atkPct":-50,"hpPct":-50}]
- **Le samaritain** (`dh-le-samaritain`) — « *Zeus ?* ZEUS ! le père d'Apollon, qui a dit que la foudre s'abatte sur toi si tu m'cherches des poux dans la tête ! » : Vous vous déchaînez et pouvez attaquer 2 cibles en même temps tous les 2 tours. → passive [{"op":"multiAttack","count":2,"every":2}]
- **Les neveux de Zeus** (`dh-les-neveux-de-zeus`) — « *Respectez ! Quelles sont les pires racailles ?* Les racailles qui vendent de la drogue « et ceux qui ont des flingues » Surtout pas les blancs » : Se méfiant de tout le monde, les enfants propagent des rumeurs et octroient : +20 ATQ à TOUTES vos cartes. → active [{"op":"modify","target":"allAllies","atk":20}]
- **Les neveux de Zeus** (`dh-les-neveux-de-zeus`) — « Bon on fait un strip-poker, les 3 et les 9 sont libres » : Choisissez 1 carte adverse, elle ne peut plus faire d'action pendant 2 tours. → active [{"op":"status","target":"chosenEnemy","status":"stunned","turns":2}]
- **Lieutenant Mc-Clane** (`dh-lieutenant-mc-clane`) — « Attention Attention Nils est mort, je répète Nils est mort enfoiré ! » : Vous SUPPRIMEZ 1 carte lors de votre arrivée. (hors carte LÉGENDAIRE) → onPlay [{"op":"destroy","target":"chosenCard","filter":{"notRarity":"legendary"}}]
- **Lieutenant Mc-Clane** (`dh-lieutenant-mc-clane`) — « YiiPiiKaYyAaYy !! » : McClane pousse un cri de guerre : +50 ATQ / +70 PV à TOUTES vos cartes. → onPlay [{"op":"modify","target":"allAllies","atk":50,"hp":70}]
- **Mr.Takagi va partir** (`dh-mr-takagi-va-partir`) — « Je vais compter jusqu'à 3 et pas jusqu'à 4, donnez-moi le CODE ! *Mais je n'l'ai pas, je vous l'ai dit ! Il faudra que vous alliez à Tokyo pour le savoir moi je n'sais rien vous allez devoir me tuer* D'accord » : Choisissez 1 carte adverse, si elle meurt pendant ce tour elle emportera avec elle 1 autre carte de votre choix sur le terrain. → active [{"op":"watch","on":"onEnemyDeath","target":"chosenEnemy","who":"opponent","turns":1,"times":1,"effects":[{"op":"destroy","target":"chosenCard"}]}]
- **Nakatomi Plazza** (`dh-nakatomi-plazza`) — « Règle de la carte » : Cette carte peut se jouer face cachée. → passive [{"op":"faceDown"}]
- **Nakatomi Plazza** (`dh-nakatomi-plazza`) — « BIENVENUE À LA FÊTE CAMARADE ! » : Lorsqu'une carte ALLIÉE rentre sur le terrain : +100 PV / +50 ATQ. Lorsqu'une carte adverse rentre sur le terrain : -100 PV / -50 ATQ. → onAllyPlayed [{"op":"trap","keep":true,"when":"any"},{"op":"modify","target":"event","atk":50,"hp":100}]
- **Sergent Al Powell** (`dh-sergent-al-powell`) — « *Vous allez vous coller une indigestion avec ça* Nan c'est pour ma femme *Haa* Elle est enceinte * Haaan* Vous m'emballez ça :) » : Powell a faim, il gagne +30 PV/tour. → startOfTurn [{"op":"modify","target":"self","hp":30}]
- **Sergent Al Powell** (`dh-sergent-al-powell`) — « Envoyez du renfort au Nakatomi-Plaza, y m'le faut tout d'suite pas demain ! » : Vous faites entrer la 1ère carte jouable de la pioche directement sur votre terrain ; de plus il booste « John-McClane » +50 ATQ / +50 PV. → onPlay [{"op":"playTop"},{"op":"modify","target":"allAllies","filter":{"ids":["dh-lieutenant-mc-clane"]},"atk":50,"hp":50}]
- **Simon-Peter-Gruber** (`dh-simon-peter-gruber`) — « Le jaune.. Le blanc.. Et la coquille » : Simon calcule plusieurs coups à l'avance. Tous les 2 tours : Esquiver 1 attaque ou Attaquer 2 fois. → startOfTurn [{"op":"every","turns":2},{"op":"chooseOne","labels":["Esquiver la prochaine attaque","Attaquer 2 fois ce tour"],"options":[[{"op":"status","target":"self","status":"dodge","times":1}],[{"op":"extraAttack","target":"self"}]]}]
- **Simon-Peter-Gruber** (`dh-simon-peter-gruber`) — « Chaque femme ayant 5 chatons 5 sacs chatons chatons dans chaque sac, combien se rendent à Notre-Dame ? » : Simon pose une énigme à une carte adverse BLESSÉE et vous permet de piocher 1 carte supplémentaire/tour jusqu'à ce que cette carte meure. → onPlay [{"op":"schedule","target":"chosenEnemy","filter":{"wounded":true},"times":99,"effects":[{"op":"draw","count":1}]}]
- **Targo** (`dh-targo`) — « *Stop ! Targo ! Viens ! Viens voir ! On fait sauter le barrage !* Quoi ? *ON LE NOIE !!!* » : Targo est une machine à tuer, il peut attaquer 2x et se voit octroyer +30 ATQ après avoir subi des dégâts. → passive [{"op":"multiAttack","count":2}]
- **Théo** (`dh-theo`) — « Qui passe à AC, AC à Magic qui repasse à AC tu m'suis là ? Et BOUM 2 points » : Choisissez 1 carte adverse, elle est étourdie pendant 2 tours. → onPlay [{"op":"status","target":"chosenEnemy","status":"stunned","turns":2}]
- **Théo** (`dh-theo`) — « Ce n'est pas pour mon charme personnel que vous m'avez emmené » : Théo est un hacker, TOUS les 2 tours il peut choisir d'inverser l'ATQ/PV d'une carte de son choix. → attack [{"op":"cooldown","every":2},{"op":"swapStats","target":"chosen"}]
- **Soldats bilingues** (`dh-soldats-bilingues`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Soldats bilingues** (`dh-soldats-bilingues`) — « Ce sont des soldats bilingues hyper entraînés *ouais ouais j'ai vu l'film* C'est un mercenaire freelance, il marche au contrat, le deuxième est un obscur colonel qui a servi dans l'Allemagne de l'Est, Peter Krieg. Est-ce que le nom de Gruber vous dit quelque chose ? » : Courbe-Sort. → onEnemyPlayed [{"op":"trap"},{"op":"hijack"}]

### H

- **Aimé Césair.v1** (`hh-aime-cesair-v1`) — « Tu es en mon pouvoir.. Wow !! J'ai le Fluiiiide ... Han ! » : Vous hypnotisez la carte de votre choix pendant 1 tour. (usage unique) → active [{"op":"oncePerGame"},{"op":"control","target":"chosenEnemy","turns":1}]
- **Aimé Césair.v1** (`hh-aime-cesair-v1`) — « Read my slips, i'm gonna living room your boys in the hood » : Aimé est sur le point de larguer toutes les femmes du terrain adverse : -80 PV. → onPlay [{"op":"damage","target":"allEnemies","filter":{"tag":"feminin"},"amount":80}]
- **Jamel.1** (`hh-jamel-1`) — « Y'a écrit quoi là ? *Salle d'attente* ET BAH VOILÀ ! Y'A PAS ÉCRIT SALLE OÙ TU GUEULES TA RACE ! » : Empêche pendant 2 tours une carte adverse ayant 90 PV ou moins de faire des actions. → onPlay [{"op":"status","target":"chosenEnemy","filter":{"maxHp":90},"status":"stunned","turns":2}]
- **Jamel.1** (`hh-jamel-1`) — « Alors dégage maintenant monsieur l'malade ! » : Expulse 1 carte adverse ayant 40 PV ou moins. → onPlay [{"op":"destroy","target":"chosenEnemy","filter":{"maxHp":40}}]
- **L'agent Strauss** (`hh-l-agent-strauss`) — « On m'demande souvent combien font 6x7, FACILE avec mon Agent Strauss ! 42 ! » : Déjà, si le porteur est de famille « casse-couilles » il voit ses stats TRIPLÉS. → onPlay [{"op":"equip","target":"chosenAlly","exactly":true},{"op":"scale","target":"bearer","filter":{"role":"casse-couilles"},"atkPct":200,"hpPct":200}]
- **L'agent Strauss** (`hh-l-agent-strauss`) — « L'Agent Strauss, Huh ! Pour les grands... et les petits ! » : Vous pouvez inverser les PV/ATQ du porteur OU lui donner : +50 ATQ / +90 PV. → onPlay [{"op":"chooseOne","labels":["Inverser ses PV et son ATQ","+50 ATQ / +90 PV"],"options":[[{"op":"swapStats","target":"bearer"}],[{"op":"modify","target":"bearer","atk":50,"hp":90}]]}]
- **Le répondeur de JF** (`hh-le-repondeur-de-jf`) — « Bonzour.. Vous zêtes bien cé Zean-François.. Je suis abesent pou le moment cependant vous pouvez me zoindre au 06 44 44 42 .. » : Vous infligez -70 PV à 1 carte de votre choix OU aux PV JOUEUR. → active [{"op":"chooseOne","labels":["−70 PV à une carte","−70 PV au joueur adverse"],"options":[[{"op":"damage","target":"chosen","amount":70}],[{"op":"damagePlayer","amount":70}]]}]
- **Professeur Strauss.1** (`hh-professeur-strauss-1`) — « 2 hommes dans le plus simple appareil .. Alors comme ça Sabri vous êtes de la jaquette ? =) » : TOUTES les cartes adverses de type « commune » passent sur votre table. → onPlay [{"op":"control","target":"allEnemies","filter":{"role":"commune"}}]
- **Professeur Strauss.3** (`hh-professeur-strauss-3`) — « Tu m'connais pas ! J'suis caillra moi j'vais t'foncer ! T'es qui toi ?! Attention j'vais t'niquer hein ! Je suis inattaquable ! Il a acheté le Napoléon sur la neige Bel éphèbe aux yeux de braises » : Vous piochez 1 carte. → onPlay [{"op":"draw","count":1}]
- **Sabri** (`hh-sabri`) — « GneuH ! Mon seigneur.. » : Déstabilise 1 carte adverse par un faible postillon, elle perd -50 PV. → onPlay [{"op":"damage","target":"chosenEnemy","amount":50}]
- **Sabri** (`hh-sabri`) — « 1 louis d'or ou 2 .. » : Sabri casse les couilles et vient gratter pour quelques pièces, votre adversaire n'aura que 5 pièces au prochain tour ; de plus Sabri vole +30 ATQ / +30 PV à 1 carte de type COMMUNE. → onPlay [{"op":"nextIncome","who":"opponent","max":5},{"op":"drain","target":"chosen","filter":{"role":"commune"},"atk":30,"hp":30}]
- **Professeur Strauss.2** (`hh-professeur-strauss-2`) — « Tous n'auront pas votre regard .. de Braise Sabri ! ... Oh.. Oh le bel éphèbe !! :o » : Choisissez 1 carte de type masculin ayant 90 PV ou moins sur la table adverse, elle passe sur votre table. → onPlay [{"op":"control","target":"chosenEnemy","filter":{"tag":"masculin","maxHp":90}}]

### Elysium

- **Agent Krüger ( transformé )** (`el-agent-kruger-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Agent Krüger » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["el-agent-kruger"]}]
- **Agent Krüger ( transformé )** (`el-agent-kruger-transforme`) — « TU VEUX JOUER ON VA JOUER !!! T'ES SUR MON TERRAIN MAINTENANT PUTAIN !!! » : Bouclier : vous encaissez 120 de dégâts. Vol de vie : 50 PV à chaque attaque. Provocation : les ennemis vous ciblent. Insensible : poison, silence, ... Râle d'agonie : inflige la moitié de vos dégâts à TOUTE la table. → onPlay [{"op":"status","target":"self","status":"shield","amount":120}]
- **Agent Krüger** (`el-agent-kruger`) — « Règle de la carte » : CHARGE. → passive [{"op":"haste"}]
- **Agent Krüger** (`el-agent-kruger`) — « Le père Krüger, le père Krüger est là ! » : Les cartes adverses sont effrayées par le père Krüger, elles ne peuvent dépasser les 90 d'ATQ TANT que Krüger est sur le terrain. → passive [{"op":"atkCap","max":90}]
- **Agent Krüger** (`el-agent-kruger`) — « Un agent renvoyé on lui demande PAS DE REPÊCHER DES PUTAINS d'informations confidentielles !! J'peux avoir tout c'que j'veux en échange ? » : Vous repêchez 2 cartes coûtant 8 PO ou + dans l'un des CIMETIÈRES. → onPlay [{"op":"revive","count":2,"from":"anyGraveyard","to":"hand","order":"chosen","filter":{"minCost":8}}]
- **Agent de probation** (`el-agent-de-probation`) — « Arrêtez de parler ! La matrice indique un taux de retour à d'anciens schémas comportementaux tels que violence, vol de voiture, armes.. Êtes-vous sarcastique et/ou injurieux ? *négatif* Accélération du pouls détectée, voulez vous un comprimé ? *non merci..* Durée de probation rallongée de 6 mois ! *bien reçu..* » : Votre adversaire est en probation, à la fin de votre tour il devra passer le sien. → onPlay [{"op":"lockPlay","turns":1},{"op":"lockActions","turns":1}]
- **Contremaitre** (`el-contremaitre`) — « Dacosta ! Vous êtes en retard, vous avez quoi au bras ? *Nan c'est rien j'peux travailler* Okay mais j'vous retire une demi-journée et souvenez vous que vous avez de la chance de travailler ici ! » : Max se fait exploiter, toutes les cartes sur le terrain adverse coûtant 3 PO ou moins passent sur votre terrain. → onPlay [{"op":"control","target":"allEnemies","filter":{"maxCost":3}}]
- **Contremaitre** (`el-contremaitre`) — « *La porte est en carafe !* Qu'est-c'que vous avez fait ?! Entrez là-dedans » : Si Max est sur le terrain il meurt. → onPlay [{"op":"destroyWhere","ids":["el-max-dacosta","el-max-dacosta-transforme"]}]
- **Jhon Carlyle a.k.a PDG d'Armadin** (`el-jhon-carlyle`) — « Couvrez-vous la bouche quand vous parlez ne respirez pas comme ça vers moi, est-ce qu'il risque de perdre sa peau ou autre je n'veux pas avoir à remplacer le matériel médical » : Vous donnez un bouclier pouvant encaisser 80 de dégâts à TOUTES vos cartes. → onPlay [{"op":"status","target":"allAllies","status":"shield","amount":80}]
- **Krüger Squad** (`el-kruger-squad`) — « Allez viens j'te présente les gars ! *Alors gros dur ça roule ?* La ferme Dréky ! » : Vous faites la connaissance de la team, réduisez TOUTES les cartes adverses au SILENCE au prochain tour. → onPlay [{"op":"status","target":"allEnemies","status":"silence","turns":1}]
- **Krüger Squad** (`el-kruger-squad`) — « On va lâcher les fifilles C'est quoi ça ? *Des cochons patron..* PUTAIN TROUVE LE CONNARD !!! » : Vous ramenez 1 carte de votre cimetière dans votre main. → onPlay [{"op":"lookAndPick","from":"graveyard","pick":1}]
- **Madame Delacourt** (`el-madame-delacourt`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Madame Delacourt** (`el-madame-delacourt`) — « *Madame voulez-vous un rafraîchissement ?* Commande invalidée ! » : Vole les PV/ATQ de la prochaine carte que pose votre adversaire, vous pouvez les redistribuer comme vous le souhaitez. → onEnemyPlayed [{"op":"trap"},{"op":"drain","target":"event","atkPct":100,"hpPct":100}]
- **Madame Delacourt** (`el-madame-delacourt`) — « *Un coup d'état ?.. C'est un coup d'état que vous proposez ?* Est-ce possible ? » : Vous piochez 3 cartes dans le deck adverse. → onPlay [{"op":"draw","count":3,"who":"opponentPile"}]
- **Max DaCosta ( transformé )** (`el-max-dacosta-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Max DaCosta » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["el-max-dacosta"]}]
- **Max DaCosta ( transformé )** (`el-max-dacosta-transforme`) — « CHEMRAIL 1.3 » : À chaque fois que vous attaquez 1 cible, TOUTES les cartes adverses subissent -80 PV. → onAttack [{"op":"damageEnemies","amount":80}]
- **Max DaCosta ( transformé )** (`el-max-dacosta-transforme`) — « J'ai reçu une bonne dose j'vais t'dire BWEUAARGGG!! .... » : À chaque tour Max perd -40 PV MAIS gagne +30 ATQ. → startOfTurn [{"op":"damage","target":"self","amount":40},{"op":"modify","target":"self","atk":30}]
- **Max DaCosta ( transformé )** (`el-max-dacosta-transforme`) — « J'ai tellement de radiation en moi que ça m'étonnerait pas que tu tombes un peu malade » : Lorsqu'il meurt, Max empoisonne le terrain adverse : -60 PV/t. → onDeath [{"op":"status","target":"allEnemies","status":"poison","amount":60}]
- **Max DaCosta** (`el-max-dacosta`) — « Règle de la carte » : Charge. → passive [{"op":"haste"}]
- **Max DaCosta** (`el-max-dacosta`) — « *y'a quoi dans ce sac ?* De la laque pour cheveux principalement.. Mais nan ! J'vous fais marcher.. *désobéissance mineure* AaaAaargh ! *Arrêtez de parler!* » : Vous vous foutez de la gueule des « Robots d'Armadin » leur infligeant le DOUBLE de vos dégâts, même effet sur « Agent Krüger », « Krüger Squad », « Le contremaître » et « Jhon Carlyle ». → passive [{"op":"attackBonusVs","filter":{"ids":["el-robot-d-armadin-doc","el-robot-d-armadin-dore","el-robot-d-armadin-noir","el-robot-d-armadin-rouge","el-agent-kruger","el-agent-kruger-transforme","el-kruger-squad","el-contremaitre","el-jhon-carlyle"]},"multiplier":2}]
- **Robot d'Armadin - Doc** (`el-robot-d-armadin-doc`) — « Veuillez signer ceci pour recevoir votre traitement » : Un des modèles de la chaîne de production d'Armadin, numéro : #0000000001. Lors de votre arrivée vous soignez tous vos alliés de 40 PV, de plus vous soignez 1 carte de 20 PV/t. → onPlay [{"op":"heal","target":"otherAllies","amount":40}]
- **Robot d'Armadin - Doré** (`el-robot-d-armadin-dore`) — « Baissez vos armes ! » : Un des modèles de la chaîne de production d'Armadin, numéro : #8743dz})*22d. Lorsqu'il meurt, le modèle Doré inflige -50 PV à sa cible et -20 PV aux cartes adjacentes. → onDeath [{"op":"damage","target":"chosenEnemy","amount":50,"adjacent":20}]
- **Robot d'Armadin - Noir** (`el-robot-d-armadin-noir`) — « Règle de la carte » : PROVOCATION. → passive [{"op":"taunt"}]
- **Robot d'Armadin - Rouge** (`el-robot-d-armadin-rouge`) — « Ne bougez pas vous n'êtes pas citoyens d'Elysium ! » : Un des modèles de la chaîne de production d'Armadin, numéro : #fz894//fzq$f5. Lorsque vous attaquez vous volez 20 PV à votre cible. → onAttack [{"op":"damage","target":"defender","amount":20},{"op":"heal","target":"self","amount":20}]
- **Sandro** (`el-sandro`) — « *Relance le chargement !* NAN J'EN AI RIEN À FOUTRE, TU M'LÂCHES MAINTENANT ! » : Sale traître, vous donnez la prochaine carte de votre pioche à votre adversaire. → onPlay [{"op":"giveTop"}]
- **Spider** (`el-spider`) — « Lazaro c'est quoi ça on est r'partis ?! *Ça y est Spider on est connectés !* » : Vous vous connectez au monde de « BLAME » et gagnez x2 LATENCES à chaque tour. → startOfTurn [{"op":"token","ids":["bl-silicates","bl-sauvegardes"]}]
- **Spider** (`el-spider`) — « Ok Spider on a 3 codes transpondeurs *balance moi ça à l'écran ! Démarrez les navettes ! Attention au départ !* » : Spider ignore la table adverse pendant 3 tours. → onPlay [{"op":"status","target":"self","status":"untouchable","turns":3},{"op":"status","target":"self","status":"stunned","turns":3}]
- **Spider** (`el-spider`) — « Toi baisse ton flingue ! Toi fous l'camp » : Baisse l'ATQ d'une carte à 100 et sort une carte du terrain avec 120 PV ou moins. → onPlay [{"op":"setStats","target":"chosen","filter":{"minAtk":100},"atk":100},{"op":"destroy","target":"chosen","filter":{"maxHp":120}}]
- **P'tite mousse** (`el-p-tite-mousse`) — « Agent Krüger vous avez été révoqué, veuillez remettre vos armes au point le plus proche » : Vous volez 50 ATQ à chaque adversaire sur le terrain pour les redistribuer à 1 carte de votre choix. → active [{"op":"modify","target":"chosenAlly","atk":{"n":50,"per":{"who":"enemies"}}},{"op":"modify","target":"allEnemies","atk":-50}]
- **P'tite mousse** (`el-p-tite-mousse`) — « POLITICARDS DE MERDE ! J'VOUS EMMERDES ! » : Fuck MACRON. Corruption 2.0, pendant les 2 prochains tours vous pouvez échanger pièces/cartes avec votre adversaire. → active [{"op":"schedule","in":1,"times":2,"effects":[{"op":"chooseOne","labels":["Payer 1 pièce : une carte au hasard de la main adverse","Ne rien échanger"],"options":[[{"op":"pay","amount":1,"effects":[{"op":"stealFromHand"}]}],[]]}]}]

### How High

- **Agent de vigilance Biglestein** (`ho-agent-de-vigilance-biglestein`) — « J'vous préviens les amis faut pas jouer aux cons avec moi parce que ici c'est mon secteur ! » : Biglestein est à la recherche de tout ce qui se fume ! Pour chaque carte ALLIÉE présente sur le terrain vous gagnez : +30 PV / +30 ATQ ET pour chaque carte ADVERSE vous perdez : -30 PV / -30 ATQ. → onPlay [{"op":"modify","target":"self","hp":{"n":30,"per":{"who":"otherAllies"}},"atk":{"n":30,"per":{"who":"otherAllies"}}},{"op":"modify","target":"self","hp":{"n":-30,"per":{"who":"enemies"}},"atk":{"n":-30,"per":{"who":"enemies"}}}]
- **BUFU** (`ho-bufu`) — « Règle de la carte » : Cette carte se joue face CACHÉE. → passive [{"op":"faceDown"}]
- **BUFU** (`ho-bufu`) — « COURBE-SORT » : Le premier sort que votre adversaire jouera sera à votre avantage. → onEnemyPlayed [{"op":"trap"},{"op":"hijack"}]
- **Chope LE !** (`ho-chope-le`) — « Cette tafiole de Gémini Cricket avec son costar vert et son balai dans l'cul *Chope le !* » : Vous clashez sévèrement les cartes de votre adversaire, celles-ci deviennent vulnérables pendant le tour et passent à 80 PV. → active [{"op":"setStats","target":"allEnemies","filter":{"minHp":90},"hp":80,"turns":1}]
- **Chope LE !** (`ho-chope-le`) — « Avec sa coupe à la Colin Powell qui r'passe les troupes de l'armée en r'vu *Chope LE !* » : Même effet que ci-dessus mais pour l'ATQ. → active [{"op":"setStats","target":"allEnemies","filter":{"minAtk":90},"atk":80,"turns":1}]
- **Proviseur adjoint Powell** (`ho-proviseur-adjoint-powell`) — « Bagarre ! Alcoolisme ! Outrage ! Obscénité ! Bravo messieurs, vous avez gagné 2 avertissements d'un coup » : TOUTES les cartes du terrain ayant moins de 90 d'ATQ s'attaquent aux cartes adjacentes. → onPlay [{"op":"enemiesHitAdjacent","who":"all","filter":{"maxAtk":80}}]
- **Proviseur adjoint Powell** (`ho-proviseur-adjoint-powell`) — « YAHAHAAAAAA !!! C'est un tapis du XVIIIème siècle ! J'y tiens comme à la prunelle de mes yeux « quoi ce vieux tapis-là ?! J'connais une meuf elle les fait à 5$ ! » » : Vous ramenez 1 carte de votre cimetière pour la moitié de son prix. → onPlay [{"op":"revive","to":"hand","order":"chosen","costPct":50}]

### Indiana Jones

- **Demi-Lune** (`ij-demi-lune`) — « Ahah ! Très drôle ! Ça mouille :) » : Confère +50 PV/ATQ à TOUTES les cartes de type : goutte bleue → onPlay [{"op":"modify","target":"all","filter":{"element":"drop"},"atk":50,"hp":50}]
- **Demi-Lune** (`ij-demi-lune`) — « Ayawabi-na Aywabi-na ! Okay, tu l'auras voulu banane ! » : Lancer de dés : 1 : +10 ATQ / 6 : +60 ATQ, à TOUTES vos cartes. (usage unique) → attack [{"op":"oncePerGame"},{"op":"dice","branches":[{"min":1,"max":1,"effects":[{"op":"modify","target":"allAllies","atk":10}]},{"min":2,"max":2,"effects":[{"op":"modify","target":"allAllies","atk":20}]},{"min":3,"max":3,"effects":[{"op":"modify","target":"allAllies","atk":30}]},{"min":4,"max":4,"effects":[{"op":"modify","target":"allAllies","atk":40}]},{"min":5,"max":5,"effects":[{"op":"modify","target":"allAllies","atk":50}]},{"min":6,"max":6,"effects":[{"op":"modify","target":"allAllies","atk":60}]}]}]
- **Demi-Lune** (`ij-demi-lune`) — « Jeune débrouillard » : Demi-Lune absorbe la moitié des STATS des autres cartes de type « épique ». (cadre violet) → onPlay [{"op":"absorb","target":"all","filter":{"rarity":"epic"},"pct":50}]
- **Sort - Demi-Lune** (`ij-sort-demi-lune`) — « Dr.Jones tu triches ! Prends 4 cartes » : Vous surprenez Dr.Jones en train de tricher. VOUS piochez 4 cartes. → active [{"op":"draw","count":4}]
- **Sort - Demi-Lune** (`ij-sort-demi-lune`) — « Tu écoutes Demi-Lune, tu vis plus longtemps » : Vous écoutez Demi-Lune, grâce à ses conseils, l'adversaire ne peut attaquer au prochain tour. → active [{"op":"status","target":"allEnemies","status":"stunned","turns":1}]
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`) — « Règle de la carte » : PROVOCATION → passive [{"op":"taunt"}]
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`) — « Demi Lune prends nos affaires ! » : Si la carte « Demi-Lune » se trouve en dehors d'une pioche, elle passe sur votre terrain, de plus, vos cartes gagnent +20 ATQ PAR carte dans la main adverse. → onPlay [{"op":"summonFrom","ids":["ij-demi-lune"],"zones":["anyHand","anyGraveyard","enemyBoard"]},{"op":"modify","target":"allAllies","atk":{"n":20,"per":{"zone":"enemyHand"}}}]
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`) — « La partie n'est pas encore jouée Law ! L'antidote ! » : Vous soignez toute votre table et ramenez 2 cartes de votre cimetière dans votre main. → onPlay [{"op":"heal","target":"allAllies","amount":9999},{"op":"lookAndPick","from":"graveyard","pick":2}]
- **Dr.Jones a.k.a Indiana Jomes** (`ij-dr-jones`) — « WILLIE ! NOUS ALLONS MOURIR J'VOUS DIS ! » : Si vous êtes en dessous de 300 PVJ vous piochez 2 cartes par tour. → startOfTurn [{"op":"when","cond":{"playerHpBelow":300}},{"op":"draw","count":1}]
- **La brute** (`ij-la-brute`) — « Overdose de sang de Kalima » : Après chaque attaque vous gagnez +20 ATQ. → afterAttack [{"op":"modify","target":"self","atk":20}]
- **La brute** (`ij-la-brute`) — « Fléau de la mine » : Pour chaque dégât subi vous gagnez +30 PV. → onDamaged [{"op":"modify","target":"self","hp":30}]
- **La brute** (`ij-la-brute`) — « Coup de fouet » : Vos dégâts sont doublés contre « Dr.Jones », « Demi-Lune » et « Willy ». → passive [{"op":"attackBonusVs","filter":{"ids":["ij-dr-jones","ij-demi-lune"]},"multiplier":2}]
- **Le repas maudit** (`ij-le-repas-maudit`) — « Cervelle de singe en sorbet =) ... * Aaaah ! Mon préféré ! Vous n'mangez pas =) ?* J'ai avalé assez d'couleuvres =s .. » : Vous offrez un buffet avarié à votre adversaire, « Indiana Jones » « Willie » « Demi Lune » meurent instantanément ; de plus les cartes adverses subissent -60 PV/t jusqu'à ce qu'elles tombent à 50 PV. → active [{"op":"destroy","target":"allEnemies","filter":{"ids":["ij-dr-jones","ij-demi-lune"]}},{"op":"schedule","target":"allEnemies","times":99,"effects":[{"op":"damage","target":"previous","amount":60,"floor":50}]}]
- **MOLAHAM !!!!** (`ij-molaham`) — « Molaham ! Prépare-toi à comparaître devant Kali.. EN ENFER !!! * NON ne fais pas ça ! * » : Vous échangez votre PIOCHE avec celle de votre adversaire. Vous prenez 2 cartes sans les regarder dans la main de votre adversaire. → active [{"op":"swapDecks"},{"op":"stealFromHand","count":2}]
- **Le sang de Kalima** (`ij-le-sang-de-kalima`) — « Sang impur pour Dr.Jones » : Inverse les points d'ATQ et PV de TOUTES les cartes sur le terrain. Désolé mais si le « Dr.Jones » est sur le terrain il disparaît. → active [{"op":"swapStats","target":"all"},{"op":"destroyWhere","ids":["ij-dr-jones"]}]
- **Village pauvre** (`ij-village-pauvre`) — « Lamaye ? Les pierres de Sankara, ce sont des pierres qu'ils vénèrent et protègent le village » : Les enfants du village ont été enlevés, vous prenez possession d'1 carte adverse SUR le terrain. → active [{"op":"control","target":"chosenEnemy"}]
- **Village pauvre** (`ij-village-pauvre`) — « Ce qu'ils vous offrent, c'est ce qu'ils mangent en 2 s'maines, Allez, Mangez *Apoltokan* » : (méfiez-vous des odeurs). La famine s'abat sur TOUTES les cartes : -40 PV. → active [{"op":"damage","target":"all","amount":40}]
- **WA SA LEEE !** (`ij-wa-sa-leee`) — « WA SA LEEEEEEEEEEE !!!!! AHAHAH !!! » : Vous tirez sur tout ce qui bouge : -200 PV aux cartes adverses et -200 PV JOUEUR. → active [{"op":"damage","target":"allEnemies","amount":200},{"op":"damagePlayer","amount":200}]
- **Wang** (`ij-wang`) — « INDI ! ... Je vous ai suivi dans toutes vos aventures.. mais aujourd'hui je prends la route du grand mystère.. et je la prends seul ... Hurgh.. X_X » : Indy voit son soi-disant collègue mourir devant lui, « Demi-Lune » et « Indiana-Jones » gagnent : +150 PV / +150 ATQ. → onDeath [{"op":"modify","target":"all","filter":{"ids":["ij-demi-lune","ij-dr-jones"]},"atk":150,"hp":150}]
- **Chef du village pauvre** (`ij-chef-du-village-pauvre`) — « Vous irez au Palais de Pantcote. C'est Shiva qui vous a fait TOMBER du ciel :), c'est Shiva qui veut que vous alliez au Palais de Pantcote » : Pendant les 5 prochains tours vous piocherez 2 cartes au lieu d'une. → active [{"op":"schedule","in":1,"times":5,"effects":[{"op":"draw","count":1}]}]

### Jumanji

- **Alan Parrish** (`ju-alan-parrish`) — « La peur ?! Tu ne sais même pas ce que c'est qu'la peur » : Alan vient du « Jumanji », il est brave ; lorsque ses PV tombent à 0 il retourne dans la main de son propriétaire et peut revenir sur le terrain MAIS avec la moitié de ses stats. → onDeath [{"op":"returnToHand","target":"self","statsPct":-50}]
- **Coffret Jumanji** (`ju-coffret-jumanji`) — « Un jeu maudit ... » : Vous enfermez jusqu'à 4 cartes adverses par tour DANS le Jumanji, ces cartes perdent -50 PV/tour jusqu'à ce que le Jeu soit détruit OU qu'elles meurent. → onPlay [{"op":"status","target":"chosenEnemy","status":"stunned","count":4,"while":"onBoard"},{"op":"status","target":"previous","status":"poison","amount":50,"while":"onBoard"}]
- **Coffret Jumanji** (`ju-coffret-jumanji`) — « Un 5 ou un 6 te délivrera ... » : À chaque tour, votre adversaire peut lancer les dés pour tenter de faire sortir l'une de ses cartes du Jumanji s'il obtient un 5 ou un 6. → onPlay [{"op":"schedule","who":"opponent","times":99,"in":1,"while":"onBoard","effects":[{"op":"dice","branches":[{"min":5,"max":6,"effects":[{"op":"release"}]}]}]}]
- **Le keuf de Jumanji** (`ju-le-keuf-de-jumanji`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Le keuf de Jumanji** (`ju-le-keuf-de-jumanji`) — « PRENDS-LA ! J'te la laisse ! » : La dernière carte adverse qui meurt va dans votre main. → onEnemyDeath [{"op":"trap"},{"op":"take","target":"event"}]
- **Peter & Judy** (`ju-peter-judy`) — « Laisse-le, c'est un trouillard, il a peur » : Pas d'trouillards ici, TOUTES les cartes du monde de « JUMANJI » gagnent : +50 PV / +40 ATQ. → onPlay [{"op":"modify","target":"all","filter":{"set":"jumanji"},"hp":50,"atk":40}]
- **Peter & Judy** (`ju-peter-judy`) — « T'as entendu ?! *Tudum Tudum !* » : Lorsque vous jouez « Peter&Judy » la carte « coffret Jumanji » passe dans votre main. → onPlay [{"op":"fetch","ids":["ju-coffret-jumanji"],"zones":["deck","graveyard"]}]
- **Van Pelt** (`ju-van-pelt`) — « Huuuuurgh .... » : Van Pelt est un chasseur peu commun car il séjourne dans le Jumanji. Pro dans son domaine, il vous traquera jusqu'à la fin du jeu. Quand il meurt, sa dernière cible subit ses dégâts au prochain tour. → onDeath [{"op":"schedule","target":"defender","in":1,"effects":[{"op":"damage","target":"previous","amount":{"pct":100,"stat":"atk","of":"self"}}]}]
- **Van Pelt** (`ju-van-pelt`) — « Il m'en faudrait 2 douzaines comme celles-ci *ils ont cessé de produire ce modèle depuis 1864* Fichtre ! » : Vous venez de faire le plein de munitions, si vous ciblez « Allan-Parrish » les dégâts sont doublés. → passive [{"op":"attackBonusVs","filter":{"ids":["ju-alan-parrish"]},"multiplier":2}]
- **Plante affamée du Jumanji** (`ju-plante-affamee-du-jumanji`) — « Allan !!!! Elle a attrapé Peter !!!! » : La plante a faim, elle mange ses cibles en 1 attaque si elles possèdent moins de 50 PV, de plus la plante grossit après chaque cible qu'elle a mangé lui donnant : +40 PV / +20 ATQ. De plus, vous tuez la carte « Peter » en 1 attaque. → onAttack [{"op":"destroy","target":"defender","filter":{"maxHp":49}},{"op":"modify","target":"self","atk":{"previous":20},"hp":{"previous":40}},{"op":"destroy","target":"defender","filter":{"ids":["ju-peter-judy","ju-peter-transforme"]}},{"op":"modify","target":"self","atk":{"previous":20},"hp":{"previous":40}}]

### L'Histoire sans fin

- **Atreyu** (`hf-atreyu`) — « Il n'y a personne dans la plaine à part moi, mais j'peux très bien retourner chasser le Buffle Pourpre » : Atreyu connaît la chasse et la traque, il peut copier l'ATQ d'une carte adverse BLESSÉE. → onPlay [{"op":"copyStats","target":"chosenEnemy","filter":{"wounded":true},"from":"target","only":"atk"}]
- **Atreyu** (`hf-atreyu`) — « Viens te battre Mork ! Je m'appelle Atreyu ! » : Si « Mork » est sur le terrain, il perd la moitié de ses PV. Atreyu n'en a pas fini, il puise sa force du monde de « Fantasia » : +20 ATQ / carte de ce monde. → onPlay [{"op":"scale","target":"all","filter":{"ids":["hf-mork"]},"hpPct":-50},{"op":"modify","target":"self","atk":{"n":20,"per":{"who":"all","filter":{"set":"l-histoire-sans-fin"}}}}]
- **Bastiens Patrol** (`hf-bastiens-patrol`) — « Pas d'fric ? Le p'tit chéri à sa maman veut nous arnaquer ? *Nan arrêtez ! Non pas encore une fois !* Il est parti par où ? Par là! Par où ? Par là ! » : La squad en a après Bastien, s'il est sur le terrain il perd ses effets. → onPlay [{"op":"status","target":"all","filter":{"ids":["hf-bastien"]},"status":"silence"}]
- **Bastiens Patrol** (`hf-bastiens-patrol`) — « Bah alors ducon, qui c'est qui t'as permis d'sortir d'ta poubelle ?! *R'monte dedans tout d'suite!* » : Beau travail, on s'tire ! Si Bastien ressuscite une carte, vous la placez dans votre main ou sur votre terrain. → onRevived [{"op":"chooseOne","labels":["Sur ta table","Dans ta main"],"options":[[{"op":"control","target":"event"}],[{"op":"take","target":"event"}]]}]
- **Bastien's Revenge** (`hf-bastien-s-revenge`) — « Règle de la carte » : Carte PIÈGE, se joue face cachée. → passive [{"op":"faceDown"}]
- **Bastien's Revenge** (`hf-bastien-s-revenge`) — « Miroir sombre » : Eheh... Vous pensiez infliger un maximum de dégâts MAIS c'est le contraire, vous AJOUTEZ des PV à votre adversaire selon le montant de VOS dégâts. De plus, TOUTES vos cartes doivent attaquer pendant ce tour obligatoirement. → beforeEnemyAttack [{"op":"trap"},{"op":"invertDamage"}]
- **Bastien** (`hf-bastien`) — « Tant que tu feras des voeux, Fantasia renaîtra *Non, il ne faut pas te manger.. Nous avons encore une très longue route à faire* » : Si « Bastien » vient à mourir, TOUTES les cartes du monde de FANTASIA gagnent : +200 PV / +200 ATQ. → onDeath [{"op":"modify","target":"all","filter":{"set":"l-histoire-sans-fin"},"hp":200,"atk":200}]
- **Bastien** (`hf-bastien`) — « *Bastien ! Dis mon nom !* J'vais l'faire ! J'vais tous vous sauver ! A RI NAAA !! » : Bastien peut ressusciter 1 carte tous les 3 tours. → attack [{"op":"cooldown","every":3},{"op":"revive","count":1,"from":"graveyard","to":"board","order":"chosen"}]
- **Engywok & Urgl** (`hf-engywok-urgl`) — « Chut ! L'observatoire... à la manivelle ! » : Grâce aux sciences d'Engywok vous pouvez regarder la main de votre adversaire et choisir d'en voler 1. → onPlay [{"op":"lookAtHand","pick":1}]
- **Engywok & Urgl** (`hf-engywok-urgl`) — « C'est mon bouillon d'ailes de chauves-souris Mmmh Mmmh » : Grâce aux potions d'Urgl vous soignez TOUTES vos cartes blessées et octroyez +50 PV aux autres. → onPlay [{"op":"modify","target":"allAllies","filter":{"wounded":false},"hp":50},{"op":"heal","target":"allAllies","amount":9999}]
- **Escargot de course** (`hf-escargot-de-course`) — « Ce n'est pas n'importe quel escargot, c'est un escargot de course ! » : Voici l'escargot le plus rapide de tout Fantasia, tellement rapide qu'il vous permet de REJOUER un tour complet. (vous piochez 1 carte et retrouvez votre nombre de PO + 1 sauf si vous êtes déjà au maximum de 11 PO) → active [{"op":"extraTurn"}]
- **Falkor** (`hf-falkor`) — « Je suis un dragon porte-bonheur, je m'appelle Falkor :) » : Falkor porte chance à 1 de vos cartes, tant qu'il reste dessus il lui restaure +50 PV / 2 tours et permet à cette carte d'esquiver 1 attaque sur 3. → onPlay [{"op":"schedule","target":"chosenAlly","in":2,"every":2,"times":99,"while":"onBoard","effects":[{"op":"heal","target":"previous","amount":50}]},{"op":"status","target":"previous","status":"dodge","oneIn":3,"while":"onBoard"}]
- **Falkor** (`hf-falkor`) — « ATREYU ! OÙ ES-TU ? ATREYUUUU ! » : Falkor cherche Atreyu à travers le Néant, sans lui, il serait déjà mort dans ce foutu Marécage ! S'il est sur le terrain Atreyu et Falkor gagnent : +50 PV / +50 ATQ. → passive [{"op":"aura","who":"allies","filter":{"ids":["hf-atreyu","hf-falkor"]},"hp":50,"atk":50,"if":{"allyOnBoard":"hf-atreyu"}}]
- **L'OOOOrine** (`hf-l-oooorine`) — « L'OORIINEE ..... Le collier sacré de la p'tite impératrice » : Cette carte ne fonctionne qu'avec : « Bastien », « Atreyu » et « L'Impératrice ». Son porteur se voit octroyer : +120 PV / +80 ATQ. Vous pouvez soigner 150 PV 1 seule fois à 1 carte blessée. Vous ressuscitez la dernière carte du cimetière adverse directement sur votre terrain. Vous pouvez sacrifier 1 carte et donner la moitié de son ATQ à la carte de votre choix. → onPlay [{"op":"equip","target":"chosenAlly","exactly":true,"atk":80,"hp":120,"filter":{"ids":["hf-bastien","hf-atreyu"]}},{"op":"if","cond":{"worn":true},"effects":[{"op":"heal","target":"chosenAlly","amount":150,"filter":{"wounded":true}},{"op":"revive","from":"enemyGraveyard","count":1},{"op":"mark","target":"chosenAlly"},{"op":"modify","target":"chosenAlly","atk":{"pct":50,"stat":"atk","of":"marked"}},{"op":"destroy","target":"marked"}]}]
- **Le néant** (`hf-le-neant`) — « Soomaaddaa ... Le vide absolu ... » : Le néant ENGLOUTIT TOUT ce qui traîne (Mains et Terrain compris) SAUF son fidèle chien de serviteur « Mork » qui ignore cette carte. → active [{"op":"discardHand","who":"both","filter":{"notIds":["hf-mork"]}},{"op":"destroy","target":"allBoard","filter":{"notIds":["hf-mork"]}}]
- **Le préfet** (`hf-le-prefet`) — « Non attends ! Reviens.. Reviens j't'en prie ! ... Pas Atreyu l'enfant, Atreyu le guerrier » : Si vous possédez « Atreyu », lui confère : +150 PV / +150 ATQ. → onPlay [{"op":"modify","target":"allAllies","filter":{"ids":["hf-atreyu"]},"hp":150,"atk":150}]
- **Les marécages de la mélancolie** (`hf-les-marecages-de-la-melancolie`) — « Artax tu t'enfonces ! Imbécile de cheval ! Bouge s'il te plaiiiiiit ! J'te laisserai pas faire, m'abandonne pas ! Artax ! Artaaaax ! J't'en prieee .... T_T » : Artax s'en est allé ... Pris de rage, « Atreyu » gagne : +200 PV / +200 ATQ. (cette carte ne fonctionne qu'avec « Atreyu ») → active [{"op":"modify","target":"allAllies","filter":{"ids":["hf-atreyu"]},"hp":200,"atk":200}]
- **Les Sphynx** (`hf-les-sphynx`) — « Seul celui qui a le coeur pur pourra passer » : Vous êtes protégé par les sphinx. Pendant 3 tours, la PREMIÈRE carte adverse qui attaque au début de chaque tour perd -50 PV. → active [{"op":"watch","on":"onEnemyAttack","who":"opponent","turns":4,"perTurn":1,"effects":[{"op":"damage","target":"event","amount":50}]}]
- **Mangeur de pierre** (`hf-mangeur-de-pierre`) — « Il y avait un magnifique lac.. et tout d'un coup.. tout d'un coup.. Il a disparu » : Tous les 3 tours, les dégâts que vous subissez sont convertis en POINTS DE VIE JOUEUR. → passive [{"op":"convertDamage","every":3}]
- **Mangeur de pierre** (`hf-mangeur-de-pierre`) — « Il y avait de délicieux rochers.. Ils ont disparus.. » : Plus de nourriture, tous les 3 tours vous encaissez les dégâts qu'une de vos cartes est censée subir. → passive [{"op":"guard","every":3}]
- **Mork** (`hf-mork`) — « Serviteur du Néant » : Traqueur hors pair, Mork peut attaquer 2 fois et est immunisé contre les effets des cartes adverses. De plus, si la carte « Le Néant » est jouée, Mork ne peut être éjecté d'une main ou du terrain. → passive [{"op":"multiAttack","count":2}]
- **Mork** (`hf-mork`) — « Il s'appelle.. Atreyu ! » : TOUTES les cartes du monde de « Fantasia » perdent -50% de leurs PV. → onPlay [{"op":"scale","target":"all","filter":{"set":"l-histoire-sans-fin"},"hpPct":-50}]
- **Morla le vénérable** (`hf-morla-le-venerable`) — « Nous n'avons pas fait ça depuis des milliers des milliers des mill... » : Morla peut s'endormir tous les 4 tours pour récupérer jusqu'à 400 PV max. → attack [{"op":"cooldown","every":4},{"op":"heal","target":"self","amount":400}]
- **Morla le vénérable** (`hf-morla-le-venerable`) — « HuuWuu.. UurWLll'TCHOuUuUM ! -br br brrr brbrrrrb brrr - » : Morla éternue, projetant TOUS vos adversaires à terre qui subissent -50 PV. Si « Atreyu » est sur le terrain il gagne : +70 PV / +50 ATQ. (effet permanent) → onPlay [{"op":"damage","target":"allEnemies","amount":50},{"op":"modify","target":"allAllies","filter":{"ids":["hf-atreyu"]},"hp":70,"atk":50}]
- **Le contrôle de Maths** (`hf-le-controle-de-maths`) — « Le contrôle de Maths.. Oh Noooon ! » : Vous regardez la main de votre adversaire ainsi que les 6 prochaines cartes de sa pioche tout en piochant une de celles-ci. *BANKAÏ* → active [{"op":"lookAtHand"}]
- **Les Sphynx Bleus** (`hf-les-sphynx-bleus`) — « Miporol, extrêmement puissant, vous permettra de fonctionner normalement jusqu'à votre décès » : La première carte adverse qui attaque au début des 3 prochains tours vous rend 50 POINTS DE VIE JOUEUR. → active [{"op":"watch","on":"onEnemyAttack","perTurn":1,"turns":3,"effects":[{"op":"healPlayer","amount":50}]}]

### L'Île magique

- **Barbe Noire** (`im-barbe-noire`) — « Oh le vil encorNÉ ! BÊTE à cornes ! Cette chaleur te fait bouillir la cervelle courte paille ! » : Il fait chaud sur la table et vous seul avez la clim : -30 PV/t adverse ; +20 PV/t alliés. → startOfTurn [{"op":"damage","target":"allEnemies","amount":30},{"op":"modify","target":"allAllies","hp":20}]
- **Barbe Noire** (`im-barbe-noire`) — « Elle réveille ton rhumatisme mmh.. Buuurp ! Tas d'bernicles à chaloupe ! Vous n'valez même pas votre pesant de snif ! » : Vos cartes infligent le DOUBLE de leurs dégâts contre les cartes de type étoile. → passive [{"op":"attackBonusVs","who":"allies","filter":{"element":"star"},"multiplier":2}]
- **Beusasse magique** (`im-beusasse-magique`) — « * Ma beusasse magique ! * Par tous les démons d'l'enfer ! Ça n'peut être que le royaume des revenants ! » : MadJack possède tout un genre de bazar dans sa beusasse : _ Un bouquin : permet d'esquiver 1 attaque. _ Un lecteur de disque compact : réduit au silence 1 carte. _ Un pistolet à glue made in china : immobilise 1 carte au prochain tour. → active [{"op":"status","target":"chosenAlly","status":"dodge","times":1},{"op":"status","target":"chosenEnemy","status":"silence"},{"op":"status","target":"chosenEnemy","status":"stunned","turns":1}]
- **Dumas** (`im-dumas`) — « Dans la terre ! Dans l'eau ! Et dans l'air que tu respires ! Elle se nourrit de nos frayeurs ! » : Vous avez charge. Vous étourdissez votre cible pendant 2 tours (usage unique). → passive [{"op":"haste"}]
- **Dumas** (`im-dumas`) — « Le sorcier Karbasas ! Puis dans ma main, puis dans mon outre, putride elle est apparue ! » : Pendant les 2 prochains tours TOUTES les cartes de type « soins » enlèvent des PV. → onPlay [{"op":"healRule","mode":"invert","turns":2}]
- **L'équipage de MadJack** (`im-l-equipage-de-madjack`) — « Gwen Laegton la plus fine lame d'Irlande » : Gwen vous transmet son savoir et vous permet d'attaquer les points d'ATQ et non les PV de vos ennemis (ne s'applique que sur 1 carte de votre choix). → active [{"op":"status","target":"chosenAlly","status":"hitsAtk"}]
- **L'équipage de MadJack** (`im-l-equipage-de-madjack`) — « Le.. CybOoOrg ?? Le sorcier Carbasas ! » : De telles choses n'existent pas sur l'île Magique. Choisissez 1 carte adverse, elle perd ses effets. → active [{"op":"status","target":"chosenEnemy","status":"silence"}]
- **Géant de pierre** (`im-geant-de-pierre`) — « Yeux rouges * Chwiiiiing * » : Vos yeux se sont allumés, le golem est activé, vous étourdissez TOUS les adversaires au début du 4ème tour. → onPlay [{"op":"schedule","in":3,"while":"onBoard","effects":[{"op":"status","target":"allEnemies","status":"stunned","turns":1}]}]
- **Lacritia** (`im-lacritia`) — « J'ai mis du temps à préparer ce Jambalaya et ça s'mange chaud » : Votre cuisine est bonne, tous les 3 tours, vous restaurez +60 PV à VOS cartes sur le terrain. → startOfTurn [{"op":"every","turns":3},{"op":"heal","target":"allAllies","amount":60}]
- **Lacritia** (`im-lacritia`) — « Dans ma cabane en bois de bambou je me plais, dans ma cabane.. *Ah Lacritia* » : « Y t'faut combien ? ». Lacritia rêve de sa cabane où elle se plaît tant, vous piochez autant de cartes qu'indique votre lancer de dés. → onPlay [{"op":"dice","branches":[{"min":1,"max":1,"effects":[{"op":"draw","count":1}]},{"min":2,"max":2,"effects":[{"op":"draw","count":2}]},{"min":3,"max":3,"effects":[{"op":"draw","count":3}]},{"min":4,"max":4,"effects":[{"op":"draw","count":4}]},{"min":5,"max":5,"effects":[{"op":"draw","count":5}]},{"min":6,"max":6,"effects":[{"op":"draw","count":6}]}]}]
- **Le portefeuille de GRIBIN** (`im-le-portefeuille-de-gribin`) — « Et le PORTEFEUILLE DE GRIBIN ALORS ?! Je vais me faire une super paye j'ai même des chances de gagner plus que ton père ! » : Votre adversaire repasse à 1 PO. Porca miseria .. → active [{"op":"setCoins","amount":1}]
- **MadJack** (`im-madjack`) — « *De la musique ?* J'ai mon lecteur de disque compact » : Oblige 2 cartes adverses à attaquer votre carte avec l'ATQ la plus élevée. → onPlay [{"op":"fight","target":"chosenEnemy","count":2,"against":"strongestAlly"}]
- **MadJack** (`im-madjack`) — « MadJack boit du Coca, porte des T-shirts XL, regarde MTV » : American prototype... Grâce à son super Coca Light vous faites perdre -30 ATQ à 2 cartes adverses. → onPlay [{"op":"modify","target":"chosenEnemy","count":2,"atk":-30}]
- **Prince Morgan** (`im-prince-morgan`) — « Je suis un boucanier et un riche prince eheh :) » : Pendant 2 tours vous pouvez piocher 1 carte supplémentaire pour 3 PO. → active [{"op":"cooldown","every":1,"firstTurns":1},{"op":"cost","coins":3},{"op":"draw","count":1}]
- **Prince Morgan** (`im-prince-morgan`) — « Eh bien MadJack, que dit ton livre magique ? Nous t'attendons .. » : Tant que le Prince Morgan est sur le terrain votre adversaire ne peut jouer de SORTS. → passive [{"op":"lockPlay","categories":["spell"]}]
- **Sapperstein** (`im-sapperstein`) — « *C'est c'que j'ai dit ! SAPPERSTEIN !* Oui tout à fait euh.. c'est Vrai ! » : Grand froussard, Sapperstein prend peur et devient impossible à cibler pendant 2 tours dès son arrivée. → passive [{"op":"untouchable","firstTurns":1}]
- **Sapperstein** (`im-sapperstein`) — « C'est.. ma faute.. je l'reconnais.. Je n'le f'rais plus du tout ! » : Sapperstein a tellement peur qu'il ne peut pas attaquer si vous ne possédez pas d'autre carte sur le terrain. → passive [{"op":"cannotAttack","if":{"count":{"who":"otherAllies","max":0}}}]
- **Johly-Bob & Courtepaille** (`im-johly-bob-courtepaille`) — « Que ne donnerais-je pas pour un croûton d'pain .. avec une bonne et juteuse cuisse de dinde x_x ... » : Vous gagnez 10 ATQ / 10 PV par carte blessée sur le terrain. → onPlay [{"op":"modify","target":"self","atk":{"n":10,"per":{"who":"all","filter":{"wounded":true}}},"hp":{"n":10,"per":{"who":"all","filter":{"wounded":true}}}}]
- **Johly-Bob & Courtepaille** (`im-johly-bob-courtepaille`) — « Un arbre à cuisses de dinde, rien qu'ça, un bouchon dans l'gosier voilà c'qui te faudrait ! * Mais... * » : Au prochain tour les cartes de votre adversaire coûteront le double. → onPlay [{"op":"costChange","who":"opponent","multiplier":2,"turns":1}]

### Les Princes de la ville

- **Argent des paris de la Onda** (`pv-argent-des-paris-de-la-onda`) — « Cheffe j'ai un panier tout frais cueilli, le jardin donne biiiiien :) Aïe c'est comme Noël ombre ! Un beau paquet » : Pendant les 3 prochains tours vous recevrez 1 PO pour chaque carte que vous piocherez. → active [{"op":"watch","on":"onDraw","turns":4,"effects":[{"op":"coinBonus","amount":1,"keep":true}]}]
- **Cotelette pourrie** (`pv-cotelette-pourrie`) — « Chari pas y'a que de la merde sur cet os pourri je veux autre chose, vieille pédale ! * Eh sale con ! * » : La cantine de St-Quentin est tellement mauvaise que le plateau se colle sur la carte adverse la plus FORTE de la table : -40 PV/t pendant 5 tours. → active [{"op":"status","target":"highestAtkEnemy","status":"poison","amount":40,"turns":5}]
- **Directeur adjoint** (`pv-directeur-adjoint`) — « Règle de la carte » : PROVOCATION → passive [{"op":"taunt"}]
- **Directeur adjoint** (`pv-directeur-adjoint`) — « * Nom de Dieu y'en a qui veulent jouer sergent vous allez me fouiller la cuisine à fond ! Je veux les noms ! Les matricules ! Et les fiches de tout le monde ! » : Vous piochez 1 carte dans votre pioche et 1 carte dans la pioche adverse. → onPlay [{"op":"draw","count":1},{"op":"draw","count":1,"who":"opponentPile"}]
- **Jeronimo** (`pv-jeronimo`) — « Règle de la carte » : CHARGE → passive [{"op":"haste"}]
- **Jeronimo** (`pv-jeronimo`) — « Toi tu veux retourner cirer les pompes ?! * La Onda cire pas les pompes sale * con ! * » : Vous augmentez VOS CARTES : +20 ATQ / +10 PV. → onPlay [{"op":"modify","target":"allAllies","atk":20,"hp":10}]
- **Keuf du bario** (`pv-keuf-du-bario`) — « Ôtez vos lunettes svp .. Vous avez des antécédents ? * Un peu qu'il a des antécédents 17 KO ! On l'appelle le coq noir El Gallo Negro ! 10 ans chez les Gants d'or juniors * » : Corruption ... Votre plafond Max passe à 12 PO, votre adversaire reste lui à 11 PO. → active [{"op":"raiseCap","amount":2,"who":"me"}]
- **Le vendeur de clope** (`pv-le-vendeur-de-clope`) — « Tu veux acheter des cigarettes ? mblark » : Cigarettes d'Espagne pas chères, bonne qualité, allez 8 euros : votre prochaine carte coûtera 2 PO en MOINS. → onPlay [{"op":"discountNext","amount":2}]
- **Rony** (`pv-rony`) — « Ça a l'air vrai nan ? vrai ! « Oye nako, tu veux alpaguer un r'fourgueur ? » Oye pendero tu m'rappelles, j'déjeune » : Vous piochez 1 carte. → onPlay [{"op":"draw","count":1}]

### Les Visiteurs

- **Dame Ginette** (`vi-dame-ginette`) — « CASSER LA.. VOIXAHAAAH !!... » : Vous chantez tellement faux que TOUTES les cartes adverses perdent 1 effet. → onPlay [{"op":"loseEffects","target":"allEnemies","count":1}]
- **Dame Ginette** (`vi-dame-ginette`) — « J'suis réfugiée politique, enculé ! » : Vous donnez l'immunité diplomatique à une de vos cartes pendant 2 tours, elle ignore les cartes adverses. → onPlay [{"op":"status","target":"chosenAlly","status":"insensible","turns":2}]
- **Euzebius l'enchanteur** (`vi-euzebius-l-enchanteur`) — « Ils sont partis ! Dans les couloirs du temps, AaaAaaah ! :D » : Lors de votre arrivée, vous remettez à neuf l'une de vos cartes sur le terrain et prenez 1 carte dans la main adverse. → onPlay [{"op":"heal","target":"chosenAlly","amount":9999},{"op":"cleanse","target":"previous"},{"op":"stealFromHand","count":1}]
- **Euzebius l'enchanteur** (`vi-euzebius-l-enchanteur`) — « Mais.. sur quoi as-tu marché ? *Des oeufs pourris!* J'ai omis les oeufs d'cailles... C'est une catastrophe ! » : Euzebius s'est trompé dans sa formule, TOUTES les cartes de la table voient leurs PV/ATQ inversés. → onPlay [{"op":"swapStats","target":"all"}]
- **Jacqouille la fripouille** (`vi-jacqouille-la-fripouille`) — « Pouah ! LUI un Gueux ?! Pouah ! *Nan mais oh ! Y m'crache dessus maintenant Tu l'vois p'têtr pas ça ?!* PROOT » : Jacquouille en fout partout, il ne sait pas manger, son crachat inflige -100 PV à 1 carte tous les 2 tours. → attack [{"op":"cooldown","every":2},{"op":"damage","target":"chosen","amount":100}]
- **Jacqouille la fripouille** (`vi-jacqouille-la-fripouille`) — « Et on lui pèlera le jonc comme au bailli du Limousin QU'on a pendu un beau matin Qu'on a pendu avec ses tripes ! Ahahahah ! » : Ça ripaille à plein ventre, c'est la fête, TOUTES vos cartes gagnent +100 PV. → onPlay [{"op":"modify","target":"allAllies","hp":100}]
- **Jacqouille a.k.a Le gueux** (`vi-jacqouille`) — « Ah la belle bâtarde ! C'n'est point légitime y faut la mettre au couvent * Silence maraud ! * » : Jacquouille le gueux est surpris de voir la petite fillotte, il peut octroyer la moitié des PV / ATQ d'une carte à celle qu'il souhaite. → active [{"op":"mark","target":"chosen"},{"op":"modify","target":"chosenAlly","atk":{"pct":50,"stat":"atk","of":"marked"},"hp":{"pct":50,"stat":"hp","of":"marked"}}]
- **Jacquart** (`vi-jacquart`) — « Non je n'ai pas de POLAA ! Qu'est-c'que ça peut nous foutre ?! Vous leur avez demandé des acomptes ? » : Votre adversaire vous verse la somme des cartes qu'il joue tant que Jacquart est sur le terrain. → onEnemyPlayed [{"op":"coinBonus","amount":{"eventCost":1},"keep":true}]
- **Jacquart** (`vi-jacquart`) — « Mais c'n'est pas mon frère chiasse ! Je n'suis pas le p'tit fillot de Mr ! » : Ramène 2 cartes de famille « snitch » des 2 cimetières sur votre terrain. → onPlay [{"op":"revive","count":2,"from":"anyGraveyard","order":"chosen","filter":{"role":"snitch"}}]
- **Les visiteurs** (`vi-les-visiteurs`) — « Mort aux gueux » : Pris de rage, Godefroy frappe l'adversaire de toutes ses forces, si celui-ci meurt sur le coup, vous pouvez réattaquer avec « Les visiteurs ». → passive [{"op":"onKill","reattack":true}]
- **L'inquisiteur** (`vi-l-inquisiteur`) — « REGARDEZ frère inquisiteur une petite catapulte ! » : TOUTES les cartes du terrain adverse perdent : leurs EFFETS ainsi que les effets liés aux FAMILLES. → onPlay [{"op":"loseEffects","target":"allEnemyBoard"}]
- **L'inquisiteur** (`vi-l-inquisiteur`) — « Au BÛCHER ! Le feu le purifiera ! » : Sacrifiez 1 de vos cartes présentes sur le terrain et ramenez-en 1 de votre cimetière (celle de votre choix) avant de la placer dans votre main. → onPlay [{"op":"destroy","target":"chosenAlly","exactly":true},{"op":"lookAndPick","from":"graveyard","pick":1}]
- **Postier des visiteurs** (`vi-postier-des-visiteurs`) — « C'EST DES MALADES ! C'EST DES MALAAAADES ! » : Pendant les 5 prochains tours vous piocherez 2 cartes au lieu d'une. → active [{"op":"schedule","in":1,"times":5,"effects":[{"op":"draw","count":1}]}]

### Maman, j'ai raté l'avion

- **Buzz-McCallister** (`ma-buzz-mccallister`) — « *Buzz ?* T'as pas appris à frapper aux portes moucheron ?! Jamais je n'te laisserai dormir dans mon pieu, même si tu m'léchais les pieds, c'est clair ! » : Buzz n'est pas content, TOUTES les cartes adverses rentrant sur le terrain subissent -50 PV TANT que Buzz est sur le terrain. → onEnemyPlayed [{"op":"damage","target":"event","amount":50}]
- **Buzz-McCallister** (`ma-buzz-mccallister`) — « Ah ! C'est sûrement le père Marley... » : Si « Le père Marley » est présent sur le terrain ou dans une main ou déjà mort, Buzz obtient le DOUBLE de ses stats. → onPlay [{"op":"if","cond":{"anywhere":["ma-marley"]},"effects":[{"op":"scale","target":"self","atkPct":100,"hpPct":100}]}]
- **Coffre à jouets de Duncan** (`ma-coffre-a-jouets-de-duncan`) — « Prends les colombes, il y en a 1 pour toi et tu vas offrir l'autre à quelqu'un de très spécial pour toi » : Il est impossible de sortir du coffre. Mr.Duncan vous offre 2 colombes, vous placez 1 de vos cartes DANS le coffre : elle devient invulnérable aux dégâts jusqu'à ce que le coffre tombe à 0 PV / elle ne peut attaquer mais conserve ses effets. De plus vous liez cette carte à 1 autre qui peut se réfugier dans le coffre UNIQUEMENT pendant 2 tours. (1 fois) → onPlay [{"op":"status","target":"chosenAlly","status":"insensible","filter":{"notIds":["ma-coffre-a-jouets-de-duncan"]},"while":"onBoard"},{"op":"status","target":"previous","status":"stunned","while":"onBoard"},{"op":"status","target":"chosenAlly","status":"insensible","turns":2,"filter":{"notIds":["ma-coffre-a-jouets-de-duncan"]}}]
- **Fuller** (`ma-fuller`) — « *Fuller, arrête de boire autant de Pepsi !* Sinon tu vas dormir dans la chambre avec Fuller « Oui avec moi :) » » : Fuller a grand soif et il a de plus en plus de mal à se retenir ; s'il n'est pas tué au prochain tour, il infligera -80 PV aux cartes adverses en leur urinant dessus.. (Tu parles d'une attaque) → onPlay [{"op":"schedule","in":1,"while":"onBoard","effects":[{"op":"damage","target":"allEnemies","amount":80}]}]
- **Gus-Polinski** (`ma-gus-polinski`) — « Je suis le Roi de la Polka » : Lorsque Gus rentre sur le terrain, les autres cartes lui montrent du respect et se mettent à danser. Gus gagne +20 PV / +20 ATQ par carte adverse présente lors de son entrée. → onPlay [{"op":"modify","target":"self","hp":{"n":20,"per":{"who":"enemies"}},"atk":{"n":20,"per":{"who":"enemies"}}}]
- **Gus-Polinski** (`ma-gus-polinski`) — « Polka Polka Polka, la Glorieuse Polka, Amaochi Polka, la Polka des anges, Embrasse-moi Polka, Polka Twist Nininin » : Gus déchaîne ses tubes qui ont le mieux marché, blessant TOUS les ennemis : -90 PV. → onPlay [{"op":"damage","target":"allEnemies","amount":90}]
- **Harry a.k.a les casseurs Flowters** (`ma-harry`) — « Regarde la lumière numéro 8.. Elle va s'éteindre .. Maintenant ! * Ohohoh ! * Et maintenant la 22 * AHaha ce soir on va nager dans l'pognon * » : Si « Harry » et « Marvin » sont sur le terrain ils doublent leurs stats. → onPlay [{"op":"if","cond":{"allOnBoard":["ma-harry","ma-marvin"]},"effects":[{"op":"scale","target":"all","filter":{"ids":["ma-harry","ma-marvin"]},"atkPct":100,"hpPct":100}]}]
- **Harry a.k.a les casseurs Flowters** (`ma-harry`) — « Uniforme OPS » : Lors de son arrivée, vous pouvez placer Harry sur le terrain adverse, ce qui inflige -40 PV tant qu'il reste sur le terrain adverse. « Harry » ne peut retourner sur son terrain que s'il reçoit des dégâts. → onPlay [{"op":"chooseOne","labels":["Rester de ton côté","Aller sur le terrain adverse"],"options":[[],[{"op":"sendOver"}]]}]
- **Hôtel Ding Ding Dong** (`ma-hotel-ding-ding-dong`) — « Ne raconte pas ça, tu t'bécotes partout avec tout l'monde ! Sliphy, Al, Léo, Kanye Moy avec sa jambe de bois, le Grec, Boule de flamme, Cliff ! *Nan ! C'est un autre !* » : Vous échangez votre main avec celle de votre adversaire. → active [{"op":"swapHands"}]
- **Jeff-McCallister** (`ma-jeff-mccallister`) — « La ferme Linnie ! » : Si « Linnie-McCallister » se trouve quelque part, elle passe dans votre main. → onPlay [{"op":"fetch","ids":["ma-linnie-mccallister"],"zones":["anyDeck","anyGraveyard","enemyHand","anyBoard"]}]
- **Jeff-McCallister** (`ma-jeff-mccallister`) — « Kévin tu veux que j'te dise, t'es vraiment très chiant » : Si votre adversaire possède la carte « Kévin-McCallister » celle-ci perd ses effets. → onPlay [{"op":"status","target":"allEnemies","filter":{"ids":["ma-kevin-mccallister"]},"status":"silence"}]
- **Kate-McCallister** (`ma-kate-mccallister`) — « KÉVIN !!! » : Vous vous rendez compte que vous avez encore oublié Kévin, si celui-ci est sur le terrain il gagne : +150 ATQ / +150 PV. (ne fonctionne qu'avec « Kévin-McCallister ») → onPlay [{"op":"modify","target":"all","filter":{"ids":["ma-kevin-mccallister"]},"atk":150,"hp":150}]
- **Kévin fait les courses** (`ma-kevin-fait-les-courses`) — « C'est pour les gosses ! » : La caissière est suspicieuse et vous pose pas mal de questions. Votre adversaire vous montre sa main dans laquelle vous pouvez choisir jusqu'à 3 cartes pour les ÉCHANGER avec 3 autres de votre main. → active [{"op":"pickCards","from":"enemyHand","count":3},{"op":"take","target":"previous"},{"op":"pickCards","count":"previous","exactly":true,"except":"previous"},{"op":"give","target":"previous"}]
- **Kévin-McCallister** (`ma-kevin-mccallister`) — « Je vivrai tout seul ! Je vivrai TOUT SEUL ! » : Fatigué de votre famille, vous craquez ! Vous pouvez brûler jusqu'à 4 cartes alliées et gagner : +80 ATQ / +80 PV pour CHAQUE carte sortie. (quand vous le souhaitez) → active [{"op":"destroy","target":"chosenAllyCard","count":4,"filter":{"notIds":["ma-kevin-mccallister"]}},{"op":"modify","target":"self","atk":{"previous":80},"hp":{"previous":80}}]
- **Kévin-McCallister** (`ma-kevin-mccallister`) — « A-t-on commandé ma pizza au fromage ? » : Vous cherchez votre pizza, si « Buzz-McCallister » est sur le terrain vous lui prenez son ATQ et « Roi-Koopa » perd ses effets. → onPlay [{"op":"drain","target":"all","filter":{"ids":["ma-buzz-mccallister"]},"atkPct":100},{"op":"status","target":"all","filter":{"ids":["mb-roi-koopa","mb-roi-koopa-transforme"]},"status":"silence"}]
- **Le repas** (`ma-le-repas`) — « Mais NoOoOon ! » : C'est la panique à table, TOUTES vos cartes du monde de « Maman, j'ai raté l'avion » gagnent : +150 PV / +100 ATQ. De plus si vous possédez « Fuller-McCallister » il perd -50 PV mais gagne +60 ATQ supplémentaire. → active [{"op":"modify","target":"allAllies","filter":{"set":"maman-j-ai-rate-l-avion"},"hp":150,"atk":100},{"op":"modify","target":"allAllies","filter":{"ids":["ma-fuller"]},"atk":60},{"op":"damage","target":"allAllies","filter":{"ids":["ma-fuller"]},"amount":50}]
- **Linnie-McCallister** (`ma-linnie-mccallister`) — « Eh j'espère que t'as pas emmené tes boîtes de jouets *La ferme Linnie!* » : Linnie ridiculise ses frères devant tout le monde, si « Jeff-McCallister » et « Kévin-McCallister » se trouvent sur le terrain leurs PV sont réduits de moitié. → onPlay [{"op":"scale","target":"all","filter":{"ids":["ma-jeff-mccallister","ma-kevin-mccallister"]},"hpPct":-50}]
- **Linnie-McCallister** (`ma-linnie-mccallister`) — « Tu fais partie de c'qu'on appelle, les incompétents *La quoi ?!* » : Après son arrivée pendant 2 tours, si des cartes adverses viennent à mourir elles vont dans votre main. → onPlay [{"op":"watch","on":"onEnemyDeath","turns":2,"effects":[{"op":"take","target":"event"}]}]
- **Marley a.k.a la pelle sanglante** (`ma-marley`) — « Ah! C'est sûrement le Père Marley *Marley qui c'est ?* Tu n'as jamais entendu parler du tueur à la pelle sanglante ? » : Les rumeurs vont vite, quand vous attaquez avec « Marley » les ennemis ne possèdent que la moitié de leur ATQ. → passive [{"op":"damageTaken","who":"self","when":"attacking","multiplier":0.5}]
- **Marley a.k.a la pelle sanglante** (`ma-marley`) — « *En momies ?.....* » : Vous chargez, « Marley » attaque avec sa pelle dès son arrivée. → passive [{"op":"haste"}]
- **Marvin a.k.a Les casseurs Flowters** (`ma-marvin`) — « Harry.. Surtout.. Ne bouuuuge pas ! *Marvin ? ..* » : Vous volez au secours d'une carte alliée qui est en train de subir des dégâts. S'ils sont supérieurs à 80, ils sont renvoyés sur l'attaquant. (usage unique) → passive [{"op":"guard","once":true,"reflectAbove":80}]
- **Marvin a.k.a Les casseurs Flowters** (`ma-marvin`) — « C'était le bruit d'une caisse à outils.. qui descendait l'escalier.. » : Vous et « Harry » en avez après Kévin : s'il est sur le terrain, il vous inflige le DOUBLE de ses dégâts MAIS vous le privez de ses EFFETS. → onPlay [{"op":"loseEffects","target":"all","filter":{"ids":["ma-kevin-mccallister"]}}]
- **Mitch Murphy** (`ma-mitch-murphy`) — « Salut j'm'appelle Mitch Murphy j'habite juste en face » : D'un air innocent vous vous rendez sur le terrain adverse et semez la pagaille, pendant 2 tours les cartes adverses se retrouvent à 0 ATQ. → onPlay [{"op":"setStats","target":"allEnemies","atk":0,"turns":2}]
- **Mitch Murphy** (`ma-mitch-murphy`) — « À combien est-c'qu'y roule ce car ? Et puis y'a combien de roues motrices ? C'est le levier d'ouverture pour la porte ça ? » : Vous vous renseignez sur l'ennemi et piocherez sa prochaine carte. → onPlay [{"op":"draw","count":1,"who":"opponentPile"}]
- **Oncle Franck** (`ma-oncle-franck`) — « Bravo tu peux être fier de toi SALE VAURIEN ! Eh les pizzas sont là ! Ah c'est mon frère qui paye c'est ça maison ici » : Vous traumatisez 1 carte adverse qui passe à 200 PV / 100 ATQ. (ne fonctionne que sur les cartes ayant + de 200 PV) → onPlay [{"op":"setStats","target":"chosenEnemy","filter":{"minHp":201},"hp":200,"atk":100}]
- **Oncle Franck** (`ma-oncle-franck`) — « Sors tout d'suite de là sale petit pervers avant que j'te flanque la barbe du siècle ! Oh oOogguUu Gros culs ! » : Vous volez les points d'ATQ d'1 carte adverse avant qu'elle ne quitte le terrain. → onEnemyDeath [{"op":"limit","times":1},{"op":"modify","target":"self","atk":{"pct":100,"stat":"atk","of":"event"}}]
- **Snakes** (`ma-snakes`) — « C'est moi Snakes j't'amène la came, Johny *dépose-la sur le pas d'la porte et fous l'camp !* D'accord Johny mais commeent on fait pour mon pognon ? *quel pognon ?!* Joe a parlé de 20% cash ! » : Snakes ne sait pas qu'il va se faire buter, choisissez 1 carte sur le terrain, elle gagne : +100 PV / +150 ATQ pendant 2 tours avant d'être détruite au début du 3ème tour. De plus si « Johny le Mafieu » se trouve sur le terrain ou dans une main vous gagnez +3 PIÈCES au prochain tour. → onPlay [{"op":"modify","target":"chosen","atk":150,"hp":100},{"op":"schedule","target":"previous","in":2,"effects":[{"op":"destroy","target":"previous"}]},{"op":"if","cond":{"onBoard":["ma-johny-le-mafieu"]},"effects":[{"op":"nextIncome","add":3}],"else":[{"op":"if","cond":{"inHand":["ma-johny-le-mafieu"]},"effects":[{"op":"nextIncome","add":3}]}]}]

### Pascal Selem

- **Pascal Selem-pizza** (`ps-pascal-selem-pizza`) — « Tiens, tu m'la cuis ! *J'te la cuis ?!* *Tu crois où ici ?!* A la pizz ! *Comment la pizz ?! Ça va pas OH les gars, aidez-moi !* Allez vite j'ai faim ! *Quoi ?!* dépêche-toi.. *Dépêche-toi ?! Fous-toi-la au cul ta pizza !* J'peux pas y'a du chorizo ça pique *J'te la fais fraîche !* Ok, j'paye pas j'ai pas d'argent » : Tant que vous êtes sur le terrain les cartes coûtent moitié prix pour les DEUX JOUEURS, de plus ramène 2 cartes de type « commune » sur votre terrain. → passive [{"op":"costMod","who":"allies","multiplier":0.5},{"op":"costMod","who":"enemies","multiplier":0.5}]
- **Pascal Sellem** (`ps-pascal-sellem`) — « Viens pas m'gâcher ma nourriture ! *Tu sais faire la pizza toi ?! Pour QUI tu causes ?! J'ai dit casse-toi d'ici !* » : Lorsque vous attaquez avec l'une de vos cartes, Pascal se mêle comme une schmet, infligeant lui aussi ses dégâts. → onAllyAttack [{"op":"damage","target":"defender","amount":{"pct":100,"stat":"atk","of":"self"}}]
- **Sainte Catherine** (`ps-sainte-catherine`) — « Tu.. Tu marches.. Jusqu'à ..... SAINTE CaTherIIInE ! * pour.. pour fourrer ?* Danseurws ou danseuwses ? » : Ce sacré Pascal toujours à faire des blagues, cette fois-ci on rigole pas, les joueurs échangent leur DECK. → active [{"op":"swapDecks"}]

### Super Mario Bros.

- **Dino-Dog** (`mb-dino-dog`) — « Chauds les Dinos-Dog, tout chauds mes Dinos-Dog 22 coupons ! Allez un bon Dino-Dog bien chaud bien cuit » : Ces petits reptiles grillés vous rendent : 200 POINTS DE VIE JOUEUR. → active [{"op":"healPlayer","amount":200}]
- **Iggy** (`mb-iggy`) — « Regarde ! C'est elle, j'la sens ! J'suis positivement sûr que c'est elle ! » : Iggy a repéré Daisy, son pouls s'accélère. Si les « Frères Mario » sont sur le terrain ils passent tous deux à 40 PV. → onPlay [{"op":"setStats","target":"all","filter":{"ids":["mb-mario-luigi"]},"hp":40}]
- **Iggy** (`mb-iggy`) — « *Y va nous tuer le chef si on rentre encore les mains vides* Rate pas cette fois ! *J'crois qu'ça s'épluche* » : Si « Iggy » et « Spike » se retrouvent sur le terrain, ils gagnent +50 ATQ. → passive [{"op":"aura","who":"allies","filter":{"ids":["mb-iggy","mb-spike"]},"atk":50,"if":{"allyOnBoard":"mb-spike"}}]
- **La vieille** (`mb-la-vieille`) — « Les mains en l'air et envoyez les coupons ! Ou j'vous arrose ! Oh mais c'est très joli ça très joli.. *Touchez pas à ça ! C'est pas à Nous !* » : Vous pouvez charger et vous gagnez +20 ATQ après chaque attaque. → passive [{"op":"haste"}]
- **Le collier de Daisy** (`mb-le-collier-de-daisy`) — « Enlever cette pierre ?! Mais vous êtes complètement loufe ! » : Équipez le collier sur 1 carte de votre choix. Sur une carte ALLIÉE: +1 PIÈCE/tour et +50 PV/tour. OU sur une carte ADVERSE: -1 PIÈCE/tour et -50 PV/tour. De plus, si « Daisy » porte le collier l'effet est QUINTUPLÉ X5 !!! → active [{"op":"chooseOne","labels":["Sur une de mes cartes","Sur Daisy (effet ×5)","Sur une carte adverse"],"options":[[{"op":"schedule","target":"chosenAlly","filter":{"notIds":["mb-princesse-daisy"]},"in":1,"times":99,"effects":[{"op":"modify","target":"previous","hp":50},{"op":"coinBonus","amount":1,"keep":true}]}],[{"op":"schedule","target":"chosenAlly","filter":{"ids":["mb-princesse-daisy"]},"in":1,"times":99,"effects":[{"op":"modify","target":"previous","hp":250},{"op":"coinBonus","amount":5,"keep":true}]}],[{"op":"schedule","target":"chosenEnemy","in":1,"times":99,"effects":[{"op":"damage","target":"previous","amount":50},{"op":"nextIncome","who":"opponent","lose":1}]}]]}]
- **Le chef des keufs** (`mb-le-chef-des-keufs`) — « Bon y'a combien de Mario alors ? 1,2 ? *Non 3 ! Y'a Mario Mario et Luigi Mario* Mike.. Mike ! Embarque-moi ces guignols, allez suivants ! » : Vous piochez 1 carte. → onPlay [{"op":"draw","count":1}]
- **Le musicien (humain)** (`mb-le-musicien-humain`) — « Allez les jeunes un p'tit sourire, le meilleur est passé » : Face à tant de sympathie, votre adversaire ne peut attaquer 2 de vos cartes pendant 2 tours. → onPlay [{"op":"status","target":"chosenAlly","status":"untouchable","attackOnly":true,"count":2,"turns":3}]
- **Le musicien (humain)** (`mb-le-musicien-humain`) — « Y'a plus d'eau fraîche, Mmh plus d'air, J'suis dans la dèche ! C'est la galère ! Ça s'ra la cata ! C'est pour les Goumba à cause d'une ordure à cause du Roi Koopa » : À chaque attaque, vous forcez votre cible à chanter avec vous, dérobant ses PV perdus. → passive [{"op":"lifesteal","pct":100}]
- **Le musicien (transformé)** (`mb-le-musicien-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Le musicien (humain) » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["mb-le-musicien-humain"]}]
- **Le musicien (transformé)** (`mb-le-musicien-transforme`) — « Même ce sympathique musicien.. Peut devenir.. Un membre dévoué de la famille royale.. GOUMBA =) ! » : Vous êtes resté gentil après la transformation. Vos attaques visent 1/2 vos ALLIÉS. → passive [{"op":"onAttack","allyTargetOn":[1,3]}]
- **Le musicien (transformé)** (`mb-le-musicien-transforme`) — « Goumba ! Sois fier Tu es le plus grand ! VA GOUMBA ! Rejoins tes frères Goumba » : Vous soignez +150 PV aux cartes alliées du MÊME type que celle-ci. (ne s'applique QUE sur les cartes blessées) → onPlay [{"op":"heal","target":"allAllies","filter":{"element":"same","wounded":true},"amount":150}]
- **Mario & Luigi** (`mb-mario-luigi`) — « Y font des tortues téléguidées maintenant » : Luigi & Mario ignorent les effets de leurs cibles quand ils attaquent. → passive [{"op":"ignoreEffects"}]
- **Mario & Luigi** (`mb-mario-luigi`) — « Dites vous connaissez le Roi-Koopa ? Parce que faudrait qu'on lui parle à cette TÂCHE ! » : Luigi & Mario sont à la recherche de Koopa, s'il est sur le terrain ils le tueront en 1 attaque. → passive [{"op":"attackBonusVs","filter":{"ids":["mb-roi-koopa","mb-roi-koopa-transforme"]},"atk":9999}]
- **Mario & Luigi** (`mb-mario-luigi`) — « Où vous allez servir de casse-dalle à ces 2 lascars » : Les petits dinosaures attaquent TOUTES les cartes adverses -70 PV. (usage unique) → attack [{"op":"oncePerGame"},{"op":"damage","target":"allEnemies","amount":70}]
- **Pizza Boa** (`mb-pizza-boa`) — « Pizza Boa j'peux prendre votre commande ? *Ici le Roi Koopa* Ah bonjour *Je voudrais une Koopa spéciale* Avec tous les ingrédients ? » : Au menu : _ +150 PV _ +100 ATQ _ Attaquez 2 fois _ Piochez 2 cartes _ +3 PO ce tour-ci _ Votre adversaire se défausse de 2 cartes (1 seul choix possible) → active [{"op":"chooseOne","labels":["+150 PV à une carte","+100 ATQ à une carte","Une carte attaque 2 fois","Piocher 2 cartes","+3 pièces ce tour-ci","L’adversaire se défausse de 2 cartes"],"options":[[{"op":"modify","target":"chosenAlly","hp":150}],[{"op":"modify","target":"chosenAlly","atk":100}],[{"op":"extraAttack","target":"chosenAlly"}],[{"op":"draw","count":2}],[{"op":"coinBonus","amount":3}],[{"op":"discardRandom"},{"op":"discardRandom"}]]}]
- **Princesse Daisy** (`mb-princesse-daisy`) — « Enlever cette pierre ?! Vous êtes complètement loufe ! » : Si la carte « Collier de Daisy » se trouve dans une main, 1 cimetière ou sur une carte, il s'équipe directement sur le cou de Daisy. Tu vas pas porter ce collier toute TA vie quand même ! → onPlay [{"op":"if","cond":{"anywhere":"mb-le-collier-de-daisy"},"effects":[{"op":"discardCards","target":"named","ids":["mb-le-collier-de-daisy"]},{"op":"schedule","target":"self","times":99,"in":1,"effects":[{"op":"modify","target":"previous","hp":250},{"op":"coinBonus","amount":5,"keep":true}]}]}]
- **Princesse Daisy** (`mb-princesse-daisy`) — « Oh on m'a abandonnée *Oh.. Ow ! ...* » : Votre adversaire doit abandonner 1 carte de sa main. → onPlay [{"op":"pickCards","who":"opponent","count":1,"exactly":true},{"op":"discardCards","target":"previous"}]
- **Princesse Daisy** (`mb-princesse-daisy`) — « Vous faites quoi ce soir vous deux ? ;p » : Ramène les couples existants dans votre main. → onPlay [{"op":"fetch","ids":["mb-mario-luigi"],"zones":["deck","anyGraveyard"]}]
- **Roi-Koopa** (`mb-roi-koopa`) — « *Sir votre pizza* Gardez-la au chaud ! » : Koopa a sa pizza, il peut donner +100 ATQ à 2 de vos cartes et s'octroie une part à +50 ATQ. Miam miam → onPlay [{"op":"modify","target":"chosenAlly","count":2,"atk":100},{"op":"modify","target":"self","atk":50}]
- **Roi-Koopa** (`mb-roi-koopa`) — « Mais.. Où est ma pizza ? » : Koopa n'a plus sa pizza, il peut donner +100 PV à 2 de vos cartes et perd -50 PV. J'ai faim.. → onPlay [{"op":"modify","target":"chosenAlly","count":2,"hp":100},{"op":"damage","target":"self","amount":50}]
- **Roi-Koopa** (`mb-roi-koopa`) — « Ça vaa la prison.. Maître lédiLezard du cabinet lédiLezard.. Contodactilo et.. Cohen.. IGNOBLE GGLAIRE ! » : Les avocats arrivent.. Au prochain tour vous prenez les 10 PIÈCES de votre adversaire. → onPlay [{"op":"nextIncome","who":"opponent","give":10}]
- **Spike** (`mb-spike`) — « Ah ! Ne l'écoutez pas cousin ! Y'a pas 1g de matière grise là d'dans ! » : Si « Iggy » et « Spike » se retrouvent sur le terrain, ils gagnent +50 PV. → passive [{"op":"aura","who":"allies","filter":{"ids":["mb-iggy","mb-spike"]},"hp":50,"if":{"allyOnBoard":"mb-iggy"}}]
- **Yoshi a.k.a la masquotte royale** (`mb-yoshi`) — « Bweuaaah !! » : Grâce à la mascotte royale vous pouvez vous défausser de votre main pour REPIOCHER le même nombre de cartes + 1 bonus. De plus, vous boostez « Daisy » et « Mario&Luigi » de +30 PV / +30 ATQ ; si « Roi-Koopa » est sur le terrain vous le mordez, lui infligeant saignement -30 PV/t jusqu'à ce qu'il meure. → onPlay [{"op":"modify","target":"allAllies","filter":{"ids":["mb-princesse-daisy","mb-mario-luigi"]},"hp":30,"atk":30},{"op":"status","target":"all","filter":{"ids":["mb-roi-koopa","mb-roi-koopa-transforme"]},"status":"poison","amount":30},{"op":"chooseOne","labels":["Défausser ma main et repiocher autant de cartes + 1","Garder ma main"],"options":[[{"op":"discardHand"},{"op":"draw","count":{"previous":1}},{"op":"draw","count":1}],[{"op":"none"}]]}]
- **Il a une b-bo-bombe** (`mb-il-a-une-b-bo-bombe`) — « Bombe ?! » : Mario a sorti l'artillerie lourde, si vous êtes face à « Koopa » celui-ci perd l'un de ses effets (celui de votre choix) ET vous infligez -50 PV pendant 3 tours à TOUTES les cartes adverses. → active [{"op":"loseEffects","target":"allEnemies","filter":{"ids":["mb-roi-koopa","mb-roi-koopa-transforme"]},"choose":true},{"op":"status","target":"allEnemies","status":"poison","amount":50,"turns":3}]
- **La grosse berta** (`mb-la-grosse-berta`) — « Les turbo-pompes ! Prenez les cartouches et claquez les talons ! » : Vous avez charge. Vous pouvez donner la « charge » à 1 de vos cartes. → passive [{"op":"haste"}]
- **La grosse berta** (`mb-la-grosse-berta`) — « Viens la chercher mon joli » : Si le « collier de Daisy » est dans un cimetière ou dans la main adverse, il passe dans la vôtre. → onPlay [{"op":"fetch","ids":["mb-le-collier-de-daisy"],"zones":["anyGraveyard","enemyHand"]}]
- **La grosse berta** (`mb-la-grosse-berta`) — « Viens là mon canari » : Lorsque vous subissez des dégâts vous infligez -30 PV en plus de vos dégâts. → onAttacked [{"op":"damage","target":"attacker","amount":30}]
- **Les deux gars du fond** (`mb-les-deux-gars-du-fond`) — « Entre Juicy-P et la GaypRide et le Pack de C-4 ... Je n'sais plus quoi penser .. mdr » : Vous pouvez échanger jusqu'à 2 cartes de votre terrain avec celles de votre adversaire. Désolé.. Lorsque vous mourez, vous infligez : -90 PV à la carte de votre choix. → onPlay [{"op":"swapSides","count":2}]
- **Roi Koopa (transformé)** (`mb-roi-koopa-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Roi-Koopa » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["mb-roi-koopa"]}]
- **Roi Koopa (transformé)** (`mb-roi-koopa-transforme`) — « Atoutalors Aligator » : Vous saignez vos cibles, leur infligeant une hémorragie : -50 PV/tour. → onAttack [{"op":"status","target":"defender","status":"poison","amount":50}]
- **Roi Koopa (transformé)** (`mb-roi-koopa-transforme`) — « Sang froid de reptile » : Vous récupérez 70 PV / 3 tours. → startOfTurn [{"op":"every","turns":3},{"op":"heal","target":"self","amount":70}]
- **Roi Koopa (transformé)** (`mb-roi-koopa-transforme`) — « On dit toujours.. que les femmes n'oublient jamais leur premier rdv avec un lézard » : Si « Daisy » ou son collier sont sur le terrain ou dans un cimetière ils viennent dans votre main. → onPlay [{"op":"fetch","ids":["mb-princesse-daisy","mb-le-collier-de-daisy"],"zones":["anyGraveyard","enemyBoard"]}]
- **Un p'tit singe** (`mb-un-p-tit-singe`) — « Patron .. Est-c'que ça va ? *Skapeli ?* » : Transforme une carte de votre choix en un singe ridicule : +10 PV/+10 ATQ ; de plus MOITIÉ de stats pour « Roi-Koopa ». → onPlay [{"op":"setStats","target":"chosen","atk":10,"hp":10},{"op":"loseEffects","target":"previous"},{"op":"scale","target":"all","filter":{"ids":["mb-roi-koopa","mb-roi-koopa-transforme"]},"atkPct":-50,"hpPct":-50}]

### Pinocchio

- **Féline & Renard** (`pi-feline-renard`) — « Il faut enterrer ton or sous l'arbre » : Votre adversaire vous écoute et plante 5 de ses pièces, il en est privé au prochain tour. Au second tour, elles vont dans votre banque. → onPlay [{"op":"nextIncome","who":"opponent","give":5}]
- **Gepetto a.k.a le vieux sec** (`pi-gepetto`) — « Fabricant de pantins » : Si « Gepetto » n'est pas tué au bout de 3 tours, vous prenez le contrôle d'une carte adverse avec 150 PV ou moins. → onPlay [{"op":"schedule","in":3,"while":"onBoard","effects":[{"op":"control","target":"chosenEnemy","filter":{"maxHp":150}}]}]
- **Gepetto a.k.a le vieux sec** (`pi-gepetto`) — « Pinocchio, tu ne dois pas sortir le soir. Non.. Tu es un pantin ! » : Pinocchio est privé de sortie et de dessert ! Et de Wifi et de téléphone ! « Pinocchio » gagne : +60 PV / +40 ATQ. → onPlay [{"op":"modify","target":"allAllies","filter":{"ids":["pi-pinocchio"]},"atk":40,"hp":60}]
- **Lorenzini (humain)** (`pi-lorenzini-humain`) — « Maître des pantins » : Prend le contrôle d'une carte adverse sur le terrain pendant 1 tour. (1 seule fois) → onPlay [{"op":"control","target":"chosenEnemy","turns":1}]
- **Lorenzini (humain)** (`pi-lorenzini-humain`) — « Vendez-moi votre atelier Jépeto Pressons ! » : Lorenzini soudoie vos alliés qui ont moins de charisme que lui : +20 ATQ à chacun. → onPlay [{"op":"modify","target":"otherAllies","filter":{"maxAtk":59},"atk":20}]
- **Lorenzini (transformé)** (`pi-lorenzini-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Lorenzini (humain) » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["pi-lorenzini-humain"]}]
- **Lorenzini (transformé)** (`pi-lorenzini-transforme`) — « Lorenzini est un monstre » : Une saloperie de cachalot, avec son corps de 52,78 tonnes, il inflige 100 de dégâts à TOUTES les cartes 2/t. (le tirage se fait aux dés) → startOfTurn [{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"damage","target":"otherAllies","amount":100}]},{"min":4,"max":6,"effects":[{"op":"damage","target":"allEnemies","amount":100}]}]},{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"damage","target":"otherAllies","amount":100}]},{"min":4,"max":6,"effects":[{"op":"damage","target":"allEnemies","amount":100}]}]}]
- **Pinocchio** (`pi-pinocchio`) — « Gros mytho » : Grâce à Gépéto vous pouvez mentir sans retenue et choisir de placer (ou non) votre prochaine carte sur le terrain face cachée. → onPlay [{"op":"chooseOne","labels":["Poser ta prochaine carte personnage face cachée","La poser normalement"],"options":[[{"op":"nextFaceDown"}],[]]}]
- **Pinocchio** (`pi-pinocchio`) — « Fiche-lui la paix, tête de bois » : D'un bon crochet Pinocchio étourdit sa cible jusqu'au prochain tour ; de plus si « Lorenzini » est sur le terrain il perd -60 PV. (transformé ou humain) effet permanent → onAttack [{"op":"status","target":"defender","status":"stunned","turns":1},{"op":"damage","target":"all","filter":{"ids":["pi-lorenzini-humain","pi-lorenzini-transforme"]},"amount":60}]

### Postman

- **Aby** (`pm-aby`) — « *Aby ! La maison brûle ! * Oui c'est moi qu'est mis le feu » : Vous brûlez 1 terrain adverse. → onPlay [{"op":"destroy","target":"chosenEnemyCard","filter":{"category":"terrain"}}]
- **Aby** (`pm-aby`) — « Amour pour le Postman » : Lors de son arrivée, Aby SOIGNE toutes vos cartes de 40 PV. → onPlay [{"op":"heal","target":"allAllies","amount":40}]
- **Bill a.k.a le mulet** (`pm-bill`) — « Il n'y aura ni fuite ni cachette ! Nous nous battrons comme si notre dernier repas en dépendait Bill » : Si « Postman » est sur le terrain ou dans un cimetière, Bill voit ses STATS triplées *SUPERMULET-2* → onPlay [{"op":"if","cond":{"onBoard":["pm-shakespear"]},"effects":[{"op":"scale","target":"self","atkPct":200,"hpPct":200}],"else":[{"op":"if","cond":{"inGraveyard":["pm-shakespear"]},"effects":[{"op":"scale","target":"self","atkPct":200,"hpPct":200}]}]}]
- **Colonel Guetti** (`pm-colonel-guetti`) — « *Tu vois l'Colonel Guetti qui suit le général comme son ombre ? Il est le dernier homme à avoir défié notre chef. Mais il ne l'a pas tué, d'abord il lui a coupé la langue, ensuite il lui a coupé les couilles ! Et depuis le vieux Guetti passe son temps à le suivre comme un chien ROMPÉ !* » : Si « Le Général-Bethléem » est sur le terrain, Colonel-Guetti gagne +50 ATQ et perd -50 PV. De plus, si « The Postman » est sur le terrain, C.Guetti peut attaquer 2x. → passive [{"op":"aura","who":"self","atk":50,"hp":-50,"if":{"onBoard":["pm-general-bethleem"]}},{"op":"multiAttack","count":2,"if":{"onBoard":["pm-shakespear"]}}]
- **Courrier 18** (`pm-courrier-18`) — « *Bon, ça suffit ! Nous on veut pas d'emmerdes* Moi non plus Monsieur » : Le courrier 18 peut attaquer pendant 3 tours SANS subir de dégâts en retour. → passive [{"op":"noRetaliation","firstTurns":3}]
- **Courrier 18** (`pm-courrier-18`) — « C'que Ford a fait était mal ! Vous voulez danser =D ? *veeeeent* » : Le courrier 18 a le seum, si « Ford-Lincoln-Mercury » et « Postman » sont sur le terrain ils sont étourdis pendant 2 tours. → onPlay [{"op":"status","target":"all","filter":{"ids":["pm-ford-lincoln-mercury","pm-shakespear"]},"status":"stunned","turns":2}]
- **Ford-Lincoln-Mercury** (`pm-ford-lincoln-mercury`) — « Mon nom de baptême c'est Jhon-Stevens, mais j'l'ai changé car j'aimerais conduire des voitures » : Le jeune Ford veut maintenant distribuer le courrier, il devra échapper aux Olnistes. Choisissez 1 carte, vous pouvez copier son ATQ ou ses PV, ou les donner à 1 de vos cartes alliées. → onPlay [{"op":"chooseOne","labels":["Copier l’ATQ d’une carte","Copier les PV d’une carte"],"options":[[{"op":"mark","target":"chosen","filter":{"notIds":["pm-ford-lincoln-mercury"]}},{"op":"copyStats","target":"chosenAlly","model":"marked","only":"atk"}],[{"op":"mark","target":"chosen","filter":{"notIds":["pm-ford-lincoln-mercury"]}},{"op":"copyStats","target":"chosenAlly","model":"marked","only":"hp"}]]}]
- **Général-Bethléem** (`pm-general-bethleem`) — « Hannibal ad Portas .. Hannibal est à nos portes ! Acceptable ! *général ?* J'ai dit acceptable capitaine ! Je veux des races pures .. » : Le général inflige des dégâts à TOUS ses ennemis à chacune de ses attaques. → passive [{"op":"splash","who":"others","pct":100}]
- **Général-Bethléem** (`pm-general-bethleem`) — « Et tu sais c'qui nous rendait grands ? Les « je peux » Et vous aviez le temps pour une pièce ? Je recrute ! » : Lorsque le général passe sous les 130 PV il peut attaquer x2 fois. → passive [{"op":"multiAttack","count":2,"if":{"selfHpBelow":130}}]
- **Le gars sûr** (`pm-le-gars-sur`) — « *Le général l'a pas vu, mais j'suis sûr que t'as un peu d'sang nègre* » : Pour chaque dégât subi, cette carte restaure +20 PV à TOUTES vos cartes. → onDamaged [{"op":"heal","target":"allAllies","amount":20}]
- **Le traitre** (`pm-le-traitre`) — « Mon armée ? .. Mon armée .. J'adore comme ça sonne ! J'l'ai attrapé ! ... X_X » : Lorsqu'il meurt « Le traître » donne l'alerte et vous permet de vous emparer de la carte ayant éliminé celle-ci. → onDeath [{"op":"control","target":"event"}]
- **Le vieux postier** (`pm-le-vieux-postier`) — « *Vous savez monter à cheval ?* Non et j'marche pas très bien non plus *Pourquoi vous êtes là alors ?* Je sais des choses » : Le vieux a du vécu et connaît les points faibles de ses ennemis, ce qui lui permet 1/2 d'infliger le DOUBLE de ses dégâts. → passive [{"op":"attackBonusVs","multiplier":2,"alternate":true}]
- **Le vieux postier** (`pm-le-vieux-postier`) — « Une taffe ? *Non merci et surtout montrez pas ça aux gosses !* » : Choisissez 1 carte adverse : -50 PV. → onPlay [{"op":"damage","target":"chosenEnemy","amount":50}]
- **Lieutnant du 8** (`pm-lieutnant-du-8`) — « Vous pouvez r'garder un film ou dormir ; mais demain vous courrez en uniforme avec le paquetage, 20 miles ! » : Vos adversaires sont affaiblis par le paquetage, au prochain tour : -30 ATQ. → onPlay [{"op":"modify","target":"allEnemies","atk":-30,"turns":1}]
- **Sort - Mardi...Mardi soir** (`pm-sort-mardi-mardi-soir`) — « Le jour du seigneur à Jéopardy, on va r'garder ça ! » : TOUT le monde regarde le programme avec enthousiasme. Personne ne peut attaquer pendant 2 tours. → active [{"op":"status","target":"allAllies","status":"stunned","turns":1},{"op":"schedule","in":1,"effects":[{"op":"status","target":"allAllies","status":"stunned","turns":1}]},{"op":"schedule","who":"opponent","in":1,"times":2,"effects":[{"op":"status","target":"allEnemies","status":"stunned","turns":1}]},{"op":"watch","on":"onAllyPlayed","filter":{"category":"character"},"turns":2,"effects":[{"op":"status","target":"event","status":"stunned","turns":1}]},{"op":"watch","on":"onEnemyPlayed","filter":{"category":"character"},"who":"opponent","turns":3,"effects":[{"op":"status","target":"event","status":"stunned","turns":1}]}]
- **Sort - Mardi...Mardi soir** (`pm-sort-mardi-mardi-soir`) — « Les grains à travers le sablier s'écoulent les jours de notre vie » : Le temps est compté pour TOUT le monde. Dans 4 tours, TOUTES les cartes sur le terrain subiront -40 PV. → active [{"op":"schedule","in":4,"effects":[{"op":"damage","target":"all","amount":40}]}]
- **Shakespear a.k.a The Postman** (`pm-shakespear`) — « Vous n'êtes même pas général, vous n'êtes même pas un bon peintre » : « Général-Béthleem » se fait rabaisser comme un caca, il perd ses effets et 50% de ses stats. → onPlay [{"op":"status","target":"all","filter":{"ids":["pm-general-bethleem"]},"status":"silence"},{"op":"scale","target":"all","filter":{"ids":["pm-general-bethleem"]},"atkPct":-50,"hpPct":-50}]
- **Shakespear a.k.a The Postman** (`pm-shakespear`) — « J'invoque la loi 7 des lois du 8 ! Tout homme peut provoquer le chef en duel. Je prends la tête du clan ! » : Vous êtes IMMUNISÉ contre les effets. → onPlay [{"op":"status","target":"self","status":"immune"}]
- **Sheriff Brisco** (`pm-sheriff-brisco`) — « Vous allez nous coûter quelques bols de soupe et quelques coeurs brisés mais je veillerai à ce que ça n'aille pas plus loin » : Le Sheriff est vénère et en a marre des squatteurs dans le village, armé de son pompe il peut cibler 2 cibles en même temps. → passive [{"op":"multiAttack","count":2}]
- **Sheriff Brisco** (`pm-sheriff-brisco`) — « J'ai dit 1 ! *Une..* Jamais entendu parler de lui 2 ! 3... *Iren Marsh !* » : Bingo ! Tu rentres ! Lancer de dés : 1-3 : piochez le nombre de cartes / 4-6 : NADA. → onPlay [{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"draw","count":{"roll":1}}]}]}]
- **Térébenthine** (`pm-terebenthine`) — « Mieux que d'la térébenthine Bill, mais l'goût est l'même =S Alors ? Tu t'décides ?! » : Rend +50 PV à TOUTES vos cartes. → active [{"op":"heal","target":"allAllies","amount":50}]
- **Térébenthine** (`pm-terebenthine`) — « C'est c'qui m'plaît chez mon bidet C'est l'meilleur ! » : Ressuscite vos 3 dernières cartes détruites ou enlevées du terrain. → active [{"op":"revive","count":3,"from":"graveyard","to":"board","order":"last"}]

### Qui veut la peau de Roger Rabbit

- **Angelo** (`rr-angelo`) — « Écoute-moi gros plein d'viande ! Je n'travaille pas pour les Toons ! Pigé » : Choisissez une carte adverse sur le terrain, elle passe de votre côté. → active [{"op":"control","target":"chosenEnemy"}]
- **Angelo** (`rr-angelo`) — « *Mmmffhh.. C'est quoi son problème ?!* » : Angelo se pose des questions. La bouche pleine d'oeufs il postillonne sur TOUTES les cartes du monde de « Roger-Rabbit » leur infligeant -20 PV. → active [{"op":"damage","target":"all","filter":{"set":"roger-rabbit"},"amount":20}]
- **Sort - Baby-Erman** (`rr-sort-baby-erman`) — « Mon cigare .... OuUiiIiiInnNNnnNn !!! » : Ça chiale sec, cette raclure de Baby fait des caprices de chiottard. Vous pouvez sortir du terrain une carte ayant 70 PV ou moins. → active [{"op":"destroy","target":"chosen","filter":{"maxHp":70}}]
- **Benny a.k.a vieux taco** (`rr-benny`) — « *Benny c'est toi ?* Sors-moi d'là roger ! » : Votre adversaire paye la caution de Benny, il vous donne 1 PO pour ce tour. → onPlay [{"op":"stealCoins","amount":1}]
- **Benny a.k.a vieux taco** (`rr-benny`) — « Drive By ! » : Vous pouvez placer 1 de vos cartes dans Benny le taxi, tant que votre carte est avec Benny elle peut attaquer et gagne +50 ATQ, de plus elle profite des 200 PV de Benny. Lorsque Benny meurt, votre carte passager meurt avec lui. Accident X_X ... → onPlay [{"op":"modify","target":"chosenAlly","atk":50,"hp":200,"filter":{"notIds":["rr-benny"]}},{"op":"link","target":"previous"}]
- **Bois se verre** (`rr-bois-se-verre`) — « Je ne veux pas d'ce verre *Il ne veut pas de ce verre* Tu veux ! Je veux pas ! Tu veux ! JE veux pas ! Tu veux pas ! JE veux ! Tu veux pas ! Je veux ! Donne, écoute ! Quand je dis je veux, ça veut dire je veux ! » : Vous forcez la carte adverse avec le plus d'ATQ à infliger ses dégâts aux POINTS DE VIE de votre adversaire. → active [{"op":"hitOwnPlayer","target":"highestAtkEnemy"}]
- **Droopy** (`rr-droopy`) — « 'Tention à la marche.. Mons'ch'ieur Bonne journée.. Mons'ch'ieur » : Lorsque « Droopy » arrive sur le terrain, toutes les cartes adverses sont étourdies pour les 2 prochains tours. → onPlay [{"op":"status","target":"allEnemies","status":"stunned","turns":2}]
- **Eddie Vaillant** (`rr-eddie-vaillant`) — « Vous avez cherché à Walla Walla ? Couca Mounga ? Il paraît que Cocomo est très chouette à cette période de l'année » : Ressuscite 1 carte de votre cimetière et jusqu'à 5 de type TOON. → onPlay [{"op":"revive","count":1,"from":"graveyard","to":"board","order":"chosen"}]
- **Eddie Vaillant** (`rr-eddie-vaillant`) — « Eh mon vieux est-c'que j'ai l'air d'un sténographe ?! » : Booste TOUS les TOONS : +70 PV / +50 ATQ. → onPlay [{"op":"modify","target":"all","filter":{"role":"toon"},"atk":50,"hp":70}]
- **Eddie Vaillant** (`rr-eddie-vaillant`) — « 50$.. Et où est le reste ?! *Quand j'aurai fini mon boulot d'filature* » : Tant que cette carte reste sur le terrain vous volez -20 POINTS DE VIE / tour au JOUEUR ADVERSE. → startOfTurn [{"op":"damagePlayer","amount":20},{"op":"healPlayer","amount":20}]
- **Ercka-Maroon** (`rr-ercka-maroon`) — « Le plus marrant c'est que.. Il travaille pour des cacahuètes » : Après chaque attaque, « Ercka-Maroon » perd : -10 ATQ / -10 PV. → afterAttack [{"op":"modify","target":"self","atk":-10,"hp":-10}]
- **La machine infernale du Juge** (`rr-la-machine-infernale-du-juge`) — « Toon Ville va être rayée de la carte en quelques minutes ! » : _ Détruit les cartes de type « toon » des mains et terrains. _ La machine du Juge peut abriter 1 carte sur son poste en hauteur, cette carte gagne : +50 ATQ / +100 PV. _ Toutes vos cartes infligent le double de vos dégâts sur les cartes de type « transformées ». _ Lorsque la machine est détruite elle inflige -170 PV à toute la table adverse. → onPlay [{"op":"destroy","target":"all","filter":{"role":"toon"}},{"op":"discardHand","who":"both","filter":{"role":"toon"}},{"op":"modify","target":"chosenAlly","atk":50,"hp":100,"filter":{"notIds":["rr-la-machine-infernale-du-juge"]}}]
- **La trempette** (`rr-la-trempette`) — « *C'est la.. TREMPETTTTTTTE !* C'est exact ma chère assez de trempette pour rayer Toon-Ville de la surface de la terre ! 20.000L de trempette chauffée et pressurisée ! » : L'arme du Juge de Mort se déverse sur le terrain, si le Juge est présent (humain ou transformé) il gagne +100 PV. De plus, TOUTES les cartes de type « TOON » meurent ainsi que les terrains « TOON-VILLE ». → active [{"op":"modify","target":"all","filter":{"ids":["rr-le-juge-de-mort-humain","rr-le-juge-de-mort-transforme"]},"hp":100},{"op":"destroy","target":"all","filter":{"role":"toon"}},{"op":"destroyWhere","ids":["te-terrain-toon-ville"]}]
- **Le Juge de mort (humain)** (`rr-le-juge-de-mort-humain`) — « On..rase..gratis.. » : Oblige vos adversaires à vous attaquer. → passive [{"op":"taunt"}]
- **Le Juge de mort (humain)** (`rr-le-juge-de-mort-humain`) — « La paRade de Bugs-Bunny, voilà un choix tout à fait loufoque pour une bande d'ivrognes. Il est ici ! » : Le Juge cherche le lapin, il utilise de la trempette et blesse TOUS les ennemis qui le touchent : -20 PV/t. De plus « Roger Rabbit » meurt s'il est sur le terrain. → onAttacked [{"op":"status","target":"attacker","status":"poison","amount":20}]
- **Le Juge de mort (transformé)** (`rr-le-juge-de-mort-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Le Juge de mort (humain) » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["rr-le-juge-de-mort-humain"]}]
- **Le Juge de mort (transformé)** (`rr-le-juge-de-mort-transforme`) — « Tu te souviens de moi EDDY ?! Lorsque j'ai tué ton frère je parlais plutôt Comme CAAAAA !!!! » : Pris de frénésie, Le Juge achève ses cibles à la MOINDRE blessure. → passive [{"op":"cycleLethal","every":1}]
- **Les Fouines** (`rr-les-fouines`) — « Fouillez la baraque les mecs » : Votre adversaire vous montre sa main. → onPlay [{"op":"lookAtHand"}]
- **Les Fouines** (`rr-les-fouines`) — « Fais très attention Vaillant, ou on te met toi et ta lessive à sécher Ah-Ah *Allez venez les mecs, on fout l'camp* » : Lorsqu'une fouine meurt, les autres gagnent : +10 PV / +10 ATQ. → onBodyDeath [{"op":"modify","target":"self","atk":10,"hp":10}]
- **T'es pas mal en pinguoin** (`rr-t-es-pas-mal-en-pinguoin`) — « T'as l'mot d'passe ? *Walt Disney m'envoie* Petit Malin ! GgnEuh ! » : Vous pouvez réorganiser les 4 prochaines cartes de la pioche SANS que votre adversaire ne les voie. → active [{"op":"reorder","look":4}]

### Rasta Rockett

- **Un type fier** (`rk-un-type-fier`) — « Règle de la carte » : Se joue face cachée, retournez-la lors de la 1ère utilisation et conservez-la jusqu'à utiliser le 2ème effet. → passive [{"op":"faceDown"}]
- **Un type fier** (`rk-un-type-fier`) — « Eh les Jamaïcains, vous êtes à votre place ici j'vous conseille fissa de retourner d'où vous venez » : CONTRE-SORT → onEnemyPlayed [{"op":"trap","keep":true},{"op":"counterPlay","to":"graveyard"}]
- **Un type fier** (`rk-un-type-fier`) — « Viens par là toi ! Dis moi c'que tu vois ?! « Je vois ... » Je vois un type FIER ! « Oui.. » Je vois un type FORT ! « Un type Fort ! .. » » : COURBE-SORT → onEnemyPlayed [{"op":"trap","when":"open"},{"op":"hijack"}]

### Rien à perdre

- **Charly** (`rp-charly`) — « D'où tu es l'ami ? *de Londres* Moi aussi mylord ! *c'est vrai ? Allez montez, je vous emmène en Wroute ! Ow c'est super!* » : « Rig » et « Charly » forment un duo compétent, s'ils sont réunis leurs STATS sont doublées. → passive [{"op":"aura","who":"self","hp":220,"atk":80,"if":{"allyOnBoard":"rp-rig"}},{"op":"aura","who":"allies","filter":{"ids":["rp-rig"]},"hp":200,"atk":80}]
- **Le dépaneur fou** (`rp-le-depaneur-fou`) — « Salut E-Arl ! » : Lorsque vous arrivez sur le terrain, vous infligez -30 PV à TOUTES les cartes. → onPlay [{"op":"damage","target":"all","amount":30}]
- **Gardien de nuit** (`rp-gardien-de-nuit`) — « *I'm a winner I'm a winner..* » : Le gardien bloque l'accès, au prochain tour la carte adverse ayant l'ATQ la plus élevée ne pourra attaquer. → onPlay [{"op":"status","target":"highestAtkEnemy","status":"stunned","turns":1}]
- **Gardien de nuit** (`rp-gardien-de-nuit`) — « *Hey there Lonely Giiiiiirl.. Lonely Giiirl* » : Vous pouvez charger. → passive [{"op":"haste"}]
- **Nick Beam** (`rp-nick-beam`) — « Y t'en faut toujours plus.. Tu m'as pris pour un con seulement Nick Beam il aime pas qu'on le prenne pour un con » : Vous avez la charge. 1/2 tours Nick inflige la moitié de ses dégâts aux cartes adjacentes de sa cible. → passive [{"op":"haste"}]
- **Nick Beam** (`rp-nick-beam`) — « Un pauvre con illettré qui s'est réveillé un beau jour et qui a réalisé qu'il n'était rien d'autre qu'une sinistre sombre et lamentable merde » : Humiliation TOTALE, tous les 2 tours, Nick attaque les POINTS DE VIE adverses. → startOfTurn [{"op":"every","turns":2},{"op":"status","target":"self","status":"precision","turns":1}]
- **Rig** (`rp-rig`) — « Eh c'est par ici qu'ça s'passe ! » : Provoque les adversaires sur le terrain, les forçant à vous attaquer : +20 ATQ/adversaire provoqué. → passive [{"op":"taunt"}]
- **Rig** (`rp-rig`) — « Il est où ce portefeuille bien rempli ? Donne-le-moi, y m'faut c'putain d'portefeuille Caroline. Donne-le-moi ma salope » : Rig fait chialer ses adversaires et les immobilise pour 1 tour. Vous gagnez +20 PV / adversaire immobilisé. → onPlay [{"op":"status","target":"allEnemies","status":"stunned","turns":1},{"op":"modify","target":"self","hp":{"n":20,"per":{"who":"enemies"}}}]
- **Terrens a.k.a T** (`rp-terrens`) — « On est venus s'mettre dans la MEEEEEEEEEEEEEERDE ! Ta tire, tes clés ton fric et qu'ça saute ! T'as entendu c'que j'ai dit ?! » : Vous volez +20 PV / +10 ATQ à TOUTES les cartes adverses sur le terrain. → onPlay [{"op":"drain","target":"allEnemies","hp":20,"atk":10}]
- **Terrens a.k.a T** (`rp-terrens`) — « Ça c'est un flingue alors c'est pas le moment de jouer au CON Blanche Neige ! Ehh Mac Keller moi causer à toi ! » : Vous êtes armé et pouvez Charger. → passive [{"op":"haste"}]
- **Zippy** (`rp-zippy`) — « *On dirait des crottes, on dirait des p'tits tas d'merdes, on dirait que ton Zippy se promène en coulant un bronze partout où y passe* » : Zippy est le bonhomme biscuit de la marque HaydiHo, après chaque action il sème des pépites pour ses alliés qui récupèrent +30 PV PAR action de Zippy. Zippy peut attaquer 2x. → passive [{"op":"multiAttack","count":2}]

### Shanghai Kid

- **À la tienne John !** (`sk-a-la-tienne-john`) — « Uno mas ! *Uno ma.. quoi ?* Uno mas ! Yayéti-Chabachu-Yaouétichapaju Nan John je veux plus boire, j'arrête.. *Uno mas ?* No mas John, no mas.. » : Pendant 3 tours les cartes adverses sont ivres et perdent la moitié de leurs PV au 2nd tour après leur entrée. → active [{"op":"watch","on":"onEnemyPlayed","filter":{"category":"character"},"who":"opponent","turns":4,"effects":[{"op":"schedule","target":"event","who":"opponent","in":2,"effects":[{"op":"scale","target":"previous","hpPct":-50}]}]}]
- **À la tienne John !** (`sk-a-la-tienne-john`) — « *Roy ? ROY ! .. Alors tu viens ?* Fifi ? « Uno mas ? .. Coucou cheval ! » » : Si « Roy O'Bannon » et « Shangaï-Kid » sont sur le terrain, ils gagnent : +100 PV / +100 ATQ. → active [{"op":"modify","target":"all","filter":{"ids":["sk-roy-o-bannon","sk-shangai-kid"]},"atk":100,"hp":100}]
- **Attaque de diligeance** (`sk-attaque-de-diligeance`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Attaque de diligeance** (`sk-attaque-de-diligeance`) — « *C'est ça l'train ?* ..... Bon d'accord.. On improvise comme d'habitude, on saute dans l'train, on prend l'pognon et on fout l'camp ça vous va ? Allez ! Remuez-vous les gars ! WALLACE ! Qu'est-c'que tu fais ?! *j'improvise !* Nan faux c'est pas comme ça qu'on improvise ! » : Vous êtes surpris par le plan de Roy, la prochaine carte que votre adversaire jouera pourra être remplacée par 1 carte de votre main (celle de votre choix OR terrain et sorts). → onEnemyPlayed [{"op":"trap"},{"op":"counterPlay","to":"hand"},{"op":"pickCards","count":1},{"op":"putPlay","target":"previous"}]
- **Lao Fang** (`sk-lao-fang`) — « Pardonnez-moi si je n'me prosterne pas *Calvin ! Cet homme est un.. Un traître* » : 1/3 vos attaques IGNORENT les points d'ATQ de votre cible. → passive [{"op":"noRetaliation","every":3}]
- **Lao Fang** (`sk-lao-fang`) — « Nous autres les Chinois Mr.Anderws.. On ne négocie qu'UNE seule FOIS ! » : 1/3 « Lao Fang » devient INTOUCHABLE. → passive [{"op":"untouchable","every":3}]
- **Lao Fang** (`sk-lao-fang`) — « Maintenant tu ne retourneras PLUS en Chine ! » : « Shangaï-Kid » et « Princesse PeyPey » voient leurs stats diminuées de 50%. → onPlay [{"op":"scale","target":"all","filter":{"ids":["sk-shangai-kid","sk-princesse-peypey"]},"atkPct":-50,"hpPct":-50}]
- **Le chef de tribu** (`sk-le-chef-de-tribu`) — « *Haw* Haw ! *Ow* Ow ! Mitchûni ! *Michûni chikudno!* Michûni .. chikudno .. Chikudno ! » : Le chef de tribu vous remercie pour avoir sauvé sa seconde fille contre la tribu rivale. En récompense, vous choisissez 1 de vos cartes, elle gagne : +100 PV / +60 ATQ. Également, TOUTES vos cartes du monde de « Shangaï-Kid » gagnent : +150 PV / +100 ATQ. → active [{"op":"modify","target":"chosenAlly","hp":100,"atk":60},{"op":"modify","target":"allAllies","filter":{"set":"shanghai-kid"},"hp":150,"atk":100}]
- **Marchal Natan Van Cleef** (`sk-marchal-natan-van-cleef`) — « Et je conseille à l'ordUUre qu'est avec toi d'en faire autant ! » : Van Cleef est vénère : lorsqu'il inflige des dégâts, il blesse la carte adverse la plus proche de sa cible, lui infligeant la moitié de ses dégâts. → passive [{"op":"splash","who":"nearest","pct":50}]
- **Marchal Natan Van Cleef** (`sk-marchal-natan-van-cleef`) — « Mais c'est la Shangaï KID ! » : Van Cleef inflige le DOUBLE de ses dégâts à « Roy O'bannon » et « Shangaï Kid ». → passive [{"op":"attackBonusVs","filter":{"ids":["sk-roy-o-bannon","sk-shangai-kid"]},"multiplier":2}]
- **Marchal Natan Van Cleef** (`sk-marchal-natan-van-cleef`) — « *Oui nous avons l'or* VOTRE or ? » : Au prochain tour vous aurez 3 PIÈCES supplémentaires. → onPlay [{"op":"nextIncome","add":3}]
- **Princesse PeyPey** (`sk-princesse-peypey`) — « Je vous en prie relevez-vous ! Ne vous prosternez pas ! Debout ! » : Vos adversaires se prosternent et ne peuvent faire d'action pendant 1 tour. → onPlay [{"op":"status","target":"allEnemies","status":"stunned","turns":1}]
- **Princesse PeyPey** (`sk-princesse-peypey`) — « Et que fait-il au juste ? *Disons que c'est un genre de philanthrope, il aide les immigrants chinois à se remettre sur pied* » : Ramène 1 carte de votre cimetière et booste « Shangaï-Kid » & « Roy O'bannon » : +70 PV / +50 ATQ. → onPlay [{"op":"modify","target":"allAllies","filter":{"ids":["sk-shangai-kid","sk-roy-o-bannon"]},"atk":50,"hp":70},{"op":"revive","count":1,"order":"chosen"}]
- **Shangaï-Kid** (`sk-shangai-kid`) — « Qui a tué mon oncle ?! Qu.. QUI a fait ça ?! » : Chang Wayne rentre dans une colère sans précédent... BERSERK ! (1/3 tours, vous infligez le double de vos dégâts) → passive [{"op":"aura","who":"self","atkPct":100,"every":3}]

### Spoof Movie

- **Cendare** (`sm-cendare`) — « C'est pas la taille du bateau qui compte, c'est comment y bouge dans l'océan ! » : Cendare veut se faire respecter dans le ghetto, pour cela il va tabasser ses ennemis les plus faibles. Vous étourdissez vos cibles avec moins de 120 PV. → onAttack [{"op":"status","target":"defender","filter":{"maxHp":119},"status":"stunned","turns":1}]
- **Cendare** (`sm-cendare`) — « Même si on quittait le ghetto on serait toujours des esclaves quelque part dans nos coeurs... *MESSAGE !* » : Vous piochez 1 carte pour chacune de vos cartes qui vient à mourir ou être sortie du terrain. → onAllyDeath [{"op":"draw","count":1}]
- **Co-détenu fou** (`sm-co-detenu-fou`) — « Du porc mon frère ? » : Vieux bacon pourri et périmé, même les asticots n'en veulent pas ! Trop tard, pendant les 6 prochains tours tout ce qui a pour but de SOIGNER une carte lui infligera des DÉGÂTS à la place. → active [{"op":"healRule","mode":"invert","turns":6}]
- **Cure dent** (`sm-cure-dent`) — « File-moi une lame man ! File-moi une lame ! PUTAIN PLUS BAS ! Plus baaas .. Putain j'lui éclate l'os à c'con ! Ahah ! Combien y faut mettre ? « 5 $ mec ! » J'les ai les 5 ... Quoi ? Elle est pas bonne ma tune ? Man tu sais combien de savonnettes j'peux avoir ? Combien d'barres chocolatées ? Donne les cartes négros ! DONNE DONNE DONNE !!!! Comment tu vas p'tite pute ?! P* !!! » : Vous piochez les 5 prochaines cartes de la pioche adverse. BANGA → onPlay [{"op":"draw","count":5,"who":"opponentPile"}]
- **Le nettoyeur** (`sm-le-nettoyeur`) — « *Le nettoyeur !* Ah j'oubliais ! Et bonne journée *Il est fort !* » : Le nettoyeur connaît son travail, il ne laisse pas de traces, si « Guns&Liquor » est sur le terrain il vole les EFFETS et STATS de la carte avant de la détruire ; de plus si « Cendare » ou « Lock-Dog » sont sur le terrain ils perdent la MOITIÉ de leurs STATS. → onPlay [{"op":"copyEffects","target":"all","filter":{"ids":["sm-guns-liquor"]}},{"op":"drain","target":"all","filter":{"ids":["sm-guns-liquor"]},"atkPct":100,"hpPct":100},{"op":"destroy","target":"all","filter":{"ids":["sm-guns-liquor"]}},{"op":"scale","target":"all","filter":{"ids":["sm-cendare","sm-lock-dog-le-cauchemar-de-l-amerique"]},"atkPct":-50,"hpPct":-50}]
- **Lock-Dog "le cauchemar de l'amérique"** (`sm-lock-dog-le-cauchemar-de-l-amerique`) — « Ça va être Hiroshima et Negrozaki ! » : Quand vous jouez Lock-Dog, TOUTES les cartes sur le terrain subissent -30 PV. → onPlay [{"op":"damage","target":"all","amount":30}]
- **Lock-Dog "le cauchemar de l'amérique"** (`sm-lock-dog-le-cauchemar-de-l-amerique`) — « T'es jamais allé à centrale ? Taille ? 1.87 poulette Sexe ? Ouaiiis Negrooo » : Lorsqu'il meurt, Lock-Dog inflige -30 PV à TOUTES les cartes présentes sur le terrain. → onDeath [{"op":"damage","target":"all","amount":30}]
- **Moniteur auto-école** (`sm-moniteur-auto-ecole`) — « Bonjour je suis votre instructeur, mettez votre ceinture, réglez votre rétroviseur et allons-y.. Tournez à droite là .. Puis tournez à gauche.. Arrêtez-vous là.. Attendez ici DÉMARRE CONNARD ALLEZ DÉPÊCHE-TOI ROULE !!!! » : Au prochain tour toutes les cartes adverses coûteront 2 PO de plus. → onPlay [{"op":"costChange","who":"opponent","add":2,"turns":1}]
- **Pate Folle** (`sm-pate-folle`) — « Ouais c'est ça les gars ! Faites-le transpirer ! Belle exécution, ça vaut bien un 8 ! » : Si Pate Folle est présent au prochain tour et que vous possédez 8 PO ou + en banque vous gagnez le DOUBLE de PO. → onPlay [{"op":"schedule","in":1,"while":"onBoard","effects":[{"op":"if","cond":{"minCoins":8},"effects":[{"op":"coinBonus","amount":{"coins":1}}]}]}]
- **Pate Folle** (`sm-pate-folle`) — « Le docteur a dit que j'marcherai plus jamais T_T !!! *NoooOoon !! .. Lâche-MOI BOUFFON ! T'as jamais marché !* Ah ouais c'est vrai :D ! » : Attaque bélier, vous infligez vos dégâts aux PVJ à chaque attaque également. → passive [{"op":"splash","who":"player"}]
- **Guns&Liquor** (`sm-guns-liquor`) — « *Soda 5$ ! Donne-moi argent, donne-moi argent tout de suite ! Chemise !* » : Au prochain tour votre adversaire vous donnera 2 de ses PIÈCES. → onPlay [{"op":"nextIncome","who":"opponent","give":2}]
- **Le pasteur** (`sm-le-pasteur`) — « Ce que le seigneur.. veut qu'vous fassiez.. que vous vous montriez générEuuUux envers son église OoH » : Votre plafond passe à 12 pièces pendant 2 tours. → onPlay [{"op":"raiseCap","amount":2,"who":"me","turns":2}]
- **Le pasteur** (`sm-le-pasteur`) — « Comment s'fait-il que le pasteur roule dans une belle voiture Han ! N'dites rien ! J'ai dit... n'Diiilites rieeen OoOh » : Réduit 1 carte au silence pendant 1 tour. → onPlay [{"op":"status","target":"chosen","status":"silence","turns":1}]
- **Le pasteur** (`sm-le-pasteur`) — « Fais passer la quête dans l'allée droite. Dans l'allée droite je t'ai dit Négro ! » : Les 2 cartes à l'extrémité droite de la table s'affrontent. → onPlay [{"op":"fight","target":"rightmost"}]

### Terrains

- **Terrain - Désert** (`te-terrain-desert`) — « La sécheresse à perte de vue » : « Terrain-Désert » confère à TOUTES vos cartes du monde de : Shanghai Kid / Rien à perdre / The Postman : +20 ATQ / +10 PV. → passive [{"op":"aura","who":"allies","filter":{"set":"shanghai-kid"},"atk":20,"hp":10},{"op":"aura","who":"allies","filter":{"set":"rien-a-perdre"},"atk":20,"hp":10},{"op":"aura","who":"allies","filter":{"set":"postman"},"atk":20,"hp":10}]
- **Terrain - Ville** (`te-terrain-ville`) — « Downtown » : « Terrain-Ville » confère à TOUTES vos cartes du monde de : VISITEURS / HAROLD&KUMAR / THE MASK / DIE HARD / MARIO BROS / PHONE GAME / HOW HIGH / SPOOF MOVIE : +30 ATQ. → passive [{"op":"aura","who":"allies","filter":{"set":"les-visiteurs"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"harold-et-kumar"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"the-mask"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"die-hard"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"mario-bros"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"how-high"},"atk":30},{"op":"aura","who":"allies","filter":{"set":"spoof-movie"},"atk":30}]
- **Terrain - Fôret** (`te-terrain-foret`) — « Ça sent l'sapin ... » : « Terrain-Forêt » confère à TOUTES vos cartes du monde de : WILLOW / L'ÎLE MAGIQUE / JUMANJI / INDIANA-JONES : +20 PV / +20 ATQ. → passive [{"op":"aura","who":"allies","filter":{"set":"willow"},"atk":20,"hp":20},{"op":"aura","who":"allies","filter":{"set":"l-ile-magique"},"atk":20,"hp":20},{"op":"aura","who":"allies","filter":{"set":"jumanji"},"atk":20,"hp":20},{"op":"aura","who":"allies","filter":{"set":"indiana-jones"},"atk":20,"hp":20}]
- **Terrain - Maison** (`te-terrain-maison`) — « Ça s'cache dans les placards » : « Terrain-Maison » confère à TOUTES vos cartes du monde de : DENIS LA MALICE / CASPER / MAMAN, J'AI RATÉ L'AVION / CHÉRIE, J'AI RÉTRÉCI LES GOSSES : +40 PV. → passive [{"op":"aura","who":"allies","filter":{"set":"denis-la-malice"},"hp":40},{"op":"aura","who":"allies","filter":{"set":"casper"},"hp":40},{"op":"aura","who":"allies","filter":{"set":"maman-j-ai-rate-l-avion"},"hp":40},{"op":"aura","who":"allies","filter":{"set":"cheri-j-ai-retreci-les-gosses"},"hp":40}]
- **Terrain - Toon-Ville** (`te-terrain-toon-ville`) — « À nous les toons ! » : « Terrain-Toon-Ville » confère à TOUTES vos cartes du monde de : QUI VEUT LA PEAU DE ROGER RABBIT / ASTÉRIX ET OBÉLIX / DBZ / LES LASCARS : +30 PV / +10 ATQ. → passive [{"op":"aura","who":"allies","filter":{"set":"roger-rabbit"},"atk":10,"hp":30},{"op":"aura","who":"allies","filter":{"set":"asterix"},"atk":10,"hp":30}]

### The Mask

- **Charlie** (`tm-charlie`) — « J'nous ai réservé des places aux premières loges du CocoBongo Club ! » : Si « Charlie » n'est pas tué dans 3 tours vous jouerez gratuitement la prochaine carte de votre deck. → onPlay [{"op":"schedule","in":3,"while":"onBoard","effects":[{"op":"playTop"}]}]
- **Dorian (humain)** (`tm-dorian-humain`) — « Y dort déjà le Patron.. » : Vous endormez la carte adverse avec le plus d'ATQ pour 2 tours. → onPlay [{"op":"status","target":"highestAtkEnemy","status":"asleep","turns":2}]
- **Dorian (humain)** (`tm-dorian-humain`) — « *Les flics sont venus ce matin.. Ils avaient vraiment envie de fermer le club* » : Le club est fermé, votre adversaire ne piochera pas de carte au prochain tour. → onPlay [{"op":"lockDraw","turns":1}]
- **Dorian (humain)** (`tm-dorian-humain`) — « C'est un truc à me faire rater mon swing à TOUS les coups ! » : Dorian a voulu faire le fou, maintenant il paye les pots cassés : -50 PV, mais sous la colère il gagne +70 ATQ. → onPlay [{"op":"damage","target":"self","amount":50},{"op":"modify","target":"self","atk":70}]
- **Dorian (transformé)** (`tm-dorian-transforme`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Dorian (humain) » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["tm-dorian-humain"]}]
- **Dorian (transformé)** (`tm-dorian-transforme`) — « *Vous vous sentez bien patron ?* J'me suis jamais senti aussi bien d'ma vie crétin ! » : Vous infligez -120 PV à votre arrivée, de plus après 2 tours vous gagnez +40 ATQ/cartes adverses blessées. → onPlay [{"op":"damage","target":"chosenEnemy","amount":120},{"op":"schedule","in":2,"while":"onBoard","effects":[{"op":"modify","target":"self","atk":{"n":40,"per":{"who":"enemies","filter":{"wounded":true}}}}]}]
- **Dorian (transformé)** (`tm-dorian-transforme`) — « Explosez-moi ça !!! » : Dorian exécute sa cible en 1 coup si elle possède - de 80 PV. → passive [{"op":"attackBonusVs","filter":{"maxHp":79},"atk":1000}]
- **Dorian (transformé)** (`tm-dorian-transforme`) — « Liquidez-le !!! » : Si votre cible meurt suite à votre attaque vous pouvez réattaquer. → passive [{"op":"onKill","reattack":true}]
- **Larbin de Dorian** (`tm-larbin-de-dorian`) — « T'inquiète pas le Docteur s'apprête à opérer » : Vos attaques peuvent détruire : « Le coffre à jouet de Duncan » - « Fort Knox », en 1 attaque. De plus, vous infligez le double de vos dégâts aux cartes ayant plus de 170 PV. → passive [{"op":"attackBonusVs","filter":{"ids":["ma-coffre-a-jouets-de-duncan"]},"atk":9999},{"op":"attackBonusVs","filter":{"minHp":171},"multiplier":2}]
- **Masque de Loki** (`tm-masque-de-loki`) — « Il s'agit en fait du masque de Loki ... Ou alors le Masque du Masque » : Permet à la carte « Stanley Ipkiss » de se transformer en la carte « The Mask ». → onPlay [{"op":"transform","target":"allAllies","filter":{"ids":["tm-stanley-ipkiss"]},"into":"tm-the-mask-transforme"}]
- **Milo** (`tm-milo`) — « Allez cherche le masque Milo ! » : Lors de son arrivée, Milo trouve « le masque de Loki » dans votre Deck. → onPlay [{"op":"fetch","ids":["tm-masque-de-loki"],"zones":["deck"]}]
- **Milo** (`tm-milo`) — « Grrrrrrr » : Combo « canin » activé : Milo / Kwark / Didier, STATS x3. → onPlay [{"op":"if","cond":{"allOnBoard":["tm-milo","cg-kwark","dv-didier"]},"effects":[{"op":"scale","target":"all","filter":{"ids":["tm-milo","cg-kwark","dv-didier"]},"atkPct":200,"hpPct":200}]}]
- **Stanley Ipkiss** (`tm-stanley-ipkiss`) — « *Ipkiss ! La téléééé !* Je sais madame BonPOIIL ! » : Votre adversaire fait trop de bruit, vous lui coupez les vivres ; TOUTES ses cartes perdent : -50 PV. → onPlay [{"op":"damageEnemies","amount":50}]
- **The Mask (transformé)** (`tm-the-mask-transforme`) — « Règle de la carte » : Carte sans coût : elle ne se joue pas depuis la main, une autre carte la fait arriver. → passive [{"op":"tokenOnly"}]
- **The Mask (transformé)** (`tm-the-mask-transforme`) — « SsssssssssPLENDIDE ! » : Tu tombes bien mon loulou, j'ai remonté ma pendule, REGARDE ! Dans 3 secondes j'te fais couiner l'nez et j'te fous ton slobar sur la tête. Le masque est tellement fou et excentrique qu'il peut attaquer 2 cibles en même temps. → passive [{"op":"multiAttack","count":2}]
- **The Mask (transformé)** (`tm-the-mask-transforme`) — « Mr.Stanley Ipkiss » : Lorsque la carte « The Mask » meurt, elle redevient « Stanley Ipkiss », mais un p'tit peu plus fort : +30 ATQ / +30 PV. → onDeath [{"op":"summonFrom","ids":["tm-stanley-ipkiss"],"zones":["hand","anyGraveyard"]},{"op":"modify","target":"allAllies","filter":{"ids":["tm-stanley-ipkiss"]},"atk":30,"hp":30}]
- **CocoBongo Club** (`tm-cocobongo-club`) — « Tout nouveau Tout chaud *Yé suis Sancho dé Cuba ! Et je danse la Samba ! ChickChick et Boum ChickChick et Boum ! » : Vous faites danser les cartes adverses pendant 3 tours, elles ne peuvent effectuer d'action. → active [{"op":"status","target":"allEnemies","status":"stunned","turns":3}]

### Willow

- **Airk** (`wi-airk`) — « Ne me l'reproche pas, ça t'a sauvé la vie ! Une vraie boucherie, on s'est fait tailler en pièces » : Après avoir perdu la bataille de Galathorn, Airk est affaibli pour les 3 PREMIERS TOURS ; récupérant +10 ATQ / tour. → onPlay [{"op":"schedule","in":1,"times":3,"while":"onBoard","effects":[{"op":"modify","target":"self","atk":10}]}]
- **Airk** (`wi-airk`) — « Tu ne sers la cause de personne ! Reste dans ton cercueil POURRI ! » : Si Airk fait face à « Madmartigan » ou « Général-Kael », il gagne : +70 PV / +30 ATQ. → onPlay [{"op":"if","cond":{"enemyOnBoard":["wi-madmartigan","wi-general-kael"]},"effects":[{"op":"modify","target":"self","hp":70,"atk":30}]}]
- **Baguette de Sherlyne Drea** (`wi-baguette-de-sherlyne-drea`) — « Mais je sais faire des tours de passe-passe ! *Des tours ?! Et Sherlyne Drea t'envoie ?! Tu dois apprendre la vraie magie !* Comment je fais ? » : Cette carte ne fonctionne qu'avec les cartes : « Willow », « Fin Razel » et « Bavmorda ». Vol de vie : 80 PV à chaque attaque. Dégâts doublés contre œil et étoile. → onPlay [{"op":"equip","target":"chosenAlly","exactly":true,"abilities":[0],"filter":{"ids":["wi-willow-uffgood","wi-fin-razel","wi-reine-bavmorda-normale","wi-reine-bavmorda-transformee"]}}]
- **Burglekutt** (`wi-burglekutt`) — « Willow-Ufgood ?! Candidat ?! Qui l'a sélectionné ? Mais c'est une blague ! MOUHAHAHA » : Burglekutt se moque de TOUT le monde et vole à tous 10 ATQ. → onPlay [{"op":"drain","target":"all","atk":10}]
- **Des Brownies** (`wi-des-brownies`) — « On s'connaît nous deux ?! C'est à toi que j'ai volé le bébé quand t'étais en train de faire PIPI ! *C'est infesté de Brownies* » : Les Brownies surveillent et protègent Elora. Pour chaque carte adverse du monde de « WILLOW » sur le terrain vous gagnez : +30 PV / +40 ATQ. → onPlay [{"op":"modify","target":"self","atk":{"n":40,"per":{"who":"enemies","filter":{"set":"willow"}}},"hp":{"n":30,"per":{"who":"enemies","filter":{"set":"willow"}}}}]
- **Fées des bois** (`wi-fees-des-bois`) — « * Et les fées des bois qui peuvent t'endormir pendant 100 ans ?! * » : Ranon va raconter une histoire à 1 carte sur le terrain, elle sera endormie pour TOUT le reste de la partie SAUF si elle subit des dégâts peu importe leur forme ou source. Lancer de dés : 1-3 : carte de votre terrain. 4-6 : carte du terrain adverse. → active [{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"status","target":"chosenAlly","status":"asleep"}]},{"min":4,"max":6,"effects":[{"op":"status","target":"chosenEnemy","status":"asleep"}]}]}]
- **Fin-Razel** (`wi-fin-razel`) — « KLU ... KLEMON !! LUNANOK !!!! WA TATATATATATATA !! GADU !!! » : Razel se déchaîne, vous infligez -100 PV aux adversaires et les étourdissez pendant 2 tours. → onPlay [{"op":"damageEnemies","amount":100},{"op":"status","target":"allEnemies","status":"stunned","turns":2}]
- **Grand-Aldwin** (`wi-grand-aldwin`) — « OYEZ ! Le Grand-Aldwin va maintenant choisir son apprenti, que les candidats s'avancent. » : <PASSIF>. Aldwin est dans la place, tous les 4 tours il peut octroyer SOIT +60 PV ou +30 ATQ à la carte de son choix. (Ne peut s'appliquer 2x sur la même carte) → startOfTurn [{"op":"every","turns":4},{"op":"chooseOne","labels":["+60 PV à une carte","+30 ATQ à une carte"],"options":[[{"op":"modify","target":"chosenAlly","filter":{"untouched":true},"hp":60}],[{"op":"modify","target":"chosenAlly","filter":{"untouched":true},"atk":30}]]}]
- **Hydre vorace** (`wi-hydre-vorace`) — « Une hydre dégueulasse ... » : Lorsqu'une des têtes achève 1 cible, elle la mange, lui rendant +70 PV. Si une tête vient à mourir, elle repousse après 4 tours avec le total de ses PV. → onKill [{"op":"heal","target":"self","amount":70}]
- **Le lac** (`wi-le-lac`) — « Des racines noires ?! Elle ne s'appelle pas Stinks ! Et elle n'a aucune envie de porter la barbe ! » : TOUTES vos cartes du monde de « WILLOW » gagnent : +50 PV / +50 ATQ. → active [{"op":"modify","target":"allAllies","filter":{"set":"willow"},"atk":50,"hp":50}]
- **Madmartigan** (`wi-madmartigan`) — « Tu m'as laissé crever Airk ! » : Pris de rage « Madmartigan » peut attaquer 3 ennemis tous les 3 tours, de plus si Airk est sur le terrain il gagne +30 ATQ. → passive [{"op":"multiAttack","count":3,"every":3}]
- **Madmartigan** (`wi-madmartigan`) — « Willow ! Grimpe sur ce bouclier ! » : Tous les 2 tours « Madmartigan » et un allié de son choix gagnent +30 PV. → startOfTurn [{"op":"every","turns":2},{"op":"modify","target":"self","hp":30},{"op":"modify","target":"chosenAlly","filter":{"notIds":["wi-madmartigan"]},"hp":30}]
- **Malédiction de Tirasline** (`wi-malediction-de-tirasline`) — « Il y a une malédiction ici pek ! Tu vois ces gens ?! Ouvre les yeux, tout tombe en ruine et ça ne... Des Trolls ... *J'ai horreur des Trolls !* » : Si la carte « Troll » se trouve dans une main ou un cimetière elle passe sur votre terrain. Malédiction de Tirasline : dans 7 tours TOUTES les cartes adverses seront détruites et RIEN ne pourra y faire. → active [{"op":"summonFrom","ids":["wi-troll"],"zones":["anyHand","anyGraveyard"]},{"op":"schedule","in":7,"effects":[{"op":"destroy","target":"allEnemyBoard","force":true}]}]
- **Peck !** (`wi-peck`) — « Donne-moi à boire Peck ! Ou j't'étrangle, t'as compris ?! De l'eau ! * Ou.. Ouilli !* Dépêche-toi ! Donnez-moi d'l'eau misérable Peck ! C'est un Daïkini, on a d'la chance QUOI tu veux lui donner l'bébé ?! Ufgood ! On a les soldats à nos trousses. Mais nous on s'en va ! » : Vous menacez la carte adverse la plus forte sur le terrain qui adopte les PV/ATQ de la carte la plus faible actuellement sur le terrain. → active [{"op":"copyStats","target":"strongestEnemy","model":"weakest"}]
- **Reine-Bavmorda (normale)** (`wi-reine-bavmorda-normale`) — « Aidez ma fille à retrouver un minuscule petit enfant qui, on ne sait comment arrive à lui filer entre les doigts *Je n'ai pas besoin de lui, mère !* Tu f'ras ce que je t'ordonne ! » : Vous prenez le contrôle d'une carte adverse pendant 2 tours. → onPlay [{"op":"control","target":"chosenEnemy","turns":2}]
- **Reine-Bavmorda (normale)** (`wi-reine-bavmorda-normale`) — « Vous êtes tous des Porcs ! Des porcs, des PORCS ! Goldorak ! » : Exilez cet enfant dans la 13ème nuit ! Vous doublez l'ATQ d'une de vos cartes pour 2 tours avant qu'elle ne se suicide. → onPlay [{"op":"scale","target":"chosenAlly","atkPct":100,"turns":2},{"op":"schedule","target":"previous","in":2,"effects":[{"op":"destroy","target":"previous"}]}]
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`) — « Règle de la carte » : Carte sans coût : elle se pose gratuitement depuis la main sur « Reine-Bavmorda (normale) » déjà sur ta table, et prend sa place. → passive [{"op":"transformOf","ids":["wi-reine-bavmorda-normale"]}]
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`) — « C'est ça l'étendue de tes pouvoirs avorton ? Nul n'est à l'abri du mal ! » : Déchaînée, Bavmorda projette des éclairs quand elle attaque touchant les 2 cartes les plus proches de sa cible. (ces cartes subissent la moitié de ses dégâts) → onAttack [{"op":"damage","target":"defender","amount":0,"adjacent":{"pct":50,"stat":"atk","of":"self"}}]
- **Reine-Bavmorda(transformée)** (`wi-reine-bavmorda-transformee`) — « Arrière ! Av-Gadou ! STOOOAP ! » : Vous sortez 1 carte du terrain adverse lors de votre arrivée. → onPlay [{"op":"destroy","target":"chosenEnemyCard"}]
- **Sorsha** (`wi-sorsha`) — « *Sorsha il nous faut un bélier !* Coupez cet arbre, vite ! » : Sorsha perce TOUS les blindages et peut détruire le « Coffre à jouet de Duncan » et le « Fort Knox » en 1 attaque ; de plus elle inflige le double de ses dégâts aux ennemis ayant PLUS de 350 PV. → passive [{"op":"pierce"},{"op":"attackBonusVs","filter":{"ids":["ma-coffre-a-jouets-de-duncan"]},"atk":9999},{"op":"attackBonusVs","filter":{"minHp":360},"multiplier":2}]
- **Sorsha** (`wi-sorsha`) — « Toi ! Es-tu la mère de cette enfant ?! Je suis ta lune ?! Ton ciel étoilé ?! » : Si « Madmartigan » est sur le terrain il perd ses EFFETS et la moitié de ses STATS. → onPlay [{"op":"status","target":"all","filter":{"ids":["wi-madmartigan"]},"status":"silence"},{"op":"scale","target":"all","filter":{"ids":["wi-madmartigan"]},"atkPct":-50,"hpPct":-50}]
- **Sorsha** (`wi-sorsha`) — « Fille de la Reine Bavmorda » : Si Sorsha meurt, vous pouvez sacrifier 1 carte de votre terrain pour la récupérer dans votre main. → onDeath [{"op":"when","cond":{"count":{"who":"allies","min":1}}},{"op":"chooseOne","labels":["Sacrifier 1 de mes cartes et reprendre Sorsha en main","Ne rien faire"],"options":[[{"op":"destroy","target":"chosenAlly","exactly":true},{"op":"revive","to":"hand","filter":{"ids":["wi-sorsha"]}}],[{"op":"none"}]]}]
- **Troll** (`wi-troll`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Troll** (`wi-troll`) — « GEeeuuuhHhhWrggg !! » : La première carte que votre adversaire jouera ayant 150 PV ou plus se retrouvera COLLÉE par le Troll. Le Troll inflige ses dégâts à chaque tour et ne peut subir de dégâts QUE grâce à une carte sort infligeant des dégâts bruts. Si l'hôte de votre Troll meurt, le Troll meurt également. → onEnemyPlayed [{"op":"trap"},{"op":"damage","target":"event","amount":{"pct":100,"stat":"atk","of":"self"}},{"op":"link","target":"event","reverse":true},{"op":"status","target":"self","status":"untouchable","attackOnly":true},{"op":"schedule","target":"event","times":99,"in":1,"while":"onBoard","effects":[{"op":"damage","target":"previous","amount":{"pct":100,"stat":"atk","of":"self"}}]}]
- **Uffgood !** (`wi-uffgood`) — « Écoute demi-portion ! Tes champs se labourent pas tout seuls, PENSE un peu à ÇA ! J'aurai cette terre un jour Uffgood et TOI t'y iras travailler dans les mines ! » : Votre adversaire doit s'occuper de ses plantations, il ne peut faire d'action et poser de cartes sur le terrain pendant 2 tours. → active [{"op":"lockPlay","turns":2},{"op":"lockActions","turns":2}]
- **Vohnkar** (`wi-vohnkar`) — « Donne-m'en une bien mûre, PARFAIT ! » : Vohnkar fait le plein de vitamines, il veut faire un tête avec Kael. 1/3 tours, il se soigne de 30 PV. → startOfTurn [{"op":"every","turns":3},{"op":"heal","target":"self","amount":30}]
- **WIllow-Uffgood** (`wi-willow-uffgood`) — « Je n't'avertirai pas 2 fois ! Tu vois ce gland ? Je te le lance et tu te changes en pierre ! *Ooh j'ai peur arrête !* » : Vous réduisez au SILENCE vos adversaires pendant 2 tours. → onPlay [{"op":"status","target":"allEnemies","status":"silence","turns":2}]
- **Les ossements** (`wi-les-ossements`) — « Je vais consulter les ossements sacrés ! » : 3 choix s'offrent à vous : _ Vous piochez 1 carte _ Vous ramenez dans votre main 1 carte aléatoire de VOTRE cimetière choisie par votre adversaire. _ Vous pouvez jouer 1 carte gratuite ce tour-ci. → active [{"op":"chooseOne","labels":["Piocher 1 carte","Reprendre 1 carte au hasard de mon cimetière","Jouer 1 carte gratuitement ce tour-ci"],"options":[[{"op":"draw","count":1}],[{"op":"revive","count":1,"to":"hand","order":"random","filter":{"notIds":["wi-les-ossements"]}}],[{"op":"playFree"}]]}]

### xXx

- **Agent du KGB** (`xx-agent-du-kgb`) — « Tu es ici parce que ton gouvernement fait pression sur mon gouvernement, tu fous pas la merde, tu fais ta mission.. ET DÉGAGE !!! J'ai rien fait du tout... Qu'est-c'que vous faites ?! Arrêtez ! Lâchez-moi ! » : Les 2 joueurs posent leurs mains face VISIBLE sur la table, ils doivent échanger 2 cartes MINIMUM ou plus s'ils le souhaitent. → onPlay [{"op":"pickCards","count":2,"exactly":true},{"op":"give","target":"previous"},{"op":"pickCards","who":"opponent","count":2,"exactly":true,"except":"previous"},{"op":"take","target":"previous"}]
- **Agent Sheperd** (`xx-agent-sheperd`) — « Ce p'tit bijou-là, il tire des fléchettes empoisonnées.. Haa on s'y connaît en braquage de supérettes à c'que j'vois Le rêve de tous les collégiens, régalez-vous .. *La ferme noobie !* » : Lors de votre arrivée vous rechargez « Le flingue de XXX » s'il est équipé sur 1 carte ; s'il se trouve dans un deck il passe dans votre main. → onPlay [{"op":"if","cond":{"allyOnBoard":"xx-le-flingue-de-xxx"},"effects":[{"op":"status","target":"chosenEnemy","status":"asleep","turns":2},{"op":"schedule","in":1,"effects":[{"op":"status","target":"chosenEnemy","status":"poison","amount":40,"turns":4}]},{"op":"schedule","in":2,"effects":[{"op":"modify","target":"bearer","ids":["xx-le-flingue-de-xxx"],"atk":80,"turns":1}]},{"op":"schedule","in":3,"effects":[{"op":"damage","target":"allEnemies","amount":50}]}],"else":[{"op":"fetch","ids":["xx-le-flingue-de-xxx"],"zones":["deck"]}]}]
- **A.H.A.B** (`xx-a-h-a-b`) — « Maintenant je comprends pourquoi ils l'ont appelé paisible nuit » : Yorgi a envoyé son arme de destruction massive, vos roquettes endorment les cartes ADVERSES pendant 3 tours et les empoisonnent jusqu'à ce qu'elles meurent : -50 PV/t. → active [{"op":"status","target":"allEnemies","status":"asleep","turns":3},{"op":"status","target":"allEnemies","status":"poison","amount":50}]
- **Augustus Gibons a.k.a beauté fatal** (`xx-augustus-gibons`) — « Tout doux X ... *Vous frappez vite pour un vieillard* » : Vous avez charge et 1 attaque supplémentaire lors de votre arrivée. → passive [{"op":"haste"}]
- **Augustus Gibons a.k.a beauté fatal** (`xx-augustus-gibons`) — « Chef de la D.E.A » : Vous contrôlez le réseau, DROGUEZ vos adversaires ou DOPEZ vos cartes : -80 PV / +40 ATQ. → onPlay [{"op":"chooseOne","labels":["-80 PV aux adversaires","+40 ATQ à mes cartes"],"options":[[{"op":"damage","target":"allEnemies","amount":80}],[{"op":"modify","target":"allAllies","atk":40}]]}]
- **Granda cascade** (`xx-granda-cascade`) — « Il dit que les jeux vidéos diminuent l'intelligence de nos jeunes, bon sang Dyck ! C'est la seule école qui nous reste ! » : Au prochain tour, vos cartes coûtent moitié PRIX. Cadeau Papa ! → active [{"op":"schedule","in":1,"effects":[{"op":"costChange","who":"me","multiplier":0.5,"turns":1}]}]
- **Illiana** (`xx-illiana`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Illiana** (`xx-illiana`) — « Illiana MAKAZYMÜCCH ! » : Si la prochaine carte que votre adversaire joue coûte 5 PO ou MOINS, elle passe sur votre terrain pendant 2 tours. → onEnemyPlayed [{"op":"trap"},{"op":"control","target":"event","turns":2}]
- **Illiana** (`xx-illiana`) — « Bon matin .. Tu veux un peu de glace ? Faudrait pas que ça chauffe trop là-haut » : Illiana BOOSTE les autres femmes du terrain : +50 PV / +50 ATQ. → passive [{"op":"aura","who":"otherAllies","filter":{"tag":"feminin"},"atk":50,"hp":50}]
- **Le flingue de XXX** (`xx-le-flingue-de-xxx`) — « Bébé de l'Agent Sheperd Magnum 3.5.7 chrome et carbone » : Fléchette 1 : endort 1 carte pendant 2 tours. Fléchette 2 : empoisonne 1 carte pendant 4 tours -40 PV/t. Fléchette 3 : +80 ATQ à votre prochaine attaque. Fléchette 4 : TOUTE la table adverse subit : -50 PV. 1 fléchette est utilisable par tour dans l'ordre indiqué, de plus les effets sont doublés si « Xender Cage » est le porteur. → onPlay [{"op":"equip","target":"chosenAlly","exactly":true},{"op":"if","cond":{"worn":true},"effects":[{"op":"status","target":"chosenEnemy","status":"asleep","turns":2}]},{"op":"schedule","in":1,"while":"onBoard","effects":[{"op":"status","target":"chosenEnemy","status":"poison","amount":40,"turns":4}]},{"op":"schedule","in":2,"while":"onBoard","effects":[{"op":"modify","target":"bearer","atk":80,"turns":1}]},{"op":"schedule","in":3,"while":"onBoard","effects":[{"op":"damage","target":"allEnemies","amount":50}]}]
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`) — « IPPBBLLIIIIIYSSSS DISIKYAT ! DAVAI BLYAT ! » : Votre carte charge, vous pouvez attaquer dès votre arrivée. → passive [{"op":"haste"}]
- **Lieutenant de Yorgi** (`xx-lieutenant-de-yorgi`) — « Б ЛДЙДЯ » : Lancer de dés : 1=+10 ATQ / 6=+60 ATQ. (à chaque attaque) → onAttack [{"op":"dice","branches":[{"min":1,"max":6,"effects":[{"op":"modify","target":"self","atk":{"roll":10},"turns":1}]}]}]
- **Yorgi** (`xx-yorgi`) — « La politique ? Quelle politique ?! PAS la nôtre ! Et c'est pourquoi Anarchi 99 Qu'est-c'qui se passe mon ami ?! » : À chaque tour Yorgi vous fait piocher 1 carte supplémentaire, tue « Xender-Cage » & « Augustus Gibons » en 1 attaque, BOOSTE « Kolia » « Lieutenant de Yorgi » « Fumeur à Yorgi » : TRIPLE STATS, vous pouvez jouer la carte « A.H.A.B » gratuitement, TOUTES les cartes de type « héros » perdent : -100 PV / -50 ATQ. → startOfTurn [{"op":"draw","count":1}]

### Yamakasi

- **Aller casse toi j'men occupe** (`ya-aller-casse-toi-j-men-occupe`) — « On a p't-être trouvé une solution pour sauver le p'tit Jamel, mais ça va prendre un peu d'temps alors j'pourrai pas pointer aujourd'hui... « Allez casse-toi j'm'en occupe ! » » : Avec ma grosse moustache, eh ! ... Tu l'as vu ma grosse moustache. Le p'tit Jamel a été enrôlé dans le four et doit se rendre à Aulnay-sous-Bois, le vieux paye le billet de RER oklm, renvoyez 1 de vos cartes dans votre main pour la rejouer instantanément et gratuitement, comme neuve. → active [{"op":"returnToHand","target":"chosenAllyCard","costPct":0}]
- **Inspecteur Asmine** (`ya-inspecteur-asmine`) — « P'tit chalet p'tite grimpette et crêpes au sucre toute la journée » : Le conseiller vous a douillé, vous infligez le DOUBLE de vos dégâts aux cartes de la MÊME ÉNERGIE que vous. → passive [{"op":"attackBonusVs","filter":{"element":"same"},"multiplier":2}]
- **L'arbre de Yamakasi** (`ya-l-arbre-de-yamakasi`) — « Yamakasi ! Viens viens vas-y viens ! » : Vous forcez les cartes adverses à vous cibler. → passive [{"op":"taunt"}]
- **Le chef du GIGN** (`ya-le-chef-du-gign`) — « Asmine ! J'vous ai déjà dit de dégager le périmètre *Ça va, vous avez déjà bloqué la moitié du pays* » : Si « Asmine » est sur le terrain, il en est éjecté. → onPlay [{"op":"destroyWhere","ids":["ya-inspecteur-asmine"]}]
- **Le comissaire** (`ya-le-comissaire`) — « SUFFIT ASMINE !!!!!!!!!!! » : Vous envoyez Asmine à la niche, il sort du terrain. → onPlay [{"op":"destroyWhere","ids":["ya-inspecteur-asmine"]}]
- **Le comissaire** (`ya-le-comissaire`) — « YA-MA-KA-SI 7 mômes de banlieue qui nous prennent pour des cons !! Va leur montrer qu'ils ont tort » : Enlève les EFFETS et inverse les PV/ATQ des cartes de l'équipe « YAMAKASI ». → onPlay [{"op":"loseEffects","target":"all","filter":{"set":"yamakasi","notTag":"flic"}},{"op":"swapStats","target":"all","filter":{"set":"yamakasi","notTag":"flic"}}]
- **Le comissaire** (`ya-le-comissaire`) — « On s'fout pas d'la gueule des représentants d'l'ordre ! C'est clair pour tout le monde ! » : BOOSTE toutes les cartes « FLIC » : +50 PV/ATQ. → onPlay [{"op":"modify","target":"allAllies","filter":{"tag":"flic"},"atk":50,"hp":50}]
- **Michelin** (`ya-michelin`) — « T'es con ou quoi ? C'est pour mon asthme le docteur m'a dit d'le prendre au milieu des repas *Ah parce que t'en es qu'à la moitié là ?!* Pas d'problème j'ai chouré 2 batteries neuves ! » : Vous piochez 2 cartes dans le deck adverse. → onPlay [{"op":"draw","count":2,"who":"opponentPile"}]

### Divers

- **Anakin** (`dv-anakin`) — « Je suis une personne et mon nom est Anakin ! » : TOUTES vos cartes de type « communes » gagnent : +100 PV/+50 ATQ. → onPlay [{"op":"modify","target":"allAllies","filter":{"role":"commune"},"atk":50,"hp":100}]
- **Anakin** (`dv-anakin`) — « Regarde Maman j'ai vendu mon module de course, avec tout cet argent on va être ienb » : Lancer de dés : 1-3 : Vous piochez le nombre de carte indiqué dans la pioche ADVERSE ; 4-6 : Vous piochez le nombre de pièces chez votre ADVERSAIRE. → onPlay [{"op":"dice","branches":[{"min":1,"max":1,"effects":[{"op":"draw","count":1,"who":"opponentPile"}]},{"min":2,"max":2,"effects":[{"op":"draw","count":2,"who":"opponentPile"}]},{"min":3,"max":3,"effects":[{"op":"draw","count":3,"who":"opponentPile"}]},{"min":4,"max":4,"effects":[{"op":"stealCoins","amount":4}]},{"min":5,"max":5,"effects":[{"op":"stealCoins","amount":5}]},{"min":6,"max":6,"effects":[{"op":"stealCoins","amount":6}]}]}]
- **Bilal Sparky** (`dv-bilal-sparky`) — « 92 FAR, y'a rien à faire ! Attends ! Course dans les couloiiiiirs Attends ! » : Bilal va trop vite, il peut attaquer 2 fois. → passive [{"op":"multiAttack","count":2}]
- **Bilal Sparky** (`dv-bilal-sparky`) — « Avec ta touffe de mouton tout l'monde dit qu't'as une tête de con.. Attends ! » : Bilal provoque une carte adverse qui passe à : -20 ATQ / +20 PV. → onPlay [{"op":"modify","target":"chosenEnemy","atk":-20,"hp":20}]
- **Borat** (`dv-borat`) — « Tu fais ceci tu fais cela Roi dans le château, j'ai un fauteuil j'ai un fauteuil Roi dans le château » : Je Borat, je Kazakhstan. Vous échangez une carte de votre terrain avec votre adversaire. → onPlay [{"op":"swapSides"}]
- **C-14** (`dv-c-14`) — « Je suis là Sangoku » : C-14 provoque 4 cartes aléatoires dans la main de votre adversaire. SANS les regarder vous choisissez LAQUELLE entre sur le terrain. → onPlay [{"op":"handToBoard"}]
- **Carte-Fusion Niv.1** (`dv-carte-fusion-niv-1`) — « — » : VOUS POUVEZ FUSIONNER 2 CARTES DE VOTRE TERRAIN. → onPlay [{"op":"fuse","target":"chosenAlly","count":2,"exactly":true}]
- **Cousin Skeeter** (`dv-cousin-skeeter`) — « BOBBY ! NINA ! ... * BuuuUUuuuUuurp * ... J'suis okay.. J'suis okay » : Vos rôts font trembler le sol du terrain adverse : -40 PV. → onPlay [{"op":"damage","target":"allEnemies","amount":40}]
- **Des narcotik !** (`dv-des-narcotik`) — « Tintin a fait de sacrés mélanges ce soir et il a perdu Milou, il devra le retrouver à la SPA de Gennevilliers. Il a croisé le p'tit Jamel dans les transports » : Diffuse du gaz sur le terrain adverse pendant 3 tours qui endort TOUTES les cartes adverses présentes et entrantes. → active [{"op":"status","target":"allEnemies","status":"asleep","turns":3},{"op":"watch","on":"onEnemyPlayed","turns":3,"filter":{"category":"character"},"effects":[{"op":"status","target":"event","status":"asleep","turns":2}]}]
- **Didier** (`dv-didier`) — « Nan, oublie ! Oublie le Pain ! » : Vous oubliez le pain... TOUTES les cartes sur le terrain perdent -20 PV/t pendant 3 tours. → onPlay [{"op":"status","target":"allEnemies","status":"poison","amount":20,"turns":3},{"op":"status","target":"allAllies","status":"poison","amount":20,"turns":4}]
- **Didier** (`dv-didier`) — « *Tu lui parles comme à un chien* Eh bah quoi, c'est un chien et alors ? *T'es dégueulasse !* » : Combo « Canin » activé : « Milo » « Kwark » « Didier » gagnent STATS x3. → onPlay [{"op":"if","cond":{"allOnBoard":["tm-milo","cg-kwark","dv-didier"]},"effects":[{"op":"scale","target":"all","filter":{"ids":["tm-milo","cg-kwark","dv-didier"]},"atkPct":200,"hpPct":200}]}]
- **Éclopé de cul de jatte** (`dv-eclope-de-cul-de-jatte`) — « Est-ce que c'est ton jour de chance ? Alors ? ... C'est ton jour de chance bâtard ?! » : Choisissez une carte sur le terrain inférieure à 50 PV : pile, la carte reste / face, la carte sort. → active [{"op":"dice","branches":[{"min":4,"max":6,"effects":[{"op":"destroy","target":"chosen","filter":{"maxHp":49}}]}]}]
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`) — « Mais OUI c'est CLAIIIIIIIR ! » : Eddy peut copier les effets d'1 carte alliée. (1 fois) → active [{"op":"copyEffects","target":"chosenAlly","filter":{"notIds":["dv-eddy-malou"]}}]
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`) — « La congolexicomatisation des lois du marché » : Eddy choisit 1 carte et INVERSE ses PV / ATQ. → onPlay [{"op":"swapStats","target":"chosen"}]
- **Eddy-Malou ( aka.le savoir )** (`dv-eddy-malou`) — « Imposer la force verrrs l'Ovanium ! » : Eddy peut bloquer 1 attaque adverse. (1 fois) → onAttacked [{"op":"limit","times":1},{"op":"cancelAttack"}]
- **Fire in the booth** (`dv-fire-in-the-booth`) — « That's Fire in the Booth My God ! THAT'S FIIIRE IN THE BOOTH !!!! C'MOOON !! *Brrrr* WOW !! *Brrrr* » : Vous gueulez tellement fort que vous secouez TOUTES les cartes du jeu : _ sur le terrain : TOUTES les cartes sont étourdies pendant 2 tours. _ dans les mains : TOUTES les cartes possédant des points d'ATQ/PV ne peuvent être jouées avant 3 tours. → onPlay [{"op":"status","target":"all","status":"stunned","turns":2},{"op":"lockPlay","who":"both","categories":["character"],"turns":3}]
- **François l'embrouille** (`dv-francois-l-embrouille`) — « Le gars j'l'ai démoli et PAF ! PAF ! TAF ! TAF ! .. Et PAF ! Coup d'boule coup d'boule coup d'boule coup d'boule coup d'boule ! .. Et PAF ! » : François peut attaquer 2 fois. Si la cible meurt pendant le tour, il peut réattaquer 2 fois de suite. → passive [{"op":"multiAttack","count":2},{"op":"onKill","effects":[{"op":"extraAttack","target":"self","count":2,"turns":1}]}]
- **Gohou** (`dv-gohou`) — « Ce cyber je vais le fermer ! » : Vous menacez l'adversaire, Ayah, le cyber va vraiment fermer quoi ! VOUS piocherez la prochaine carte destinée à votre adversaire. → onPlay [{"op":"draw","count":1,"who":"opponentPile"}]
- **I'M A BANANA** (`dv-i-m-a-banana`) — « LOOK AT MY MOVES !!! BANANA POWER !!! » : Choisissez 1 carte sur le terrain, vous copiez ses propriétés pendant le tour. (vous conservez les stats de la carte copiée jusqu'au début du prochain tour, l'effet se réinitialise à chaque fois que vous jouez avec « Jarod »). → onPlay [{"op":"copyEffects","target":"chosen","arrive":false,"replace":true,"filter":{"notIds":["dv-i-m-a-banana","dv-jarod"]}},{"op":"copyStats","target":"previous","from":"target"}]
- **Jarod a.k.a Le caméléon** (`dv-jarod`) — « Je sors du centre d'expérimentation, Sidney expliquez-lui » : Choisissez 1 carte sur le terrain, vous copiez ses propriétés pendant le tour. (vous conservez les stats de la carte copiée jusqu'au début du prochain tour, l'effet se réinitialise à chaque fois que vous jouez avec « Jarod »). → onPlay [{"op":"copyEffects","target":"chosen","arrive":false,"replace":true,"filter":{"notIds":["dv-i-m-a-banana","dv-jarod"]}},{"op":"copyStats","target":"previous","from":"target"}]
- **La chair des anges déchus** (`dv-la-chair-des-anges-dechus`) — « J'ai goûté la chair des anges déchus.. LOKI ! .. CTHULHU ! .. ERIS ! .. BAPHOMET ! » : Vous pouvez jouer une carte de type « transformée » sans avoir besoin de ses prérequis (ex : Le masque ou posséder la version humaine de la carte). De plus, enferme « Max-Payne » dans son CAUCHEMAR et le tue. → onPlay [{"op":"freeForm"}]
- **La chute du Faucon Noir** (`dv-la-chute-du-faucon-noir`) — « Hilarant... J'ai bien cru m'entendre ! » : Met un coup de pression à TOUS vos adversaires : -30 PV. → active [{"op":"damage","target":"allEnemies","amount":30}]
- **La chute du Faucon Noir** (`dv-la-chute-du-faucon-noir`) — « Tu nettoieras les chiottes jusqu'à c'que tu confondes la merde avec les pommes frites ! » : Vous obligez 1 carte adverse à nettoyer vos chiottes de Guantanamo.Bay, vous prenez possession d'elle pendant 1 tour. → active [{"op":"control","target":"chosenEnemy","turns":1}]
- **Lascars** (`dv-lascars`) — « Y'a un tabac làààà ! » : Vous piochez une carte dans la main de votre adversaire sans regarder. → onPlay [{"op":"stealFromHand"}]
- **Lascars.2** (`dv-lascars-2`) — « Tu fumes toi ? Y fume ton p'tit frère ? * Bah ouais j'fume, tu jouais avec ton caca j'fumais déjà* » : Vous êtes surpris de voir votre allié fumer sur le spliff, ceci octroyant +30 PV / +30 ATQ à 2 de vos cartes. → active [{"op":"modify","target":"chosenAlly","count":2,"atk":30,"hp":30}]
- **Lascars.2** (`dv-lascars-2`) — « Hey eh, vas-y, fais tourner la Beuheur là Papi ! » : Vous êtes obligé de faire tourner le oinj pendant 6 tours, à chaque tour utilisez le dé : 1-3 = -20 ATQ / 3-6 = +20 ATQ à vos cartes. → active [{"op":"schedule","times":6,"effects":[{"op":"dice","branches":[{"min":1,"max":3,"effects":[{"op":"modify","target":"allAllies","atk":-20}]},{"min":4,"max":6,"effects":[{"op":"modify","target":"allAllies","atk":20}]}]}]}]
- **Le charclo en G.A.V** (`dv-le-charclo-en-g-a-v`) — « C'est comme si j'avais pris la mer ! J'ai SOORTIII la GrAand Voile ! Et j'ai glissé ... *Uh uh T_T .. J'ai rien fait moi !* « FERME TA GUEULE ! FTG ! » » : Vous faites tizer votre cible puis vous lui urinez dessus (urine 0% bio de la street/sans sulfate) lui infligeant -30 PV/tour jusqu'à ce que cette carte soit détruite. → onAttack [{"op":"status","target":"defender","status":"poison","amount":30}]
- **Le méchant de Ong Bak** (`dv-le-mechant-de-ong-bak`) — « Ton stupide village... Tu vas travailler pour moi.. Tu vas me rendre ma statue de Bouddha » : TOUTES les cartes de type « commune » attaquent la carte à leur droite. → onPlay [{"op":"enemiesHitAdjacent","who":"all","side":"right","filter":{"role":"commune"}}]
- **Le Roi et l'Oiseau** (`dv-le-roi-et-l-oiseau`) — « Dormez dormez petits oiseaux ... Petits oiseaux chériiis ! Petits oiseaux chériiis ! » : Tous les 2 tours vous endormez TOUTES les cartes adverses pendant 1 tour. → startOfTurn [{"op":"every","turns":2},{"op":"status","target":"allEnemies","status":"asleep","turns":1}]
- **Milliardaire russe** (`dv-milliardaire-russe`) — « Ça c'est bien ! » : Argent comptant ! Pendant les 3 prochains tours, volez 3 pièces à votre adversaire. → onPlay [{"op":"schedule","times":3,"effects":[{"op":"stealCoins","amount":3}]}]
- **Milliardaire russe** (`dv-milliardaire-russe`) — « Ça c'est pas .. bien ! » : Pendant les 3 prochains tours vous pouvez RACHETER vos cartes qui viennent à mourir. → onPlay [{"op":"watch","on":"onAllyDeath","turns":3,"filter":{"category":"character"},"effects":[{"op":"when","canPayEvent":true},{"op":"chooseOne","labels":["Racheter la carte à son prix","La laisser au cimetière"],"options":[[{"op":"pay","amount":{"eventCost":1},"effects":[{"op":"take","target":"event","to":"board"}]}],[{"op":"none"}]]}]}]
- **Milliardaire russe** (`dv-milliardaire-russe`) — « Sacrifice paternel » : Votre fils va manquer le départ de l'arche, vous devez faire un choix : donner TOUTE votre ATQ OU la MOITIÉ de vos PV à la carte de votre choix. → onPlay [{"op":"chooseOne","labels":["Donner toute mon ATQ","Donner la moitié de mes PV"],"options":[[{"op":"modify","target":"chosen","filter":{"notIds":["dv-milliardaire-russe"]},"atk":{"pct":100,"stat":"atk","of":"self"}},{"op":"setStats","target":"self","atk":0}],[{"op":"modify","target":"chosen","filter":{"notIds":["dv-milliardaire-russe"]},"hp":{"pct":50,"stat":"hp","of":"self"}},{"op":"scale","target":"self","hpPct":-50}]]}]
- **Mimissiku** (`dv-mimissiku`) — « Pépite pépite ! Baboun Baboun ! Veux aller voir Tour-Eiffel ! » : Piochez 1 carte OU prenez 5 pièces au joueur adverse. → onPlay [{"op":"chooseOne","labels":["Piocher 1 carte","Prendre 5 pièces à l'adversaire"],"options":[[{"op":"draw","count":1}],[{"op":"stealCoins","amount":5}]]}]
- **Mimissiku** (`dv-mimissiku`) — « Maïtika & Sarbaccane » : Le venin de Maïtika pique : -30 PV/t jusqu'à ce que la carte ciblée soit détruite. (1 fois) → attack [{"op":"oncePerGame"},{"op":"status","target":"chosenEnemy","status":"poison","amount":30}]
- **Mr.Bean** (`dv-mr-bean`) — « BEAAN ! » : Vous êtes tellement idiot que les cartes adverses vous ignorent pendant 2 tours. → passive [{"op":"untouchable","firstTurns":1}]
- **Mr.Bean** (`dv-mr-bean`) — « La mère de WISLER ! » : Le plafond des 2 joueurs passe à 12 PO. → onPlay [{"op":"raiseCap","amount":2,"who":"both"}]
- **Mr.Bean** (`dv-mr-bean`) — « Wuuhghh.. OooWhh ! o_o » : *grognements incompréhensibles*. Vous regardez la main adverse. → onPlay [{"op":"lookAtHand"}]
- **Mr.Kouchnoukof** (`dv-mr-kouchnoukof`) — « Petrouchka !! Tzizakadii Tzizakadii !! » : Vous êtes pris au piège chez Mr.K, votre adversaire passe 1 tour SANS piocher. → onPlay [{"op":"lockDraw","turns":1}]
- **Mr.Kouchnoukof** (`dv-mr-kouchnoukof`) — « Moi Français MAAAL ! Petrouchka dé traduction ! » : Bourré, vous inversez les PV/ATQ de votre cible quand vous attaquez. → onAttack [{"op":"swapStats","target":"defender"}]
- **Mr.Kouchnoukof** (`dv-mr-kouchnoukof`) — « Wodka pure Blyat ! » : Vous faites boire une carte adverse qui obtient votre 2ème effet. → onPlay [{"op":"giveEffect","target":"chosenEnemy","ability":1}]
- **Mr Romano Choukalesku** (`dv-mr-romano-choukalesku`) — « *Mais qui êtes-vous Mr.Romano Choukalesku ?* Ma grand-mère, Monsieur Stoupalacci il était oune gran visionaaire dans mon pays.. » : Vous êtes fou, lancer de dés, vous visez 1 fois sur 2 vos alliés : 1-3 cartes adverses / 4-6 cartes alliées. → passive [{"op":"onAttack","allyTargetOn":[4,6]}]
- **Oeuf de Sanka** (`dv-oeuf-de-sanka`) — « Eh ! Tu veux embrasser mon oeuf ? * NON ! Tu commences à nous gonfler avec ta tambouille ces bananes sentent le rat crevé ! * » : Quelle chance, vous avez trouvé l'oeuf de Sanka, WoW :o trop bien ! Placez-le près de votre deck pendant 10 tours, à chaque tour, lancez un dé : 1-3 : RIEN 4-6 : vous piochez 1 carte supplémentaire. → active [{"op":"schedule","times":10,"effects":[{"op":"dice","branches":[{"min":4,"max":6,"effects":[{"op":"draw","count":1}]}]}]}]
- **Ong Bak - Yïn** (`dv-ong-bak-yin`) — « Prière à Bouddha » : Rend 60 PV à TOUTES vos cartes (usage unique) → attack [{"op":"oncePerGame"},{"op":"heal","target":"allAllies","amount":60}]
- **Ong Bak - Yïn** (`dv-ong-bak-yin`) — « Combat à mort » : Vous pouvez attaquer 2 fois, si votre cible meurt, vous pouvez réattaquer 2 fois. → passive [{"op":"multiAttack","count":2},{"op":"onKill","effects":[{"op":"extraAttack","target":"self","count":2,"turns":1}]}]
- **Ong Bak - Yïn** (`dv-ong-bak-yin`) — « Frère Amlet ! Amlet ! » : Amlet est mort .... Pour chaque carte de votre terrain qui vient à mourir vous gagnez : +20 ATQ / +20 PV. → onAllyDeath [{"op":"modify","target":"self","atk":20,"hp":20}]
- **Paysan** (`dv-paysan`) — « My life is Potatoes .... » : Nom Nom =) Vous vivez pour la pomme de terre, vous offrez 1 repas SNCF sans dessert à la carte de votre choix : +20 PV / +10 ATQ. Merci :') → onPlay [{"op":"modify","target":"chosen","atk":10,"hp":20}]
- **Pirates Somaliens** (`dv-pirates-somaliens`) — « Règle de la carte » : Charge → passive [{"op":"haste"}]
- **Pirates Somaliens** (`dv-pirates-somaliens`) — « WARIYA !! WALLAH MILLION SAHAB !! Bateau.. Américain ? Toi, Yankee ?* Euh non moi Irlandais * Irlandais .. Irish ! Quand on sera en Somalie tu mangeras.. la chèvre, tu vas aimer.. » : La squad de Muse est déterminée et n'a rien à perdre : vous pillez la banque adverse de 3 PO/t tant que vous êtes sur le terrain et vous pillez la pioche adverse en piochant dedans SANS que votre adversaire puisse piocher. → startOfTurn [{"op":"stealCoins","amount":3},{"op":"draw","count":1,"who":"opponentPile"}]
- **Quinn-Mallory** (`dv-quinn-mallory`) — « Slideeeeeeers » : Quinn voyage à travers le temps et peut anticiper les attaques. Lorsqu'il subit des dégâts, la moitié du TOTAL de ceux-ci est convertie en +PV. → onDamaged [{"op":"modify","target":"self","hp":{"eventPct":50}}]
- **Raoul & Jack Bouillon** (`dv-raoul-jack-bouillon`) — « Règle de la carte » : Cette carte se joue face cachée. → passive [{"op":"faceDown"}]
- **Raoul & Jack Bouillon** (`dv-raoul-jack-bouillon`) — « Je crois queee... c'qui m'a frappé chez Raoul c'est ... son intelligenceuuh INstinctive.. j'crois queee.. c'est c'qui m'a vraiment Séduiiliiiit J'crois que Raoul est quelqu'un d'assez rare de très précieuuuux .. * Oh ouais sympas.. Ah bon pourquoi ?.. Je vois pas où est le problème.. Oh non t'as pas le droit.. mais moi je veux savoir la fin.. Je regarde les images et c'est beau.. Milou ! Tournesol ! Rastapopoulos ! » : Vous copiez les STATS de la prochaine carte que votre adversaire jouera. → onEnemyPlayed [{"op":"trap"},{"op":"copyStats","target":"chosenAlly","model":"event"}]
- **Roi Heenok** (`dv-roi-heenok`) — « Pétez-leur les chevilles !!! » : Prive les cartes adverses d'ATQ mais pas de leurs effets au prochain tour. → onPlay [{"op":"setStats","target":"allEnemies","atk":0,"turns":1}]
- **Roi Heenok** (`dv-roi-heenok`) — « Le Ruger de Hitler ! » : Double l'ATQ d'une carte de votre choix. → onPlay [{"op":"scale","target":"chosen","atkPct":100}]
- **Roi Heenok** (`dv-roi-heenok`) — « La cassette de l'heure ! Que Washington recherche » : Vous regardez les 4 prochaines cartes du deck adverse, en choisissez 1 puis jetez les 3 autres dans VOTRE cimetière. → onPlay [{"op":"lookAndPick","who":"opponentPile","look":4,"pick":1,"rest":"graveyard"}]
- **Scania** (`dv-scania`) — « Scaaniaaaaa ! Ezat, vas-y le frère on monte dans le camion, démarre les orteils » : Rui a démarré la machine, le camion fonce à toute allure sur l'autoroute adverse : -160 PV à la carte ciblée puis -80 PV aux cartes adjacentes. → active [{"op":"damage","target":"chosenEnemy","amount":160,"adjacent":80}]
- **Schneider** (`dv-schneider`) — « Le FBI ?! WhooOooo ! C'est gentil à vous d'être passés m'voir !!!!! » : Vous doublez l'attaque de vos cartes de type « rare ». (bleus) → onPlay [{"op":"scale","target":"allAllies","filter":{"rarity":"rare"},"atkPct":100}]
- **Schneider** (`dv-schneider`) — « Ça m'aurait plu d'bavarder avec toi mais je dois prendre un vol ! Ahahah ! » : Vous pouvez renvoyer Schneider dans votre main quand vous le souhaitez pour le rejouer à moitié prix. → active [{"op":"returnToHand","target":"self","costPct":50}]
- **Sheitan** (`dv-sheitan`) — « On a des belles plantes partout ici comme ça ! Allez viens à la grotte chaude, tout l'monde se baigne à poil là bas.. Même MOI ! Allez viens copain x) » : Vous faites tellement flipper quand vous attaquez que la carte adverse voit son ATQ réduite de -50. → onAttack [{"op":"modify","target":"defender","atk":-50}]
- **Steve Urkl** (`dv-steve-urkl`) — « CONTRE-SORT » : Annule le prochain sort que votre adversaire jouera. → passive [{"op":"faceDown"}]
- **Stew** (`dv-stew`) — « J'suis coincé dans cette saloperie de cabine de pute ! » : Stew est patient, il peut attendre longtemps, à chaque tour il voit ses PV/ATQ augmenter de +20. → startOfTurn [{"op":"modify","target":"self","atk":20,"hp":20}]
- **Stew** (`dv-stew`) — « J'fais passer des auditions bidons à une jeune comédienne juste pour m'la taper dans un p'tit hôtel miteux » : Stew double les stats de TOUTES les cartes de type « COMMUNE » arrogantes comme lui. → onPlay [{"op":"scale","target":"all","filter":{"role":"commune"},"atkPct":100,"hpPct":100}]
- **Super C-13** (`dv-super-c-13`) — « AAArrière ! » : Super C-13 frappe tellement fort son adversaire qu'il l'étourdit jusqu'au prochain tour. (ne peut se cumuler 2x sur la même carte) → onAttack [{"op":"status","target":"defender","status":"stunned","turns":1}]
- **Sylvain Durriffe** (`dv-sylvain-durriffe`) — « Je suis le grand monarque. » : Sylvain, le Christ Cosmique, demande aux pèlerins de lumière de détruire la 1ère carte qu'il attaquera. → onAttack [{"op":"limit","times":1},{"op":"when","cond":{"count":{"who":"enemies","min":1}}},{"op":"destroy","target":"defender"}]
- **Tabasco** (`dv-tabasco`) — « Une balle qui lui brûlait le ventre comme du tabasco » : TOUTES les cartes adverses BLESSÉES subissent : -100 PV. → active [{"op":"damage","target":"allEnemies","filter":{"wounded":true},"amount":100}]
- **Taken** (`dv-taken`) — « Bonne chance... » : Lyam Nesson est prêt à tout pour retrouver sa fille, lorsqu'il passe sous la MOITIÉ de ses PV il inflige le DOUBLE de ses dégâts. → passive [{"op":"attackBonusVs","multiplier":2,"if":{"selfHpBelowPct":50}}]
- **Taken** (`dv-taken`) — « Écoutez-moi, j'ai acquis de nombreuses compétences au cours d'une longue très longue carrière, je vous traquerai je vous trouverai et je vous tuerai » : Vous ciblez 3 cartes adverses qui seront tuées dans 3 tours TANT que vous êtes sur le terrain. → onPlay [{"op":"schedule","in":3,"while":"onBoard","target":"chosenEnemy","count":3,"effects":[{"op":"destroy","target":"previous"}]}]
- **Tilk** (`dv-tilk`) — « Colonel Onyl j'ai accompagné le professeur Jackson sur de nombreuses planètes vous savez.. *Ok Tilk* » : Vous avez la charge. Tilk connaît bien le terrain, il arrive par derrière et étourdit sa cible pendant 1 tour SANS subir de dégâts. (utilisable 2 fois) → passive [{"op":"haste"}]
- **Tilk** (`dv-tilk`) — « Alliance Tokra » : Les Tokras vous ont donné de la bonne technologie, dans 2 tours vos cartes bénéficieront de : +50 PV / +50 ATQ. → onPlay [{"op":"schedule","in":2,"effects":[{"op":"modify","target":"allAllies","atk":50,"hp":50}]}]
- **U.S.S Alabama** (`dv-u-s-s-alabama`) — « C'est MOI qui commande ce bâtiment » : Vous pouvez si vous le souhaitez échanger votre main avec celle de votre adversaire. → active [{"op":"chooseOne","labels":["Échanger les mains","Ne rien faire"],"options":[[{"op":"swapHands"}],[{"op":"none"}]]}]
- **Vladimir** (`dv-vladimir`) — « A sé géminyaaa ! Dai mis virghise » : Vous êtes tellement ridicule que vos attaques ratent 1 fois sur 2. En revanche, si vous faites face à la carte « Les Fouines » vous les faites MOURIR de rire. → passive [{"op":"miss","oneIn":2}]
- **WarBoys Squad** (`dv-warboys-squad`) — « IMMORTAL JOE !! IMMORTAAAAAL ! ON M'ATTEND... AU VALHALLA !!!! » : Vous absorbez la moitié des STATS des cartes de type éclair présentes sur le terrain. → onPlay [{"op":"absorb","target":"all","filter":{"element":"bolt"},"pct":50}]
- **WarBoys Squad** (`dv-warboys-squad`) — « SOYEZ TÉMOINS ..... x_x » : Lorsqu'ils meurent, les WarBoys infligent le DOUBLE de leurs dégâts à 1 carte. → onDeath [{"op":"damage","target":"chosen","amount":{"pct":200,"stat":"atk","of":"self"}}]
- **Who killed captain Alex ?** (`dv-who-killed-captain-alex`) — « DROP THE BOMB MAN !!! The man is killing us » : Lâche une frappe au napalm sur la table de votre choix : -100 PV ainsi que -30 PV pendant 3 tours. → active [{"op":"chooseOne","labels":["La table adverse","Ma table"],"options":[[{"op":"damage","target":"allEnemies","amount":100},{"op":"status","target":"allEnemies","status":"poison","amount":30,"turns":3}],[{"op":"damage","target":"allAllies","amount":100},{"op":"status","target":"allAllies","status":"poison","amount":30,"turns":4}]]}]
- **Yojimbo** (`dv-yojimbo`) — « Règle de la carte » : CHARGE → passive [{"op":"haste"}]
- **Yojimbo** (`dv-yojimbo`) — « DAIGORO » : (coûte 2 PO). Inflige -80 PV à une carte. → attack [{"op":"cost","coins":2},{"op":"damage","target":"chosen","amount":80}]
- **Yojimbo** (`dv-yojimbo`) — « KOZUKA » : (coûte 6 PO). Inflige -130 PV à une carte. → attack [{"op":"cost","coins":6},{"op":"damage","target":"chosen","amount":130}]
- **Yojimbo** (`dv-yojimbo`) — « WAKIZASHI » : (coûte 8 PO). Inflige -90 PV à TOUTE la table adverse. → attack [{"op":"cost","coins":8},{"op":"damage","target":"allEnemies","amount":90}]
- **Yojimbo** (`dv-yojimbo`) — « ZANMATO » : (coûte 12 PO, usage unique). Détruit n'importe quelle carte. → attack [{"op":"cost","coins":12},{"op":"oncePerGame"},{"op":"destroy","target":"chosenCard"}]
- **YTP-006** (`dv-ytp-006`) — « Ferme la porte Alek le vent souffle ! Alek ? Le vent souffle ! Alek ! Alek ? » : Réduit 1 carte au SILENCE et lui enlève -80 PV. → active [{"op":"status","target":"chosen","status":"silence"},{"op":"damage","target":"previous","amount":80}]
- **YTP-006** (`dv-ytp-006`) — « J'ai toujours été l'meilleur ! Pour l'Angleterre James ! Finis l'travail ! On s'reverra en enfer Bonjour James ! » : Enlève -40 ATQ et ajoute +100 PV à 1 carte de votre choix. → active [{"op":"modify","target":"chosen","atk":-40,"hp":100}]
- **YTP-Bite Parker** (`dv-ytp-bite-parker`) — « Remanier la formule ! » : Votre adversaire pose sa main SANS la dévoiler et vous choisissez 1 carte au hasard que vous échangez avec 1 de votre main ; de plus vous pouvez choisir 1 carte cadeau supplémentaire. → active [{"op":"stealFromHand","count":2},{"op":"pickCards","count":1,"exactly":true,"except":"previous"},{"op":"give","target":"previous"}]
