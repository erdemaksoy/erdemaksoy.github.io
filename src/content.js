// Sitedeki bütün metinler bu dosyada. Bir şeyi değiştirmek için
// tr ve en bloklarındaki karşılığını düzenlemen yeterli.
// code: üzerine gelince arkada akan kodun konusu (src/scene/rain.js içindeki adlar).

export const site = {
  // Sitenin adresi. Canonical, hreflang ve paylaşım görseli etiketleri bunu kullanır.
  // Kendi alan adını alırsan burayı değiştir.
  url: 'https://erdemaksoy.github.io',
  email: 'erdem.aksoy2@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/erdemaksoyy/',
  github: 'https://github.com/erdemaksoy',
  // CV'yi public/ klasörüne koyup adını buraya yaz (ör. 'cv-erdem-aksoy.pdf').
  // Boşken CV linkleri görünmez.
  cv: '',
};

const tools = {
  languages: '.NET Core, C#, Laravel, PHP, Node.js, Python',
  client: 'React.js, React Native, Flutter',
  data: 'PostgreSQL, MSSQL, MySQL, MongoDB',
  ops: 'Docker, Linux, Git, SonarQube, Sentry, Jira',
};

export const content = {
  tr: {
    title: 'Erdem Aksoy, Yazılım Mühendisi',
    description:
      'Erdem Aksoy, İzmir merkezli yazılım mühendisi. Kurumsal sistemler, dağıtık mimariler, LLM ve makine öğrenmesi üzerine çalışıyor.',
    skip: 'İçeriğe geç',
    nav: {
      home: 'Başlangıç',
      focus: 'Ne yapıyorum',
      experience: 'Deneyim',
      work: 'Projeler',
      skills: 'Yetkinlikler',
      about: 'Hakkımda',
      contact: 'İletişim',
    },
    railLabel: 'Sayfa bölümleri',
    langLabel: 'Dil',
    hero: {
      role: 'Yazılım mühendisi, İzmir',
      lead: 'Kurumsal sistemler, dağıtık mimariler ve yapay zekâ destekli uygulamalar geliştiriyorum. 40’tan fazla ticari projede çalıştım, 20’den fazlasını mimariden canlı ortama kadar yönettim.',
      primary: 'Ne yaptığımı gör',
      cv: 'CV’yi indir (İngilizce)',
    },
    focus: {
      title: 'Ne yapıyorum',
      main: [
        {
          name: 'Kurumsal sistemler', code: 'erp',
          text: 'Şirketlerin günlük işini yürüten yazılımlar geliştiriyorum. ERP gibi ileri bilgi sistemlerinde müşteri, ürün, sipariş ve kullanıcı verisini tek yerde toplayan, kimin neyi görüp değiştirebileceği belli olan yapılar kuruyorum.',
        },
        {
          name: 'Dağıtık sistemler', code: 'dist',
          text: 'Birden fazla servisin birlikte çalıştığı kurumsal projeler geliştiriyorum. Servisleri net sınırlarla ayırıyorum. Biri hata verdiğinde diğerleri çalışmaya devam etsin, sorun da hemen görünsün istiyorum.',
        },
        {
          name: 'LLM ve makine öğrenmesi', code: 'llm',
          text: 'Dil modellerini ve makine öğrenmesini gerçek yazılımların içine taşımak üzerine çalışıyorum. Metin ve görüntü gibi farklı veri türlerini birlikte işleyen çok modlu modellerle ilgileniyorum.',
        },
      ],
      more: [
        {
          name: 'Backend ve API', code: 'api',
          text: 'İş kurallarını, veritabanını ve API’yi birlikte tasarlıyorum. Kimlik, yetki ve veri kontrolü her istekte aynı standartla çalışıyor.',
        },
        {
          name: 'Web ve mobil', code: 'web',
          text: 'Bir ürünün web arayüzünü ve mobil uygulamasını geliştirip ikisini de aynı sisteme gerçek zamanlı bağlıyorum.',
        },
        {
          name: 'Kalite ve yayın', code: 'ops',
          text: 'Kodu otomatik analizden geçiriyor, konteynerlerle yayına alıyor, canlıdaki hataları gerçek zamanlı izliyorum.',
        },
      ],
    },
    experience: {
      title: 'Deneyim',
      jobs: [
        {
          role: 'Full Stack Developer', code: 'erp',
          company: 'EA Bilişim ve Telekomünikasyon, İzmir',
          dates: 'Eylül 2024 – Temmuz 2025',
          text: '40’tan fazla ticari projeye katkı verdim, 20’den fazlasını mimari tasarımdan canlıya kadar yönettim. Kurumsal uygulamaların backend’ini ve API’lerini geliştirdim. Doğrulama ve yetki kontrolünü ortak bir katmanda toplayarak API güvenliğini tek standarda bağladım. Kod analizini ve canlı hata takibini geliştirme sürecinin parçası yaptım.',
        },
        {
          role: 'Yazılım stajyeri', code: 'sql',
          company: 'Fark Bilgi İşlem, Ankara',
          dates: 'Ocak 2024 – Temmuz 2024',
          text: 'Müşteri bilgisine gerçek zamanlı ulaşan bir sorgulama sistemini mobil uygulamasından veritabanına kadar geliştirdim. Kodu, iş kuralları arayüzden ve altyapıdan bağımsız kalacak şekilde katmanlara ayırdım.',
        },
        {
          role: 'BT asistanı, yarı zamanlı', code: 'mail',
          company: 'OSTİM Teknik Üniversitesi, Ankara',
          dates: 'Ocak 2024 – Mart 2024',
          text: 'Üniversitenin kurum içi e-posta altyapısını tasarlayıp kurdum. ERP sunucularını, sanal makineleri ve ağ servislerini yönettim.',
        },
      ],
    },
    work: {
      title: 'Projeler',
      items: [
        {
          name: 'Müşteri sorgulama sistemi', code: 'sql',
          text: 'Telefondan yapılan sorguyu gerçek zamanlı olarak şirket veritabanına bağlayan mobil uygulama ve API. Her kullanıcı yalnızca yetkili olduğu veriye ulaşıyor.',
        },
        {
          name: 'Kurum içi e-posta altyapısı', code: 'mail',
          text: 'Üniversitenin kendi sunucularında çalışan e-posta sistemi. Spam’i filtreliyor, gönderenin gerçekten o kişi olduğunu doğruluyor.',
        },
        {
          name: 'E-ticaret altyapısı', code: 'shop',
          text: 'Ürün, sipariş ve kullanıcı yönetimini tek sistemde toplayan API.',
        },
        {
          name: 'Bildirim altyapısı', code: 'push',
          text: 'Sunucudaki bir olayı mobil kullanıcılara anında ulaştıran, mevcut uygulamalara eklenebilen modül.',
        },
      ],
    },
    skills: {
      title: 'Yetkinlikler ve araçlar',
      list: [
        'Backend geliştirme', 'Full stack geliştirme', 'Dağıtık sistemler', 'İleri bilgi sistemleri (ERP)', 'LLM uygulamaları',
        'Çok modlu makine öğrenmesi', 'REST API tasarımı', 'Middleware geliştirme', 'Veritabanı tasarımı ve yönetimi',
        'Mobil uygulama geliştirme', 'Statik kod analizi ve kalite', 'Konteynerleştirme ve yayına alma', 'Agile / Scrum',
      ],
      tools: [
        ['Backend', tools.languages, 'api'],
        ['Web ve mobil', tools.client, 'web'],
        ['Veritabanı', tools.data, 'sql'],
        ['Altyapı ve kalite', tools.ops, 'ops'],
      ],
    },
    about: {
      title: 'Hakkımda',
      photoAlt: 'Erdem Aksoy’un portre fotoğrafı',
      text: [
        'Bir projeyi ihtiyacı anlamaktan mimariye, koddan canlı ortama kadar sahiplenmeyi seviyorum. Agile ekiplerde çalışmaya alışkınım.',
        'Yazılım mühendisliğinden 2024’te mezun oldum. Şimdi bilgisayar mühendisliği yüksek lisansına 4.00 ortalamayla devam ediyorum.',
      ],
      eduTitle: 'Eğitim',
      gpaLabel: 'ortalama',
      edu: [
        { degree: 'Bilgisayar Mühendisliği, yüksek lisans', school: 'Dokuz Eylül Üniversitesi, İzmir', dates: '2026 – devam ediyor', gpa: '4.00' },
        { degree: 'Yazılım Mühendisliği, lisans', school: 'OSTİM Teknik Üniversitesi, Ankara', dates: '2020 – 2024', gpa: '3.35' },
      ],
      langTitle: 'Diller',
      langs: 'Türkçe (ana dil), İngilizce (C1), Almanca (A2)',
    },
    contact: {
      title: 'Birlikte çalışalım',
      text: 'Ekibine bir yazılım mühendisi arıyorsan ya da konuşmak istediğin bir proje varsa bana yaz.',
      copy: 'Adresi kopyala',
      copied: 'Kopyalandı',
      cv: 'CV (İngilizce, PDF)',
    },
    robot: {
      label: 'Robot: tıkla, tut ve fırlat',
      whip: 'Kırbaç',
      whipOn: 'Kırbacı bırak',
      click: ['Bip!', '200 OK', 'Derleniyor…', 'Beni fırlatabilirsin'],
      held: ['İndir beni!', 'Yükseklik korkum var', 'Bu dokümanda yoktu'],
      land: ['500 Internal Error', 'Yeniden başlatılıyor…', 'Bir vida eksik'],
      hit: ['Tamam, çalışıyorum!', 'Build hızlandı!', 'Sendikamı arıyorum', 'Deploy ediyorum!'],
      end: 'Hadi yaz ona',
    },
  },

  en: {
    title: 'Erdem Aksoy, Software Engineer',
    description:
      'Erdem Aksoy is a software engineer in İzmir working on enterprise systems, distributed architectures, LLMs and machine learning.',
    skip: 'Skip to content',
    nav: {
      home: 'Start',
      focus: 'What I do',
      experience: 'Experience',
      work: 'Projects',
      skills: 'Skills',
      about: 'About',
      contact: 'Contact',
    },
    railLabel: 'Page sections',
    langLabel: 'Language',
    hero: {
      role: 'Software engineer, İzmir',
      lead: 'I build enterprise systems, distributed architectures and AI-backed applications. I have contributed to 40+ commercial projects and led 20+ of them from architecture to production.',
      primary: 'See what I do',
      cv: 'Download CV',
    },
    focus: {
      title: 'What I do',
      main: [
        {
          name: 'Enterprise systems', code: 'erp',
          text: 'I build the software companies run their day on. In advanced information systems such as ERP, I bring customer, product, order and user data into one place, with clear rules on who can see and change what.',
        },
        {
          name: 'Distributed systems', code: 'dist',
          text: 'I develop enterprise projects where several services work together. I separate them with clear boundaries, so that when one fails the others keep running and the problem shows up right away.',
        },
        {
          name: 'LLMs and machine learning', code: 'llm',
          text: 'I work on bringing language models and machine learning into real software. I am also interested in multimodal models that process different kinds of data, such as text and images, together.',
        },
      ],
      more: [
        {
          name: 'Backend and APIs', code: 'api',
          text: 'I design business rules, database and API together. Identity, permission and data checks follow the same standard on every request.',
        },
        {
          name: 'Web and mobile', code: 'web',
          text: 'I build a product’s web interface and mobile app, and connect both to the same system in real time.',
        },
        {
          name: 'Quality and delivery', code: 'ops',
          text: 'I put code through automated analysis, ship it in containers and track production errors in real time.',
        },
      ],
    },
    experience: {
      title: 'Experience',
      jobs: [
        {
          role: 'Full Stack Developer', code: 'erp',
          company: 'EA Bilişim ve Telekomünikasyon, İzmir',
          dates: 'September 2024 – July 2025',
          text: 'I contributed to 40+ commercial projects and led 20+ of them from architectural design to production. I built the backends and APIs of enterprise applications. I moved validation and access control into a shared layer, which gave every API the same security standard. I made code analysis and live error tracking part of how we develop.',
        },
        {
          role: 'Software intern', code: 'sql',
          company: 'Fark Bilgi İşlem, Ankara',
          dates: 'January 2024 – July 2024',
          text: 'I built a customer query system with real-time access to customer data, from the mobile app down to the database. I layered the code so that business rules stay independent of the interface and the infrastructure.',
        },
        {
          role: 'IT assistant, part-time', code: 'mail',
          company: 'OSTİM Technical University, Ankara',
          dates: 'January 2024 – March 2024',
          text: 'I designed and set up the university’s on-premise mail infrastructure. I managed ERP servers, virtual machines and network services.',
        },
      ],
    },
    work: {
      title: 'Projects',
      items: [
        {
          name: 'Customer query system', code: 'sql',
          text: 'A mobile app and API that connect a query made on a phone to the company database in real time. Each user reaches only the data they are allowed to see.',
        },
        {
          name: 'On-premise mail infrastructure', code: 'mail',
          text: 'A mail system running on the university’s own servers. It filters spam and verifies that senders are who they say they are.',
        },
        {
          name: 'E-commerce backend', code: 'shop',
          text: 'An API that brings product, order and user management into one system.',
        },
        {
          name: 'Notification pipeline', code: 'push',
          text: 'A module that can be added to existing apps and delivers server events to mobile users instantly.',
        },
      ],
    },
    skills: {
      title: 'Skills and tools',
      list: [
        'Backend development', 'Full-stack development', 'Distributed systems', 'Advanced information systems (ERP)', 'LLM applications',
        'Multimodal machine learning', 'REST API design', 'Middleware development', 'Database design and management',
        'Mobile application development', 'Static code analysis and QA', 'Containerization and deployment', 'Agile / Scrum',
      ],
      tools: [
        ['Backend', tools.languages, 'api'],
        ['Web and mobile', tools.client, 'web'],
        ['Databases', tools.data, 'sql'],
        ['Infrastructure and quality', tools.ops, 'ops'],
      ],
    },
    about: {
      title: 'About me',
      photoAlt: 'Portrait of Erdem Aksoy',
      text: [
        'I like owning a project from understanding the need to the architecture, and from the code to production. I am used to working in Agile teams.',
        'I graduated in software engineering in 2024. I am now doing a master’s in computer engineering with a 4.00 GPA.',
      ],
      eduTitle: 'Education',
      gpaLabel: 'GPA',
      edu: [
        { degree: 'MSc in Computer Engineering', school: 'Dokuz Eylül University, İzmir', dates: '2026 – present', gpa: '4.00' },
        { degree: 'BSc in Software Engineering', school: 'OSTİM Technical University, Ankara', dates: '2020 – 2024', gpa: '3.35' },
      ],
      langTitle: 'Languages',
      langs: 'Turkish (native), English (C1), German (A2)',
    },
    contact: {
      title: 'Let’s work together',
      text: 'If you are looking for a software engineer, or have a project you want to talk about, write to me.',
      copy: 'Copy address',
      copied: 'Copied',
      cv: 'CV (PDF)',
    },
    robot: {
      label: 'Robot: click, grab and throw',
      whip: 'Whip',
      whipOn: 'Put whip down',
      click: ['Beep!', '200 OK', 'Compiling…', 'You can throw me'],
      held: ['Put me down!', 'I’m afraid of heights', 'This wasn’t in the docs'],
      land: ['500 Internal Error', 'Rebooting…', 'I lost a screw'],
      hit: ['OK, I’m working!', 'Build got faster!', 'Calling my union', 'Deploying!'],
      end: 'Go on, write to him',
    },
  },
};
