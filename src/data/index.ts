export const LINKS = [
    {
        link: '/',
        label: 'Услуги',
        name: 'services',
        collection: 'posts',
        links: [
            {
                link: '',
                label: 'Аппаратная коррекция фигуры',
                name: 'service_1',
                links: [
                    {
                        link: '/posts/spheraway',
                        label: 'SpheraWay для лица и тела',
                        name: 'sub_service_1',
                    },
                    {
                        link: '/posts/sculptway',
                        label: 'SculptWay - сжигание жира и коррекция фигуры',
                        name: 'sub_service_2',
                    },
                ]
            },
            {
                link: '',
                label: 'Лазерная косметология',
                name: 'service_5',
                links: [
                    {
                        link: '/posts/lazernoe-omolozhenie-litsa',
                        label: 'Лазерное омоложение лица',
                        name: 'sub_service_1',
                    },
                    {
                        link: '/posts/udalenie-pigmentnyh-pyaten-lazerom',
                        label: 'Удаление пигментных пятен лазером',
                        name: 'sub_service_2',
                    },
                    {
                        link: '/posts/candela',
                        label: 'IPL-фототерапия на аппарате Candela',
                        name: 'sub_service_3',
                    },
                    {
                        link: '/posts/candela-frax',
                        label: 'Фракционный лазер Candela Frax 1550 в Clinica My Way',
                        name: 'sub_service_4',
                    }
                ]
            },
            {
                link: '/posts/fotoepilyatsiya',
                label: 'Лазерная эпиляция',
                name: 'service_6',
            },
            {
                link: '',
                label: 'Аппаратная косметология',
                name: 'service_7',
                links: [
                    {
                        link: '/posts/fotoomolozhenie-ipl',
                        label: 'Фотоомоложение IPL',
                        name: 'sub_service_1',
                    },
                    {
                        link: '/posts/spheraway',
                        label: 'SpheraWay для лица и тела',
                        name: 'sub_service_2',
                    },
                    {
                        link: '/posts/sculptway',
                        label: 'SculptWay - сжигание жира и коррекция фигуры',
                        name: 'sub_service_3',
                    },
                    {
                        link: '/posts/rf-lifting',
                        label: 'RF-лифтинг',
                        name: 'sub_service_4',
                    },
                    {
                        link: '/posts/beatyway',
                        label: 'Комплекс BeatyWay',
                        name: 'sub_service_5',
                    },
                ]
            },
            {
                link: '',
                label: 'Инъекционная косметология',
                name: 'service_8',
                links: [
                    {
                        link: '/posts/mezoterapiya-litsa',
                        label: 'Mезотерапия лица',
                        name: 'sub_service_1',
                    },
                    {
                        link: '/posts/mezoterapiya-tela',
                        label: 'Mезотерапия тела',
                        name: 'sub_service_2',
                    },
                    {
                        link: '/posts/mezoterapiya-volos',
                        label: 'Mезотерапия волос',
                        name: 'sub_service_3',
                    },
                    {
                        link: '/posts/biorevitalizatsiya',
                        label: 'Биоревитализация',
                        name: 'sub_service_4',
                    },
                ]
            },
            {
                link: '',
                label: 'Уходовая косметология',
                name: 'service_9',
                links: [
                    {
                        link: '/posts/chistka-lica',
                        label: 'Чистка лица',
                        name: 'sub_service_1',
                    },
                    {
                        link: '/posts/himicheskij-piling',
                        label: 'Xимические пилинги',
                        name: 'sub_service_2',
                    },
                    {
                        link: '/posts/karboksiterapiya',
                        label: 'Карбокситерапия',
                        name: 'sub_service_3',
                    },
                    {
                        link: '/posts/mikrotokovaya-terapiya',
                        label: 'Микротоковая терапия',
                        name: 'sub_service_4',
                    },
                    {
                        link: '/posts/limfodrenazhnyj-massazh-lica',
                        label: 'Лимфодренажный массаж лица',
                        name: 'sub_service_5',
                    },
                ]
            },
        ]
    },
    {
        link: '/posts/consult',
        label: 'Консультация',
        name: 'consult',
    },
    {
        link: '/',
        label: 'О нас',
        name: 'aboutUs',
        links: [
            {
                link: '/posts/about',
                label: 'Кто мы',
                name: "whoAreWe"
            },
            {
                link: '/#testimonials',
                label: 'Отзывы',
                name: "reviews"
            },
        ]
    },
    {
        link: '/#info',
        label: 'Контакты',
        name: 'contacts',
    },
];

