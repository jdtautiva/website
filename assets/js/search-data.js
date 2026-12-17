// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/website/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/website/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications by categories in reversed chronological order",
          section: "Navigation",
          handler: () => {
            window.location.href = "/website/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/website/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/website/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Overview of courses taught between 2023 and 2026 at Universidad Católica de Temuco, Universidad Santo Tomás, and Universidad del Desarrollo.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/website/teaching/";
          },
        },{id: "post-director-ing-negocios-internacionales-cuenta-su-vida-académica",
        
          title: 'Director Ing. Negocios Internacionales cuenta su vida académica <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Julián Díaz dijo que &quot;Ingeniería de Negocios Internacionales UNAB es la carrera para aquellos quienes ven en el mundo su futuro profesional&quot;.",
        section: "Posts",
        handler: () => {
          
            window.open("https://noticias.unab.cl/conoce-a-tu-profe-julian-diaz-ingenieria-en-negocios-internacionales-es-la-carrera-para-aquellos-quienes-ven-en-el-mundo-su-futuro-profesional/", "_blank");
          
        },
      },{id: "post-quot-la-recuperación-se-sentirá-cuando-haya-más-trabajo-y-los-ingresos-rindan-más-quot",
        
          title: '&quot;La recuperación se sentirá cuando haya más trabajo y los ingresos rindan más&quot;... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Gobierno de Boric incumplió por tercer año consecutivo la meta de balance estructural y el gobierno de Kast ha hecho esfuerzos por contener ese gasto, dice Francisco Castañeda, de la UCEN.",
        section: "Posts",
        handler: () => {
          
            window.open("https://lunmas.cl/la-recuperacion-se-sentira-cuando-haya-mas-trabajo-y-los-ingresos-rindan-mas/", "_blank");
          
        },
      },{id: "post-youtube",
        
          title: '- YouTube <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Enjoy the videos and music you love, upload original content, and share it all with friends, family, and the world on YouTube.",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.youtube.com/watch?v=vhyIds9JUh0", "_blank");
          
        },
      },{id: "post-profesor-unab-expone-sobre-impacto-del-clima-en-el-turismo",
        
          title: 'Profesor UNAB expone sobre impacto del clima en el turismo <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "La participación del profesor Julián Díaz en el Smart Tourism Colloquium Series permitió proyectar internacionalmente una línea de investigación de la FEN-UNAB.",
        section: "Posts",
        handler: () => {
          
            window.open("https://noticias.unab.cl/profesor-fen-unab-presenta-en-corea-del-sur-investigacion-sobre-efectos-del-cambio-climatico-en-el-turismo/", "_blank");
          
        },
      },{id: "post-académicos-de-la-facultad-participaron-en-conferencia-internacional-sobre-geoparques-unesco-universidad-católica-de-temuco",
        
          title: 'Académicos de la Facultad participaron en conferencia internacional sobre Geoparques UNESCO - Universidad... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "La Facultad de Ciencias Jurídicas, Económicas y Administrativas de la Universidad Católica de Temuco tuvo una destacada presencia en el 11th International Conference on UNESCO Global Geoparks, evento que reunió […]",
        section: "Posts",
        handler: () => {
          
            window.open("https://fcjea.uct.cl/noticias/academicos-de-la-facultad-participaron-en-conferencia-internacional-sobre-geoparques-unesco/", "_blank");
          
        },
      },{id: "post-iii-congreso-internacional-de-estudios-sociales-financieros-e-internacionales-universidad-católica-de-temuco",
        
          title: 'III Congreso Internacional de Estudios Sociales, Financieros e Internacionales - Universidad Católica de... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "El Dr. Julián Díaz Tautiva, Director del Centro de Gestión y Economía Aplicada de la Universidad Católica de Temuco, participó activamente en el III Congreso Internacional de Estudios Sociales, Financieros e […]",
        section: "Posts",
        handler: () => {
          
            window.open("https://fcjea.uct.cl/noticias/iii-congreso-internacional-de-estudios-sociales-financieros-e-internacionales/", "_blank");
          
        },
      },{id: "post-investigador-de-la-fcjea-participa-en-workshop-internacional-sobre-el-futuro-de-la-educación-organizado-por-el-tec-de-monterrey-universidad-católica-de-temuco",
        
          title: 'Investigador de la FCJEA participa en workshop internacional sobre el futuro de la... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "El pasado 14 de mayo, el Dr. Julián Díaz, académico de la Facultad de Ciencias Jurídicas, Económicas y Administrativas (FCJEA) de la Universidad Católica de Temuco, participó en el workshop […]",
        section: "Posts",
        handler: () => {
          
            window.open("https://fcjea.uct.cl/noticias/investigador-de-la-fcjea-participa-en-workshop-internacional-sobre-el-futuro-de-la-educacion-organizado-por-el-tec-de-monterrey/", "_blank");
          
        },
      },{id: "post-conectando-investigación-y-sociedad-workshop-internacional-sobre-publicaciones-de-alto-impacto-en-management-universidad-católica-de-temuco",
        
          title: 'Conectando investigación y sociedad: Workshop internacional sobre publicaciones de alto impacto en Management... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "El pasado mes se celebró en la Universidad de San Andrés (Buenos Aires, Argentina) el Workshop: How to publish in high impact journals in management, un encuentro diseñado para académicos del […]",
        section: "Posts",
        handler: () => {
          
            window.open("https://fcjea.uct.cl/noticias/conectando-investigacion-y-sociedad-workshop-internacional-sobre-publicaciones-de-alto-impacto-en-management/", "_blank");
          
        },
      },{id: "post-minerales-críticos-uct-destaca-oportunidades-para-chile-argentina-y-la-formación-universitaria-gt-uct",
        
          title: 'Minerales críticos: UCT destaca oportunidades para Chile, Argentina y la formación universitaria &gt;... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.uct.cl/actualidad/noticias/minerales-criticos-uct-destaca-oportunidades-para-chile-argentina-y-la-formacion-universitaria/", "_blank");
          
        },
      },{id: "post-realizan-workshop-interdisciplinario-sobre-metodologías-innovadoras-para-la-investigación-gt-uct",
        
          title: 'Realizan workshop interdisciplinario sobre metodologías innovadoras para la investigación &gt; UCT <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.uct.cl/actualidad/noticias/realizan-workshop-interdisciplinario-sobre-metodologias-innovadoras-para-la-investigacion/", "_blank");
          
        },
      },{id: "post-crece-el-pib-en-la-araucanía-en-medio-de-desafíos-estructurales-como-desempleo-y-falta-de-inversión",
        
          title: 'Crece el PIB en La Araucanía en medio de desafíos estructurales como desempleo... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "A pesar del crecimiento de 3,2% reportado por el Banco Central en el Producto Interno Bruto (PIB) regional, La Araucanía enfrenta problemas como el desempleo, la informalidad laboral y la falta de inversión.",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.elmostrador.cl/mercados/2025/01/08/crece-el-pib-en-la-araucania-en-medio-de-desafios-estructurales-como-desempleo-y-falta-de-inversion/", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/website/books/the_godfather/";
            },},{id: "news-presented-at-the-poverty-and-entrepreneurship-research-conference-university-of-notre-dame-usa-the-project-markets-for-peace-how-formal-entrepreneurship-shapes-conflict",
          title: 'Presented at the “Poverty and Entrepreneurship Research Conference” (University of Notre Dame, USA)...',
          description: "",
          section: "News",},{id: "news-published-the-article-navigating-climate-change-climate-change-awareness-and-strategies-in-micro-small-and-medium-sized-enterprises-in-a-developing-economy",
          title: 'Published the article “Navigating climate change: Climate change awareness and strategies in micro,...',
          description: "",
          section: "News",},{id: "news-joined-at-universidad-andres-bello-as-director-of-the-international-business-degree",
          title: 'Joined at Universidad Andres Bello as Director of the International Business Degree.',
          description: "",
          section: "News",},{id: "news-published-the-article-navigating-climate-pressures-a-bibliometric-and-systematic-literature-review-of-climate-change-strategies-in-small-and-medium-sized-enterprises",
          title: 'Published the article “Navigating climate pressures: A bibliometric and systematic literature review of...',
          description: "",
          section: "News",},{id: "news-published-the-article-integrating-neuroscience-into-b2b-sales-research-foundations-frontiers-and-expert-directions",
          title: 'Published the article “Integrating neuroscience into B2B sales research: foundations, frontiers, and expert...',
          description: "",
          section: "News",},{id: "news-published-the-article-unseen-barriers-unspoken-limits-a-necessary-condition-analysis-of-women-s-career-advancement",
          title: 'Published the article “Unseen Barriers, Unspoken Limits: A Necessary Condition Analysis of Women’s...',
          description: "",
          section: "News",},{id: "news-presented-the-article-titled-geoturism-and-entrepreneurship-policy-driven-development-in-the-kutralkura-unesco-global-geopark",
          title: 'Presented the article titled “Geoturism and Entrepreneurship: Policy-Driven Development in the Kutralkura UNESCO...',
          description: "",
          section: "News",},{id: "news-presented-the-policy-report-titled-solicitudes-por-la-ley-20-720-entre-el-2020-2024-tendencias-nacionales-y-regionales-con-foco-en-la-araucanía-on-the-seminar-más-de-una-decada-de-la-ley-20720",
          title: 'Presented the policy report titled “Solicitudes por la Ley 20.720 entre el 2020-2024...',
          description: "",
          section: "News",},{id: "news-published-the-policy-report-titled-informe-de-tendencias-macroeconómicas-en-la-región-de-la-araucanía-chile-2025-link-https-doi-org-10-31235-osf-io-pgbk3-v1",
          title: 'Published the policy report titled “Informe de Tendencias Macroeconómicas en la Región de...',
          description: "",
          section: "News",},{id: "news-presented-the-article-titled-assessing-the-drivers-of-technology-transfer-ecosystems-and-digital-innovation-an-international-analysis-at-2025-annual-t2s-technology-transfer-society-conference",
          title: 'Presented the article titled “Assessing the Drivers of Technology Transfer Ecosystems and Digital...',
          description: "",
          section: "News",},{id: "news-presented-the-article-titled-realidades-inmersivas-en-la-educación-empresarial-de-gestión-y-económica-el-potencial-transformador-de-las-tecnologías-virtuales-y-aumentadas-at-xv-jornadas-de-docencia-uc-temuco",
          title: 'Presented the article titled “Realidades inmersivas en la educación empresarial, de gestión y...',
          description: "",
          section: "News",},{id: "news-presented-the-innovation-project-titled-realidades-inmersas-en-la-educación-empresarial-de-gestión-y-económica-at-ii-congreso-internacional-de-educación-financiera-y-emprendimiento",
          title: 'Presented the innovation project titled “Realidades inmersas en la educación empresarial, de gestión...',
          description: "",
          section: "News",},{id: "news-published-the-article-ai-in-sales-environmental-behavioral-and-technological-drivers-of-adoption-in-an-emerging-market",
          title: 'Published the article “AI in sales: Environmental, behavioral, and technological drivers of adoption...',
          description: "",
          section: "News",},{id: "news-presented-at-the-first-academy-of-management-andes-connect-workshop-fen-uchile-three-working-papers-exploring-sustainability-and-network-related-phenomenon",
          title: 'Presented at the First “Academy of Management ANDES CONNECT WORKSHOP” (FEN UChile) three...',
          description: "",
          section: "News",},{id: "news-published-the-article-unraveling-sustainable-corporate-governance-the-dynamic-interplay-of-network-strategies-board-social-learning-and-board-structure",
          title: 'Published the article “Unraveling sustainable corporate governance: The dynamic interplay of network strategies,...',
          description: "",
          section: "News",},{id: "news-published-the-article-unpacking-the-relationship-between-digitalization-and-formalization-among-microentrepreneurs-in-an-emerging-market",
          title: 'Published the article “Unpacking the relationship between digitalization and formalization among microentrepreneurs in...',
          description: "",
          section: "News",},{id: "news-obtained-a-scholarship-for-the-power-and-influence-certificate-on-harvard-kennedy-school",
          title: 'Obtained a scholarship for the “Power and Influence” certificate on Harvard Kennedy School....',
          description: "",
          section: "News",},{id: "news-published-the-article-globalization-in-gender-inequality-and-female-entrepreneurship",
          title: 'Published the article “Globalization in gender inequality and female entrepreneurship”',
          description: "",
          section: "News",},{id: "news-published-the-article-valuing-climate-impacts-on-coastal-tourism-evidence-from-chile",
          title: 'Published the article “Valuing climate impacts on coastal tourism: Evidence from Chile”',
          description: "",
          section: "News",},{id: "news-participated-on-the-sofie-summer-school-and-conference-on-dsge-modelling-held-from-may-4-to-8-at-the-national-bank-of-belgium",
          title: 'Participated on the SoFiE Summer School and Conference on DSGE Modelling, held from...',
          description: "",
          section: "News",},{id: "news-awarded-with-the-best-social-entrepreneurship-paper-at-the-academy-of-management-2026-meeting",
          title: 'Awarded with the Best “Social Entrepreneurship Paper” at the Academy of Management 2026...',
          description: "",
          section: "News",},{id: "news-invited-to-the-grand-guidelines-for-reporting-about-network-data-consortium-research-project-with-support-from-the-us-national-science-foundation-award-2348223",
          title: 'Invited to the GRAND (Guidelines For Reporting About Network Data) Consortium, research project...',
          description: "",
          section: "News",},{id: "news-published-the-article-meanvarlab-enhancing-active-learning-in-undergraduate-finance-through-interactive-portfolio-analytics",
          title: 'Published the article “MeanVarLab: Enhancing active learning in undergraduate finance through interactive portfolio...',
          description: "",
          section: "News",},{id: "news-published-the-article-the-new-globe-project-integrative-model-of-outstanding-leadership-a-springboard-for-large-scale-comparative-research-in-134-societies-participation-as-country-co-investigator",
          title: 'Published the article “The New GLOBE Project Integrative Model of Outstanding Leadership: A...',
          description: "",
          section: "News",},{id: "news-presented-the-article-titled-understanding-international-ambidexterity-on-the-academy-of-latin-american-business-and-sustainability-studies-bogotá-colombia",
          title: 'Presented the article titled “Understanding International Ambidexterity” on the Academy of Latin American...',
          description: "",
          section: "News",},{id: "news-published-the-article-navigating-governance-and-sustainable-development-challenges-in-an-emerging-unesco-global-geopark-the-case-of-kütralkura-chile",
          title: 'Published the article “Navigating Governance and Sustainable Development Challenges in an Emerging UNESCO...',
          description: "",
          section: "News",},{id: "news-published-the-article-access-to-and-perceived-usefulness-of-four-digital-agricultural-extension-modalities-offered-to-farmers-in-chile",
          title: 'Published the article “Access to and Perceived Usefulness of Four Digital Agricultural Extension...',
          description: "",
          section: "News",},{id: "news-published-the-article-you-are-the-central-bank-an-experiential-simulation-for-monetary-policy-education",
          title: 'Published the article “You Are the Central Bank: An Experiential Simulation for Monetary...',
          description: "",
          section: "News",},{id: "projects-globe-2020",
          title: 'GLOBE 2020',
          description: "Exploring Culture and Leadership Worldwide",
          section: "Projects",handler: () => {
              window.location.href = "/website/projects/1_project/";
            },},{id: "projects-corporate-governance-and-sustainable-performance",
          title: 'Corporate Governance and Sustainable Performance',
          description: "Recent Trends and Global Discussions",
          section: "Projects",handler: () => {
              window.location.href = "/website/projects/2_project/";
            },},{id: "projects-climate-change-and-economic-behavior",
          title: 'Climate Change and Economic Behavior',
          description: "Trends and Frontiers",
          section: "Projects",handler: () => {
              window.location.href = "/website/projects/3_project/";
            },},{id: "projects-technology-behavior-and-economic-decision-making",
          title: 'Technology, Behavior, and Economic Decision-Making',
          description: "Contextual Forces",
          section: "Projects",handler: () => {
              window.location.href = "/website/projects/4_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%64%74%61%75%74%69%76%61@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jdtautiva", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jdtautiva", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-9808-3179", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Julian-Diaz-Tautiva/", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/website/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=4d2omk8AAAAJ", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=57388166900", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
