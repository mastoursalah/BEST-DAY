export interface CelebrationSlide {
  id: string;
  indexLabel: string;
  category: string;
  title: string;
  caption: string;
  imagePath: string;
  alt: string;
  fallbackGradient: string;
}

export const CELEBRATION_SLIDES: CelebrationSlide[] = [
  {
    id: 'birthday-cake',
    indexLabel: '01',
    category: 'Douceur & Éclat',
    title: 'Le Gâteau d’Anniversaire',
    caption: 'Une pièce montée veloutée ornée de roses bordeaux, de feuilles d’or et de bougies étincelantes.',
    imagePath: '/src/assets/images/lucia_birthday_cake_1796398476594.jpg',
    alt: 'Magnifique gâteau d’anniversaire romantique à deux étages décoré de roses bordeaux et de feuilles d’or avec des bougies allumées',
    fallbackGradient: 'from-[#6A1026] via-[#9E3B52] to-[#E8C5B0]',
  },
  {
    id: 'red-roses',
    indexLabel: '02',
    category: 'Déclaration Florale',
    title: 'Bouquet de Roses Rouges',
    caption: 'Des roses rouges veloutées nouées d’un ruban de soie crème, symbole d’un amour profond et éternel.',
    imagePath: '/src/assets/images/lucia_red_roses_1796398475968.jpg',
    alt: 'Bouquet abondant de roses rouges et bordeaux noué avec un ruban de soie crème sous la lumière dorée',
    fallbackGradient: 'from-[#4A0919] via-[#7E1B31] to-[#D9A7A0]',
  },
  {
    id: 'balloons-decor',
    indexLabel: '03',
    category: 'Atmosphère Parisienne',
    title: 'Ballons Roses & Dorés',
    caption: 'Un décor raffiné aux nuances de rose poudré, de nacre et d’or brossé pour célébrer ton jour.',
    imagePath: '/src/assets/images/lucia_balloons_decor_1796398476504.jpg',
    alt: 'Décoration d’anniversaire élégante avec des ballons rose poudré, crème et dorés dans un salon lumineux',
    fallbackGradient: 'from-[#E8C5C8] via-[#D8A5AC] to-[#C89B54]',
  },
  {
    id: 'candlelight-dinner',
    indexLabel: '04',
    category: 'Tête-à-Tête',
    title: 'Dîner aux Chandelles',
    caption: 'Une table dressée au crépuscule, illuminée par la flamme des bougies et parsemée de pétales de rose.',
    imagePath: '/src/assets/images/lucia_candlelight_dinner_1796398477569.jpg',
    alt: 'Dîner romantique aux chandelles au crépuscule avec bougies dorées, verres en cristal et pétales de roses rouges',
    fallbackGradient: 'from-[#3D0A16] via-[#6A1026] to-[#B98B42]',
  },
  {
    id: 'fairy-candles-flowers',
    indexLabel: '05',
    category: 'Jardin Féerique',
    title: 'Bougies & Fleurs Enchantées',
    caption: 'Des dizaines de bougies nichées parmi les pivoines et les roses, créant un sanctuaire de tendresse.',
    imagePath: '/src/assets/images/lucia_fairy_candles_flowers_1796398478297.jpg',
    alt: 'Ambiance féerique avec des dizaines de bougies allumées et des arrangements de pivoines roses et fleurs bordeaux',
    fallbackGradient: 'from-[#5A1224] via-[#8F354C] to-[#E6C7B3]',
  },
  {
    id: 'sparkling-celebration',
    indexLabel: '06',
    category: 'Magie Nocturne',
    title: 'Lumières Scintillantes d’Amour',
    caption: 'Sous une voûte d’étincelles dorées, chaque instant à tes côtés devient une fête inoubliable.',
    imagePath: '/src/assets/images/lucia_sparkling_celebration_1796398477647.jpg',
    alt: 'Célébration romantique sous des guirlandes lumineuses dorées scintillantes avec coupes de champagne et roses',
    fallbackGradient: 'from-[#2A0710] via-[#6A1026] to-[#C89B54]',
  },
];
