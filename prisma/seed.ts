import "dotenv/config";
import { prisma } from "../lib/prisma";
import { auth } from "../lib/auth";

async function seedAdmin(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@linstour.pt";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "Linstour@2026!";

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: "Admin Linstour",
      },
    });
    await prisma.user.update({
      where: { email },
      data: { role: "admin", emailVerified: true },
    });
    console.log(`Admin criado: ${email}`);
  } else {
    console.log(`Admin já existe: ${email}`);
  }
}

async function seedHeroImages(): Promise<void> {
  const count = await prisma.heroImage.count();
  if (count > 0) {
    console.log(`HeroImages já existem (${count})`);
    return;
  }

  await prisma.heroImage.createMany({
    data: [
      {
        imageUrl: "/home/lisboa-castelo-sao-jorge.jpg",
        title: "Castelo de São Jorge",
        location: "Lisboa, Portugal",
        order: 1,
        isActive: true,
      },
      {
        imageUrl: "/home/torre-de-belem.jpg",
        title: "Torre de Belém",
        location: "Lisboa, Portugal",
        order: 2,
        isActive: true,
      },
      {
        imageUrl: "/home/rio-tejo.jpeg",
        title: "Margens do Rio Tejo",
        location: "Lisboa, Portugal",
        order: 3,
        isActive: true,
      },
    ],
  });
  console.log("3 HeroImages iniciais criadas.");
}