export const PRODUCTS = [
    {
        image: 'product-1.JPG',
        title: 'Пигментные пятна',
        link: '/posts/fotoudalenie-pigmentatsii'
    },
    {
        image: 'product-5.JPG',
        title: 'Круги под глазами',
        link: '/posts/ubrat-temnye-krugi-pod-glazami'
    },
    {
        image: 'product-3.JPG',
        title: 'Мимические морщины',
        link: '/posts/konturnaya-plastika'
    },
    {
        image: 'product-4.JPG',
        title: 'Убрать дряблость кожи',
        link: '/posts/ubrat-dryablost-kozhi'
    },
    {
        image: 'product-2.JPG',
        title: 'Акне',
        link: '/posts/ubrat-rubtsy-postakne'
    },
    {
        image: 'product-6.JPG',
        title: 'Гипергидроз',
        link: '/posts/izbavitsya-ot-povyshennoj-potlivosti'
    },
];

export const FEATURED_PRODUCTS = [
    {
        image: 'featured-product-1.jpeg',
        title: 'Фотолечение и Фотоомоложение (DPL)',
        description: 'Использование современного устройства для фотоомоложения IPL позволяет провести полноценное омоложение кожи, устранить дефекты и признаки старения. Эта процедура абсолютно безопасна и не сопровождается нежелательными побочными эффектами',
        link: '/posts/fotoomolozhenie-ipl',
        slug: 'fotoomolozhenie-ipl',
    },
    {
        image: 'featured-product-2.jpeg',
        title: 'Компрессионно-вибрационный массаж',
        description: 'Одним из наиболее инновационных методов возвращения молодости и борьбы с возрастными изменениями',
        link: '/posts/kompressionno-vibracionnyj-massazh',
        slug: 'kompressionno-vibracionnyj-massazh'
    },
    {
        image: 'featured-product-3.JPG',
        title: 'Комплекс BeautyWay',
        description: 'Этот метод представляет собой комплекс омолаживающих процедур и дерматологического ухода для кожи, достигающего гарантированных результатов, аналогичных комплексному медицинскому лечению. Он основан на усовершенствованном подходе к стимуляции регенерации и восстановления кожи, используя инновационный аппарат Beauty Way, который сочетает в себе характеристики медицинского прибора и дерматологического устройства.',
        link: '/posts/beatyway',
        slug: 'beatyway',
    },
    {
        image: 'featured-product-4.JPG',
        title: 'Биоревитализация',
        description: 'Биоревитализация представляет собой метод омоложения кожи, при котором применяются инъекции препаратов, основанных на гиалуроновой кислоте, под кожу или в верхние слои кожи. Эти препараты стимулируют и активизируют синтез эластиновых и коллагеновых волокон, в результате чего клетки кожи восстанавливаются с внутренней стороны. Процедура также способствует восстановлению уровня влажности кожи, уменьшению мелких морщин и выравниванию текстуры кожи. Кроме гиалуроновой кислоты, препараты для биоревитализации содержат витамины, микроэлементы и растительные экстракты, которые работают в совокупности, усиливая положительное воздействие основного компонента.',
        link: '/posts/biorevitalizatsiya',
        slug: 'biorevitalizatsiya',
    },
];

export const FEEDS = [
    {
        image: 'feeds-1.png',
        title: 'Новый аппарат Ultraformer MPT в Dr.Dudikova Clinic',
        description: 'Рады презентовать вам новый аппарат в Dr.Dudikova Clinic! Безоперационная подтяжка лица и тела c с помощью нового аппарата Ultraformer MPT®',
        date: '15.05.2023'
    },
    {
        image: 'feeds-2.png',
        title: 'Красота – это свобода!',
        description: 'Екатерина Дудикова поделилась своими размышлениями о красоте и уходе.Красота – это свобода!',
        date: '02.12.2021'
    },
    {
        image: 'feeds-3.png',
        title: 'В нашей клинике прошел летний beauty-бранч',
        description: 'В нашей клинике COSMETIC SURGERY CLINIC прошел летний beauty-бранч, приуроченный ко Всемирному флешмобу женственности. Omnis voluptatem consequatur adipisci impedit sit velit voluptas illum quos. Consequatur voluptas quo veritatis et eligendi suscipit quae. Qui assumenda qui exercitationem laboriosam voluptatem vitae. Natus voluptas ex dignissimos. Soluta necessitatibus vel nostrum.',
        date: '15.05.2023'
    },
];

