const flowerUrl = (filename) => `/assets/Flowers/${encodeURI(filename)}`;

/**
 * Registry of all uploaded flower assets in public/assets/Flowers/.
 * Exact original filenames are preserved without duplicating image files.
 */
export const FLOWERS = {
  whiteTulipsClean: {
    id: 'white-tulips-clean',
    src: flowerUrl('1042724119970982702.jpg'),
    alt: 'Watercolor white tulips bouquet',
    bgMode: 'white',
    tone: 'light',
  },
  crimsonTulips: {
    id: 'crimson-tulips',
    src: flowerUrl('PNGHUT_com - Millions of handpicked free to download PNG images.jpg'),
    alt: 'Crimson and rose-pink tulips',
    bgMode: 'checker',
    tone: 'rose',
  },
  pastelTulip: {
    id: 'pastel-tulip',
    src: flowerUrl('Pastel Coquette Tulip PNG _ Watercolor Flower Art.jpg'),
    alt: 'Soft pastel pink watercolor tulip',
    bgMode: 'checker',
    tone: 'pink',
  },
  sunflowerTrioClean: {
    id: 'sunflower-trio-clean',
    src: flowerUrl('Sunflower Sticker.jpg'),
    alt: 'Watercolor sunflower bouquet',
    bgMode: 'white',
    tone: 'gold',
  },
  sunflowerSticker: {
    id: 'sunflower-sticker',
    src: flowerUrl('yellow sunflower sticker 🌻.jpg'),
    alt: 'Bright sunflower sticker',
    bgMode: 'white',
    tone: 'gold',
  },
  sunflowerWatercolor: {
    id: 'sunflower-watercolor',
    src: flowerUrl(
      'Download premium png of PNG Vibrant watercolor sunflower illustration by Nunny about sunflower png, sunflower watercolor, flower, png, and watercolor yellow 15353411.jpg'
    ),
    alt: 'Vibrant watercolor sunflowers',
    bgMode: 'checker',
    tone: 'gold',
  },
  sunflowerMeadow: {
    id: 'sunflower-meadow',
    src: flowerUrl('Sunflower field vast png, Wide open field view, Vibrant yellow flower meadow.jpg'),
    alt: 'Cluster of blooming sunflowers',
    bgMode: 'checker',
    tone: 'gold',
  },
  sunflowerWedding: {
    id: 'sunflower-wedding',
    src: flowerUrl('sticker yellow _ Wedding Invitation Common Sunflower Yellow PNG.jpg'),
    alt: 'Golden sunflowers cluster',
    bgMode: 'checker',
    tone: 'gold',
  },
  sunflowerSingle: {
    id: 'sunflower-single',
    src: flowerUrl('Sunflower PNG.jpg'),
    alt: 'Single blooming sunflower',
    bgMode: 'checker',
    tone: 'gold',
  },
  sunflowerBloom: {
    id: 'sunflower-bloom',
    src: flowerUrl('276056652164614827.jpg'),
    alt: 'Golden sunflower bloom',
    bgMode: 'checker',
    tone: 'gold',
  },
  sunflowerDark: {
    id: 'sunflower-dark',
    src: flowerUrl('Sunflower On Black Background by Kevin Dutton.jpg'),
    alt: 'Sunflower on dark velvet background',
    bgMode: 'black',
    tone: 'dark',
  },
  yellowDaisyClean: {
    id: 'yellow-daisy-clean',
    src: flowerUrl('1038924207812991513.jpg'),
    alt: 'Golden yellow daisy bloom',
    bgMode: 'white',
    tone: 'gold',
  },
  whiteDaisiesClean: {
    id: 'white-daisies-clean',
    src: flowerUrl('801288958731751413.jpg'),
    alt: 'Delicate white daisies',
    bgMode: 'white',
    tone: 'light',
  },
  whiteTulipsArt: {
    id: 'white-tulips-art',
    src: flowerUrl('Transparent flower clipart _ توليب ابيض.jpg'),
    alt: 'White tulips floral arrangement',
    bgMode: 'checker-light',
    tone: 'light',
  },
  whiteTulipsClassic: {
    id: 'white-tulips-classic',
    src: flowerUrl('1115203926459260030.jpg'),
    alt: 'White tulip stems',
    bgMode: 'checker-light',
    tone: 'light',
  },
  whiteLilyBotanical: {
    id: 'white-lily-botanical',
    src: flowerUrl('1134696068631547922.jpg'),
    alt: 'Vintage botanical white lily illustration',
    bgMode: 'checker-light',
    tone: 'light',
  },
  whiteTulipOpen: {
    id: 'white-tulip-open',
    src: flowerUrl('Elegant white flower close-up_ Free PNG_.jpg'),
    alt: 'Open white blossom close-up',
    bgMode: 'checker-light',
    tone: 'light',
  },
};

export const PETAL_COLORS = [
  '#A83A43',
  '#E8BFC1',
  '#6F1825',
  '#FFF9ED',
  '#D8959B',
  '#E9C46A',
];