async function seedTours(): Promise<void> {
  const toursData = [
    {
      slug: "lisboa-fatima-obidos",
      order: 1,
      durationHours: 9,
      weatherCity: "Fatima",
      coverImageUrl: "/home/torre-de-belem.jpg",
      translations: {
        pt: {
          title: "Fátima, Batalha, Alcobaça, Nazaré & Óbidos",
          subtitle: "Fé, Património Mundial da UNESCO e o Atlântico em um dia",
          description:
            "Parta de Lisboa numa viagem privativa pelo coração de Portugal: do Santuário de Fátima aos mosteiros góticos da Batalha e Alcobaça, passando pelas ondas gigantes da Nazaré e terminando na vila medieval amuralhada de Óbidos.",
          highlights: [
            "Santuário de Nossa Senhora de Fátima",
            "Mosteiro da Batalha e Mosteiro de Alcobaça (UNESCO)",
            "Miradouro do Sítio e Canhão da Nazaré",
            "Vila Medieval de Óbidos e degustação de Ginjinha",
          ],
        },
        en: {
          title: "Fátima, Batalha, Alcobaça, Nazaré & Óbidos",
          subtitle: "Faith, UNESCO World Heritage and the Atlantic coast in one day",
          description:
            "Depart Lisbon on a private journey through central Portugal: from the Sanctuary of Fátima to the Gothic monasteries of Batalha and Alcobaça, the giant waves of Nazaré, and the medieval walled town of Óbidos.",
          highlights: [
            "Sanctuary of Our Lady of Fátima",
            "Batalha & Alcobaça Monasteries (UNESCO)",
            "Nazaré Sítio Cliffside & Giant Waves Viewpoint",
            "Medieval Village of Óbidos & Ginjinha tasting",
          ],
        },
        es: {
          title: "Fátima, Batalha, Alcobaça, Nazaré y Óbidos",
          subtitle: "Fe, Patrimonio de la Humanidad y la costa atlántica en un día",
          description:
            "Salga desde Lisboa en un recorrido privado por el centro de Portugal: desde el Santuario de Fátima hasta los monasterios góticos de Batalha y Alcobaça, las olas gigantes de Nazaré y la villa medieval amurallada de Óbidos.",
          highlights: [
            "Santuario de Nuestra Señora de Fátima",
            "Monasterios de Batalha y Alcobaça (UNESCO)",
            "Mirador de O Sítio en Nazaré",
            "Villa medieval de Óbidos y cata de Ginjinha",
          ],
        },
      },
      stops: [
        {
          order: 1,
          latitude: 38.7223,
          longitude: -9.1393,
          translations: {
            pt: {
              name: "Lisboa (Partida)",
              shortDescription: "Recolha privativa no seu hotel ou ponto combinado.",
              details: "Saída confortável às 08:30 em direção ao centro de Portugal.",
            },
            en: {
              name: "Lisbon (Departure)",
              shortDescription: "Private pick-up at your hotel or agreed location.",
              details: "Comfortable departure at 08:30 heading north.",
            },
            es: {
              name: "Lisboa (Salida)",
              shortDescription: "Recogida privada en su hotel o punto acordado.",
              details: "Salida cómoda a las 08:30 hacia el centro de Portugal.",
            },
          },
        },
        {
          order: 2,
          latitude: 39.6311,
          longitude: -8.6731,
          translations: {
            pt: {
              name: "Santuário de Fátima",
              shortDescription: "Capelinha das Aparições e Basílica.",
              details: "Tempo livre para visitar o recinto e os locais das aparições.",
            },
            en: {
              name: "Sanctuary of Fátima",
              shortDescription: "Chapel of the Apparitions and Basilica.",
              details: "Free time to explore the sanctuary and historic chapels.",
            },
            es: {
              name: "Santuario de Fátima",
              shortDescription: "Capilla de las Apariciones y Basílica.",
              details: "Tiempo libre para recorrer el santuario.",
            },
          },
        },
        {
          order: 3,
          latitude: 39.6591,
          longitude: -8.8261,
          translations: {
            pt: {
              name: "Mosteiro da Batalha",
              shortDescription: "Obra-prima do gótico português e manuelino.",
              details: "Visita ao Mosteiro de Santa Maria da Vitória e Capelas Imperfeitas.",
            },
            en: {
              name: "Batalha Monastery",
              shortDescription: "Masterpiece of Portuguese Gothic & Manueline art.",
              details: "Visit the Monastery and the Unfinished Chapels.",
            },
            es: {
              name: "Monasterio de Batalha",
              shortDescription: "Obra maestra del gótico portugués y manuelino.",
              details: "Visita al monasterio y las Capillas Imperfectas.",
            },
          },
        },
        {
          order: 4,
          latitude: 39.5484,
          longitude: -8.9801,
          translations: {
            pt: {
              name: "Mosteiro de Alcobaça",
              shortDescription: "Património UNESCO e túmulos de Pedro e Inês.",
              details: "Paragem na monumental abadia cisterciense do século XII.",
            },
            en: {
              name: "Alcobaça Monastery",
              shortDescription: "UNESCO site & tombs of Pedro and Inês.",
              details: "Stop at the monumental 12th-century Cistercian abbey.",
            },
            es: {
              name: "Monasterio de Alcobaça",
              shortDescription: "Patrimonio UNESCO y tumbas de Pedro e Inés.",
              details: "Parada en la monumental abadía cisterciense del siglo XII.",
            },
          },
        },
        {
          order: 5,
          latitude: 39.6054,
          longitude: -9.0853,
          translations: {
            pt: {
              name: "Nazaré (Sítio & Praia do Norte)",
              shortDescription: "Vista panorâmica sobre o mar e ondas gigantes.",
              details: "Tempo para almoço típico à beira-mar e visita ao Farol.",
            },
            en: {
              name: "Nazaré (Sítio & North Beach)",
              shortDescription: "Panoramic Atlantic cliff views and giant waves.",
              details: "Time for coastal seafood lunch and lighthouse viewpoint.",
            },
            es: {
              name: "Nazaré (O Sítio y Playa del Norte)",
              shortDescription: "Vistas panorámicas del Atlántico y olas gigantes.",
              details: "Tiempo para almuerzo junto al mar y visita al faro.",
            },
          },
        },
        {
          order: 6,
          latitude: 39.3605,
          longitude: -9.1571,
          translations: {
            pt: {
              name: "Óbidos",
              shortDescription: "Vila medieval cercada por muralhas.",
              details: "Passeio pelas ruas floridas e prova de Ginjinha em copo de chocolate.",
            },
            en: {
              name: "Óbidos",
              shortDescription: "Medieval walled village.",
              details: "Stroll through cobbled streets with a Ginjinha tasting.",
            },
            es: {
              name: "Óbidos",
              shortDescription: "Villa medieval amurallada.",
              details: "Paseo por sus calles empedradas y cata de Ginjinha.",
            },
          },
        },
      ],
      pricingTiers: [
        {
          order: 1,
          maxGuests: 4,
          priceEur: 320,
          translations: {
            pt: { label: "Carro Privado (1 a 4 pessoas)" },
            en: { label: "Private Car (1 to 4 guests)" },
            es: { label: "Coche Privado (1 a 4 personas)" },
          },
        },
        {
          order: 2,
          maxGuests: 8,
          priceEur: 440,
          translations: {
            pt: { label: "Van Executiva (5 a 8 pessoas)" },
            en: { label: "Executive Van (5 to 8 guests)" },
            es: { label: "Van Ejecutiva (5 a 8 personas)" },
          },
        },
      ],
    },
    {
      slug: "lisboa-evora",
      order: 2,
      durationHours: 8,
      weatherCity: "Evora",
      coverImageUrl: "/home/lisboa-castelo-sao-jorge.jpg",
      translations: {
        pt: {
          title: "Évora & Enoturismo no Alentejo",
          subtitle: "Templo Romano, Capela dos Ossos e vinhos na Cartuxa ou Esporão",
          description:
            "Descubra a alma do Alentejo num passeio privativo até Évora, cidade Património Mundial da UNESCO, com visita opcional às prestigiadas vinícolas Adega da Cartuxa ou Herdade do Esporão.",
          highlights: [
            "Templo Romano de Diana e Sé Catedral de Évora",
            "Igreja de São Francisco e Capela dos Ossos",
            "Prova de vinhos na Adega da Cartuxa ou Herdade do Esporão",
          ],
        },
        en: {
          title: "Évora & Alentejo Wine Experience",
          subtitle: "Roman Temple, Chapel of Bones and Cartuxa or Esporão wineries",
          description:
            "Discover the soul of Alentejo on a private tour to UNESCO-listed Évora, paired with a curated wine tasting at Adega da Cartuxa or Herdade do Esporão.",
          highlights: [
            "Roman Temple of Évora & Cathedral",
            "Chapel of Bones (Capela dos Ossos)",
            "Wine tasting at Cartuxa or Herdade do Esporão",
          ],
        },
        es: {
          title: "Évora y Enoturismo en el Alentejo",
          subtitle: "Templo Romano, Capilla de los Huesos y bodegas Cartuxa o Esporão",
          description:
            "Descubra el alma del Alentejo en un tour privado a Évora (Patrimonio UNESCO) con visita y cata en Adega da Cartuxa o Herdade do Esporão.",
          highlights: [
            "Templo Romano de Évora y Catedral",
            "Capilla de los Huesos",
            "Cata de vinos en Cartuxa o Herdade do Esporão",
          ],
        },
      },
      stops: [
        {
          order: 1,
          latitude: 38.7223,
          longitude: -9.1393,
          translations: {
            pt: {
              name: "Lisboa (Partida)",
              shortDescription: "Travessia da Ponte Vasco da Gama ou 25 de Abril.",
              details: "Saída às 08:30 atravessando o Tejo rumo às planícies alentejanas.",
            },
            en: {
              name: "Lisbon (Departure)",
              shortDescription: "Crossing the Tagus bridge towards Alentejo.",
              details: "Departure at 08:30 into the golden plains of Alentejo.",
            },
            es: {
              name: "Lisboa (Salida)",
              shortDescription: "Cruce del Tajo rumbo al Alentejo.",
              details: "Salida a las 08:30 hacia las llanuras del Alentejo.",
            },
          },
        },
        {
          order: 2,
          latitude: 38.5727,
          longitude: -7.9073,
          translations: {
            pt: {
              name: "Centro Histórico de Évora",
              shortDescription: "Templo Romano, Sé Catedral e Capela dos Ossos.",
              details: "Caminhada guiada pelas praças históricas e Praça do Giraldo.",
            },
            en: {
              name: "Évora Historic Center",
              shortDescription: "Roman Temple, Cathedral & Chapel of Bones.",
              details: "Guided walk through historic squares and Praça do Giraldo.",
            },
            es: {
              name: "Centro Histórico de Évora",
              shortDescription: "Templo Romano, Catedral y Capilla de los Huesos.",
              details: "Recorrido a pie por las plazas históricas.",
            },
          },
        },
        {
          order: 3,
          latitude: 38.5878,
          longitude: -7.9211,
          translations: {
            pt: {
              name: "Adega da Cartuxa (ou Herdade do Esporão)",
              shortDescription: "Degustação de vinhos e azeites alentejanos.",
              details: "Visita às caves e prova comentada (sujeita a reserva).",
            },
            en: {
              name: "Adega da Cartuxa (or Herdade do Esporão)",
              shortDescription: "Alentejo wine and olive oil tasting.",
              details: "Cellar tour and guided tasting (reservation subject).",
            },
            es: {
              name: "Adega da Cartuxa (o Herdade do Esporão)",
              shortDescription: "Cata de vinos y aceites del Alentejo.",
              details: "Visita a la bodega y degustación guiada.",
            },
          },
        },
      ],
      pricingTiers: [
        {
          order: 1,
          maxGuests: 4,
          priceEur: 300,
          translations: {
            pt: { label: "Carro Privado (1 a 4 pessoas)" },
            en: { label: "Private Car (1 to 4 guests)" },
            es: { label: "Coche Privado (1 a 4 personas)" },
          },
        },
        {
          order: 2,
          maxGuests: 8,
          priceEur: 420,
          translations: {
            pt: { label: "Van Executiva (5 a 8 pessoas)" },
            en: { label: "Executive Van (5 to 8 guests)" },
            es: { label: "Van Ejecutiva (5 a 8 personas)" },
          },
        },
      ],
    },
    {
      slug: "lisboa-arrabida-espichel",
      order: 3,
      durationHours: 7,
      weatherCity: "Setubal",
      coverImageUrl: "/home/rio-tejo.jpeg",
      translations: {
        pt: {
          title: "Bacalhôa, Serra da Arrábida & Cabo Espichel",
          subtitle: "Vinhos de Azeitão, falésias turquesa e o fim do mundo atlântico",
          description:
            "Uma rota cénica a sul do Tejo: degustação de Moscatel na Quinta da Bacalhôa, estradas panorâmicas pela Serra da Arrábida sobre águas azul-turquesa e o santuário dramático do Cabo Espichel.",
          highlights: [
            "Quinta da Bacalhôa (Azeitão) e Moscatel de Setúbal",
            "Estrada panorâmica da Serra da Arrábida e Portinho",
            "Santuário de Nossa Senhora do Cabo Espichel",
          ],
        },
        en: {
          title: "Bacalhôa, Arrábida Natural Park & Cape Espichel",
          subtitle: "Azeitão wines, turquoise coves and dramatic Atlantic cliffs",
          description:
            "A scenic coastal route south of the Tagus: Moscatel wine tasting at Quinta da Bacalhôa, panoramic mountain roads overlooking Arrábida's turquoise waters, and the clifftop sanctuary of Cape Espichel.",
          highlights: [
            "Quinta da Bacalhôa & Moscatel tasting",
            "Arrábida Natural Park scenic ridge & Portinho",
            "Sanctuary of Cape Espichel",
          ],
        },
        es: {
          title: "Bacalhôa, Sierra de Arrábida y Cabo Espichel",
          subtitle: "Vinos de Azeitão, aguas turquesas y acantilados atlánticos",
          description:
            "Una ruta escénica al sur del Tajo: cata de Moscatel en Quinta da Bacalhôa, vistas panorámicas de la Sierra de Arrábida y el santuario en los acantilados del Cabo Espichel.",
          highlights: [
            "Quinta da Bacalhôa y cata de Moscatel",
            "Parque Natural de Arrábida y Portinho",
            "Santuario del Cabo Espichel",
          ],
        },
      },
      stops: [
        {
          order: 1,
          latitude: 38.7223,
          longitude: -9.1393,
          translations: {
            pt: {
              name: "Lisboa (Partida)",
              shortDescription: "Travessia pela Ponte 25 de Abril.",
              details: "Vista incrível sobre Lisboa e o Cristo Rei logo no início do passeio.",
            },
            en: {
              name: "Lisbon (Departure)",
              shortDescription: "Crossing the 25 de Abril Bridge.",
              details: "Scenic views over Lisbon and Cristo Rei at the start.",
            },
            es: {
              name: "Lisboa (Salida)",
              shortDescription: "Cruce del Puente 25 de Abril.",
              details: "Vistas panorámicas de Lisboa y Cristo Rei al inicio.",
            },
          },
        },
        {
          order: 2,
          latitude: 38.5218,
          longitude: -9.0135,
          translations: {
            pt: {
              name: "Quinta da Bacalhôa (Azeitão)",
              shortDescription: "Palácio renascentista, azulejos e vinhos.",
              details: "Visita guiada e degustação de vinhos e Moscatel de Setúbal.",
            },
            en: {
              name: "Quinta da Bacalhôa (Azeitão)",
              shortDescription: "Renaissance palace, tilework & wines.",
              details: "Guided visit and Moscatel de Setúbal tasting.",
            },
            es: {
              name: "Quinta da Bacalhôa (Azeitão)",
              shortDescription: "Palacio renacentista, azulejos y vinos.",
              details: "Visita guiada y cata de Moscatel de Setúbal.",
            },
          },
        },
        {
          order: 3,
          latitude: 38.4856,
          longitude: -8.9839,
          translations: {
            pt: {
              name: "Serra da Arrábida",
              shortDescription: "Miradouros sobre o Portinho da Arrábida.",
              details: "Paragens fotográficas nas encostas verdes sobre o mar.",
            },
            en: {
              name: "Serra da Arrábida",
              shortDescription: "Viewpoints over Portinho da Arrábida.",
              details: "Photo stops along the lush coastal ridge.",
            },
            es: {
              name: "Sierra de Arrábida",
              shortDescription: "Miradores sobre Portinho da Arrábida.",
              details: "Paradas fotográficas frente al mar turquesa.",
            },
          },
        },
        {
          order: 4,
          latitude: 38.4143,
          longitude: -9.2169,
          translations: {
            pt: {
              name: "Cabo Espichel",
              shortDescription: "Santuário, falésias e pegadas de dinossauros.",
              details: "Contemplação do Atlântico antes do regresso a Lisboa.",
            },
            en: {
              name: "Cape Espichel",
              shortDescription: "Clifftop sanctuary & Atlantic horizon.",
              details: "Explore the sanctuary and dramatic ocean cliffs.",
            },
            es: {
              name: "Cabo Espichel",
              shortDescription: "Santuario en los acantilados del Atlántico.",
              details: "Tiempo libre para contemplar el océano antes de regresar.",
            },
          },
        },
      ],
      pricingTiers: [
        {
          order: 1,
          maxGuests: 4,
          priceEur: 280,
          translations: {
            pt: { label: "Carro Privado (1 a 4 pessoas)" },
            en: { label: "Private Car (1 to 4 guests)" },
            es: { label: "Coche Privado (1 a 4 personas)" },
          },
        },
        {
          order: 2,
          maxGuests: 8,
          priceEur: 390,
          translations: {
            pt: { label: "Van Executiva (5 a 8 pessoas)" },
            en: { label: "Executive Van (5 to 8 guests)" },
            es: { label: "Van Ejecutiva (5 a 8 personas)" },
          },
        },
      ],
    },
  ];

  for (const tour of toursData) {
    const existing = await prisma.tour.findUnique({ where: { slug: tour.slug } });
    if (existing) {
      console.log(`Tour já existe: ${tour.slug}`);
      continue;
    }

    await prisma.tour.create({
      data: {
        slug: tour.slug,
        order: tour.order,
        isActive: true,
        durationHours: tour.durationHours,
        weatherCity: tour.weatherCity,
        coverImageUrl: tour.coverImageUrl,
        translations: tour.translations,
        stops: {
          create: tour.stops,
        },
        pricingTiers: {
          create: tour.pricingTiers,
        },
      },
    });
    console.log(`Tour criado: ${tour.slug}`);
  }
}

async function main(): Promise<void> {
  await seedAdmin();
  await seedHeroImages();
  await seedTours();
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed concluído com sucesso.");
  })
  .catch(async (error) => {
    console.error("Erro no seed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