export const TESTIMONIALS = [
    {
        image: 'hero.png',
        title: 'Наталья Варченко',
        subtitle: 'Певица, Miss Europe Continental 2017',
        description: 'Здравствуйте! Хотелось бы выразить благодарность Артуру.Замечательный специалист, очень доброжелательный и вежливый человек. Благодаря таким специалистам, хочется снова и снова приходить в ваш кабинет. С уважением Олеся и Максим )'
    },
    {
        image: 'product-3.JPG',
        title: 'Lenny Skiles',
        subtitle: 'Regional',
        description: 'Посещаю данный  центр уже несколько месяцев. Прошла курс лазерного омоложения , теперь хожу на поддерживающие процедуры раз в пол — года. Ходила всегда к Ангелине.Она очень внимательная, всегда спрашивает о самочувствии, объясняет всё доходчиво и понятно, приятная в общении. Персонал всегда приветливый, в кабинетах очень чисто.'
    },
    {
        image: 'testimonials-3.png',
        title: 'Giovanna Mante',
        subtitle: 'Principal Web Supervisor',
        description: 'Вчера посетила салон и осталась очень довольна, буду делиться эмоциями: во-первых приятной атмосферой интерьером и доброжелательностью  сразу встречают на пороге этого замечательного места, во-вторых профессионализмом и внимательность специалиста) Делаю не первый раз, но в этом салоне впервые биоревитализация, процедура проходит безболезненно, что значит врач профессионал, который и подготовит и где надо душевно подойдет. Огромное спасибо за красоту'
    },
    {
        image: 'hero.png',
        title: 'Lonnie Cummerata',
        subtitle: 'Legacy Integration Liaison',
        description: 'Хочу выразить благодарность специалисту по телу Артуру. Я склонна к отекам и из-за малоподвижного образа жизни мое тело стало не таким идеальным, как раньше. Подруга порекомендовала отличного специалиста. Артур подобрал мне целый комплекс. Мы делали процедуры два раза в неделю, раз восемь. Результат не заставил себя долго ждать, мое тело с благодарностью отреагировало на воздействие! Я могу не стесняться надевать мои любимые шорты! И снова чувствую себя уверенно! Спасибо!'
    },
    {
        image: 'hero.png',
        title: 'Lonnie Cummerata',
        subtitle: 'Legacy Integration Liaison',
        description: 'Спасибо Ангелине  за моё красивое личико))) Ее руки творят чудеса, доверяю ей полностью. Ходим с дочерью уже как год и всегда остаемся очень довольны.'
    },
    {
        image: 'hero.png',
        title: 'Lonnie Cummerata',
        subtitle: 'Legacy Integration Liaison',
        description: 'Лицом любуюсь после процедуры, а оно все лучше и лучше со дня процедуры!!!Поэтому и пишу! Сегодня ещё лучше!!! Артур Александрович - это какое-то волшебство!!Сказать спасибо моему доктору Красоты-это ничего не сказать! Спасибо всему персоналу, профессионализм и тактичность каких я до этого не знала'
    },
];

export const TEAM = [
    {
        image: 'team-1.png',
        title: 'team-1'
    },
    {
        image: 'team-2.png',
        title: 'team-2'
    },
    {
        image: 'team-6.jpeg',
        title: 'team-3'
    },
    {
        image: 'team-4.png',
        title: 'team-4'
    },
    {
        image: 'team-5.jpeg',
        title: 'team-5'
    },
    {
        image: 'team-3.png',
        title: 'team-6'
    },
];

export const CONTACTS = {
    tel: ['+34 643 942 528'],
    adress: 'Valencia',
    time: '10:00 - 20:00',
    email: 'waymywaybeauty@gmail.com',
    socials: {
        instagram: ['https://www.instagram.com/beauty.my.way'],
        telegram: ['https://t.me/+34643942528'],
        whatsapp: ['https://wa.me/34643942528']
  },
    bookingLink: 'https://cliniccards.com/booking/PW3TcMDMRhz_xURzPUx-kxPGFgl9zgV2?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRleAV1ALZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUS-kXi49quurmrZRcoquZnsZurQwM3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp5gRp2fdIRNJ6YSWhQe4FRctR5ApaGkke7SDT1XKuNtk4V6pF7Y-UxoYRu6p_aem_LZmfPAlTQ2j3YSifx-kTSA'
};
