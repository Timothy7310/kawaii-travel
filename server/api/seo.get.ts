export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const DEFAULT = {
    title: "Kawaii Travel — Аудиогид",
    htmlAttrs: { lang: "ru" },
    link: [
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: "/favicon-16x16.png",
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
      {
        rel: "mask-icon",
        href: "/safari-pinned-tab.svg",
        color: "#5bbad5",
      },
    ],
    meta: [
      {
        name: "description",
        content:
          "Откройте для себя настоящую Японию с Kawaii Travel! Уникальные аудиоэкскурсии по Токио, Киото, Осака и другим городам. Погрузитесь в культуру, историю и скрытые уголки Страны восходящего солнца с нашим аудиогидом.",
      },
      {
        name: "msapplication-TileColor",
        content: "#2b5797",
      },
      {
        name: "theme-color",
        content: "#030712",
      },
      {
        name: "twitter:title",
        content: "Kawaii Travel - Аудиогид по Японии 🎌",
      },
      {
        name: "twitter:description",
        content:
          "Исследуйте Японию с аудиоэкскурсиями от Kawaii Travel! Уникальные маршруты по Токио, Киото, Осака и другим городам.",
      },
      // {
      //   name: "twitter:image",
      //   content: "",
      // },
      // {
      //   name: "twitter:site",
      //   content: "",
      // },
      // {
      //   name: "twitter:creator",
      //   content: "",
      // },
      // {
      //   name: "twitter:card",
      //   content: "",
      // },
      // {
      //   name: "og:url",
      //   content: "",
      // },
      {
        name: "og:title",
        content: "Kawaii Travel - Аудиогид по городам Японии",
      },
      {
        name: "og:description",
        content:
          "Исследуйте Японию с Kawaii Travel! Аудиоэкскурсии по знаковым местам и скрытым жемчужинам японских городов.",
      },
      {
        name: "og:site_name",
        content: "Kawaii Travel",
      },
      // {
      //   name: "og:image",
      //   content: "",
      // },
      // {
      //   name: "og:image:secure_url",
      //   content: "",
      // },
      // {
      //   name: "og:image:width",
      //   content: "",
      // },
      // {
      //   name: "og:image:height",
      //   content: "",
      // },
      // {
      //   name: "og:image:alt",
      //   content: "Kawaii Travel - Аудиогид по Японии с иллюстрацией японского храма и горы Фудзи",
      // },
      {
        name: "keywords",
        content:
          "аудиогид Япония, экскурсии по Токио, путеводитель по Киото, японская культура, озвученные экскурсии, путешествие по Японии",
      },
      // example: https://www.klerk.ru/yindex.php/v4/structure?dir=%2Fconsultations%2F
    ],
  };

  const structure = {
    "/": DEFAULT,
    "/japan/": { title: "Kawaii Travel — Япония" },
    "/japan/magome/": {
      title: "Магомэ | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Магомэ и исторический тракт Накасендо. Пеший маршрут от станции Нагисо через Цумаго, водопады и старую чайную к Магомэ.",
        },
      ],
    },
    "/japan/magome/nakasendo-trail/": {
      title: "Тракт Накасендо: Нагисо — Цумаго — Магомэ | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "19 остановок по Накасендо от Нагисо через Цумаго к Магомэ: насыпь Увакубо, масугата, водопады, чайная Итикокутоти, перевал и смотровая. Краткие рассказы с источниками.",
        },
      ],
    },
    "/japan/gujo-hachiman/": {
      title: "Гудзё-Хатиман | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Гудзё-Хатиман в Японии: старые кварталы, водные каналы и замок. Планируйте прогулку с Kawaii Travel.",
        },
      ],
    },
    "/japan/gujo-hachiman/water-town-and-castle/": {
      title: "Гудзё-Хатиман: город воды и замок | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Пеший маршрут по Гудзё-Хатиману: 19 остановок от станции через храмы, канал Игава, переулок Янака и источник Соги к замку и мосту Синбаси.",
        },
      ],
    },
    "/japan/kyoto/": {
      title:
        "Аудиоэкскурсии по Киото | Kawaii Travel - Путеводитель по древней столице Японии",
      meta: [
        {
          name: "description",
          content:
            "Погрузитесь в атмосферу древней столицы Японии с аудиогидом Kawaii Travel! Экскурсии по храмам Киото, садам, традиционным кварталам гейш и знаменитым бамбуковым рощам.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсии по Киото 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Откройте магию древней столицы Японии! Аудиогид по храмам, садам и традиционным кварталам Киото.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content: "Аудиоэкскурсии по Киото - Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Исследуйте древнюю столицу Японии с аудиогидом Kawaii Travel! Маршруты по знаковым храмам, садам и традиционным кварталам Киото. Наслаждайтесь путешествием в своем темпе.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Киото: вид на Золотой павильон Кинкаку-ди и традиционный японский сад",
        // },
        {
          name: "keywords",
          content:
            "аудиоэкскурсии по Киото, путеводитель по Киото, храмы Киото аудиогид, Фусими Инари тайся, Золотой павильон, бамбуковая роща Арасияма, квартал гейш Гион, японские сады Киото",
        },
      ],
    },
    "/japan/kyoto/walk-on-mountain-inari/": {
      title:
        "Аудиоэкскурсия по горе Инари в Киото | Тысячи ворот Тории | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Прогулка по знаменитой горе Инари с тысячами алых ворот тории. Аудиоэкскурсия от Kawaii Travel проведет вас через священные тропы, раскроет историю синтоистского святилища Фусими Инари и японские традиции.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по горе Инари 🦊 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Прогуляйтесь через тысячи алых ворот тории на горе Инари с аудиогидом Kawaii Travel! Узнайте историю синтоистского святилища и японские традиции.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по горе Инари - Тысячи ворот Тории | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Исследуйте знаменитую гору Инари с аудиогидом Kawaii Travel! Прогулка через тысячи алых ворот тории, история синтоистского святилища Фусими Инари и японские традиции.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по горе Инари: вид на тысячи алых ворот тории, ведущих к синтоистскому святилищу Фусими Инари в Киото",
        // },
        {
          name: "keywords",
          content:
            "гора Инари аудиоэкскурсия, Фусими Инари тайся, ворота тории Киото, синтоистское святилище Киото, лисы-кицунэ в Японии, хайкинг по горе Инари, храм Инари в Киото, японские традиции и религия",
        },
      ],
    },
    "/japan/kyoto/kiyomizu-dera/": {
      title:
        "Аудиоэкскурсия по храму Киёмидзу-дэра в Киото | Древний храм на склоне горы | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте секреты древнего храма Киёмидзу-дэра, объекта Всемирного наследия ЮНЕСКО. Аудиоэкскурсия проведет вас по главному залу на сваях, священному водопаду Отова и раскроет японские традиции.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Киёмидзу-дэра 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Откройте древний храм Киёмидзу-дэра с аудиогидом Kawaii Travel! Прогулка по объекту Всемирного наследия ЮНЕСКО, священному водопаду Отова и главному залу на сваях.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по храму Киёмидзу-дэра в Киото | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Откройте древний храм Киёмидзу-дэра с аудиогидом Kawaii Travel! Прогулка по объекту Всемирного наследия ЮНЕСКО, священному водопаду Отова и главному залу на сваях.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по храму Киёмидзу-дэра: вид на главный зал храма на деревянных сваях с панорамным видом на Киото и цветущей сакурой",
        // },
        {
          name: "keywords",
          content:
            "храм Киёмидзу-дэра аудиоэкскурсия, Киёмидзу-дэра объект ЮНЕСКО, водопад Отова Киото, буддийский храм в Киото, панорамный вид на Киото, японская архитектура храмов, сезонные виды Киёмидзу-дэра, сакура в Киёмидзу-дэра",
        },
      ],
    },
    "/japan/kyoto/gion/": {
      title:
        "Аудиоэкскурсия по кварталу Гион в Киото | Район гейш и традиционных чайных домиков | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Погрузитесь в атмосферу старого Киото с аудиоэкскурсией по кварталу Гион. Пройдите по мощеным улочкам, узнайте историю гейш и майко, откройте секреты традиционных чайных домиков. Аудиогид Kawaii Travel проведет вас через самый знаменитый район гейш в Японии.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по кварталу Гион 🎎 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Откройте магию квартала гейш в Киото! Аудиоэкскурсия по мощеным улочкам Гиона, традиционным чайным домикам и истории японских гейш.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по кварталу Гион - район гейш в Киото | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Исследуйте знаменитый квартал гейш Гион с аудиогидом Kawaii Travel! Прогулка по мощеным улочкам, история гейш и майко, традиционные чайные домики. Погрузитесь в атмосферу старого Киото.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по кварталу Гион: традиционные японские деревянные дома, гейши в кимоно на мощеных улочках старого Киото",
        // },
        {
          name: "keywords",
          content:
            "квартал Гион аудиоэкскурсия, район гейш в Киото, гейши и майко Гион, традиционные чайные домики, Ханами-кодзи улица, японские развлечения эпохи Эдо, культурный район Киото, вечерняя прогулка по Гиону",
        },
      ],
    },
    "/japan/kyoto/arashiyama/": {
      title:
        "Аудиоэкскурсия по Арасияме в Киото | Бамбуковая роща, храмы и природа | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Исследуйте живописный район Арасияма с аудиогидом Kawaii Travel! Прогулка по знаменитой бамбуковой роще, храмам Гио-дзи и Отаги Ненбуцудзи. Погрузитесь в природу и культуру западного Киото.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Арасияме 🌿 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Откройте природную красоту Арасиямы! Аудиогид по бамбуковой роще, храмам Гио-дзи и Отаги Ненбуцудзи.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по району Арасияма - бамбуковая роща и храмы | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Исследуйте природные красоты Арасиямы с аудиогидом Kawaii Travel! Прогулка по бамбуковой роще, храмам Гио-дзи и Отаги Ненбуцудзи. Откройте западный Киото.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Арасияме: бамбуковая роща, храм Отаги Ненбуцудзи с тысячей статуй и мост Тогэцукё через реку Ходзугава",
        // },
        {
          name: "keywords",
          content:
            "Арасияма аудиоэкскурсия, бамбуковая роща Сагано, храм Отаги Ненбуцудзи, храм Гио-дзи, западный Киото достопримечательности, сезонные красоты Арасиямы",
        },
      ],
    },
    "/japan/kyoto/ryoan-ji/": {
      title:
        "Аудиоэкскурсия по храму Рёан-дзи в Киото | Знаменитый сад камней | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте тайны знаменитого дзен-сада Рёан-дзи с аудиогидом Kawaii Travel! Прогулка по объекту Всемирного наследия ЮНЕСКО, медитативный сад камней, пруд Кёёти и философский бассейн цукубаи. Погрузитесь в мир дзен-буддизма и японской эстетики.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Рёан-дзи | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте знаменитый сад камней Рёан-дзи с аудиогидом! Таинственные камни, дзен-философия и история древнего храма.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по храму Рёан-дзи - сад камней в Киото | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в медитативную атмосферу Рёан-дзи с аудиогидом Kawaii Travel! Знаменитый сад камней, пруд Кёёти и философский бассейн цукубаи. Исследуйте объект Всемирного наследия ЮНЕСКО в Киото.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Рёан-дзи: знаменитый дзен-сад камней с пятнадцатью камнями на белом гравии, обрамленный старинной стеной",
        // },
        {
          name: "keywords",
          content:
            "Рёан-дзи аудиоэкскурсия, сад камней Киото, дзен-буддизм Япония, объект ЮНЕСКО Киото, каресансуй сад, пруд Кёёти, бассейн цукубаи, храмы северо-западного Киото",
        },
      ],
    },
    "/japan/kyoto/kinkaku-ji/": {
      title:
        "Аудиоэкскурсия по Золотому павильону Кинкаку-дзи в Киото | Символ Японии | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте великолепие Золотого павильона Кинкаку-дзи - самого известного храма Японии! Аудиоэкскурсия проведет вас через живописный сад, раскроет историю сёгуна Асикага Ёсимицу и символику архитектуры. Погрузитесь в мир древнего Киото с Kawaii Travel.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Кинкаку-дзи 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Увидьте знаменитый Золотой павильон в Киото! Аудиогид по Кинкаку-дзи, его истории, саду и архитектуре.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Золотому павильону Кинкаку-дзи в Киото | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Исследуйте великолепный Золотой павильон Кинкаку-дзи с аудиогидом Kawaii Travel! Прогулка по храму, покрытому золотом, живописному саду и пруду Кёкоти. Узнайте историю одного из самых знаменитых храмов Японии.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Кинкаку-дзи: Золотой павильон, отражающийся в водах пруда Кёкоти, окруженный японским садом",
        // },
        {
          name: "keywords",
          content:
            "Кинкаку-дзи аудиоэкскурсия, Золотой павильон Киото, храм Рокуон-дзи, сёгун Асикага Ёсимицу, объект ЮНЕСКО Киото, японская архитектура, сад камней Кинкаку-дзи, пруд Кёкоти",
        },
      ],
    },
    "/japan/kyoto/nijo/": {
      title:
        "Аудиоэкскурсия по замку Нидзё в Киото | Резиденция сёгунов Токугава | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            'Откройте величие замка Нидзё - резиденции сёгунов Токугава и объекта Всемирного наследия ЮНЕСКО! Аудиоэкскурсия проведет вас по знаменитым "соловьиным полам", дворцу Ниномару и великолепным садам. Погрузитесь в историю эпохи Эдо с аудиогидом Kawaii Travel.',
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по замку Нидзё 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            'Исследуйте резиденцию сёгунов Токугава в Киото! Аудиогид по замку Нидзё с "соловьиными полами", дворцом Ниномару и садами.',
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по замку Нидзё - резиденция сёгунов Токугава | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            'Погрузитесь в историю эпохи Эдо с аудиогидом Kawaii Travel! Прогулка по замку Нидзё: знаменитые "соловьиные полы", дворец Ниномару с росписями школы Кано и великолепные сады. Объект Всемирного наследия ЮНЕСКО в Киото.',
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по замку Нидзё: вид на главные ворота и крепостные стены замка с традиционной японской архитектурой",
        // },
        {
          name: "keywords",
          content:
            "замок Нидзё аудиоэкскурсия, резиденция сёгунов Токугава, соловьиные полы Нидзё, дворец Ниномару, объект ЮНЕСКО Киото, сады замка Нидзё, эпоха Эдо, история сёгуната",
        },
      ],
    },
    "/japan/nara/": {
      title:
        "Аудиоэкскурсии по Наре | Древняя столица Японии с оленями и храмами | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте древнюю столицу Японии с аудиогидом Kawaii Travel! Маршруты по храму Тодай-дзи с Великим Буддой, парку Нара с ручными оленями, святилищу Касуга-тайся и другим сокровищам первого японского государства. Погрузитесь в историю VIII века.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсии по Наре 🦌 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте древнюю столицу Японии! Аудиогиды по храму Тодай-дзи с Великим Буддой, парку с оленями и святилищу Касуга-тайся.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсии по Наре - древняя столица Японии | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в историю первой столицы Японии с аудиогидом Kawaii Travel! Маршруты по храму Тодай-дзи с Великим Буддой, парку Нара с ручными оленями, святилищу Касуга-тайся и другим историческим памятникам. Объект Всемирного наследия ЮНЕСКО.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсии по Наре: вид на храм Тодай-дзи, олени в парке Нара и традиционные японские фонари святилища Касуга-тайся",
        // },
        {
          name: "keywords",
          content:
            "маршруты по Наре аудиоэкскурсии, древняя столица Японии, храм Тодай-дзи Великий Будда, олени в парке Нара, святилище Касуга-тайся, объект ЮНЕСКО Нара, однодневная поездка в Нару из Киото, японская история и культура",
        },
      ],
    },
    "/japan/nara/asuka-cycling/": {
      title: "Веломаршрут по Асуке | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "10 остановок на велосипеде по Асуке: камень Масуда, музей росписей Такамацудзука, террасы Инабучи, Исибутай и древние храмы. Краткие рассказы с источниками.",
        },
      ],
    },
    "/japan/nara/park/": {
      title:
        "Аудиоэкскурсия по Парку Нара | Олени, Великий Будда и храмы | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Погрузитесь в уникальную атмосферу Парка Нара с аудиогидом Kawaii Travel! Прогулка среди ручных оленей, посещение храма Тодай-дзи с Великим Буддой, синтоистского святилища Касуга-тайся и других объектов ЮНЕСКО. Узнайте историю древней столицы Японии и насладитесь природой.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Парку Нара 🦌 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте Парк Нара с аудиогидом! Встреча с ручными оленями, храм Тодай-дзи с Великим Буддой и древние святилища.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Парку Нара - олени и храмы древней столицы | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Откройте волшебный мир Парка Нара с аудиогидом Kawaii Travel! Встреча с ручными оленями, посещение храма Тодай-дзи с крупнейшим бронзовым Буддой, синтоистского святилища Касуга-тайся и других исторических памятников. Объект Всемирного наследия ЮНЕСКО.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Парку Нара: ручные олени в парке, храм Тодай-дзи с Великим Буддой и традиционные японские фонари святилища Касуга-тайся",
        // },
        {
          name: "keywords",
          content:
            "Парк Нара аудиоэкскурсия, олени в Наре, храм Тодай-дзи Великий Будда, святилище Касуга-тайся, объект ЮНЕСКО Нара, однодневная поездка в Нару, кормление оленей сика-сэмбэй, японские храмы и святилища",
        },
      ],
    },
    "/japan/minoo/": {
      title:
        "Аудиоэкскурсии по Миноо | Водопад, храмы и онсены у Осаки | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте природную жемчужину у Осаки с аудиогидом Kawaii Travel! Маршруты по водопаду Миноо, храму Кацуо-дзи с дарума-куклами, онсенам и парку с дикими обезьянами. Скачайте экскурсии и насладитесь природой и культурой всего в 30 минутах от Осаки.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсии по Миноо 🍁 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте природный рай у Осаки! Аудиогиды по водопаду Миноо, храму Кацуо-дзи и онсенам.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсии по Миноо - природная жемчужина у Осаки | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в природу и культуру Миноо с аудиогидом Kawaii Travel! Маршруты по знаменитому водопаду, храму Кацуо-дзи с дарума-куклами, онсенам и парку с обезьянами. Идеальный побег из шумной Осаки.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсии по Миноо: вид на водопад Миноо, храм Кацуо-дзи с дарума-куклами и традиционные японские онсены",
        // },
        {
          name: "keywords",
          content:
            "Миноо аудиоэкскурсии, водопад Миноо, храм Кацуо-дзи, онсены Миноо, парк Миноо, однодневная поездка из Осаки, природа Японии, дарума-куклы",
        },
      ],
    },
    "/japan/minoo/park/": {
      title:
        "Аудиоэкскурсия по Парку Миноо | Водопад, храмы и осенние краски | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте природную жемчужину под Осакой с аудиогидом Kawaii Travel! Прогулка к водопаду Миноо, храмам Рюан-дзи и Кацуо-дзи, знакомство с дикими обезьянами и дегустация жареных кленовых листьев.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Парку Миноо 🍂 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте природный рай под Осакой! Аудиогид по водопаду Миноо, храмам и осенним тропам.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Парку Миноо - водопад и храмы у Осаки | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в природу Парка Миноо с аудиогидом Kawaii Travel! Прогулка к 33-метровому водопаду, посещение храмов Рюан-дзи и Кацуо-дзи, встреча с дикими обезьянами и дегустация местных деликатесов. Идеальный побег из шумной Осаки.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Парку Миноо: вид на 33-метровый водопад, осенние клены и традиционные японские храмы",
        // },
        {
          name: "keywords",
          content:
            "Парк Миноо аудиоэкскурсия, водопад Миноо, храм Рюан-дзи, осенние краски Осака, момидзи тэмпура, однодневная поездка из Осаки, природа Японии, дикие обезьяны Миноо",
        },
      ],
    },
    "/japan/koyasan/": {
      title:
        "Аудиоэкскурсии по Коя-сан | Древние храмы, паломнические тропы и ночь в монастыре | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте духовное сердце Японии с аудиогидом Kawaii Travel! Маршруты по священной горе Коя: храм Окуноин с мавзолеем Кобо Дайси, комплекс Гаран, паломнические тропы Кумano Кодо и уникальный опыт ночевки в буддийском монастыре (сюкубо). Погрузитесь в мир японского буддизма и насладитесь горными пейзажами.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсии по Коя-сан 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте священную гору Коя с аудиогидом! Храмы, паломнические тропы и ночь в буддийском монастыре.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсии по Коя-сан - древние храмы и паломнические тропы | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в духовный мир Японии с аудиогидом Kawaii Travel! Маршруты по священной горе Коя: храм Окуноин, комплекс Гара́н, паломнические тропы Кумano Кодо и уникальный опыт ночевки в буддийском монастыре. Объект Всемирного наследия ЮНЕСКО.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсии по Коя-сан: вид на древние храмы, паломнические тропы через лес и традиционные буддийские ритуалы",
        // },
        {
          name: "keywords",
          content:
            "Коя-сан аудиоэкскурсии, гора Коя храмы, паломнические тропы Япония, ночь в монастыре сюкубо, объект ЮНЕСКО Япония, буддизм Сингон, Кобо Дайси мавзолей",
        },
      ],
    },
    "/japan/koyasan/city-walk/": {
      title:
        "Аудиоэкскурсия по Коя-сан: Храмовый маршрут с посещением Окуно-ин | Духовное сердце Японии | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Пройдите путем паломников с аудиогидом Kawaii Travel! Полный маршрут по священной горе Коя: от храма Конгобу-дзи через комплекс Гара́н к мистическому кладбищу Окуно-ин. Погрузитесь в атмосферу буддизма Шингон, узнайте историю Кобо Дайси и завершите день у мавзолея великого учителя.",
        },
        {
          name: "twitter:title",
          content: "Маршрут по Коя-сан: храмы и Окуно-ин 🏯 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте священную гору Коя с аудиогидом! Полный маршрут через храмы к кладбищу Окуно-ин.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Коя-сан: храмовый маршрут с посещением Окуно-ин | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в духовный мир Японии с аудиогидом Kawaii Travel! Полный маршрут по священной горе Коя: храм Конгобу-дзи, комплекс Гара́н, пагоды и мистическое кладбище Окуно-ин с мавзолеем Кобо Дайси. Объект Всемирного наследия ЮНЕСКО.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Коя-сан: путь через храмы к кладбищу Окуно-ин с тысячами фонарей и древними кедрами",
        // },
        {
          name: "keywords",
          content:
            "маршрут Коя-сан храмы Окуно-ин, паломничество по Коя-сан, храм Конгобу-дзи, комплекс Гаран, кладбище Окуно-ин, мавзолей Кобо Дайси, буддизм Шингон, объект ЮНЕСКО Япония",
        },
      ],
    },
    "/japan/tokyo/": {
      title: "Аудиоэкскурсии по Токио | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            "Откройте Токио с аудиогидом Kawaii Travel! Маршруты по древним храмам Асакусы, неоновым кварталам Синдзюку, технологической Мекке Акихабаре и знаменитому перекрестку Сибуя. Полное погружение в культуру, историю и современность Токио.",
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсии по Токио 🗼 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            "Исследуйте Токио с аудиогидом! Маршруты по храмам, неоновым кварталам, технологической Мекке и знаменитому перекрестку.",
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсии по Токио - современная и традиционная Япония | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            "Погрузитесь в атмосферу Токио с аудиогидом Kawaii Travel! Маршруты по древним храмам Асакусы, неоновым кварталам Синдзюку, технологической Акихабаре и знаменитому перекрестку Сибуя. Исследуйте столицу Японии, где традиции встречаются с будущим.",
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсии по Токио: вид на храм Сэнсо-дзи, неоновые кварталы Синдзюку, технологическую Акихабару и знаменитый перекресток Сибуя",
        // },
        {
          name: "keywords",
          content:
            "маршруты по Токио аудиоэкскурсии, достопримечательности Токио, район Акихабара",
        },
      ],
    },
    "/japan/tokyo/otaku-tour-eng/": {
      title:
        "Аудиоэкскурсия по Акихабаре ENG | Электронный город, аниме и манга | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            'Погрузитесь в мир японской поп-культуры с аудиогидом Kawaii Travel! Маршрут по легендарной Акихабаре: магазины электроники, аниме-бутики, мейд-кафе и ретро-аркады. Откройте для себя Radio Kaikan, Super Potato, Mandarake и другие культовые места. Скачайте экскурсию и исследуйте "Электрический город" Токио.',
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Акихабаре 📺 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            'Исследуйте "Электрический город" Токио с аудиогидом! Магазины электроники, аниме-бутики, мейд-кафе и ретро-аркады.',
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Акихабаре - электронный город и аниме-культура | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            'Погрузитесь в мир японской поп-культуры с аудиогидом Kawaii Travel! Маршрут по легендарной Акихабаре: магазины электроники, аниме-бутики, мейд-кафе Mandarake и ретро-аркады Super Potato. Исследуйте "Электрический город" Токио и откройте для себя культовые места японской субкультуры.',
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Акихабаре: вид на неоновые вывески, магазины электроники и аниме-бутики в "Электрическом городе" Токио",
        // },
        {
          name: "keywords",
          content:
            "Акихабара аудиоэкскурсия, Электрический город Токио, аниме и манга магазины, мейд-кафе, ретро-аркады, японская поп-культура, радиоэлектроника, отаку культура",
        },
      ],
    },
    "/japan/tokyo/otaku-tour-rus/": {
      title:
        "Аудиоэкскурсия по Акихабаре RUS | Электронный город, аниме и манга | Kawaii Travel",
      meta: [
        {
          name: "description",
          content:
            'Погрузитесь в мир японской поп-культуры с аудиогидом Kawaii Travel! Маршрут по легендарной Акихабаре: магазины электроники, аниме-бутики, мейд-кафе и ретро-аркады. Откройте для себя Radio Kaikan, Super Potato, Mandarake и другие культовые места. Скачайте экскурсию и исследуйте "Электрический город" Токио.',
        },
        {
          name: "twitter:title",
          content: "Аудиоэкскурсия по Акихабаре 📺 | Kawaii Travel",
        },
        {
          name: "twitter:description",
          content:
            'Исследуйте "Электрический город" Токио с аудиогидом! Магазины электроники, аниме-бутики, мейд-кафе и ретро-аркады.',
        },
        // {
        //   name: "twitter:image",
        //   content: "",
        // },
        // {
        //   name: "twitter:site",
        //   content: "",
        // },
        // {
        //   name: "twitter:creator",
        //   content: "",
        // },
        // {
        //   name: "twitter:card",
        //   content: "",
        // },
        // {
        //   name: "og:url",
        //   content: "",
        // },
        {
          name: "og:title",
          content:
            "Аудиоэкскурсия по Акихабаре - электронный город и аниме-культура | Kawaii Travel",
        },
        {
          name: "og:description",
          content:
            'Погрузитесь в мир японской поп-культуры с аудиогидом Kawaii Travel! Маршрут по легендарной Акихабаре: магазины электроники, аниме-бутики, мейд-кафе Mandarake и ретро-аркады Super Potato. Исследуйте "Электрический город" Токио и откройте для себя культовые места японской субкультуры.',
        },
        {
          name: "og:site_name",
          content: "Kawaii Travel",
        },
        // {
        //   name: "og:image",
        //   content: "",
        // },
        // {
        //   name: "og:image:secure_url",
        //   content: "",
        // },
        // {
        //   name: "og:image:width",
        //   content: "",
        // },
        // {
        //   name: "og:image:height",
        //   content: "",
        // },
        // {
        //   name: "og:image:alt",
        //   content: "Аудиоэкскурсия по Акихабаре: вид на неоновые вывески, магазины электроники и аниме-бутики в "Электрическом городе" Токио",
        // },
        {
          name: "keywords",
          content:
            "Акихабара аудиоэкскурсия, Электрический город Токио, аниме и манга магазины, мейд-кафе, ретро-аркады, японская поп-культура, радиоэлектроника, отаку культура",
        },
      ],
    },
  };

  // @ts-ignore
  return structure[query.url] ?? DEFAULT;
});
