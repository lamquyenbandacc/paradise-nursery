const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`

export const categories = [
  {
    name: 'Low light',
    description: 'Patient plants for shelves, hallways, and rooms with a softer sun.',
    plants: [
      { id: 'zz-01', name: 'ZZ Plant', price: 28, image: image('photo-1593482892290-f54927ae2b0d'), detail: 'Glossy leaves with a forgiving watering rhythm.' },
      { id: 'zz-02', name: 'Cast Iron Plant', price: 34, image: image('photo-1501004318641-b39e6451bec6'), detail: 'Deep green foliage for cooler corners.' },
      { id: 'zz-03', name: 'Snake Plant', price: 24, image: image('photo-1593691509543-c55fb32e5cee'), detail: 'Upright leaves and a quietly architectural shape.' },
      { id: 'zz-04', name: 'Chinese Evergreen', price: 31, image: image('photo-1604762524889-3e2fcc145683'), detail: 'Patterned leaves that stay bright without fuss.' },
      { id: 'zz-05', name: 'Parlor Palm', price: 39, image: image('photo-1525490829609-d166ddb58678'), detail: 'Feathery fronds for a calm, leafy silhouette.' },
      { id: 'zz-06', name: 'Heartleaf Philodendron', price: 26, image: image('photo-1614594576752-7f3df6a6edbe'), detail: 'Trailing heart-shaped leaves for a high shelf.' },
    ],
  },
  {
    name: 'Bright rooms',
    description: 'Sun-loving shapes that make a window feel like a living still life.',
    plants: [
      { id: 'br-01', name: 'Fiddle Leaf Fig', price: 58, image: image('photo-1597055181300-4a6f6a9cc4b4'), detail: 'Large sculptural leaves for an open, bright room.' },
      { id: 'br-02', name: 'Bird of Paradise', price: 72, image: image('photo-1614594975525-e45190c55d0b'), detail: 'Tall tropical leaves with a generous presence.' },
      { id: 'br-03', name: 'Rubber Tree', price: 46, image: image('photo-1509423350716-97f9360b4e09'), detail: 'Broad burgundy leaves with a polished finish.' },
      { id: 'br-04', name: 'Calathea Orbifolia', price: 48, image: image('photo-1593691509543-c55fb32e5cee'), detail: 'Silver-striped leaves that catch the morning light.' },
      { id: 'br-05', name: 'Alocasia Polly', price: 42, image: image('photo-1637967886163-2e6f7f6f8c17'), detail: 'Arrow-shaped leaves with bright, graphic veins.' },
      { id: 'br-06', name: 'Monstera Deliciosa', price: 54, image: image('photo-1614594576752-7f3df6a6edbe'), detail: 'Fenestrated leaves for an unmistakable tropical note.' },
    ],
  },
  {
    name: 'Trailing plants',
    description: 'Cascading greens for bookcases, plant stands, and a little height.',
    plants: [
      { id: 'tr-01', name: 'String of Hearts', price: 32, image: image('photo-1593691509543-c55fb32e5cee'), detail: 'Fine vines dotted with small heart-shaped leaves.' },
      { id: 'tr-02', name: 'Pothos Marble Queen', price: 22, image: image('photo-1585320806297-9794b3e4eeae'), detail: 'Cream-flecked leaves that brighten a shelf.' },
      { id: 'tr-03', name: 'String of Pearls', price: 29, image: image('photo-1545239351-1141bd82e8a6'), detail: 'Beaded stems with a sculptural, playful drop.' },
      { id: 'tr-04', name: 'Boston Fern', price: 36, image: image('photo-1598880940080-ff9a29891b85'), detail: 'A full cloud of fronds for a softer room edge.' },
      { id: 'tr-05', name: 'Hoya Carnosa', price: 41, image: image('photo-1509423350716-97f9360b4e09'), detail: 'Waxy leaves and long vines that reward patience.' },
      { id: 'tr-06', name: 'Dischidia Ruscifolia', price: 35, image: image('photo-1525490829609-d166ddb58678'), detail: 'Delicate trails for a small planter or hanging pot.' },
    ],
  },
]

export const allPlants = categories.flatMap((category) => category.plants.map((plant) => ({ ...plant, category: category.name })))
