import { CulturalMyth, LanguageCode } from '../types';

export type CartoonSpeakerRole = 'narrator' | 'hero' | 'companion';

export interface CartoonDialogueLine {
  timestampSec: number;
  speakerRole: CartoonSpeakerRole;
  speakerName: string;
  voicePitch: number;
  voiceRate: number;
  es: string;
  kichwa?: string;
  shuar?: string;
  en: string;
}

const CHARACTER_SCRIPTS_BY_MYTH_ID: Record<string, CartoonDialogueLine[]> = {
  'myth-cantuna': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Quito, siglo XVI. Al maestro Cantuña solo le queda una noche para entregar el atrio de San Francisco.',
      kichwa: 'Chunka sukta patsak watapi, Cantuña mashi shuk tutallata charin.',
      shuar: 'Yaunchuk nunkanam, Cantuña kashi atrio takakmainia pujawai.',
      en: 'Quito, 16th century. Master Cantuña has only one night left to finish the San Francisco courtyard.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Cantuña',
      voicePitch: 0.92,
      voiceRate: 0.95,
      es: '¡Las lluvias detuvieron la obra! Si no termino antes del alba, perderé mi honra y libertad.',
      kichwa: '¡Tamya harkashkami! Tutamanta pakarijpi mana paktachishpaka llakipimi kasha.',
      shuar: '¡Yumi awajmau asamtai takat tsawantai asatui!',
      en: 'The mountain rain slowed our work! If I fail by dawn, I lose my honor and freedom.',
    },
    {
      timestampSec: 16,
      speakerRole: 'companion',
      speakerName: 'Supay (Diablo)',
      voicePitch: 1.32,
      voiceRate: 1.05,
      es: '¡Yo levantaré cada piedra en un suspiro, Cantuña! A cambio, al salir el sol tu alma será mía.',
      kichwa: '¡Ñukami tukuy rumita shuk tutapi rurasha! Puncha rikurijpi kanpak samayka ñukapak kanka.',
      shuar: '¡Wi ashi kaya kashi najanattajai! Tsawantakui aminiu wakani iwiartuktatjai.',
      en: 'I will raise every stone in a single breath, Cantuña! In return, at sunrise your soul is mine.',
    },
    {
      timestampSec: 26,
      speakerRole: 'hero',
      speakerName: 'Cantuña',
      voicePitch: 0.94,
      voiceRate: 0.95,
      es: 'Acepto tu ayuda, pero escucha bien: si al cantar el gallo falta una sola piedra, el pacto se anula.',
      kichwa: 'Ari nini, shuk rumilla illajpika kay ruranaka chinkarinmi.',
      shuar: 'Ayash tajarme, chikchik kaya atsau akui pactoka atsau ajastatui.',
      en: 'I accept, on one strict rule: if a single stone is missing when the rooster crows, the deal is void.',
    },
    {
      timestampSec: 36,
      speakerRole: 'companion',
      speakerName: 'Supay (Diablo)',
      voicePitch: 1.38,
      voiceRate: 1.08,
      es: '¡¿Cómo que falta una piedra grabada?! ¡El alba ya brilla y no pude moverla!',
      kichwa: '¡¿Imashpatak shuk rumi mana kuyurinchu?! ¡Inti llukshimunmi!',
      shuar: '¡¿Urukamtai chikchik kaya iwiarmachuitia?! ¡Etsa tsawantai!',
      en: 'How can one inscribed stone refuse to budge?! Dawn breaks and I failed!',
    },
    {
      timestampSec: 41,
      speakerRole: 'hero',
      speakerName: 'Cantuña',
      voicePitch: 0.95,
      voiceRate: 0.96,
      es: '¡El pacto está roto! El ingenio y la fe de mi pueblo vencieron a la noche.',
      kichwa: '¡Llaktapaktashka pakishkami! Yachaywan kispishkanchikmi.',
      shuar: '¡Pacto amukmai! Nekatai nankamatai kakaram awajmaku.',
      en: 'The deal is broken! Our craft and wit defeated the night.',
    },
  ],
  'leyenda-guayas-quil': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'En las riberas del gran estuario, el cacique Guayas y la heroína Quil defienden su tierra huancavilca.',
      en: 'Along the wide tropical estuary, Chief Guayas and heroine Quil defend their Huancavilca homeland.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Cacique Guayas',
      voicePitch: 0.88,
      voiceRate: 0.94,
      es: 'Quil, las velas extranjeras rodean el cerro. Jamás entregaremos las ofrendas sagradas de la ría.',
      en: 'Quil, foreign sails surround our hill. We will never surrender the sacred offerings of the estuary.',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Quil (Voz del Estuario)',
      voicePitch: 1.24,
      voiceRate: 0.98,
      es: '¡Antes que ver a nuestro pueblo encadenado, prefiero que estas aguas nos guarden libres para siempre!',
      en: 'Rather than see our people in chains, let these waters guard us free forever!',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Cacique Guayas',
      voicePitch: 0.9,
      voiceRate: 0.95,
      es: '¡Que el viento del Pacífico lleve nuestros nombres unidos: Guayas y Quil vivirán en cada ola!',
      en: 'May the Pacific breeze carry our joined names: Guayas and Quil will live in every wave!',
    },
  ],
  'myth-dama-tapada': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Medianoche en el viejo puerto de Guayaquil. Una dama vestida de negro cruza entre los faroles.',
      en: 'Midnight in old Guayaquil port. A lady veiled in black silk glides beneath the street lanterns.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Trasnochador',
      voicePitch: 0.95,
      voiceRate: 0.98,
      es: 'Qué perfume a azahares tan hipnótico... Señora, ¿por qué camina tan rápido bajo los soportales?',
      en: 'What an enchanting scent of orange blossoms... My lady, why do you walk so swiftly under the arcades?',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'La Dama Tapada',
      voicePitch: 1.28,
      voiceRate: 0.92,
      es: 'Sígueme si te atreves, caballero... pero no digas que no te advertí lo que oculta mi velo.',
      en: 'Follow me if you dare, sir... yet do not say I never warned you what lies beneath my veil.',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Trasnochador',
      voicePitch: 1.04,
      voiceRate: 1.06,
      es: '¡Por Dios! Bajo la seda solo hay una calavera... ¡Nunca más andaré tras sombras en la madrugada!',
      en: 'Good heavens! Beneath the silk lies only a skull... Never again will I chase shadows at midnight!',
    },
  ],
  'leyenda-padre-almeida': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Convento de San Diego en Quito. El joven Padre Almeida suele escapar de noche hacia la ciudad.',
      kichwa: 'San Diego wasipi, tayta Almeida chawpi tutapi pakalla llukshinkapak riyan.',
      en: 'San Diego Convent in Quito. Young Friar Almeida slips out each midnight toward the town.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Padre Almeida',
      voicePitch: 1.02,
      voiceRate: 1.02,
      es: 'Un paso firme sobre la talla y alcanzo la ventana alta... ¡Las guitarras de la Ronda me esperan!',
      kichwa: 'Shuk tatkillawan ñawpakman llukshini, taki uyarinmi!',
      en: 'One quiet step upon the carving and I reach the window... The guitars of La Ronda await!',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Cristo de San Diego',
      voicePitch: 0.8,
      voiceRate: 0.88,
      es: 'Dime con verdad... ¿Hasta cuándo, Padre Almeida?',
      kichwa: 'Willaway... ¿Ima pachakamantak, tayta Almeida?',
      en: 'Tell me truly... Until when, Father Almeida?',
    },
    {
      timestampSec: 28,
      speakerRole: 'hero',
      speakerName: 'Padre Almeida',
      voicePitch: 1.08,
      voiceRate: 1.04,
      es: '¡Hasta la vuelta, Señor! Desde hoy cambio las calles nocturnas por el servicio en el claustro.',
      kichwa: '¡Tikramunkakaman, Apu! Kunanmantaka tukuy shunkawan yanapashami.',
      en: 'Until my return, Lord! From this night on I trade midnight streets for service in the cloister.',
    },
  ],
  'myth-excalibur': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Nieblas de Bretaña. Una espada brilla clavada en el yunque de piedra ante caballeros desconcertados.',
      en: 'Mists of Britain. A steel sword shines embedded in a marble anvil before bewildered knights.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Joven Arturo',
      voicePitch: 1.04,
      voiceRate: 0.98,
      es: 'No busco poder ni gloria... solo quiero servir con justicia a mi hermano y a todo el reino.',
      en: 'I seek neither throne nor glory... I only wish to serve my brother and the realm with fairness.',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Merlín (Voz Ancestral)',
      voicePitch: 0.86,
      voiceRate: 0.92,
      es: '¡Mira cómo la piedra cede sin esfuerzo! Solo un corazón templado libera a Excalibur.',
      en: 'Behold how the stone yields effortlessly! Only a balanced heart frees Excalibur.',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Rey Arturo',
      voicePitch: 0.96,
      voiceRate: 0.96,
      es: 'En Camelot todos seremos iguales ante la ley: ¡nuestra Mesa será Redonda para escuchar a todos!',
      en: 'In Camelot all shall stand equal: our Table will be Round so every voice is heard!',
    },
  ],
  'mito-chimborazo-tungurahua': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Altas cumbres de los Andes centrales. Los volcanes sagrados hablan entre nubes y ceniza.',
      kichwa: 'Chawpi urkukunapi, Taita Chimborazowan Mama Tungurahuawan rimanakunkuna.',
      en: 'High peaks of the central Andes. The sacred volcanoes speak amid clouds and volcanic glow.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Taita Chimborazo',
      voicePitch: 0.82,
      voiceRate: 0.92,
      es: 'Desde mis nieves eternas cuido los páramos y protejo tu fuego sagrado, amada Tungurahua.',
      kichwa: 'Ñuka riti urkumanta tukuy allpata kamani, kuyashka Tungurahua.',
      en: 'From my eternal snows I watch the highlands and protect your sacred fire, beloved Tungurahua.',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Mama Tungurahua',
      voicePitch: 1.22,
      voiceRate: 0.96,
      es: '¡Cuando ruge mi cráter no es furia vana, Taita! Es nuestra fuerza renovando la fertilidad del valle.',
      kichwa: '¡Ñuka nina llukshijpika allpata kushichinkapakmi kan!',
      en: 'When my crater roars it is no vain anger! It is our fire renewing the fertile valleys.',
    },
    {
      timestampSec: 30,
      speakerRole: 'hero',
      speakerName: 'Taita Chimborazo',
      voicePitch: 0.84,
      voiceRate: 0.94,
      es: '¡Juntos damos agua pura, tierra fértil y equilibrio eterno a los pueblos de la sierra!',
      kichwa: '¡Ishkantin chuya yakuta allpa mikunatapash karanchik!',
      en: 'Together we grant pure meltwater, fertile soil, and balance to all Andean nations!',
    },
  ],
  'myth-etsa-shuar': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Selva primordial amazónica. El gigante Iwia ha dejado los árboles en profundo silencio.',
      shuar: 'Yaunchuk ikiamnum, Iwia ashi chinkichin amukmi.',
      en: 'Primordial Amazon rainforest. The giant Iwia has plunged the canopy into silence.',
    },
    {
      timestampSec: 7,
      speakerRole: 'companion',
      speakerName: 'Gigante Iwia',
      voicePitch: 0.78,
      voiceRate: 0.9,
      es: '¡Ja, ja, ja! Nadie canta en mi selva... Etsa, ¿para qué recoges esas plumas en silencio?',
      shuar: '¡Ja, ja! Chinki atsawai... Etsa, ¿urukamtai uchi najaname?',
      en: 'Ha ha! No birds sing in my forest... Etsa, why do you gather feathers in secret?',
    },
    {
      timestampSec: 18,
      speakerRole: 'hero',
      speakerName: 'Etsa (Espíritu del Sol)',
      voicePitch: 1.02,
      voiceRate: 0.98,
      es: '¡Escucha el consejo de la paloma Yapankam, Iwia! Con mi bodoquera soplaré aliento de vida.',
      shuar: '¡Yapankam chicham antukta! Uumjai ashi chinkichin iwiaarattajai.',
      en: 'Hear the dove Yapankam’s wisdom, Iwia! Through my blowgun I will breathe life back into the birds!',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Etsa (Espíritu del Sol)',
      voicePitch: 1.04,
      voiceRate: 1.0,
      es: '¡Vuelen, tucanes y guacamayos! La selva shuar vuelve a cantar bajo la luz del sol.',
      shuar: '¡Nanakma chinkichiri, ikiamnum shir pujusma!',
      en: 'Fly, toucans and macaws! The Shuar rainforest sings once again under the sunlight!',
    },
  ],
  'mito-nunkui-shuar': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Riberas amazónicas en tiempos de escasez. Una madre shuar sigue un rastro luminoso junto al agua.',
      shuar: 'Tsukamatai tsawantnum, nua shuar entsa yantamen wekawai.',
      en: 'Amazonian riverbanks in times of hunger. A Shuar mother follows a glowing trail beside the river.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Nunkui (Niña Sagrada)',
      voicePitch: 1.28,
      voiceRate: 0.98,
      es: 'No teman más al hambre. Si cuidan la chacra con cantos anent, la yuca y el plátano brotarán abundantes.',
      shuar: 'Ashí yumi, mama, paantam shir tsapainiawai anentjai.',
      en: 'Fear hunger no more. Tend the garden with grateful anent songs, and cassava and plantains will flourish.',
    },
    {
      timestampSec: 20,
      speakerRole: 'companion',
      speakerName: 'Guacamayo del Río',
      voicePitch: 1.38,
      voiceRate: 1.06,
      es: '¡Recuerden siempre agradecer a la tierra! Si faltan al respeto, los frutos volverán a esconderse.',
      shuar: '¡Nunka maake titiarme! Shir wainkiatarme.',
      en: 'Always remember to thank the Earth! If respect is lost, the harvest hides again.',
    },
  ],
  'mito-cuicocha': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Cráter del volcán Cotacachi, Imbabura. Sus aguas azules guardan dos islotes gemelos.',
      kichwa: 'Cotacachi urkupi, Cuicocha yaku ishkay allpa wawakunata charin.',
      en: 'Cotacachi crater in Imbabura. Its sapphire waters cradle twin volcanic islands.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Espíritu de Cuicocha',
      voicePitch: 1.18,
      voiceRate: 0.95,
      es: 'Sumérjanse en mis aguas al amanecer del Inti Raymi para renovar su fuerza y gratitud.',
      kichwa: 'Inti Raymi pakaripi ñuka yakupi armaychik, mushuk kallarita chaskinkapak.',
      en: 'Bathe in my waters at the dawn of Inti Raymi to renew your strength and gratitude.',
    },
    {
      timestampSec: 21,
      speakerRole: 'companion',
      speakerName: 'Cóndor de Imbabura',
      voicePitch: 0.88,
      voiceRate: 0.94,
      es: '¡Desde las alturas custodio el Yanantin: el equilibrio sagrado entre todas las fuerzas de la vida!',
      kichwa: '¡Hawa pachamanta tukuy kawsaypa pakta kayta kamani!',
      en: 'From high above I guard Yanantin: the sacred balance uniting all forces of life!',
    },
  ],
  'mito-prometeo': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Monte Olimpo. La humanidad tiembla en la oscuridad mientras el fuego divino arde solo en lo alto.',
      en: 'Mount Olympus. Humanity shivers in darkness while sacred fire burns solely atop the summit.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Prometeo',
      voicePitch: 0.86,
      voiceRate: 0.94,
      es: 'No es justo que los mortales vivan sin luz ni ciencia. ¡Ocultaré una brasa viva en este tallo!',
      en: 'It is unjust for mortals to live without light or craft. I will hide a living ember inside this stalk!',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Chispa Sagrada',
      voicePitch: 1.35,
      voiceRate: 1.05,
      es: '¡Prometeo, mi calor despertará sus artes, su música y el coraje de pensar por sí mismos!',
      en: 'Prometheus, my warmth will awaken their arts, their music, and the courage to think freely!',
    },
    {
      timestampSec: 30,
      speakerRole: 'hero',
      speakerName: 'Prometeo',
      voicePitch: 0.88,
      voiceRate: 0.95,
      es: '¡Tomen el fuego del saber, pueblos del mundo! Que ninguna sombra vuelva a apagar su curiosidad.',
      en: 'Take this fire of knowledge, peoples of the Earth! May no shadow ever extinguish your curiosity.',
    },
  ],
  'leyenda-capa-estudiante': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Quito colonial, calle de La Ronda. Un joven estudiante acepta una temeraria apuesta nocturna.',
      en: 'Colonial Quito, La Ronda street. A young student accepts a reckless midnight dare.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Estudiante',
      voicePitch: 1.04,
      voiceRate: 1.02,
      es: '¡Les demostraré que no temo a nada! Clavaré esta estaca en el patio del Tejar ahora mismo.',
      en: 'I will prove I fear nothing! I am going to drive this wooden stake into the courtyard right now.',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Voz del Viento',
      voicePitch: 1.26,
      voiceRate: 0.92,
      es: '¡El viento helado agita tu capa negra! Cuidado dónde clavas el hierro en la penumbra...',
      en: 'The icy wind whips your dark cloak! Careful where you hammer in the dark...',
    },
    {
      timestampSec: 28,
      speakerRole: 'hero',
      speakerName: 'Estudiante',
      voicePitch: 1.1,
      voiceRate: 1.08,
      es: '¡Alguien me sujeta la capa! ¡Socorro!... ¿Eh? ¡Yo mismo clavé mi propia capa con la estaca!',
      en: 'Someone is grabbing my cloak! Help!... Wait—I pinned my own cloak down with the stake!',
    },
  ],
  'leyenda-casa-1028': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Plaza Grande de Quito. Una noche de corridas populares, la joven Aurora regresa sola a la Casa 1028.',
      en: 'Quito Plaza Grande. On a festival evening, young Aurora walks home alone toward House 1028.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Aurora',
      voicePitch: 1.24,
      voiceRate: 1.04,
      es: '¡¿Por qué tiemblan los adoquines?! ¡Un toro negro enorme me mira desde la esquina de la plaza!',
      en: 'Why are the cobblestones shaking?! A massive black bull is staring at me across the square!',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Toro Negro',
      voicePitch: 0.72,
      voiceRate: 0.9,
      es: '¡Muuu! ¡Mis cascos retumban por cada zaguán y escalera hasta alcanzar el balcón!',
      en: 'Mooo! My hooves thunder up every hallway and wooden stair right to the balcony!',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Aurora',
      voicePitch: 1.2,
      voiceRate: 0.98,
      es: '¡Con un gesto firme del brazo detengo su furia! La fuerza del corazón serena hasta a la bestia.',
      en: 'With one steady gesture I halt its fury! A calm heart tames even the fiercest storm.',
    },
  ],
  'leyenda-tintin': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Cacaotales del litoral montubio. Al caer la tarde se escucha un silbido agudo entre las hojas.',
      en: 'Coastal cacao groves. At dusk a sharp whistle echoes through the humid leaves.',
    },
    {
      timestampSec: 7,
      speakerRole: 'companion',
      speakerName: 'El Tintín',
      voicePitch: 1.42,
      voiceRate: 1.1,
      es: '¡Fiuuu-fiuuu! Con mi gran sombrero de paja toquilla y mis pies al revés nadie sigue mi rastro.',
      en: 'Wheee-wheee! With my wide straw hat and backward footprints nobody can track my steps!',
    },
    {
      timestampSec: 19,
      speakerRole: 'hero',
      speakerName: 'Cantor Montubio',
      voicePitch: 0.94,
      voiceRate: 0.98,
      es: '¡Toma guitarra y amorfino alegre, duende travieso! Con música y comunidad nadie cae en tu burla.',
      en: 'Take this lively guitar and amorfino verse, mischievous sprite! Music and community break your spell!',
    },
  ],
  'leyenda-cueva-tayos': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Selva alta de Morona Santiago. Un explorador desciende con cuerdas hacia las cámaras subterráneas.',
      shuar: 'Morona Santiago ikiamnum, yaunchuk waanakum wayawai.',
      en: 'High jungle of Morona Santiago. An explorer descends by rope into vast stone chambers.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Explorador',
      voicePitch: 0.95,
      voiceRate: 0.96,
      es: '¡Qué galería tan colosal! Estas losas talladas guardan siglos de historia bajo la montaña.',
      en: 'What colossal galleries! These carved stone slabs hold centuries of memory beneath the mountain.',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Ave Tayo Guardián',
      voicePitch: 1.32,
      voiceRate: 1.02,
      es: '¡Camina con respeto, visitante! Quien entra sin dañar la cueva recibe sabiduría; quien saquea, se pierde.',
      shuar: '¡Shir wainkiata! Waanakum umikta.',
      en: 'Walk gently, visitor! Whoever honors the cave finds wisdom; greed only loses its way.',
    },
  ],
  'mito-guacamayas-canari': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Cumbre de Huacayñán tras el gran diluvio. Dos hermanos cañaris buscan refugio en la cima.',
      kichwa: 'Hatun tamya kipapi, ishkay Cañari wawki urku hawapi kawsayta maskankuna.',
      en: 'Summit of Huacayñán after the great flood. Two Cañari brothers seek shelter atop the mountain.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Hermano Cañari',
      voicePitch: 0.94,
      voiceRate: 0.96,
      es: '¡Mira nuestra cabaña! Alguien preparó maíz tierno y chicha tibia mientras buscábamos alimento.',
      en: 'Look inside our hut! Someone left tender corn and warm chicha while we were out foraging.',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Guacamaya Celestial',
      voicePitch: 1.26,
      voiceRate: 0.98,
      es: 'Venimos del cielo con plumaje de fuego y cielo azul para fundar con ustedes un linaje eterno.',
      en: 'We came from the skies in scarlet and sapphire plumage to found a lasting lineage beside you.',
    },
  ],
  'mito-posorja-vidente': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Costa del Pacífico manteño-huancavilca. Entre la espuma blanca aparece una joven de mirada serena.',
      en: 'Pacific coast of the Manteño-Huancavilca people. From the ocean foam steps a serene prophetess.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Posorja',
      voicePitch: 1.22,
      voiceRate: 0.95,
      es: 'Escuchen el rumor de las mareas: las lluvias y los ciclos del océano anuncian tiempos de cambio.',
      en: 'Listen to the voice of the tides: ocean currents and coming rains herald great seasons of change.',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Espíritu del Océano',
      voicePitch: 0.88,
      voiceRate: 0.92,
      es: 'Tu consejo guiará a los navegantes en balsa por generaciones antes de que vuelvas al horizonte azul.',
      en: 'Your foresight will guide balsa navigators for generations before you return to the blue horizon.',
    },
  ],
  'mito-tsunki-shuar': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Bajo las aguas cristalinas del río Zamora habita Tsunki, espíritu primordial de la sanación.',
      shuar: 'Zamora entsanam, Tsunki tsuakmatainia pujawai.',
      en: 'Beneath the clear currents of the Zamora River dwells Tsunki, primordial spirit of healing.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Uwishin (Sanador Shuar)',
      voicePitch: 0.92,
      voiceRate: 0.95,
      es: 'Tsunki sagrada, ayúdame a curar los males de mi comunidad y a proteger el cauce de los ríos.',
      shuar: 'Tsunki, ñuka shuar tsuakratin yainkata, entsan shir wainkiatjai.',
      en: 'Sacred Tsunki, grant me the wisdom to heal my community and protect our living rivers.',
    },
    {
      timestampSec: 19,
      speakerRole: 'companion',
      speakerName: 'Tsunki del Río',
      voicePitch: 1.25,
      voiceRate: 0.96,
      es: 'Recibe las piedras curativas del agua limpia. Mientras cuiden los ríos, la salud nunca faltará.',
      shuar: '¡Entsa tsuakri jukita! Entsa shir wainkiakrum pujutai.',
      en: 'Receive these healing river stones. As long as you protect the waters, health shall flourish.',
    },
  ],
  'mito-quetzalcoatl-maiz': [
    {
      timestampSec: 0,
      speakerRole: 'narrator',
      speakerName: 'Narrador (Inicio)',
      voicePitch: 1.0,
      voiceRate: 0.96,
      es: 'Montaña de los Sustentos. Quetzalcóatl observa una pequeña hormiga cargando un grano de oro vegetal.',
      en: 'Mountain of Sustenance. Quetzalcoatl watches a tiny ant carrying a golden kernel.',
    },
    {
      timestampSec: 7,
      speakerRole: 'hero',
      speakerName: 'Quetzalcóatl',
      voicePitch: 0.88,
      voiceRate: 0.95,
      es: '¡Dime, pequeña hormiga! ¿De qué montaña secreta sacaste ese precioso grano de maíz?',
      en: 'Tell me, little ant! From which hidden mountain did you carry that precious grain of corn?',
    },
    {
      timestampSec: 18,
      speakerRole: 'companion',
      speakerName: 'Hormiga Roja',
      voicePitch: 1.4,
      voiceRate: 1.06,
      es: '¡Del interior del Tonacatépetl! Si te haces pequeño y humilde como yo, entraremos por él.',
      en: 'From inside Tonacatepetl! If you grow humble and small like me, we can reach it together!',
    },
    {
      timestampSec: 29,
      speakerRole: 'hero',
      speakerName: 'Quetzalcóatl',
      voicePitch: 0.9,
      voiceRate: 0.96,
      es: '¡Aquí está la semilla de la milpa! Con maíz, frijol y calabaza florecerán los pueblos de América.',
      en: 'Here is the sacred seed of the milpa! With corn, beans, and squash our peoples shall thrive.',
    },
  ],
};

