import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'

const CATS = [
  'Forbrugslån',
  'Refinansiering',
  'Kreditkort',
  'Billån',
  'Boliglån',
  'Smålån & kviklån',
  'Privatøkonomi',
  'Renter & marked',
  'Guides',
  'Lånetips',
]

const STEMS: Record<string, string[]> = {
  Forbrugslån: [
    'Sådan finder du det billigste forbrugslån',
    'Forbrugslån uden sikkerhed — det skal du vide',
    'Hvor meget kan du låne med et forbrugslån?',
    'Forbrugslån eller kassekredit — hvad er billigst?',
    'Sådan søger du forbrugslån trin for trin',
    'Sådan beregner du den reelle pris på et forbrugslån',
    'De typiske fejl folk laver med forbrugslån',
    'Forbrugslån til renovering — er det en god idé?',
    'Kan du få forbrugslån med lav indkomst?',
    'Forbrugslån på dagen — sådan fungerer det',
    'Sammenlign forbrugslån fra flere banker på én gang',
    'Hvad koster et forbrugslån på 100.000 kroner?',
  ],
  Refinansiering: [
    'Sådan refinansierer du dyr gæld og sparer penge',
    'Saml dine lån i ét — fordele og ulemper',
    'Hvornår kan det betale sig at refinansiere?',
    'Refinansiering uden sikkerhed — sådan gør du',
    'Refinansiér dit billån og sænk din ydelse',
    'Sådan samler du dine kreditkort i ét lån',
    'Refinansiering trin for trin',
    'Få overblik over din gæld før du refinansierer',
    'Refinansiering af forbrugslån — komplet guide',
    'Sådan beregner du gevinsten ved at samle lån',
    'Refinansiering når du står i RKI',
    'Spar tusinder ved at refinansiere på det rigtige tidspunkt',
  ],
  Kreditkort: [
    'De bedste kreditkort i 2026',
    'Kreditkort til studerende — det bør du vide',
    'Cashback-kreditkort — hvilke giver mest tilbage?',
    'Kreditkort uden årsgebyr — findes de stadig?',
    'Sådan bruger du dit kreditkort uden at betale renter',
    'Kreditkort vs. debetkort — hvad er forskellen?',
    'Rejsekreditkort med den bedste forsikring',
    'Sådan opbygger du kredithistorik med et kreditkort',
    'Hvad sker der hvis du kun betaler minimum?',
    'Kreditkort uden kreditcheck — pas på faldgruberne',
    'Sådan vælger du det rigtige kreditkort',
    'Gebyrer på kreditkort du nemt kan undgå',
  ],
  Billån: [
    'Billån eller leasing — hvad kan bedst betale sig?',
    'Sådan finder du det billigste billån',
    'Billån med eller uden udbetaling?',
    'Hvad koster et billån egentlig?',
    'Sådan søger du billån til den brugte bil',
    'Billån til elbil — det skal du vide',
    'Variabel eller fast rente på dit billån?',
    'Sådan forhandler du en bedre billånsrente',
    'Billån når bilen bruges som sikkerhed',
    'Indfri dit billån før tid — kan det betale sig?',
    'Sammenlign billån fra bank og forhandler',
    'De skjulte omkostninger ved billån',
  ],
  Boliglån: [
    'Fast eller variabel rente på boliglånet?',
    'Sådan beregner du, hvor meget hus du har råd til',
    'Boliglån til førstegangskøbere — kom godt i gang',
    'Hvad betyder en rentestigning for din ydelse?',
    'Sådan omlægger du dit realkreditlån',
    'Afdragsfrihed på boliglån — fordele og risici',
    'Tillægslån i boligen — hvornår giver det mening?',
    'Sådan får du den bedste kurs på dit lån',
    'Boliglån og friværdi forklaret',
    'Sammenlign boliglån fra flere realkreditinstitutter',
    'Hvad koster en konvertering af dit lån?',
    'Sådan forbereder du dig til mødet i banken',
  ],
  'Smålån & kviklån': [
    'Smålån — sådan undgår du de dyreste',
    'SMS-lån og kviklån: pas på den høje ÅOP',
    'Hvornår giver et smålån mening?',
    'Kviklån uden renter — er det for godt til at være sandt?',
    'Sådan sammenligner du smålån korrekt',
    'Alternativer til dyre kviklån',
    'Smålån på dagen — hvad koster hastigheden?',
    'Renteloftet forklaret — hvor dyrt må et lån være?',
    'Sådan slipper du ud af en dyr lånespiral',
    'Mikrolån vs. forbrugslån — hvad skal du vælge?',
    'De vigtigste regler for kviklån i Danmark',
    'Sådan læser du det med småt på et smålån',
  ],
  Privatøkonomi: [
    'Sådan lægger du et budget der faktisk holder',
    'Byg en buffer op — så meget bør du have stående',
    'Sådan kommer du ud af RKI',
    'Spar penge på dine faste udgifter',
    'Sådan forbedrer du din kreditværdighed',
    'Gældsfri på 12 måneder — en realistisk plan',
    'Snebold eller lavine — hvilken gældsstrategi virker?',
    'Sådan tjekker du din egen kreditprofil',
    'Faste udgifter du betaler for meget for',
    'Sådan prioriterer du opsparing og gæld',
    'Pengevaner der dræner din økonomi',
    'Sådan får du styr på din økonomi efter studiet',
  ],
  'Renter & marked': [
    'Hvad styrer renten på dit lån?',
    'Sådan påvirker Nationalbanken din låneydelse',
    'ÅOP forklaret — det vigtigste tal når du låner',
    'Renteudviklingen i 2026 — hvad kan du forvente?',
    'Nominel rente vs. ÅOP — kend forskellen',
    'Sådan beskytter du dig mod rentestigninger',
    'Hvorfor to lån med samme rente kan koste forskelligt',
    'Gebyrer der gør dit lån dyrere end du tror',
    'Sådan læser du et lånetilbud korrekt',
    'Variabel rente — hvor stor er risikoen?',
    'Inflation og renter — sådan hænger det sammen',
    'Sådan beregner du de samlede kreditomkostninger',
  ],
  Guides: [
    'Den komplette guide til at låne penge',
    'Sådan sammenligner du lån som en professionel',
    'Lånetyper forklaret — find den rigtige til dig',
    'Sådan får du dit lån godkendt første gang',
    'Alt om sikkerhed og kaution ved lån',
    'Sådan undgår du afslag på din låneansøgning',
    'Din 14-dages fortrydelsesret — sådan bruger du den',
    'Sådan vælger du den rigtige løbetid',
    'Guiden til at låne sammen som par',
    'Sådan dokumenterer du din økonomi til banken',
    'Fra ansøgning til udbetaling — hele forløbet',
    'Sådan undgår du de klassiske lånefælder',
  ],
  Lånetips: [
    '5 ting du bør tjekke før du skriver under',
    'Sådan forhandler du en lavere rente',
    'Lån kun det du behøver — her er hvorfor',
    'Sådan sparer du penge ved at indfri tidligt',
    'Tjek altid ÅOP — ikke kun renten',
    'Sådan undgår du at betale for forsikringer du ikke skal bruge',
    '3 tegn på at et lånetilbud er for dyrt',
    'Sådan vælger du mellem to lånetilbud',
    'Det smarte trick til at sænke din månedlige ydelse',
    'Sådan holder du styr på flere lån',
    'Spørgsmål du altid bør stille din långiver',
    'Sådan ved du om du er klar til at låne',
  ],
}

