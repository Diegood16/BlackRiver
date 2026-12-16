export const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80'

export const WHAT_WE_DO_BG_IMAGE =
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80'

export const SITE_CONTENT = {
  ES: {
    navItems: [
      {
        id: 'nosotros',
        label: 'Nosotros',
        target: '#que-hacemos',
        children: [
          { label: '¿Quiénes somos?', target: '#que-hacemos' },
          { label: 'Equipo', target: '#valores' },
          { label: 'Historia', target: '#cifras' },
        ],
      },
      {
        id: 'areas',
        label: 'Áreas de Negocio',
        target: '#areas',
        children: [
          { label: 'Venta', target: '#areas' },
          { label: 'Arriendo', target: '#areas' },
          { label: 'Administración de activos', target: '#areas' },
        ],
      },
      {
        id: 'propiedades',
        label: 'Propiedades',
        target: '#areas',
        children: [
          { label: 'Residencial', target: '#areas' },
          { label: 'Comercial', target: '#areas' },
          { label: 'Industrial / Logístico', target: '#areas' },
        ],
      },
      {
        id: 'comunicaciones',
        label: 'Comunicaciones',
        target: '#valores',
      },
      {
        id: 'contacto',
        label: 'Contacto',
        target: '#contacto',
      },
    ],
    hero: {
      headlinePrefix: 'Somos expertos en',
      headlineEmphasis: 'activos inmobiliarios',
      positioning:
        'No improvisamos. Cada decisión patrimonial es tomada para y por nuestros clientes.',
      scrollLabel: 'Explorar',
      scrollAriaLabel: 'Bajar a la siguiente sección',
    },
    stats: [
      {
        value: 420,
        prefix: '+USD ',
        suffix: ' M',
        format: 'plain',
        label: 'Patrimonio bajo administración',
      },
      {
        value: 1200,
        prefix: '+ ',
        suffix: '',
        format: 'dot',
        label: 'Propiedades gestionadas',
      },
      {
        value: 15,
        prefix: '+ ',
        suffix: '',
        format: 'plain',
        label: 'Años de trayectoria',
      },
      {
        value: 98,
        prefix: '',
        suffix: '%',
        format: 'plain',
        label: 'Satisfacción de clientes',
      },
    ],
    whatWeDo: {
      eyebrow: 'MODELO DE GESTIÓN',
      titleDark: '¿Qué',
      titleMuted: 'hacemos?',
      intro:
        'Identificamos y gestionamos activos inmobiliarios con tesis clara, rigor técnico y acompañamiento cercano. Nuestro enfoque se sostiene en:',
      pillars: [
        {
          id: 'activos',
          icon: 'checkCircle',
          title: 'Activos Estratégicos',
          description:
            'Seleccionamos propiedades residenciales, comerciales y logísticas en ubicaciones consolidadas con alta proyección de plusvalía y demanda sostenida.',
        },
        {
          id: 'clientes',
          icon: 'handshake',
          title: 'Contrapartes Solventes',
          description:
            'Evaluamos con rigor financiero y legal a cada comprador y arrendatario para resguardar el estándar y la estabilidad de tu patrimonio.',
        },
        {
          id: 'contratos',
          icon: 'fileText',
          title: 'Gestión de Largo Plazo',
          description:
            'Estructuramos operaciones transparentes, contratos sólidos y administración integral que entregan flujos predecibles y tranquilidad continua.',
        },
      ],
    },
    businessAreas: {
      eyebrow: 'ESPECIALIZACIÓN',
      titleLight: 'Nuestras',
      titleMuted: 'áreas',
      subtitle:
        'Desarrollamos, comercializamos y administramos activos inmobiliarios que generen valor sostenible para propietarios, arrendatarios e inversionistas.',
      items: [
        {
          id: 'residencial',
          icon: 'home',
          title: 'Residencial',
          description:
            'Compraventa y arriendo de casas, departamentos y penthouses seleccionados por su arquitectura y emplazamiento en los principales sectores de Santiago.',
          image:
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          cta: 'Ver más',
        },
        {
          id: 'comercial',
          icon: 'building',
          title: 'Comercial',
          description:
            'Oficinas corporativas, locales y activos de renta comercial en ejes consolidados, estructurados junto a operadores y marcas de primer nivel.',
          image:
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          cta: 'Ver más',
        },
        {
          id: 'industrial',
          icon: 'warehouse',
          title: 'Industrial / Logístico',
          description:
            'Centros de distribución, bodegas de última generación y terrenos estratégicos ubicados en polos clave para la operación de grandes empresas.',
          image:
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
          cta: 'Ver más',
        },
      ],
    },
    values: {
      eyebrow: 'CULTURA & GOBIERNO',
      titleDark: 'Nuestros',
      titleMuted: 'Valores',
      items: [
        {
          id: 'responsabilidad',
          icon: 'checkCircle',
          title: 'Responsabilidad',
          description:
            'Actuamos con visión de largo plazo, siguiendo procesos rigurosos y trabajando con especialistas que conocen en profundidad cada mercado.',
          cta: 'Ver más',
        },
        {
          id: 'integridad',
          icon: 'award',
          title: 'Integridad',
          description:
            'Operamos bajo los más altos estándares éticos y fiduciarios, cuidando cada operación y aportando valor real a nuestros clientes y su entorno.',
          cta: 'Ver más',
        },
        {
          id: 'innovacion',
          icon: 'lightbulb',
          title: 'Innovación',
          description:
            'No damos nada por sentado. Analizamos datos de mercado y exploramos nuevas alternativas de estructuración para potenciar cada activo.',
          cta: 'Ver más',
        },
        {
          id: 'transparencia',
          icon: 'layers',
          title: 'Transparencia',
          description:
            'Nuestros clientes son socios de largo plazo: entregamos información clara, reportería oportuna y trazabilidad completa en cada etapa.',
          cta: 'Ver más',
        },
      ],
    },
    footer: {
      headline: 'Somos expertos en activos inmobiliarios',
      description:
        'Acompañamos la venta, arriendo y administración de activos con convicción, rigor técnico y los más altos estándares de integridad.',
      columns: [
        {
          title: 'Nosotros',
          links: [
            { label: '¿Quiénes somos?', target: '#que-hacemos' },
            { label: 'Equipo', target: '#valores' },
            { label: 'Historia', target: '#cifras' },
          ],
        },
        {
          title: 'Áreas de Negocio',
          links: [
            { label: 'Venta', target: '#areas' },
            { label: 'Arriendo', target: '#areas' },
            { label: 'Administración de activos', target: '#areas' },
          ],
        },
        {
          title: 'Propiedades',
          links: [
            { label: 'Residencial', target: '#areas' },
            { label: 'Comercial', target: '#areas' },
            { label: 'Industrial / Logístico', target: '#areas' },
          ],
        },
      ],
      legalLinks: [
        { label: 'Documentos de Compliance', target: '#contacto' },
        { label: 'Canal de Denuncias', target: '#contacto' },
        { label: 'Política de privacidad', target: '#contacto' },
      ],
      copyright: '© 2026 BlackRiver Inmobiliaria. Todos los derechos reservados.',
    },
  },
  EN: {
    navItems: [
      {
        id: 'nosotros',
        label: 'About Us',
        target: '#que-hacemos',
        children: [
          { label: 'Who we are', target: '#que-hacemos' },
          { label: 'Team', target: '#valores' },
          { label: 'Track Record', target: '#cifras' },
        ],
      },
      {
        id: 'areas',
        label: 'Business Lines',
        target: '#areas',
        children: [
          { label: 'Sales', target: '#areas' },
          { label: 'Leasing', target: '#areas' },
          { label: 'Asset Management', target: '#areas' },
        ],
      },
      {
        id: 'propiedades',
        label: 'Properties',
        target: '#areas',
        children: [
          { label: 'Residential', target: '#areas' },
          { label: 'Commercial', target: '#areas' },
          { label: 'Industrial / Logistics', target: '#areas' },
        ],
      },
      {
        id: 'comunicaciones',
        label: 'Insights',
        target: '#valores',
      },
      {
        id: 'contacto',
        label: 'Contact',
        target: '#contacto',
      },
    ],
    hero: {
      headlinePrefix: 'We are experts in',
      headlineEmphasis: 'real estate assets',
      positioning:
        'No guesswork. Every asset decision is made by and for our clients.',
      scrollLabel: 'Explore',
      scrollAriaLabel: 'Scroll to next section',
    },
    stats: [
      {
        value: 420,
        prefix: '+USD ',
        suffix: ' M',
        format: 'plain',
        label: 'Assets under management',
      },
      {
        value: 1200,
        prefix: '+ ',
        suffix: '',
        format: 'dot',
        label: 'Properties managed',
      },
      {
        value: 15,
        prefix: '+ ',
        suffix: '',
        format: 'plain',
        label: 'Years of track record',
      },
      {
        value: 98,
        prefix: '',
        suffix: '%',
        format: 'plain',
        label: 'Client satisfaction',
      },
    ],
    whatWeDo: {
      eyebrow: 'MANAGEMENT MODEL',
      titleDark: 'What',
      titleMuted: 'we do',
      intro:
        'We identify and manage real estate assets with a clear thesis, technical rigor, and close advisory. Our approach rests on:',
      pillars: [
        {
          id: 'activos',
          icon: 'checkCircle',
          title: 'Strategic Assets',
          description:
            'We select residential, commercial, and logistics properties in prime locations with strong appreciation outlook and resilient demand.',
        },
        {
          id: 'clientes',
          icon: 'handshake',
          title: 'Creditworthy Counterparties',
          description:
            'We conduct thorough financial and legal vetting for every buyer and tenant to protect the quality and stability of your portfolio.',
        },
        {
          id: 'contratos',
          icon: 'fileText',
          title: 'Long-Term Stewardship',
          description:
            'We structure transparent transactions, solid leases, and end-to-end administration that deliver predictable cash flows and peace of mind.',
        },
      ],
    },
    businessAreas: {
      eyebrow: 'SPECIALIZATION',
      titleLight: 'Our',
      titleMuted: 'areas',
      subtitle:
        'We develop, commercialize, and manage real estate assets built to generate lasting value for owners, tenants, and investors.',
      items: [
        {
          id: 'residencial',
          icon: 'home',
          title: 'Residential',
          description:
            'Sales and leasing of houses, apartments, and penthouses curated for their architecture and prime locations across Santiago.',
          image:
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          cta: 'Learn more',
        },
        {
          id: 'comercial',
          icon: 'building',
          title: 'Commercial',
          description:
            'Corporate offices, retail spaces, and commercial income properties in established corridors alongside tier-one operators.',
          image:
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          cta: 'Learn more',
        },
        {
          id: 'industrial',
          icon: 'warehouse',
          title: 'Industrial / Logistics',
          description:
            'Next-generation distribution centers, warehouses, and strategic land positioned in key corridors for enterprise operations.',
          image:
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
          cta: 'Learn more',
        },
      ],
    },
    values: {
      eyebrow: 'CULTURE & GOVERNANCE',
      titleDark: 'Our',
      titleMuted: 'Values',
      items: [
        {
          id: 'responsabilidad',
          icon: 'checkCircle',
          title: 'Responsibility',
          description:
            'We act with a long-term horizon, following disciplined processes alongside specialists who know every submarket in depth.',
          cta: 'Learn more',
        },
        {
          id: 'integridad',
          icon: 'award',
          title: 'Integrity',
          description:
            'We operate under the highest ethical and fiduciary standards, safeguarding every transaction and delivering lasting value.',
          cta: 'Learn more',
        },
        {
          id: 'innovacion',
          icon: 'lightbulb',
          title: 'Innovation',
          description:
            'We never take performance for granted. We analyze market data and explore new structuring alternatives for every asset.',
          cta: 'Learn more',
        },
        {
          id: 'transparencia',
          icon: 'layers',
          title: 'Transparency',
          description:
            'Our clients are long-term partners: we provide clear reporting, timely updates, and full traceability at every stage.',
          cta: 'Learn more',
        },
      ],
    },
    footer: {
      headline: 'We are experts in real estate assets',
      description:
        'We guide sales, leasing, and asset administration with conviction, technical rigor, and the highest standards of integrity.',
      columns: [
        {
          title: 'About Us',
          links: [
            { label: 'Who we are', target: '#que-hacemos' },
            { label: 'Team', target: '#valores' },
            { label: 'Track Record', target: '#cifras' },
          ],
        },
        {
          title: 'Business Lines',
          links: [
            { label: 'Sales', target: '#areas' },
            { label: 'Leasing', target: '#areas' },
            { label: 'Asset Management', target: '#areas' },
          ],
        },
        {
          title: 'Properties',
          links: [
            { label: 'Residential', target: '#areas' },
            { label: 'Commercial', target: '#areas' },
            { label: 'Industrial / Logistics', target: '#areas' },
          ],
        },
      ],
      legalLinks: [
        { label: 'Compliance Documents', target: '#contacto' },
        { label: 'Whistleblower Channel', target: '#contacto' },
        { label: 'Privacy Policy', target: '#contacto' },
      ],
      copyright: '© 2026 BlackRiver Real Estate. All rights reserved.',
    },
  },
}

export const NAV_ITEMS = SITE_CONTENT.ES.navItems
export const HERO_CONTENT = SITE_CONTENT.ES.hero
export const STATS = SITE_CONTENT.ES.stats
export const WHAT_WE_DO = SITE_CONTENT.ES.whatWeDo
export const BUSINESS_AREAS = SITE_CONTENT.ES.businessAreas
export const VALUES_CONTENT = SITE_CONTENT.ES.values
export const FOOTER_CONTENT = SITE_CONTENT.ES.footer