/**
 * Returns a character-driven cartoon dialogue script where any brief narrator opener appears
 * strictly at timestampSec === 0 and all remaining turns are spoken directly by characters.
 */
export function getCartoonDialogueScript(myth: CulturalMyth): CartoonDialogueLine[] {
  const customScript = CHARACTER_SCRIPTS_BY_MYTH_ID[myth.id];
  if (customScript && customScript.length > 0) {
    return customScript;
  }

  // Deterministic character-first fallback if a new myth is added later
  const totalDur = Math.max(20, myth.videoExperience.durationSec || 36);
  const subs = myth.videoExperience.subtitles || [];
  if (subs.length === 0) {
    return [
      {
        timestampSec: 0,
        speakerRole: 'narrator',
        speakerName: 'Narrador (Inicio)',
        voicePitch: 1.0,
        voiceRate: 0.96,
        es: myth.title,
        en: myth.title,
      },
      {
        timestampSec: 6,
        speakerRole: 'hero',
        speakerName: 'Protagonista',
        voicePitch: 0.96,
        voiceRate: 0.96,
        es: myth.summary,
        en: myth.summary,
      },
    ];
  }

  return subs.map((s, idx) => {
    if (idx === 0) {
      return {
        timestampSec: s.timestampSec,
        speakerRole: 'narrator',
        speakerName: 'Narrador (Inicio)',
        voicePitch: 1.0,
        voiceRate: 0.96,
        es: s.es,
        kichwa: s.kichwa,
        shuar: s.shuar,
        en: s.en,
      };
    }
    const isHeroTurn = idx % 2 === 1;
    const minTs = Math.min(totalDur - 2, Math.max(6, s.timestampSec));
    return {
      timestampSec: minTs,
      speakerRole: isHeroTurn ? 'hero' : 'companion',
      speakerName: isHeroTurn ? 'Protagonista' : 'Compañero',
      voicePitch: isHeroTurn ? 0.94 : 1.24,
      voiceRate: 0.98,
      es: s.es,
      kichwa: s.kichwa,
      shuar: s.shuar,
      en: s.en,
    };
  });
}

/**
 * Resolves the active spoken character line for the given video playback timestamp.
 */
export function getActiveCartoonDialogueLine(
  myth: CulturalMyth,
  currentTimeSec: number
): CartoonDialogueLine {
  const script = getCartoonDialogueScript(myth);
  return (
    script
      .slice()
      .reverse()
      .find(line => currentTimeSec >= line.timestampSec) || script[0]
  );
}

/**
 * Picks the localized text of a dialogue line for the requested subtitle language.
 */
export function resolveDialogueLineText(
  line: CartoonDialogueLine,
  lang: LanguageCode | 'es' | 'en'
): string {
  if (lang === 'kichwa') return line.kichwa || line.es;
  if (lang === 'shuar') return line.shuar || line.es;
  if (lang === 'en') return line.en || line.es;
  return line.es;
}
