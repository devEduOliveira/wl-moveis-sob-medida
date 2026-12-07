# Créditos das fotos

Todas as fotos do site vêm do [Unsplash](https://unsplash.com) e estão sob a [Unsplash License](https://unsplash.com/license): uso livre, inclusive comercial, sem obrigação de crédito (anotamos mesmo assim). Nenhuma é do Unsplash+.

## Como foram preparadas

- Origem: o arquivo original de cada foto, baixado do CDN do Unsplash (`images.unsplash.com/photo-<id>`).
- Em `src/assets/img/` ficam as versões em **WebP** (qualidade 76), nas larguras de **480, 960 e 1600 px** (o hero também tem **1920 px**) com o nome `<arquivo>-<largura>.webp`. O navegador escolhe a largura pelo `srcset` (veja `core/utils/imagem.util.ts`). 
- `antes` e `depois` foram recortadas em 16:10 (o formato da comparação). Os demais recortes são feitos pelo CSS (`object-fit: cover`).
- O texto alternativo de cada foto fica em `shared/constants/fotos.constant.ts` .

## Avisos

- **Antes e depois**: são duas cozinhas diferentes (uma antiga e uma planejada), usadas como exemplo ilustrativo. A legenda do site diz isso. Troque por um par real de um projeto da WL assim que houver.
- **Fotos de exemplo**: as fotos não são de projetos da WL. Troque pelas fotos reais da marcenaria quando chegarem.
- **Mostruário**: não usa fotos. As amostras de MDF e os puxadores são ilustrações genéricas desenhadas em CSS/SVG (cor + textura), sem foto de catálogo de fabricante; os nomes dos padrões seguem os catálogos de Duratex, Arauco, Guararapes, Berneck e Eucatex. Troque pelas fotos reais da marcenaria quando houver.
- Fotógrafo e título foram lidos na página de cada foto no Unsplash (em dezembro de 2026). Confira a página antes de publicar.

## Fotos

| Arquivo (`assets/img/`) | Onde aparece | Foto no Unsplash | Fotógrafo | Página |
|---|---|---|---|---|
| `cozinha-hero-*.webp` | Hero da home; galeria da Cozinha gourmet | Modern kitchen with light wood cabinets and island | GoodLifeConstruction (@goodlifeconstruction) | [página](https://unsplash.com/photos/modern-kitchen-with-light-wood-cabinets-and-island-Jl5BfxX089Q) |
| `cozinha-1-*.webp` | Cozinha integrada (capa, galeria); serviço Cozinha | Modern kitchen with wooden cabinets and island | Clay Banks (@claybanks) | [página](https://unsplash.com/photos/modern-kitchen-with-wooden-cabinets-and-island-XU_ODlSO9ac) |
| `cozinha-2-*.webp` | Cozinha gourmet (capa); projeto de Cozinha; depoimento | Modern kitchen with island and pendant light | Franco Debartolo (@francotheshooter) | [página](https://unsplash.com/photos/modern-kitchen-with-island-and-pendant-light-UsWSkZ8NuXw) |
| `cozinha-3-*.webp` | Serviço Cozinha (home e página) | Modern kitchen with wood cabinets and marble backsplash | Franco Debartolo (@francotheshooter) | [página](https://unsplash.com/photos/modern-kitchen-with-wood-cabinets-and-marble-backsplash-PkV2k48-N6E) |
| `cozinha-4-*.webp` | Galerias de Cozinha | modern kitchen with wood cabinet teal stool | Kam Idris (@ka_idris) | [página](https://unsplash.com/photos/modern-kitchen-with-wood-cabinet-teal-stool-hYb7kbu4x7E) |
| `antes-*.webp` | Antes e depois (lado "antes"), recortada em 16:10 | A kitchen with a black and white checkered floor | Brian Wangenheim (@brianwangenheim) | [página](https://unsplash.com/photos/a-kitchen-with-a-black-and-white-checkered-floor-j5H2Z6EOcYI) |
| `depois-*.webp` | Antes e depois (lado "depois"), recortada em 16:10 | Modern kitchen with wood cabinets and large windows | GoodLifeConstruction (@goodlifeconstruction) | [página](https://unsplash.com/photos/modern-kitchen-with-wood-cabinets-and-large-windows-7PTnAE1DK4k) |
| `quarto-1-*.webp` | Serviço Quarto | A modern bedroom with wood and a mirrored closet | Caroline Badran (@___atmos) | [página](https://unsplash.com/photos/a-modern-bedroom-with-wood-and-a-mirrored-closet-OZIdKtn8pKs) |
| `quarto-2-*.webp` | Quarto de casal (capa, galeria) | Modern bedroom with wooden accents and soft lighting | POOJAN THANEKAR (@poojanclicks) | [página](https://unsplash.com/photos/modern-bedroom-with-wooden-accents-and-soft-lighting-u-RIsXlI8Q8) |
| `quarto-3-*.webp` | Galeria e projetos de Quarto | brown and white wooden cabinet | Pickawood (@pickawood) | [página](https://unsplash.com/photos/brown-and-white-wooden-cabinet-mi6-Sl4eGY0) |
| `quarto-4-*.webp` | Galeria e página de Quarto | A bedroom with a bed and a closet | Backbone (@bkbn) | [página](https://unsplash.com/photos/a-bedroom-with-a-bed-and-a-closet-4Ly61P3EWVY) |
| `closet-1-*.webp` | Serviço Closet (home) | a walk in closet with a mirror and a stool | Billy Jo Catbagan (@billy_sixteenstudio) | [página](https://unsplash.com/photos/a-walk-in-closet-with-a-mirror-and-a-stool-SseNV6Ycb1c) |
| `closet-2-*.webp` | Closet aberto (capa, galeria); página de Closet | a walk - in closet with shelves, drawers, and a suitcase | Aswa Hanifah | [página](https://unsplash.com/photos/a-walk-in-closet-with-shelves-drawers-and-a-suitcase-qlAWpiUiFyc) |
| `closet-3-*.webp` | Galeria e projetos de Closet | Minimalist walk-in closet with wooden shelves and white shirts | Maverick Frame | [página](https://unsplash.com/photos/minimalist-walk-in-closet-with-wooden-shelves-and-white-shirts-1mCKXa8fsWA) |
| `closet-4-*.webp` | Página de Closet | a walk-in closet with white cabinets and drawers | Point3D Commercial Imaging Ltd. (@3dottawa) | [página](https://unsplash.com/photos/a-walk-in-closet-with-white-cabinets-and-drawers-byvgIjwDVz0) |
| `closet-5-*.webp` | Closet aberto (galeria); projetos de Closet | a walk-in closet filled with lots of shoes | ASR Design Studio (@asrdesignstudio) | [página](https://unsplash.com/photos/a-walk-in-closet-filled-with-lots-of-shoes-E3VwTDQTaoc) |
| `banheiro-1-*.webp` | Serviço Banheiro | Two wooden vanities with oval mirrors and gold fixtures | Clay Banks (@claybanks) | [página](https://unsplash.com/photos/two-wooden-vanities-with-oval-mirrors-and-gold-fixtures-7Z2OTozIY_0) |
| `banheiro-2-*.webp` | Galeria e projetos de Banheiro | brown wooden wall mounted cabinet | Sanibell BV (@sanibell) | [página](https://unsplash.com/photos/brown-wooden-wall-mounted-cabinet-xvOML5tdKMk) |
| `banheiro-3-*.webp` | Banheiro da suíte (galeria) | Elegant bathroom with marble walls and natural elements | Ela De Pure (@eladepure) | [página](https://unsplash.com/photos/elegant-bathroom-with-marble-walls-and-natural-elements-vYqFeeM2XPk) |
| `banheiro-4-*.webp` | Banheiro da suíte (capa, galeria); projetos de Banheiro | Modern bathroom with stone tiles and wooden vanity | Peter Muniz (@petepxl) | [página](https://unsplash.com/photos/modern-bathroom-with-stone-tiles-and-wooden-vanity-9OKuf13OidA) |
| `banheiro-5-*.webp` | Página de Banheiro | Modern bathroom with marble accents and a large plant | Clay Banks (@claybanks) | [página](https://unsplash.com/photos/modern-bathroom-with-marble-accents-and-a-large-plant-Fuguvv3goCA) |
| `escritorio-1-*.webp` | Home office (capa, galeria); depoimento; projetos de Escritório | Modern office with wooden desk and illuminated shelves | Caroline Badran (@___atmos) | [página](https://unsplash.com/photos/modern-office-with-wooden-desk-and-illuminated-shelves-rHGfFRgu5zE) |
| `escritorio-2-*.webp` | Serviço Escritório (home e página) | Minimalist interior featuring a wooden desk, plant, and window | Maverick Frame | [página](https://unsplash.com/photos/minimalist-interior-featuring-a-wooden-desk-plant-and-window-VRoK8MxTlHY) |
| `escritorio-3-*.webp` | Home office (galeria); página de Escritório | Wooden standing desk in home office | ergonofis (@ergonofis) | [página](https://unsplash.com/photos/wooden-standing-desk-in-home-office-tdnYk4qOGhc) |
| `escritorio-4-*.webp` | Home office (galeria); projetos de Escritório | Modern home office desk setup with computer and plants | Faizur Rehman (@fazurrehman) | [página](https://unsplash.com/photos/modern-home-office-desk-setup-with-computer-and-plants-xqh-RlfJVx4) |
| `oficina-1-*.webp` | Sobre: equipe (marceneiro) | a man working on a piece of wood | Bailey Alexander | [página](https://unsplash.com/photos/a-man-working-on-a-piece-of-wood-DfffcjQ106U) |
| `oficina-2-*.webp` | Faixa "Peça seu orçamento" da home; Sobre: equipe | woman in black shirt and gray pants standing near white table | Pickawood (@pickawood) | [página](https://unsplash.com/photos/woman-in-black-shirt-and-gray-pants-standing-near-white-table-_l9Znw_mxgs) |
| `oficina-3-*.webp` | Sobre: oficina | Wooden woodworking tools on a workbench in a sunlit workshop | HENG YIN | [página](https://unsplash.com/photos/woodworking-tools-on-workshop-workbench-KKY0GrQPqVo) |
| `oficina-4-*.webp` | Sobre: história | a workbench filled with lots of tools | Yasamine June | [página](https://unsplash.com/photos/a-workbench-filled-with-lots-of-tools-2PMdixMFvvU) |
| `oficina-5-*.webp` | Sobre: equipe (acabamento) | a man working on a chair in a workshop | Bailey Alexander | [página](https://unsplash.com/photos/a-man-working-on-a-chair-in-a-workshop-DAd_Wn6Mj78) |
