# Copito · De Tripo a la calle

**22 figuras explorables** en el menú de [Figuras 3D](https://copito-me-derrito-camba.vercel.app/). Arrastrá para girar la figura. Las flechas cambian de modelo.

## Qué hicimos y por qué

Usamos Tripo Studio para conseguir personajes y objetos reconocibles a tiempo para la hackathon. Aprovechamos las siluetas de los micros, los colores del tipoy, las dos torres de la Catedral y la cinta del sombrero. Los modelos se exportaron a GLB y se cargan desde el juego, sin llamar a Tripo durante la partida.

1. **19 modelos de la sesión de Adriana**. Con el MCP de Tripo Studio hicimos 18 generaciones de texto a 3D y una de imagen a 3D. Elegimos Smart Mesh P1, con texturas, para mantener la escena liviana. Exportamos a GLB con textura de 1024 px. Abajo están las especificaciones y las miniaturas de esa sesión.

2. **Tres modelos de Karen**. El puesto de somó, la heladera y el primer micro se incorporaron desde [su entrega](https://github.com/Adriana-HS/copito/commit/e413f43). Optimizamos sus texturas a un máximo de 768 px. Su micro queda en la galería y el tráfico usa las dos líneas de referencia. La versión de lana de Copito también queda como boceto. Las otras 20 figuras aparecen en el recorrido.

3. **Animación y reglas**. Three.js normaliza escala, centro y orientación. Animamos el brazo levantado de Percy con un giro gradual en el codo. La primera pose de Copito y el final perfecto usan su modelo de saó. Para perder volumen, brazos, nariz y sombrero en tiempo real, construimos otra versión por piezas en código. Los choques, las sombras protectoras, la trayectoria de los micros y los baches se simulan en JavaScript.

4. **Arte y sonido**. Generamos la portada y la carta ilustrada con herramientas de imagen. La pista instrumental original se generó con Sound. Sintetizamos bocinas, salpicaduras y avisos con Web Audio. La ilustración que sirvió de referencia para Percy se hizo con fotos que aportó el equipo.

## Evidencia técnica

Las fichas contienen identificadores de tareas de generación y exportación, no enlaces temporales ni credenciales. Para el consumo real de créditos se debe consultar el historial de la cuenta. El MCP no entregó un saldo final en estas respuestas.

Los límites de caras son solicitudes a Tripo. El tamaño en KiB y la huella SHA-256 corresponden a los archivos distribuidos.

### Copito con sombrero de saó · aterrizaje y final perfecto

<img src="docs/figuras/copitosao.webp" width="165" alt="Copito con sombrero de saó · aterrizaje y final perfecto">

[Descargar GLB](public/models/copitosao.glb) · 420 KiB · 13500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b418-c4ba-7e95-a557-a6b7ed73b130
- Modelo · 01a2b419-5d85-7349-b520-defbdf123db2
- Exportación · 01a2b419-8440-7d62-8c9d-455012c5a084
- SHA-256 · 8baf0709e6c13a352ee9ebfab18246a89d7158108ea54d3822aff52d337a713c

<details><summary>Texto enviado a Tripo</summary>

One adorable white snowman wearing a prominent traditional wide brimmed woven golden STRAW SUN HAT with a natural round domed straw crown and a distinct emerald green and white ribbon around it, broad slightly upturned circular straw brim. This is a smiling little snowman with two fluffy white snowballs, large friendly white face with black sparkling oval eyes, cute orange carrot nose, open happy little mouth and rosy round cheeks. Knitted bright scarlet scarf with narrow cream stripes around neck, two brown buttons down white snow belly, short twig arms stretched sideways with bright red mittens, tiny white snowball feet. Highly appealing stylized hand painted collectible miniature toy for a tropical summer game. Front facing. Entire figure from straw hat to feet only. No ground, no base, no text, no other objects.

</details>

### Sofía · encuentro y finales

<img src="docs/figuras/sofia.webp" width="165" alt="Sofía · encuentro y finales">

[Descargar GLB](public/models/sofia.glb) · 340 KiB · 10500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b3f6-68a3-72ef-aee7-1a5b13c82f7a
- Modelo · 01a2b3f7-1d80-74d9-88ea-315b8fbfb44b
- Exportación · 01a2b3f7-cd86-7dd9-a4cf-f5f950a3c467
- SHA-256 · f8d4f0dba09fa0511dada41c1668ebcc9b2200582487c768773ceecef176d8cf

<details><summary>Texto enviado a Tripo</summary>

Single cheerful Bolivian little girl collectible figurine, round charming toy proportions with oversized head and short body, caramel brown skin, dark brown hair gathered in two little pigtail buns, red ribbons and one small golden star hair clip. Large glossy dark eyes looking slightly up, small happy smile with rosy cheeks. Red knee length festive dress with tiny cream star embroidery and white lace edging, gold shoes, both hands held together at her chest in wonder. Bright premium hand-painted clay toy stylization, smooth rounded forms, standing facing the camera, full body, no pedestal, no floor, no other props.

</details>

### Percy Fernández · saludo de la vereda

<img src="docs/figuras/percy.webp" width="165" alt="Percy Fernández · saludo de la vereda">

[Descargar GLB](public/models/percy.glb) · 324 KiB · 12000 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b412-0f31-7b3c-aadf-009dfc9343e8
- Modelo · 01a2b412-9157-7afd-9da8-5bcdcba649b8
- Exportación · 01a2b412-a2e1-7692-8c23-9f3488d01dbc
- SHA-256 · 0c563ce3146a84f535a12d87526fbd10134a389404e1d293b5b78a7a4613dea3

Referencia de imagen · ilustración de cuerpo entero con la banda verde y blanca y el brazo derecho levantado. Las fotografías originales se mantienen fuera del repositorio.

### Línea 72 · blanco con azul y rojo

<img src="docs/figuras/linea72.webp" width="165" alt="Línea 72 · blanco con azul y rojo">

[Descargar GLB](public/models/linea72.glb) · 387 KiB · 7500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b411-8923-7014-91e6-b815415c76ec
- Modelo · 01a2b412-14b4-7777-acdd-55aedc24b8f1
- Exportación · 01a2b412-4dfb-743d-b35e-00b24cdba582
- SHA-256 · 3da54af5cd94adce4154792c27fdf4ebac10da17802ef83f2d6237e2b34389be

<details><summary>Texto enviado a Tripo</summary>

One single medium size white Bolivian public transit minibus, short cab-over modern flat nose with huge dark curved front windshield, white roof, long dark tinted side windows, two parallel sky BLUE stripes around the entire white body below windows and a bright red swooping ribbon stripe close to lower bumper on both sides. Black rubber tires with silver rims. Red route number 72 on small white card in front window. Length is 2.4 times the width. Modern South American city public transport bus, cheerful stylized chubby highly detailed hand-painted toy vehicle for video game. No background, no floor, no people, no logos, no scenery.

</details>

### Línea 79 · amarillo con verde

<img src="docs/figuras/linea79.webp" width="165" alt="Línea 79 · amarillo con verde">

[Descargar GLB](public/models/linea79.glb) · 376 KiB · 7500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b411-8bb5-7c42-9eed-2bca1bc9390d
- Modelo · 01a2b412-1dd0-7b43-9513-870a9352886e
- Exportación · 01a2b412-505f-7601-b424-a507ad0065ab
- SHA-256 · da7a98357be97fba69adc7ad68b3b2143aab6b06fba93832251c750c6821a4f2

<details><summary>Texto enviado a Tripo</summary>

A single short city bus, modern cab-over Toyota Coaster type Bolivian public transit minibus, flat nose with big curved black front windshield. Vivid bright sunflower yellow roof and body and rich emerald GREEN lower bumper skirt and two thin parallel dark green swooping stripes along sides of coach. Black tinted windows, black rubber tires and yellow rims, silver grille and mirrors. Route number 79 in yellow on front of bus. Length 2.4 times width. Charming stylized chubby colorful hand painted collectible toy bus game asset. One vehicle only. No floor, no scenery, no people or logos.

</details>

### Catedral · Plaza 24 de Septiembre

<img src="docs/figuras/catedral.webp" width="165" alt="Catedral · Plaza 24 de Septiembre">

[Descargar GLB](public/models/catedral.glb) · 463 KiB · 14000 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-8414-7d3e-9848-076c0396e1ba
- Modelo · 01a2b405-2fe0-714f-9ad7-356588db6076
- Exportación · 01a2b405-c970-790a-9840-1e98b54a3204
- SHA-256 · 2681abc14420065aa84268a2256b4a6d8e96818ea58a0d1afd7788e6cd24c62b

<details><summary>Texto enviado a Tripo</summary>

Detailed architectural miniature, front facing, of the cathedral basilica of San Lorenzo from Plaza 24 de Septiembre, Santa Cruz de la Sierra Bolivia. Wide low warm red terracotta brick wall with rows of rounded arched doors, central triangular pediment with white cross and front rose window, two prominent tall symmetrical square brick bell towers at left and right with large round white clock faces and bells and small pointed tiled roofs each with gold cross. Green arched doors. Christmas pine wreath. Premium handpainted festive collectible miniature warm clay game style, simple bold forms. Only one isolated cathedral building. No plaza, no landscape, no base.

</details>

### Bailarina con tipoy

<img src="docs/figuras/tipoy.webp" width="165" alt="Bailarina con tipoy">

[Descargar GLB](public/models/tipoy.glb) · 445 KiB · 7500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b40e-b859-7d82-9256-1fb9f0cf7899
- Modelo · 01a2b40f-8bd2-7b2f-a3ff-6444da3e1d64
- Exportación · 01a2b410-034e-79e9-8fbb-c57e5b9c9ac9
- SHA-256 · 626048f7815f5bdf067ee26087d6209438d6ad4db568b6357d004fcad39a8d46

<details><summary>Texto enviado a Tripo</summary>

One cheerful Bolivian woman from tropical Santa Cruz dancing the taquirari. Full length flowing white traditional eastern Bolivian tipoy dress with exuberant red flowers and green leaf prints and red ruffles on shoulders and hem. Brown skin and long dark hair tied back with a large red hibiscus flower, smile. Both hands holding out the sides of her skirt in a lively dance pose. Charming stylized handpainted collectible toy figure, full body, no platform, no ground, no text.

</details>

### Tamborero

<img src="docs/figuras/tambor.webp" width="165" alt="Tamborero">

[Descargar GLB](public/models/tambor.glb) · 391 KiB · 7500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b40e-b5ab-7e36-ab71-000aeb9e01ab
- Modelo · 01a2b40f-6355-7f02-8177-a43dc5428a08
- Exportación · 01a2b410-00f9-7cca-8c52-d497fe0f9ff1
- SHA-256 · b69a7a37899ce27dfea5143950dddbe51eb369e06ca3de2ffd0532b1ca5b9aa4

<details><summary>Texto enviado a Tripo</summary>

Single joyful young adult camba musician, brown Bolivian man playing a large strapped wooden bass drum in front, two red drumsticks in his hands, dressed in white shirt with the sleeves rolled up, green scarf around his neck, dark teal trousers, brown sandals and wide-brim woven palm straw hat with green band. Warm friendly round face and curly dark hair, cheerful bright hand-painted vinyl toy figure for a Christmas arcade game in Santa Cruz de la Sierra. Full body, standing pose. No ground, no base, no text.

</details>

### Paraba sobre los letreros

<img src="docs/figuras/paraba.webp" width="165" alt="Paraba sobre los letreros">

[Descargar GLB](public/models/paraba.glb) · 344 KiB · 7500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b40e-b100-7a8f-8e27-f5f2f761be7c
- Modelo · 01a2b40f-cabe-785c-988c-4a258f272682
- Exportación · 01a2b40f-fe9e-775f-b004-df68d7ab1c5f
- SHA-256 · 074d5e747aa5932d45a06c68109f61524228cf0326b7ce56e1501abedf163798

<details><summary>Texto enviado a Tripo</summary>

A dazzling blue and yellow macaw, Bolivian tropical paraba with an expressive cheeky white and black face, rich cobalt blue wings folded against sunshine yellow chest, two gray feet gripping a short horizontal piece of brown wood, large black hook beak, curved long tail. Cute chubby stylized handpainted toy bird mascot. Clean silhouette, full bird, no background, no pedestal.

</details>

### Palmera · refugio

<img src="docs/figuras/palmera.webp" width="165" alt="Palmera · refugio">

[Descargar GLB](public/models/palmera.glb) · 390 KiB · 6600 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-8de7-7182-9e15-593c4f8fc4e2
- Modelo · 01a2b405-5e00-72c2-9900-970169620051
- Exportación · 01a2b405-d6cb-79ca-b5f6-7e3c52a5c3e6
- SHA-256 · 96d5ae19231200aa984cfa006e2d4341441dd96af55d831cf5e863f377a1aeea

<details><summary>Texto enviado a Tripo</summary>

Single tropical palm tree miniature for a sunny Christmas toy town in Bolivia, curved amber brown scaly trunk, lush dense crown of broad arched alternating emerald and lime green palm fronds with cutout leaf edges, tiny cluster golden coconuts and one thin string of colorful Christmas baubles. Stylized hand painted rounded shapes, compact silhouette, full tree narrow trunk resting directly on ground without pot, no floor or island, no snow.

</details>

### Casera del somó

<img src="docs/figuras/vendedora.webp" width="165" alt="Casera del somó">

[Descargar GLB](public/models/vendedora.glb) · 453 KiB · 8200 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-8688-7a78-a813-69b98f8cbae0
- Modelo · 01a2b405-1589-79ce-b6e2-85db3f5bea24
- Exportación · 01a2b405-cd6f-7444-bf7d-32193de5119c
- SHA-256 · 464bfc9f1a9a305c6a6d819a9de3c36b72bd78fa5f87a6275d230cbe96b57f6e

<details><summary>Texto enviado a Tripo</summary>

Joyful adult Bolivian woman street vendor character figurine from Santa Cruz de la Sierra in a wide-brim natural light straw sao hat with tiny red blossoms, caramel skin, dark braids, white ruffled cotton short sleeved blouse and long emerald green floral skirt. Standing holding up a clear glass of icy golden corn beverage, smiling expressive big brown eyes. Stylized rounded hand-painted collectible Christmas game miniature. Front view, full figure, on her feet. No pedestal no letters.

</details>

### Carrito de helados

<img src="docs/figuras/helados.webp" width="165" alt="Carrito de helados">

[Descargar GLB](public/models/helados.glb) · 347 KiB · 6700 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-88d2-74c9-8c87-6306257b1b19
- Modelo · 01a2b405-4091-7d2a-ac57-8136ae667eca
- Exportación · 01a2b405-d08b-7c61-bd09-fd5054d570a5
- SHA-256 · 1d74774e0c492f64535122001a451a2996e4606d0e91143a4ab0187cea0a4210

<details><summary>Texto enviado a Tripo</summary>

A single playful ice cream push cart toy, two large wooden spoked wheels, pale turquoise insulated rounded chest with vivid red hand painted snowflake emblem and a giant pink and vanilla icecream cone on the lid, jaunty red white striped scalloped shade canopy. Stylized high quality warm hand painted rounded wood toy. Front view, isolated cart only, no people, no words, no base.

</details>

### Cajones de achachairú

<img src="docs/figuras/fruta.webp" width="165" alt="Cajones de achachairú">

[Descargar GLB](public/models/fruta.glb) · 338 KiB · 4800 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-8b3a-7327-b972-8d9b569f602a
- Modelo · 01a2b405-54b5-7756-aa6f-913198afb868
- Exportación · 01a2b405-d3b6-7cff-bbb4-4d09785aa891
- SHA-256 · b47e57c122a6b2cc85c16257dcdddd95f279c49bb2cf2c19f0e65d61cfce93d5

<details><summary>Texto enviado a Tripo</summary>

One rustic tropical fruit produce crate made of honey-colored wooden slats, overflowing with many ripe small oval glossy bright golden orange achachairu fruits and a few small shiny deep green leaves, tied with a red holiday ribbon. Chunky rounded handmade collectible toy for colorful tropical market game, very readable from above, isolated single crate, no floor, no text.

</details>

### Mototaxi

<img src="docs/figuras/mototaxi.webp" width="165" alt="Mototaxi">

[Descargar GLB](public/models/mototaxi.glb) · 416 KiB · 8500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b404-904e-738c-b12e-8b35e6bd43cc
- Modelo · 01a2b405-2bb2-7e7c-95c9-d4873efa9d31
- Exportación · 01a2b405-d9e1-7950-a63b-9447fa4f5aef
- SHA-256 · 36563017d55568c3f823e121d6f75c75fe7a5d89f9661f39c985dcfee3e5baaa

<details><summary>Texto enviado a Tripo</summary>

A friendly adult Bolivian motorcycle taxi rider in a glossy yellow helmet, teal short sleeve shirt and jeans, driving a compact shiny cherry red retro motorcycle with small wrapped green Christmas packages tied to the rear luggage rack. Both hands on handlebars both feet on footrests. Complete single vehicle and driver as one collectible hand-painted miniature toy. Both wheels on level ground, isolated, no base, no signs, no logos.

</details>

### Trineo de Papá Noel

<img src="docs/figuras/trineo.webp" width="165" alt="Trineo de Papá Noel">

[Descargar GLB](public/models/trineo.glb) · 372 KiB · 9400 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b409-6950-7086-b5be-59018c220a82
- Modelo · 01a2b409-f796-7bdd-a3f4-7ee12fc86d56
- Exportación · 01a2b40a-ac87-7c9b-a141-dd535b237b62
- SHA-256 · 91cba507bbc60d2ddb70e0a801a7a511f33fc395c25eb8343024894db16b1e1e

<details><summary>Texto enviado a Tripo</summary>

Single beautiful miniature flying Christmas sleigh with curled golden skids and high scarlet lacquered red sides, hand-painted small brass stars, elaborate curved front and green holiday garland. A soft tan sack with wrapped small parcels tied with golden bows behind an open cream seat. Elegant readable vintage silhouette, charming premium rounded carved wooden collectible toy for a tropical Christmas game. Sleigh only, no people, no snowman, no animals, no snow, no base, no text.

</details>

### Churrasquera · zona de calor

<img src="docs/figuras/parrilla.webp" width="165" alt="Churrasquera · zona de calor">

[Descargar GLB](public/models/parrilla.glb) · 301 KiB · 5200 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b409-6bfa-7b6c-a8dc-ee518218af1f
- Modelo · 01a2b40a-023f-7e45-9b66-fc60464a6541
- Exportación · 01a2b40a-af9a-72f0-bcec-14b320782582
- SHA-256 · 27de45ea949ba37ce48520b1c601df7428c67233ce6666b4b5b0b7f8fe1b6ecb

<details><summary>Texto enviado a Tripo</summary>

Small rustic Bolivian street food grill, rectangular black metal charcoal barbecue basin on four sturdy red legs, hot glowing orange coals, black grate with thick brown grilled meat pieces and golden cassava, little wooden side handles. Round playful handpainted warm toy shapes, legible from above, tropical street market, isolated one barbecue without flames or smoke, no people, no floor, no text.

</details>

### Canasta de horneados

<img src="docs/figuras/horneados.webp" width="165" alt="Canasta de horneados">

[Descargar GLB](public/models/horneados.glb) · 332 KiB · 5200 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b409-7142-779a-b015-500d3daa6575
- Modelo · 01a2b40a-0696-7c2c-b06b-cc0dcd5200e4
- Exportación · 01a2b40a-b646-72b9-9320-d5c59cd91647
- SHA-256 · 3b95de014d3e7f3466193f63c878697bddc4df4234c067778b4dc9e0cf598643

<details><summary>Texto enviado a Tripo</summary>

One large shallow rustic round woven palm basket piled generously with small round golden cheese buns called cunape and a few longer braided bread rolls. Red and ivory gingham cloth folded over the rim, a traditional Bolivian Christmas market treat. Cheerful warm hand-painted stylized collectible toy game prop, isolated basket of bread no floor no table no text.

</details>

### Arbolito navideño

<img src="docs/figuras/arbol.webp" width="165" alt="Arbolito navideño">

[Descargar GLB](public/models/arbol.glb) · 493 KiB · 9000 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b409-6eb6-7e5d-bece-9ad3bec19127
- Modelo · 01a2b40a-1c33-7ac7-946f-9dd9c0cf9afd
- Exportación · 01a2b40a-b2a0-77ac-98b2-ca0e25ad2585
- SHA-256 · 5b8f29d1503fbb13f88d9da4037ae67524786a21d2eedc5bb1e2fa5c469c227c

<details><summary>Texto enviado a Tripo</summary>

Single crafted handmade miniature Christmas tree. Tiers of emerald green pine branches covered in many colorful baubles, golden garlands, red bows and a big bright golden five point star on top. Lots of small wrapped red, gold and green gift boxes at the foot of the tree. Colorful handpainted toy Christmas game collectible, rich detail, no people, no snow, full object on plain backdrop.

</details>

### Copito con gorro de lana · primer diseño, solo galería

<img src="docs/figuras/copito.webp" width="165" alt="Copito con gorro de lana · primer diseño, solo galería">

[Descargar GLB](public/models/copito.glb) · 407 KiB · 12500 caras solicitadas · Nexus-v1.0-20260214

- Generación · 01a2b3f6-6604-727d-8c48-19bfd391bf03
- Modelo · 01a2b3f6-ffd0-7b63-86cd-20d214352715
- Exportación · 01a2b3f7-ca4a-7a47-aae4-2e9cc2d0bfd7
- SHA-256 · 2b91537db43132860503a420d72882ebfaec011d6d52a0e1c7d1e8c7c2d0924e

<details><summary>Texto enviado a Tripo</summary>

Single adorable snowman mascot, two fluffy white rounded snowballs, very large friendly head with happy wide smile and tiny pink tongue, bright black sparkling oval eyes, rosy pink cheeks, small orange carrot nose. Teal turquoise rib-knit beanie with large white pompom and chunky rolled cuff, flowing knitted scarlet red scarf with thin cream stripes, two brown buttons on round snow belly, short twig arms spreading sideways with red mittens, tiny white snowball feet. High end stylized hand painted collectible toy character, front view, standing upright, symmetrical relaxed joyful pose. Plain isolated figure, no ground, no base, no text, no other objects.

</details>

## Modelos de Karen

**cart** · [Descargar GLB](public/models/cart.glb) · SHA-256 254d0b4ea5e8746a761ec89c738260fd2411d55389ff9c7791e552d8136eda06

**fridge** · [Descargar GLB](public/models/fridge.glb) · SHA-256 1a5ab4d7c51a78feb962b82834c5ffac78d98af3fdcd3943b3fed937cbb2a66e

**micro** · [Descargar GLB](public/models/micro.glb) · SHA-256 71d0397f9fb47e3859f6780437464ba01abe8d5a0fffb28699ec8fa93bbb5484
