const createSeedState = () => ({
  counters: {
    user: 8,
    post: 5,
    album: 3,
    photo: 7
  },
  users: [
    {
      id: 'u1',
      username: 'alexcurator',
      email: 'alex@reds.dev',
      password: 'demo123',
      displayName: 'Alex Curator',
      avatarUrl: 'https://i.pravatar.cc/160?img=12',
      bio: 'Editor general construyendo espacios sociales serenos para historias, personas y sistemas visuales.',
      location: 'Estudio Curator',
      tagline: 'Fundador · Curator',
      connectionIds: ['u2', 'u3', 'u4'],
      favoriteContactIds: ['u2'],
      albumIds: ['a1']
    },
    {
      id: 'u2',
      username: 'david',
      email: 'david@reds.dev',
      password: 'demo123',
      displayName: 'David',
      avatarUrl: 'https://i.pravatar.cc/160?img=60',
      bio: 'Sistemas de diseño, grillas editoriales y notas de producto en formato largo.',
      location: 'Laboratorio editorial',
      tagline: 'Líder de diseño',
      connectionIds: ['u1', 'u5'],
      favoriteContactIds: [],
      albumIds: ['a2']
    },
    {
      id: 'u3',
      username: 'sarah',
      email: 'sarah@reds.dev',
      password: 'demo123',
      displayName: 'Sarah',
      avatarUrl: 'https://i.pravatar.cc/160?img=47',
      bio: 'Sesiones de retrato, luz suave y dirección de imagen para historias de lanzamiento.',
      location: 'Notas de foto',
      tagline: 'Editora de fotografía',
      connectionIds: ['u1'],
      favoriteContactIds: [],
      albumIds: []
    },
    {
      id: 'u4',
      username: 'marcus',
      email: 'marcus@reds.dev',
      password: 'demo123',
      displayName: 'Marcus',
      avatarUrl: 'https://i.pravatar.cc/160?img=68',
      bio: 'Pasadas de UX mobile, pulido de interacciones y ajuste fino de jerarquía en el feed.',
      location: 'Operaciones de producto',
      tagline: 'Diseñador de producto',
      connectionIds: ['u1'],
      favoriteContactIds: [],
      albumIds: []
    },
    {
      id: 'u5',
      username: 'miawong',
      email: 'mia@reds.dev',
      password: 'demo123',
      displayName: 'Mia Wong',
      avatarUrl: 'https://i.pravatar.cc/160?img=44',
      bio: 'Investigando interfaces más calmas para productos comunitarios y herramientas editoriales.',
      location: 'Mesa de research',
      tagline: 'Investigadora UX',
      connectionIds: ['u2'],
      favoriteContactIds: [],
      albumIds: []
    },
    {
      id: 'u6',
      username: 'claravoss',
      email: 'clara@reds.dev',
      password: 'demo123',
      displayName: 'Clara Voss',
      avatarUrl: 'https://i.pravatar.cc/160?img=49',
      bio: 'Escribiendo copy de lanzamiento, disparadores de entrevista y ganchos editoriales breves.',
      location: 'Sala de redacción',
      tagline: 'Redactora editorial',
      connectionIds: [],
      favoriteContactIds: [],
      albumIds: []
    },
    {
      id: 'u7',
      username: 'tomaszk',
      email: 'tomasz@reds.dev',
      password: 'demo123',
      displayName: 'Tomasz K.',
      avatarUrl: 'https://i.pravatar.cc/160?img=70',
      bio: 'Construyendo lenguaje de producto alrededor de flujos editoriales y rituales de curaduría.',
      location: 'Estudio de sistemas',
      tagline: 'Líder de estrategia',
      connectionIds: [],
      favoriteContactIds: [],
      albumIds: []
    }
  ],
  posts: [
    {
      id: 'p1',
      authorId: 'u1',
      content: 'Curator es el punto donde se encuentran los sistemas editoriales, el criterio visual y la mirada de producto. Ajustando el feed principal para que la demo se sienta cada vez más precisa.',
      imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
      trendTitle: 'Sistemas editoriales para feeds más calmos',
      trendMeta: '48 lectoras · Alex Curator',
      likeUserIds: ['u1'],
      favoriteUserIds: ['u1'],
      createdAt: '2026-04-17T10:30:00.000Z'
    },
    {
      id: 'p2',
      authorId: 'u2',
      content: 'Última pasada sobre la maqueta del número del domingo. Buscando que la tipografía tenga presencia, el aire respire y el ritmo de tarjetas se sienta natural.',
      imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
      trendTitle: 'Notas de maqueta dominical y ritmo visual',
      trendMeta: '31 lectoras · David',
      likeUserIds: ['u1', 'u3'],
      favoriteUserIds: [],
      createdAt: '2026-04-17T09:48:00.000Z'
    },
    {
      id: 'p3',
      authorId: 'u3',
      content: 'Saqué una serie de retratos más suave para el lanzamiento de Curator. El grano, los fondos neutros y los tonos cálidos de piel están sosteniendo toda la atmósfera.',
      imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      trendTitle: 'Dirección de retrato suave para el lanzamiento',
      trendMeta: '19 lectoras · Sarah',
      likeUserIds: ['u1', 'u2'],
      favoriteUserIds: [],
      createdAt: '2026-04-17T08:58:00.000Z'
    },
    {
      id: 'p4',
      authorId: 'u4',
      content: 'Pasada mobile de hoy: navegación offcanvas, compositor compacto, destacados con scroll y menos ruido en los widgets secundarios.',
      imageUrl: '',
      likeUserIds: ['u1'],
      favoriteUserIds: [],
      createdAt: '2026-04-17T08:20:00.000Z'
    }
  ],
  albums: [
    {
      id: 'a1',
      ownerId: 'u1',
      title: 'Marcos de referencia',
      description: 'Retratos, texturas y escenas neutras reunidas para el clima visual de Curator.',
      photos: [
        {
          id: 'ph1',
          albumId: 'a1',
          url: 'https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=900&q=80',
          caption: 'Paleta editorial cálida para la tarjeta de apertura.',
          favoriteUserIds: ['u1']
        },
        {
          id: 'ph2',
          albumId: 'a1',
          url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
          caption: 'Retrato de referencia con contraste más suave.',
          favoriteUserIds: []
        }
      ]
    },
    {
      id: 'a2',
      ownerId: 'u2',
      title: 'Mesa de edición',
      description: 'Maquetas, detalles de escritorio y estudios de composición con guiños a lo impreso.',
      photos: [
        {
          id: 'ph3',
          albumId: 'a2',
          url: 'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=80',
          caption: 'Espacio editorial con tonos de papel más cálidos.',
          favoriteUserIds: ['u1']
        },
        {
          id: 'ph4',
          albumId: 'a2',
          url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
          caption: 'Notas del sistema antes de la revisión final.',
          favoriteUserIds: []
        }
      ]
    }
  ]
});

let state = createSeedState();

const clone = (value) => JSON.parse(JSON.stringify(value));

const getState = () => state;

const reset = () => {
  state = createSeedState();
  return clone(state);
};

const nextId = (prefix, counterKey) => {
  const current = state.counters[counterKey];
  state.counters[counterKey] += 1;
  return `${prefix}${current}`;
};

module.exports = {
  createSeedState,
  getState,
  reset,
  nextId,
  clone
};
