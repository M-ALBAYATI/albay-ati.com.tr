// Sitedeki tüm metinler ve proje verileri burada.
// Yeni bir proje eklemek için ilgili listeye bir nesne eklemeniz yeterli.

export const links = {
  github: 'https://github.com/M-ALBAYATI',
  linkedin: 'https://www.linkedin.com/in/m%C3%BCbarek-albayati/',
  email: 'mubapc1@gmail.com',
}

export const ui = {
  tr: {
    nav: {
      experience: 'Deneyim',
      work: 'İş projeleri',
      projects: 'Projeler',
      skills: 'Yetkinlikler',
      contact: 'İletişim',
    },
    langLabel: 'English',
    themeLabel: 'Temayı değiştir',
    hero: {
      eyebrow: 'C# / .NET Full Stack Developer · Angular · React · Python',
      hello: 'Merhaba, ben Mübarek.',
      title: 'Arayüzden API’ye, veritabanına kadar uçtan uca yazılım geliştiriyorum.',
      lead: "Acıbadem Sağlık Grubu'nda Full Stack Developer'ım. C# / .NET, Angular, React ve Oracle PL/SQL ile yeni modüller, kullanıcı arayüzleri, RESTful API'ler ve servis entegrasyonları geliştiriyorum. İstanbul'da yaşıyorum.",
      ctaProjects: 'Projelerime bak',
      ctaContact: 'İletişime geç',
      traceTitle: 'Bir tıklamanın yolu',
      trace: [
        ['Ekran', 'Angular · React · TypeScript · JavaScript · jQuery · Angular Material · Kendo UI · Bootstrap · Tailwind CSS · Nebular'],
        ['Web API', 'ASP.NET Core Web API · ASP.NET MVC 5 · REST · Swagger / OpenAPI · JWT / OAuth 2.0 · Postman'],
        ['İş & veri katmanı', 'C# · .NET / .NET Core · .NET 7–8 · Clean Architecture · Microservices · Entity Framework · Dapper · LINQ · Hangfire · Redis · RabbitMQ'],
        ['Veritabanı', 'Oracle DB · PL/SQL · MSSQL · MySQL · SQL tuning'],
        ['Yayın', 'Docker · Docker Compose · Azure DevOps CI/CD · Azure VM · ACR · Nginx · Linux · Kubernetes · Git'],
        ['Otomasyon & yapay zekâ', 'Python · Playwright · Streamlit · Claude API · Claude Code · MCP'],
      ],
    },
    stats: [
      ['2024', "yılından beri Acıbadem'de"],
      ['4', 'kurumsal projede uçtan uca'],
      ['2', 'açık kaynak proje: Atlas · JobRadar'],
      ['3', 'dil: TR · AR · EN'],
    ],
    experience: {
      kicker: 'Deneyim',
      title: 'Nerede çalıştım',
      items: [
        {
          role: 'Full Stack Developer',
          org: 'Acıbadem Sağlık Grubu',
          date: 'Haziran 2025 – Günümüz',
          points: [
            '.NET / .NET Core, ASP.NET MVC, Angular ve React ile yeni modüller, arayüzler, RESTful API ve servis entegrasyonları geliştiriyorum.',
            'Oracle üzerinde Entity Framework, Dapper ve PL/SQL ile veri erişim katmanı, prosedür ve iş akışları yazıyor; SQL tuning yapıyorum.',
            'Swagger/OpenAPI ile API dokümantasyonu, Postman ile doğrulama, code review ve refactoring süreçlerinde yer alıyorum.',
            'Azure DevOps CI/CD, Azure VM, ACR ve Docker Compose ile yayın akışlarına katkı veriyorum.',
          ],
        },
        {
          role: 'Yazılım Geliştirme Stajyeri',
          org: 'Acıbadem Sağlık Grubu',
          date: 'Haziran 2024 – Mayıs 2025',
          points: [
            'ASP.NET MVC / .NET Core, JavaScript ve Angular tabanlı kurumsal uygulamalarda yeni özellik, hata çözümü, test ve bakım çalışmaları yaptım.',
            'Çok katmanlı mimari, Oracle DB ve PL/SQL ile ekip içinde kurumsal yazılım geliştirme deneyimi kazandım.',
          ],
        },
        {
          role: 'İnşaat Mühendisliği, Lisans',
          org: 'Yıldız Teknik Üniversitesi',
          date: '2015 – 2022',
          points: [
            'Mezuniyet sonrası yazılıma geçtim: YTÜ Web Tasarım ve Kodlama (2023), Udemy SQL, C# ve React eğitimleri (2023–2024).',
          ],
        },
      ],
    },
    work: {
      kicker: 'İş projeleri',
      title: 'Acıbadem’de geliştirdiklerim',
      note: 'Şirket projeleri; kaynak kodu gizlidir.',
      items: [
        {
          name: 'e-Nabız Entegrasyonu',
          text: 'Klinik verilerinin Sağlık Bakanlığı servislerine otomatik gönderimi için Hangfire job’ları ve worker servisleri; gönderilen, bekleyen ve hatalı kayıtları izleme ekranları. Redis önbellek ve JWT ile Clean Architecture servisleri.',
          tags: ['.NET Core', 'Clean Architecture', 'Redis', 'JWT', 'Hangfire', 'Angular', 'Oracle'],
        },
        {
          name: 'MM – Material Management & ERP',
          text: 'Depolar arası transfer, ilaç ve malzeme talepleri, sevkiyat ve teslim alma için mikroservis backend’leri. Excel ile sayım yükleme, stok karşılaştırma ve e-posta bildirimiyle günlük sayım modülünü uçtan uca geliştirdim.',
          tags: ['.NET Core', 'Microservices', 'Dapper', 'ASP.NET MVC', 'Kendo UI', 'Oracle'],
        },
        {
          name: 'CM – Clinic Management',
          text: 'Doktor, hemşire ve eczacı ekranlarında ilaç, tedavi, rapor ve ameliyat süreçleri. JavaScript arayüzünden MVC Controller ve Web API üzerinden PL/SQL prosedürlerine uzanan çok katmanlı yapı.',
          tags: ['ASP.NET MVC 5', 'Web API', 'jQuery', 'PL/SQL', 'Bootstrap'],
        },
        {
          name: 'CM-Admin',
          text: 'CM tablolarını arayüzden yönetmek için ekleme, silme ve güncelleme ekranları. Elle veritabanı müdahalesini azaltıp işlemleri daha hızlı, kontrollü ve güvenli hale getirdi.',
          tags: ['.NET 7', 'Angular 15', 'Angular Material', 'Entity Framework', 'Oracle'],
        },
      ],
    },
    featured: {
      ai: 'Yapay zekâ ile geliştirildi · Claude Code',
      kicker: 'Hastane yazılımı · vitrin',
      name: 'Atlas',
      text: 'Büyük bir hastane bilgi sistemi için kod haritası, Jira paneli ve yapay zekâ ile test otomasyonu. Canlı demo sahte veriyle çalışır.',
      points: [
        ['Kod haritası', '4 uygulamada her ekran butondan Web API, DAL, PL/SQL prosedürü ve tabloya kadar izleniyor.'],
        ['Yapay zekâ test ajanı', 'Jira maddesini okuyor, testi planlıyor, özel MCP sunucularıyla tarayıcıyı sürüyor; kanıt, video ve PDF rapor üretiyor.'],
        ['Yapay zekâ dokümantasyonu', 'Madde dokümanları ve etkileşimli ekran rehberleri ajanlarca yazılıp gözden geçiriliyor.'],
        ['Jira paneli', 'Kapsam raporu, ekip iş yükü, pano ve her madde için hazır test kartı.'],
      ],
      tags: ['Python', 'JavaScript', 'Claude Code', 'MCP', 'Playwright', 'Docker', 'nginx', 'Jira / Azure DevOps API'],
      demo: 'Canlı demo',
      source: 'Kaynak kod',
    },
    jobradar: {
      ai: 'Yapay zekâ ile geliştirildi · Claude Code',
      kicker: 'Açık kaynak proje',
      name: 'JobRadar',
      text: "Türkiye'deki bankaların, sigorta şirketlerinin ve yazılımda önde gelen sektörlerin (savunma, fintech, e-ticaret, telekom, oyun) yazılım ilanlarını 49 kaynaktan toplayıp tek panelde yeni / güncellendi / kaldırıldı olarak gösteren araç.",
      points: [
        ['Tarayıcılar', 'Workday, Oracle HCM, Lever, iCIMS, Kariyer.net ve LinkedIn gibi kaynaklar için bağlayıcılar; 100+ şirket, günde iki tur ve kapanan ilan doğrulaması.'],
        ['Akıllı sıralama', 'İlanlar bildiğim teknolojilere göre puanlanıyor; alan, kıdem ve stack sınıflandırması, emin olunmayan ilanlarda Claude ile ikinci görüş.'],
        ['Panel', "Tam metin arama, filtreler, şirket trendleri, ilan ömrü raporları ve kaynak sağlığı ekranları. Piyasa analizi bir teknoloji için ilan sayısını, birlikte istenen teknolojileri, kıdem ve şehir dağılımını gösterir; istenirse Kariyer.net ve LinkedIn'i o an tarar."],
        ['Bildirim ve başvuru', 'Sabah özeti e-posta ve Telegram ile gelir; Claude ilana özel ön yazı ve form cevabı taslağı hazırlar.'],
      ],
      tags: ['Python 3.12', 'httpx', 'SQLite + FTS5', 'SQLAlchemy', 'Alembic', 'Streamlit', 'Playwright', 'Claude API'],
      demo: 'Canlı ilanlar',
      overview: 'Proje tanıtımı',
      source: 'Kaynak kod',
    },
    showcase: {
      kicker: 'Projeler',
      title: 'Öne çıkan projeler',
    },
    portfolio3d: {
      kicker: 'Frontend projesi · 2024',
      name: '3D Portfolio',
      text: 'Three.js ile hazırlanmış 3B sahneler ve animasyonlarla çalışan tek sayfa geliştirici portfolyosu.',
      points: [
        ['3B sahneler', 'React Three Fiber ve drei ile bilgisayar modeli, dönen dünya, yıldız alanı ve teknoloji topları.'],
        ['Animasyon', 'Framer Motion ile bölüm geçişleri, eğilen proje kartları ve dikey deneyim zaman çizelgesi.'],
        ['İletişim formu', 'EmailJS ile sunucusuz e-posta gönderimi.'],
      ],
      tags: ['React', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Tailwind CSS', 'EmailJS'],
      demo: 'Canlı demo',
      source: 'Kaynak kod',
    },
    side: {
      kicker: 'Diğer projeler',
      title: '.NET çalışmaları',
      items: [
        {
          name: 'Net8 Clean Architecture Practices',
          text: 'Domain / Application / Persistence katmanlarıyla .NET 8 Web API.',
          url: 'https://github.com/M-ALBAYATI/Net8-CleanArchitecture-Practices',
          date: '2025-06',
          tags: ['.NET 8', 'Web API', 'Clean Architecture'],
        },
        {
          name: 'Online Ticari Otomasyon',
          text: 'Stok, satış ve müşteri yönetimi için ASP.NET MVC 5 uygulaması.',
          url: 'https://github.com/M-ALBAYATI/Asp.net-MVC5_Online-Ticari-Otomasyon',
          date: '2024-05',
          tags: ['ASP.NET MVC 5', 'C#', 'Entity Framework'],
        },
      ],
    },
    react: {
      kicker: 'Arşiv',
      title: 'Eski çalışmalar',
      note: 'Yazılıma geçiş sürecinde (2024) öğrenmek için yaptığım küçük React projeleri.',
      live: 'Canlı',
      source: 'Kod',
      showAll: 'Tümünü göster',
      showLess: 'Daha az göster',
      mini: 'Mini projeler',
    },
    skills: {
      kicker: 'Yetkinlikler',
      title: 'Kullandığım teknolojiler',
      groups: [
        ['Backend & API', ['C#', '.NET / .NET Core', '.NET 7–8', 'ASP.NET MVC 5', 'Web API', 'Entity Framework', 'Dapper', 'LINQ', 'Hangfire', 'Swagger / OpenAPI', 'Postman']],
        ['Frontend', ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Angular Material', 'Kendo UI', 'Bootstrap', 'Tailwind CSS', 'Nebular']],
        ['Azure & DevOps', ['Azure DevOps CI/CD', 'Azure VM', 'Azure Container Registry', 'Docker', 'Docker Compose', 'Nginx', 'Linux', 'Kubernetes (temel)', 'Git']],
        ['Veritabanı', ['Oracle DB', 'PL/SQL', 'MSSQL', 'MySQL', 'Redis', 'SQL tuning']],
        ['Python & otomasyon', ['Python', 'httpx', 'SQLAlchemy', 'Alembic', 'Streamlit', 'Playwright', 'pytest']],
        ['Yapay zekâ', ['Claude API', 'Claude Code', 'MCP (özel MCP sunucuları)', 'Playwright test ajanları']],
        ['Mimari & kalite', ['Clean Architecture', 'Microservices', 'SOLID', 'OOP', 'JWT / OAuth 2.0', 'RabbitMQ (temel)', 'Code review', 'Agile / Scrum']],
      ],
      languages: 'Diller',
      langs: ['Türkçe — ana dil', 'Arapça — C2', 'İngilizce — B2'],
    },
    contact: {
      kicker: 'İletişim',
      title: 'Birlikte çalışalım.',
      text: 'Yeni bir rol, bir proje ya da sadece bir soru için yazabilirsiniz.',
      email: 'E-posta gönder',
    },
    footer: 'Mübarek Albayatı · React ve Vite ile yapıldı',
  },

  en: {
    nav: {
      experience: 'Experience',
      work: 'Work',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    langLabel: 'Türkçe',
    themeLabel: 'Toggle theme',
    hero: {
      eyebrow: 'C# / .NET Full Stack Developer · Angular · React · Python',
      hello: "Hi, I'm Mübarek.",
      title: 'I build software end to end, from the interface to the API to the database.',
      lead: "I'm a Full Stack Developer at Acıbadem Healthcare Group, building new modules, user interfaces, RESTful APIs and service integrations with C# / .NET, Angular, React and Oracle PL/SQL. Based in Istanbul.",
      ctaProjects: 'See my projects',
      ctaContact: 'Get in touch',
      traceTitle: 'The path of a click',
      trace: [
        ['Screen', 'Angular · React · TypeScript · JavaScript · jQuery · Angular Material · Kendo UI · Bootstrap · Tailwind CSS · Nebular'],
        ['Web API', 'ASP.NET Core Web API · ASP.NET MVC 5 · REST · Swagger / OpenAPI · JWT / OAuth 2.0 · Postman'],
        ['Business & data', 'C# · .NET / .NET Core · .NET 7–8 · Clean Architecture · Microservices · Entity Framework · Dapper · LINQ · Hangfire · Redis · RabbitMQ'],
        ['Database', 'Oracle DB · PL/SQL · MSSQL · MySQL · SQL tuning'],
        ['Deploy', 'Docker · Docker Compose · Azure DevOps CI/CD · Azure VM · ACR · Nginx · Linux · Kubernetes · Git'],
        ['Automation & AI', 'Python · Playwright · Streamlit · Claude API · Claude Code · MCP'],
      ],
    },
    stats: [
      ['2024', 'joined Acıbadem'],
      ['4', 'enterprise projects, end to end'],
      ['2', 'open source projects: Atlas · JobRadar'],
      ['3', 'languages: TR · AR · EN'],
    ],
    experience: {
      kicker: 'Experience',
      title: 'Where I have worked',
      items: [
        {
          role: 'Full Stack Developer',
          org: 'Acıbadem Healthcare Group',
          date: 'June 2025 – Present',
          points: [
            'Building new modules, user interfaces, RESTful APIs and service integrations with .NET / .NET Core, ASP.NET MVC, Angular and React.',
            'Writing data access layers, procedures and workflows on Oracle with Entity Framework, Dapper and PL/SQL; SQL tuning and query optimization.',
            'API documentation with Swagger/OpenAPI, verification with Postman, code review and refactoring.',
            'Contributing to release pipelines with Azure DevOps CI/CD, Azure VM, ACR and Docker Compose.',
          ],
        },
        {
          role: 'Software Development Intern',
          org: 'Acıbadem Healthcare Group',
          date: 'June 2024 – May 2025',
          points: [
            'Worked on new features, bug fixes, testing and maintenance in ASP.NET MVC / .NET Core, JavaScript and Angular enterprise applications.',
            'Gained hands-on experience with multi-layer architecture, Oracle DB and PL/SQL in a team setting.',
          ],
        },
        {
          role: 'B.Sc. Civil Engineering',
          org: 'Yıldız Technical University',
          date: '2015 – 2022',
          points: [
            'Moved into software after graduating: YTU Web Design & Coding (2023), Udemy SQL, C# and React courses (2023–2024).',
          ],
        },
      ],
    },
    work: {
      kicker: 'Work',
      title: 'What I built at Acıbadem',
      note: 'Company projects; source code is private.',
      items: [
        {
          name: 'e-Nabız Integration',
          text: 'Hangfire jobs and worker services that send clinical data to Ministry of Health services, plus screens to track sent, pending and failed records. Clean Architecture services with Redis caching and JWT.',
          tags: ['.NET Core', 'Clean Architecture', 'Redis', 'JWT', 'Hangfire', 'Angular', 'Oracle'],
        },
        {
          name: 'MM – Material Management & ERP',
          text: 'Microservice back ends for warehouse transfers, drug and material requests, shipping and receiving. Built the daily stock count module end to end: Excel upload, stock comparison and email notifications.',
          tags: ['.NET Core', 'Microservices', 'Dapper', 'ASP.NET MVC', 'Kendo UI', 'Oracle'],
        },
        {
          name: 'CM – Clinic Management',
          text: 'Medication, treatment, reporting and surgery workflows for physicians, nurses and pharmacists, in a multi-layer stack from the JavaScript UI through MVC controllers and Web API to PL/SQL procedures.',
          tags: ['ASP.NET MVC 5', 'Web API', 'jQuery', 'PL/SQL', 'Bootstrap'],
        },
        {
          name: 'CM-Admin',
          text: 'Create, update and delete screens for managing CM tables from the UI, replacing manual database changes with faster, controlled and secure operations.',
          tags: ['.NET 7', 'Angular 15', 'Angular Material', 'Entity Framework', 'Oracle'],
        },
      ],
    },
    featured: {
      ai: 'Built with AI · Claude Code',
      kicker: 'Hospital software · showcase',
      name: 'Atlas',
      text: 'Code map, Jira dashboard and AI-driven test automation for a large hospital information system. The live demo runs on fake data.',
      points: [
        ['Code map', 'For 4 applications, every screen is traced from the button to Web API, DAL, PL/SQL procedure and table.'],
        ['AI test agent', 'Reads a Jira item, plans the test, drives the browser through custom MCP servers and returns evidence, video and a PDF report.'],
        ['AI documentation', 'Item documents and interactive screen guides written and reviewed by agents.'],
        ['Jira dashboard', 'Scope report, team workload, board and a ready test card for every item.'],
      ],
      tags: ['Python', 'JavaScript', 'Claude Code', 'MCP', 'Playwright', 'Docker', 'nginx', 'Jira / Azure DevOps APIs'],
      demo: 'Live demo',
      source: 'Source code',
    },
    jobradar: {
      ai: 'Built with AI · Claude Code',
      kicker: 'Open source project',
      name: 'JobRadar',
      text: 'Collects software job postings from 49 sources (Turkish banks, insurers and leading sectors such as defense, fintech, e-commerce, telecom and gaming) and shows them in one dashboard as new / updated / removed.',
      points: [
        ['Crawlers', 'Connectors for Workday, Oracle HCM, Lever, iCIMS, Kariyer.net, LinkedIn and more; 100+ companies, two runs a day and closed-posting checks.'],
        ['Smart ranking', 'Postings are scored by the technologies I know; area, seniority and stack classification, with a second opinion from Claude on uncertain ones.'],
        ['Dashboard', 'Full-text search, filters, company trends, posting lifetime reports and source health screens. Market analysis shows posting counts, co-requested technologies, seniority and city for a technology, and can search Kariyer.net and LinkedIn on demand.'],
        ['Alerts and applying', 'A morning digest arrives by email and Telegram; Claude drafts a tailored cover letter and form answers.'],
      ],
      tags: ['Python 3.12', 'httpx', 'SQLite + FTS5', 'SQLAlchemy', 'Alembic', 'Streamlit', 'Playwright', 'Claude API'],
      demo: 'Live listings',
      overview: 'Project overview',
      source: 'Source code',
    },
    showcase: {
      kicker: 'Projects',
      title: 'Featured projects',
    },
    portfolio3d: {
      kicker: 'Frontend project · 2024',
      name: '3D Portfolio',
      text: 'A single-page developer portfolio built around Three.js 3D scenes and animations.',
      points: [
        ['3D scenes', 'A computer model, a spinning globe, a star field and tech balls with React Three Fiber and drei.'],
        ['Animation', 'Section transitions with Framer Motion, tilting project cards and a vertical experience timeline.'],
        ['Contact form', 'Serverless email delivery with EmailJS.'],
      ],
      tags: ['React', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Tailwind CSS', 'EmailJS'],
      demo: 'Live demo',
      source: 'Source code',
    },
    side: {
      kicker: 'Other projects',
      title: '.NET work',
      items: [
        {
          name: 'Net8 Clean Architecture Practices',
          text: '.NET 8 Web API with Domain / Application / Persistence layers.',
          url: 'https://github.com/M-ALBAYATI/Net8-CleanArchitecture-Practices',
          date: '2025-06',
          tags: ['.NET 8', 'Web API', 'Clean Architecture'],
        },
        {
          name: 'Online Commerce Automation',
          text: 'ASP.NET MVC 5 app for inventory, sales and customer management.',
          url: 'https://github.com/M-ALBAYATI/Asp.net-MVC5_Online-Ticari-Otomasyon',
          date: '2024-05',
          tags: ['ASP.NET MVC 5', 'C#', 'Entity Framework'],
        },
      ],
    },
    react: {
      kicker: 'Archive',
      title: 'Earlier work',
      note: 'Small React projects I built while learning, during my move into software (2024).',
      live: 'Live',
      source: 'Code',
      showAll: 'Show all',
      showLess: 'Show less',
      mini: 'Mini projects',
    },
    skills: {
      kicker: 'Skills',
      title: 'Technologies I use',
      groups: [
        ['Backend & API', ['C#', '.NET / .NET Core', '.NET 7–8', 'ASP.NET MVC 5', 'Web API', 'Entity Framework', 'Dapper', 'LINQ', 'Hangfire', 'Swagger / OpenAPI', 'Postman']],
        ['Frontend', ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Angular Material', 'Kendo UI', 'Bootstrap', 'Tailwind CSS', 'Nebular']],
        ['Azure & DevOps', ['Azure DevOps CI/CD', 'Azure VM', 'Azure Container Registry', 'Docker', 'Docker Compose', 'Nginx', 'Linux', 'Kubernetes (basic)', 'Git']],
        ['Database', ['Oracle DB', 'PL/SQL', 'MSSQL', 'MySQL', 'Redis', 'SQL tuning']],
        ['Python & automation', ['Python', 'httpx', 'SQLAlchemy', 'Alembic', 'Streamlit', 'Playwright', 'pytest']],
        ['AI', ['Claude API', 'Claude Code', 'MCP (custom MCP servers)', 'Playwright test agents']],
        ['Architecture & quality', ['Clean Architecture', 'Microservices', 'SOLID', 'OOP', 'JWT / OAuth 2.0', 'RabbitMQ (basic)', 'Code review', 'Agile / Scrum']],
      ],
      languages: 'Languages',
      langs: ['Turkish — native', 'Arabic — C2', 'English — B2'],
    },
    contact: {
      kicker: 'Contact',
      title: "Let's work together.",
      text: 'Write to me about a new role, a project, or just a question.',
      email: 'Send an email',
    },
    footer: 'Mübarek Albayatı · Built with React and Vite',
  },
}

export const atlas = {
  demo: 'https://m-albayati.github.io/Atlas/',
  source: 'https://github.com/M-ALBAYATI/Atlas',
  shots: [
    { src: '/atlas/genel.jpg', alt: 'Atlas — genel yönetici paneli' },
    { src: '/atlas/cm-ekran-tablo.jpg', alt: 'Atlas — ekrandan tabloya kod haritası' },
    { src: '/atlas/jira-genel.jpg', alt: 'Atlas — Jira genel görünüm' },
  ],
}

export const jobradar = {
  demo: 'https://m-albayati.github.io/JobRadar/ilanlar/',
  overview: 'https://m-albayati.github.io/JobRadar/',
  source: 'https://github.com/M-ALBAYATI/JobRadar',
  shots: [
    { src: '/jobradar/bugun.jpg', alt: 'JobRadar — Bugün ekranı, bildiklerime göre sıralı ilanlar' },
    { src: '/jobradar/ilanlar-kart.jpg', alt: 'JobRadar — Tüm ilanlar, kart görünümü' },
    { src: '/jobradar/ilan-detay.jpg', alt: 'JobRadar — İlan detayı ve yapay zekâ özeti' },
    { src: '/jobradar/raporlar.jpg', alt: 'JobRadar — Şirket ve teknoloji trendi raporu' },
    { src: '/jobradar/piyasa.jpg', alt: 'JobRadar — Piyasa analizi: .NET için ilanlar ve birlikte istenen teknolojiler' },
  ],
}

// Öne çıkan projelerin üçüncüsü (Atlas ve JobRadar'ın yanında)
export const portfolio3d = {
  demo: 'https://react-3d-portfolio-m-albayati.netlify.app/',
  source: 'https://github.com/M-ALBAYATI/React.js_3D-Developer-Portfolio',
  shots: [{ src: '/projects/3d-portfolio.webp', alt: '3D Portfolio — ana sayfadaki 3B bilgisayar sahnesi' }],
}

const mini = 'https://github.com/M-ALBAYATI/React.js_Mini-Projects'

// Büyük React projeleri (üstte kart olarak gösterilir)
export const reactProjects = [
  { title: 'Comfy Store', date: '2024-04', img: '/projects/store.webp', url: 'https://react-comfy-store-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Comfy-Store', tags: ['React', 'Redux Toolkit', 'React Router'] },
  { title: 'Mix Master', date: '2024-04', img: '/projects/mix-master.webp', url: 'https://react-cocktails-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_MixMaster-Project', tags: ['React', 'React Query', 'React Router'] },
  { title: 'Tailwind Portfolio', date: '2024-04', img: '/projects/tailwind-portfolio.webp', url: 'https://react-tailwind-portfolio-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Tailwind-Portfolio', tags: ['React', 'Tailwind CSS'] },
  { title: 'Gemini Clone', date: '2024-04', img: '/projects/gemini.webp', url: 'https://react-gemini-clone-m-albayati.netlify.app/', source: mini, tags: ['React', 'Gemini API'] },
  { title: 'Contentful CMS', date: '2024-04', img: '/projects/contentful-cms.webp', url: 'https://react-contentful-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Contentful-CMS', tags: ['React', 'Contentful'] },
  { title: 'Burger Website', date: '2024-01', img: '/projects/burger.jpg', url: 'https://react-burger-website-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Burger-Website', tags: ['React', 'MUI', 'React Router'] },
  { title: 'Image Search', date: '2024-01', img: '/projects/search-image.jpg', url: 'https://react-image-search-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Search-Image-Project', tags: ['React', 'Axios', 'Unsplash API'] },
  { title: 'Form Validation', date: '2024-01', img: '/projects/form.jpg', url: 'https://react-form-m-albayati.netlify.app/', source: 'https://github.com/M-ALBAYATI/React.js_Form-Project', tags: ['React', 'Formik', 'Yup'] },
]

// Küçük alıştırma projeleri (açılır listede gösterilir)
export const miniProjects = [
  ['Birthday Buddy', 'birthday-buddy', 'https://react-birthday-buddy-m-albayati.netlify.app/'],
  ['Tours', 'tours', 'https://react-tours-m-albayati.netlify.app/'],
  ['Reviews', 'reviews', 'https://react-reviews-m-albayati.netlify.app/'],
  ['Accordion', 'questions', 'https://react-accordion-m-albayati.netlify.app/'],
  ['Menu', 'menu', 'https://react-menu-m-albayati.netlify.app/'],
  ['Tabs', 'tabs', 'https://react-tabs-m-albayati.netlify.app/'],
  ['Slider', 'slider', 'https://react-slider-m-albayati.netlify.app/'],
  ['Lorem Ipsum', 'lorem-ipsum', 'https://react-lorem-ipsum-m-albayati.netlify.app/'],
  ['Color Generator', 'color-generator', 'https://react-color-generator-m-albayati.netlify.app/'],
  ['Grocery Bud', 'grocery-bud', 'https://react-grocery-bud-m-albayati.netlify.app/'],
  ['Navbar', 'navbar', 'https://react-navbar-m-albayati.netlify.app/'],
  ['Sidebar & Modal', 'sidebar-and-modal', 'https://react-sidebar-m-albayati.netlify.app/'],
  ['Strapi Menu', 'strapi-menu', 'https://react-strapi-menu-m-albayati.netlify.app/'],
  ['Cart', 'cart', 'https://react-cart-m-albayati.netlify.app/'],
  ['Unsplash Images', 'unsplash-images', 'https://react-unsplash-m-albayati.netlify.app/'],
]
  .map(([title, slug, url]) => ({ title, img: `/projects/${slug}.webp`, url, source: mini, date: '2024-03' }))
  .concat([
    {
      title: 'Bootstrap One Page',
      date: '2024-01',
      img: '/projects/bootstrap-one-page.jpg',
      url: 'https://bootstrap-one-page-m-albayati.netlify.app/',
      source: 'https://github.com/M-ALBAYATI/one-page-project-bootstrap',
    },
  ])