const EXCERPTS = [
  'Vi gennemgår det vigtigste, så du kan træffe en bedre beslutning — uden at læse det med småt i timevis.',
  'En praktisk gennemgang med konkrete eksempler og tal, du faktisk kan bruge i din egen situation.',
  'Få overblikket på få minutter, og undgå de fejl der ender med at koste dig dyrt.',
  'Vi forklarer reglerne i et sprog, du kan forstå, og viser hvad det betyder for din pengepung.',
  'Sådan griber du det an i praksis — trin for trin, fra start til slut.',
  'Vi ser på fordele, ulemper og de skjulte omkostninger, du bør kende på forhånd.',
  'Et hurtigt overblik over hvad du skal være opmærksom på, før du tager beslutningen.',
  'Konkrete råd og regneeksempler, der gør det nemt at sammenligne dine muligheder.',
]

const NOW = new Date('2026-06-23')

const generateArticleTitle = (stem: string, round: number): string => {
  const variants = ['', ' (opdateret 2026)', ' — komplet guide', ' — det skal du vide', ' i 2026']
  if (round === 0) return stem
  const v = variants[round % variants.length]
  if (v.includes('guide') && /guide/i.test(stem)) {
    return stem + ' i 2026'
  }
  return stem + v
}

const seed = async () => {
  const payload = await getPayload({ config })
  console.log('Seeding started...')

  // 1. Categories
  const categoryMap: Record<string, number> = {}
  for (const title of CATS) {
    const existing = await payload.find({
      collection: 'categories',
      where: { title: { equals: title } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      categoryMap[title] = existing.docs[0].id as number
    } else {
      const created = await payload.create({
        collection: 'categories',
        data: { title },
      })
      categoryMap[title] = created.id as number
    }
  }

  // 2. Articles (only if none exist)
  const existingArticles = await payload.find({
    collection: 'articles',
    limit: 1,
  })
  if (existingArticles.totalDocs === 0) {
    console.log('Creating 330 articles...')
    let id = 0

    for (let ci = 0; ci < CATS.length; ci++) {
      const cat = CATS[ci]
      const stems = STEMS[cat]
      const target = 33

      for (let i = 0; i < target; i++) {
        const stem = stems[i % stems.length]
        const round = Math.floor(i / stems.length)
        const title = generateArticleTitle(stem, round)

        const daysAgo = Math.floor((id * 2.17 + ci * 1.3 + round * 7) % 720)
        const publishDate = new Date(NOW)
        publishDate.setDate(publishDate.getDate() - daysAgo)

        const readTimeMin = 3 + (id % 8)
        const views = 400 + ((id * 977) % 9600)
        const excerpt = EXCERPTS[(id + 1) % EXCERPTS.length]

        await payload.create({
          collection: 'articles',
          data: {
            title,
            excerpt,
            category: categoryMap[cat],
            publishDate: publishDate.toISOString(),
            readTimeMin,
            views,
          },
        })

        id++
      }
    }
    console.log(`Created ${id} articles.`)
  }

  // 3. Home page
  const homePage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })
  if (homePage.docs.length === 0) {
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Home',
        slug: 'home',
        layout: [
          {
            blockType: 'blogOverview',
            eyebrow: 'Vidensbase',
            title: 'Nyheder & <em>artikler</em>',
            lede: 'Guides, analyser og praktiske råd om lån, kredit og privatøkonomi — opdateret løbende. De nyeste artikler står øverst.',
          },
        ],
      },
    })
  }

  console.log('Seeding complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seeding failed:', err)
  process.exit(1)
})
