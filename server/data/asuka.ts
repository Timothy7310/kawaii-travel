import type { TripData } from "~/src/entities/trip";

// Порядок, координаты и идентификаторы мест взяты из маршрута пользователя.
// Координаты хранятся в формате [долгота, широта].
// https://maps.app.goo.gl/uGrP5DN1txkVgXko6
export const asukaCycling: TripData = {
  url: "/japan/nara/asuka-cycling/",
  name: "asuka-cycling",
  title: "Веломаршрут по Асуке",
  id: 2,
  show: true,
  points: [
    {
      orderNumber: "1",
      title: "Прокат у станции Асука: начало велопрогулки",
      coordinates: [135.7984304, 34.4639369],
      images: [
        {
          src: "/images/nara/asuka-cycling/01-asuka-station.jpg",
          alt: "Станция Асука рядом с начальным пунктом проката",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka_Station,_ekisha.jpg"},
          author: "Saigen Jiro",
          license: {"name": "CC0", "link": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"},
        },
      ],
      audio: "/media/nara/asuka-cycling/01.mp3",
      text: "<p>Наша поездка начинается у станции Асука и заканчивается у Касихара-дзингумаэ. Хотя маршрут находится в разделе Нары, сегодня мы знакомимся с другой частью префектуры — сельской Асукой. До появления столицы Хэйдзё-кё здесь уже строили дворцы и буддийские храмы. В 694 году столицу устроили в соседней Фудзивара-кё, а в 710-м перенесли в Хэйдзё-кё, на территорию нынешнего города Нара.</p><p>На велосипеде удобно связать разбросанные по холмам памятники: необычный обработанный камень, древние погребения, храмы и рисовые террасы. Часть остановок потребует пешего подхода. У проката есть возможность взять велосипед в одном пункте, а вернуть в другом за доплату. До старта согласуйте возврат именно у Касихара-дзингумаэ и время сдачи. Для холмистых участков можно выбрать велосипед с электропомощью. Дальше направляемся к Масуда-но-ивафунэ.</p>",
      sources: [
        {
          name: "Нарский институт культурного наследия: Асука, Фудзивара и Хэйдзё-кё (яп.)",
          link: "https://www.nabunken.go.jp/org/tojo/",
        },
        {
          name: "Visit Nara: поездки по Асуке на велосипеде (англ.)",
          link: "https://www.visitnara.jp/lists-and-stories/story/getting-around-on-2-wheels-renting-a-bicycle-in-nara/",
        },
        {
          name: "Asuka Rental Cycle: прокат и возврат в другом пункте (англ.)",
          link: "https://www.k-asuka.com/english/index.html",
        },
        {
          name: "Национальный исторический парк Асуки: адреса пунктов проката (яп.)",
          link: "https://www.asuka-park.jp/infomation/rent_cycle/",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=10513968467722363458",
        },
      ],
    },
    {
      orderNumber: "2",
      title: "Масуда-но-ивафунэ: каменный корабль без разгадки",
      coordinates: [135.7885547, 34.4705222],
      images: [
        {
          src: "/images/nara/asuka-cycling/02-masuda-holes.jpg",
          alt: "Масуда-но-ивафунэ: на верхней плоскости видны два квадратных углубления",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Masuda-no-Iwafune-1-2.jpg"},
          author: "Saigen Jiro",
          license: {"name": "CC0", "link": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"},
        },
        {
          src: "/images/nara/asuka-cycling/02-masuda-stonework.jpg",
          alt: "Обработанная боковая поверхность монолита Масуда среди бамбука",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Masuda-no-Iwafune-3-2.jpg"},
          author: "Saigen Jiro",
          license: {"name": "CC0", "link": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"},
        },
      ],
      audio: "/media/nara/asuka-cycling/02.mp3",
      text: "<p>Название этого сооружения обычно передают как «каменный корабль Масуда». Перед нами обработанный монолит около одиннадцати метров в длину, восьми в ширину и пяти в высоту. В его верхней части вырублены желоб и два квадратных углубления. Сторона каждого — примерно полтора метра. Именно эти чёткие формы отличают его от обычной скалы.</p><p>Для чего предназначался камень, точно не установлено. Городская служба охраны наследия считает наиболее убедительной версию незавершённого погребального сооружения с боковым входом. Существуют и другие объяснения: основание памятной стелы, алтарь или площадка для наблюдений за небом. Это гипотезы, поэтому воспринимать любую из них как разгаданный факт было бы неверно. Последний участок пути проходит по горной тропе: от её входа до камня около пяти минут пешком. Осматриваем монолит, затем возвращаемся к велосипедам.</p>",
      sources: [
        {
          name: "Город Касихара: размеры и гипотезы о назначении Масуда-но-ивафунэ (яп.)",
          link: "https://www.city.kashihara.nara.jp/kanko_bunka_sports/kanko/1/1/13992.html",
        },
        {
          name: "Город Касихара: пеший подъём к камню (яп.)",
          link: "https://www.city.kashihara.nara.jp/soshiki/1058/gyomu/3/18580.html",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=15322126651860920797",
        },
      ],
    },
    {
      orderNumber: "3",
      title: "Музей росписей Такамацудзука",
      coordinates: [135.8055959, 34.4624451],
      images: [
        {
          src: "/images/nara/asuka-cycling/03-mural-museum.jpg",
          alt: "Вход в музей росписей Такамацудзука",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Takamatsuzuka_Hekigagan.jpg"},
          author: "KENPEI",
          license: {"name": "CC BY-SA 3.0", "link": "http://creativecommons.org/licenses/by-sa/3.0/"},
        },
        {
          src: "/images/nara/asuka-cycling/03-takamatsuzuka-women.jpg",
          alt: "Женские фигуры западной стены Такамацудзука — сюжет, копии которого представлены в музее",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Takamatsuzuka_kofun_hekiga.jpg"},
          license: {"name": "Общественное достояние"},
        },
      ],
      audio: "/media/nara/asuka-cycling/03.mp3",
      text: "<p>В 1972 году в соседнем кургане нашли яркие настенные росписи. Их признали национальным сокровищем. Чтобы рассказывать о находке, не подвергая подлинники постоянному воздействию посетителей, рядом открыли этот музей. Здесь показывают точные копии, реконструкции и модель каменной погребальной камеры.</p><p>Интересно сравнить два вида изображений: одни передают состояние росписей в момент обнаружения, другие помогают представить их с меньшим количеством повреждений и загрязнений. Среди сюжетов — группы мужчин и женщин, Лазурный дракон, Белый тигр, чёрная черепаха-змея Гэмбу и звёздная карта на потолке. Женские фигуры западной стены известны как «красавицы Асуки». Есть и копии погребальных вещей: украшений меча, деталей деревянного гроба и бронзового зеркала. Так небольшой музей позволяет мысленно собрать целую камеру — от предметов у гроба до неба над ним.</p>",
      sources: [
        {
          name: "Фонд сохранения древней столицы Асуки — оператор музея: экспозиция и копии росписей (яп.)",
          link: "https://www.asukabito.or.jp/hekigakan.html",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=4639797493416790723",
        },
      ],
    },
    {
      orderNumber: "4",
      title: "Перевал Асакадзэ: пауза перед Инабучи",
      coordinates: [135.8173318, 34.4588405],
      images: [
        {
          src: "/images/nara/asuka-cycling/04-inabuchi-landscape.jpg",
          alt: "Террасы Инабучи в окрестностях Асакадзэ: общий вид сельского пейзажа",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:%E5%A5%A5%E9%A3%9B%E9%B3%A5_%E7%A8%B2%E6%B8%951.JPG"},
          author: "Indiana jo",
          license: {"name": "CC BY-SA 4.0", "link": "https://creativecommons.org/licenses/by-sa/4.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/04.mp3",
      text: "<p>Здесь сделаем короткую остановку перед рисовыми террасами Инабучи. С площадкой Асакадзэ связан местный праздник пугал: осенью она становится одним из его главных мест проведения. Вдоль полей выставляют фигуры, созданные для конкурса, а посетители выбирают понравившиеся.</p><p>У конкурса каждый год своя тема, поэтому пугала превращаются в необычную выставку под открытым небом. Это сезонная традиция, а не постоянная экспозиция: в другое время года фигур может не быть. Отсюда продолжаем к самим террасам, а затем к реке Асука.</p>",
      sources: [
        {
          name: "НКО Asuka Mirai: праздник и конкурс пугал у площадки Асакадзэ (яп.)",
          link: "https://www.asukamirai.org/",
        },
        {
          name: "Муниципалитет Асуки: праздник пугал на площадке Асакадзэ (яп., PDF)",
          link: "https://www.asukamura.jp/files/joho_koho/2025_9/all.pdf",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=8640940373240534661",
        },
      ],
    },
    {
      orderNumber: "5",
      title: "Рисовые террасы Инабучи: живой пейзаж",
      coordinates: [135.8194729, 34.4570838],
      images: [
        {
          src: "/images/nara/asuka-cycling/05-inabuchi-summer.jpg",
          alt: "Летние рисовые террасы Инабучи",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Inabuchi,Asuka_201707a.jpg"},
          author: "8-hachiro",
          license: {"name": "CC BY-SA 4.0", "link": "https://creativecommons.org/licenses/by-sa/4.0"},
        },
        {
          src: "/images/nara/asuka-cycling/05-inabuchi-autumn.jpg",
          alt: "Осенние террасы Инабучи: созревающий рис и красные ликорисы вдоль межей",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Rice_terraces,_Asuka,_Nara_-_Oct_10,_2007_(1).jpg"},
          author: "cupshade",
          license: {"name": "CC BY 2.0", "link": "https://creativecommons.org/licenses/by/2.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/05.mp3",
      text: "<p>Ступени на склонах — рисовые поля Инабучи. Их вид меняется вместе с сельскохозяйственным сезоном. Когда поля заполнены водой, в них отражаются небо и вечерний свет. В конце сентября межи часто выделяются красными полосами цветущих ликорисов. Поэтому фотографии одного и того же места, сделанные в разные месяцы, могут выглядеть совершенно по-разному.</p><p>Инабучи входит в культурный ландшафт Оку-Асука, получивший национальный охранный статус в 2011 году. Здесь ценят связь реки, лесов, поселений и сельскохозяйственных угодий. Это пейзаж, сложившийся благодаря людям, которые приспосабливали земледелие к местному рельефу. Посмотрите, как поля повторяют склон, а деревня занимает место среди них. Землю продолжают обрабатывать, поэтому для остановки и фотографий выбираем дорогу, оставляя сами поля и узкие межи тем, кто здесь работает.</p>",
      sources: [
        {
          name: "Visit Nara: рисовые террасы Инабучи и сезонные виды (англ.)",
          link: "https://www.visitnara.jp/venues/A00865/",
        },
        {
          name: "Муниципалитет Асуки: культурный ландшафт Оку-Асука (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_shitei_53.html",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=1129089540501963930",
        },
      ],
    },
    {
      orderNumber: "6",
      title: "Камни-переходы через реку Асука",
      coordinates: [135.8219891, 34.4554089],
      images: [
        {
          src: "/images/nara/asuka-cycling/06-asuka-stepping-stones.jpg",
          alt: "Цепочка камней-переходов через реку Асука в Инабучи",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka_no_iwahashi.JPG"},
          author: "アラツク",
          license: {"name": "CC BY-SA 4.0", "link": "https://creativecommons.org/licenses/by-sa/4.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/06.mp3",
      text: "<p>Через реку ведёт цепочка камней: такой переход позволяет попасть на другой берег без обычного моста. По данным муниципалитета, раньше в верховьях Асуки было пять или шесть подобных переправ. Многие смыло водой, а эта сохранилась особенно хорошо. В 1977 году её признали местным историческим памятником.</p><p>Образ каменного перехода встречается в древней поэтической антологии «Манъёсю». В стихотворении под номером 2701 обещание снова перейти Асуку соединяется с признанием в близости любимому человеку. Муниципалитет специально оговаривает: неизвестно, имел ли автор в виду именно это место. Тем интереснее увидеть сам способ переправы, который мог стать образом человеческих отношений. Велосипед оставляем на берегу: эту остановку лучше осмотреть пешком. Если вода высокая или камни скользкие, достаточно посмотреть на переход со стороны.</p>",
      sources: [
        {
          name: "Муниципалитет Асуки: камни-переходы и стихотворение «Манъёсю» (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_shitei_28.html",
        },
        {
          name: "Муниципалитет Асуки: культурный ландшафт Оку-Асука (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_shitei_53.html",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=2962248104192462548",
        },
      ],
    },
    {
      orderNumber: "7",
      title: "Курган Исибутай: каменная сцена",
      coordinates: [135.8261485, 34.4668518],
      images: [
        {
          src: "/images/nara/asuka-cycling/07-ishibutai-exterior.jpg",
          alt: "Исибутай снаружи: потолочные камни открытой погребальной камеры",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka_Ishibutai_Kofun_front.jpg"},
          author: "Chris 73",
          license: {"name": "CC BY-SA 3.0", "link": "https://creativecommons.org/licenses/by-sa/3.0"},
        },
        {
          src: "/images/nara/asuka-cycling/07-ishibutai-interior.jpg",
          alt: "Внутри погребальной камеры Исибутай: вид через каменный проход",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka_Ishibutai_Kofun_inside.jpg"},
          author: "Chris 73",
          license: {"name": "CC BY-SA 3.0", "link": "https://creativecommons.org/licenses/by-sa/3.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/07.mp3",
      text: "<p>Снаружи Исибутай напоминает сооружение из огромных валунов. Но это открывшаяся погребальная камера: земляная насыпь, которая первоначально скрывала её, утрачена. Плоская верхняя поверхность напоминает сцену — отсюда название «Исибутай», то есть «каменная сцена».</p><p>Камеру сложили из более чем тридцати камней общим весом около 2300 тонн. Один из потолочных блоков весит примерно 77 тонн. Эти числа помогают оценить, какой сложной задачей были перевозка и укладка камня в начале VII века. Раскопки 1930-х годов выявили следы квадратного кургана и окружающих рвов. Погребённого точно не установили; распространённая версия связывает гробницу с влиятельным Сога-но-Умако. Поэтому правильнее говорить о предполагаемой принадлежности. У входа оставляем велосипеды на обозначенной парковке и осматриваем сооружение пешком: здесь особенно хорошо виден масштаб древнего строительства.</p>",
      sources: [
        {
          name: "Национальный исторический парк Асуки: устройство и исследования Исибутай (яп.)",
          link: "https://www.asuka-park.jp/area/ishibutai/tumulus/",
        },
        {
          name: "Национальный исторический парк Асуки: велопарковки района Исибутай (яп.)",
          link: "https://www.asuka-park.jp/area/ishibutai/",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=17607119574020372323",
        },
      ],
    },
    {
      orderNumber: "8",
      title: "Татибана-дэра: Сётоку и двуликий камень",
      coordinates: [135.8173266, 34.4701126],
      images: [
        {
          src: "/images/nara/asuka-cycling/08-tachibanadera.jpg",
          alt: "Храм Татибана-дэра среди рисовых полей и осенних ликорисов",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Tachibanadera_autumn.jpg"},
          author: "Kumamushi",
          license: {"name": "CC BY-SA 3.0", "link": "https://creativecommons.org/licenses/by-sa/3.0"},
        },
        {
          src: "/images/nara/asuka-cycling/08-nimenseki-face.jpg",
          alt: "Нимэнсэки: одно из двух лиц на камне во дворе Татибана-дэра",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:%E6%A9%98%E5%AF%BA_%E4%BA%8C%E9%9D%A2%E7%9F%B3_-_panoramio_-_z_tanuki.jpg"},
          author: "z tanuki",
          license: {"name": "CC BY 3.0", "link": "https://creativecommons.org/licenses/by/3.0"},
        },
        {
          src: "/images/nara/asuka-cycling/08-nimenseki-other-face.jpg",
          alt: "Нимэнсэки с обратной стороны: второе лицо",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:%E6%A9%98%E5%AF%BA_%E4%BA%8C%E9%9D%A2%E7%9F%B3_-_panoramio.jpg"},
          author: "z tanuki",
          license: {"name": "CC BY 3.0", "link": "https://creativecommons.org/licenses/by/3.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/08.mp3",
      text: "<p>Татибана-дэра связан с принцем Сётоку, одним из известных покровителей раннего японского буддизма. По преданию, храм стоит на месте его рождения. Официальный путеводитель Нары относит основание храма к 606 году, но большая часть нынешних построек появилась значительно позднее, в эпоху Эдо.</p><p>Во дворе стоит необычный камень Нимэнсэки высотой около метра. На нём вырезаны два лица, которые обычно объясняют как две стороны человека — добро и зло. Это традиционное толкование, а сам камень старше окружающих зданий. Попробуйте рассмотреть его с разных сторон. После огромных блоков Исибутай перед нами совсем другой разговор с камнем: здесь важен небольшой человеческий образ, а не масса сооружения.</p>",
      sources: [
        {
          name: "Visit Nara: Татибана-дэра, Сётоку и камень Нимэнсэки (англ.)",
          link: "https://www.visitnara.jp/venues/A00856/",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=4518797699409969573",
        },
      ],
    },
    {
      orderNumber: "9",
      title: "Асука-дэра: у истоков японского буддизма",
      coordinates: [135.8203547, 34.4786185],
      images: [
        {
          src: "/images/nara/asuka-cycling/09-asukadera-hall.jpg",
          alt: "Главный зал храма Асука-дэра",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka-dera,_hondou.jpg"},
          author: "Saigen Jiro",
          license: {"name": "CC0", "link": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"},
        },
        {
          src: "/images/nara/asuka-cycling/09-asuka-daibutsu.jpg",
          alt: "Бронзовый Асука Дайбуцу — главная святыня Асука-дэра",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Asuka_dera_daibutsu.jpg"},
          author: "Chris 73",
          license: {"name": "CC BY-SA 3.0", "link": "https://creativecommons.org/licenses/by-sa/3.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/09.mp3",
      text: "<p>Асука-дэра относится к самым ранним большим буддийским монастырям Японии. Строительство начали в 588 году по инициативе Сога-но-Умако. Когда-то это был огромный комплекс, а нынешний небольшой храм позволяет увидеть лишь часть его долгой истории. В строительстве участвовали мастера из корейского государства Пэкче — ранний японский буддизм развивался в постоянном обмене с материком.</p><p>Главная святыня — бронзовый Асука Дайбуцу, сидящий Будда высотой около двух метров семидесяти пяти сантиметров. Его завершение муниципальные исследователи относят к 609 году. За столетия статуя пережила бедствия и многократные ремонты. Сохранившиеся древние фрагменты включают участки лба и глаз, поэтому особенно внимательно стоит посмотреть на лицо. Оно помогает представить раннюю манеру буддийской скульптуры. Перед нами памятник с очень старой основой и заметными следами восстановления — история храма продолжается и в самом материале статуи.</p>",
      sources: [
        {
          name: "Муниципалитет Асуки: начало строительства Асука-дэра в 588 году (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_joho_sonota_5.html",
        },
        {
          name: "Муниципалитет Асуки: археологический комплекс Асука-дэра (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_shitei_7.html",
        },
        {
          name: "Visit Nara: Асука-дэра и мастера из Пэкче (англ.)",
          link: "https://www.visitnara.jp/venues/A00522/",
        },
        {
          name: "Муниципалитет Асуки: бронзовый Будда, датировка и сохранившиеся части (яп.)",
          link: "https://www.asukamura.jp/gyosei_bunkazai_shitei_40.html",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=1106423073849833184",
        },
      ],
    },
    {
      orderNumber: "10",
      title: "Прокат Касихара: финиш у станции",
      coordinates: [135.795265, 34.483776],
      images: [
        {
          src: "/images/nara/asuka-cycling/10-kashiharajingumae-east.jpg",
          alt: "Восточный выход станции Касихара-дзингумаэ рядом с конечным пунктом проката",
          fit: "contain",
          source: {"name": "Wikimedia Commons", "link": "https://commons.wikimedia.org/wiki/File:Kashiharajingu-mae_station_east_exit.jpg"},
          author: "Niiryoku2910",
          license: {"name": "CC BY-SA 4.0", "link": "https://creativecommons.org/licenses/by-sa/4.0"},
        },
      ],
      audio: "/media/nara/asuka-cycling/10.mp3",
      text: "<p>Здесь завершается наш маршрут: это пункт Asuka Rental Cycle у восточного выхода станции Касихара-дзингумаэ. Если при получении велосипеда вы согласовали возврат в другом отделении, сдайте его сотруднику здесь. Билет проката нужно сохранять до возврата.</p><p>За сегодняшнюю поездку мы связали памятники раннего буддизма, древние погребения и сельский пейзаж Асуки. До отправления поезда можно сделать паузу; дальше ориентируемся на указатели станции.</p>",
      sources: [
        {
          name: "Asuka Rental Cycle: прокат и возврат в другом пункте (англ.)",
          link: "https://www.k-asuka.com/english/index.html",
        },
        {
          name: "Национальный исторический парк Асуки: адреса пунктов проката (яп.)",
          link: "https://www.asuka-park.jp/infomation/rent_cycle/",
        },
        {
          name: "Google Maps: точка из маршрута пользователя",
          link: "https://www.google.com/maps?cid=16867737798375953819",
        },
      ],
    },
  ],
};
