/*
 * ============================================================
 *  JC.Net — Arquivo central de dados do site
 * ============================================================
 *  Para atualizar seu site (idade, período, projetos, links,
 *  habilidades, currículo, etc.), edite apenas este arquivo.
 *  Não precisa mexer no HTML ou no CSS!
 * ============================================================
 */

window.SITE_DATA = {
  // Identidade e Hero
  brand: "JC.Net",
  firstName: "Júlio César",
  nickname: "JC",
  role: "Estudante de Redes de Computadores e entusiasta de cibersegurança",
  tagline: "Redes, automação com Python, programação em C e estudos em cibersegurança.",
  availability: "Aberto a estágios e oportunidades em TI",
  location: "Natal / RN",
  githubUsername: "Juliocesar1704",
  avatar: "imagens/eu.jpg",
  avatarAlt: "Foto ilustrada de Júlio César (JC)",

  // Se desejar disponibilizar um PDF pronto, coloque o arquivo em
  // arquivos/curriculo.pdf e preencha o caminho abaixo.
  // Enquanto estiver vazio "", o botão usa a impressão formatada do currículo.
  resumePdfUrl: "",

  // Sobre mim
  about: {
    paragraphs: [
      "Tenho 21 anos e moro em Natal/RN — mais conhecida como a Cidade do Sol.",
      "Sou formado em Técnico em Informática e atualmente sou graduando em Redes de Computadores.",
      "Estou sempre buscando aprender mais sobre tecnologia, me aprofundando em programação com Python e C e em estudos na área de cibersegurança, carreira que pretendo seguir profissionalmente.",
      "Nas horas vagas, gosto de jogar, assistir a séries, filmes e animes, ler mangás, ir à praia, sair com meus amigos e explorar novas ferramentas. Toda hora é hora do café!"
    ],
    highlights: [
      { label: "Localização", value: "Natal / RN", detail: "Cidade do Sol" },
      { label: "Formação", value: "4º período", detail: "Redes de Computadores" },
      { label: "Base técnica", value: "Técnico", detail: "Informática" },
      { label: "Foco atual", value: "Cibersegurança", detail: "Python, C & Linux" }
    ]
  },

  // Categorias de habilidades
  skills: [
    {
      title: "Redes & Infraestrutura",
      description: "Fundamentos de redes, análise de tráfego, serviços e ambiente Linux.",
      items: ["TCP/IP", "Servidores Apache & Nginx", "Docker", "Linux", "Windows", "Análise de logs"]
    },
    {
      title: "Programação & Automação",
      description: "Scripts práticos, bots e lógica de baixo nível para aprender e resolver problemas.",
      items: ["Python", "C", "JavaScript", "Node.js", "Bots Discord", "Git & GitHub"]
    },
    {
      title: "Cibersegurança & Web",
      description: "Estudos contínuos em segurança ofensiva/defensiva e base de desenvolvimento web.",
      items: ["Kali Linux", "HTML5", "CSS3", "VS Code", "Boas práticas HTTP", "Monitoramento"]
    }
  ],

  // Formação e trajetória (alimenta a seção Currículo / Trajetória)
  timeline: [
    {
      period: "Em andamento · 4º período",
      title: "Graduação em Redes de Computadores",
      org: "Ensino Superior",
      description: "Aprofundamento em infraestrutura de redes, administração de servidores, segurança e automação de rotinas."
    },
    {
      period: "Concluído",
      title: "Técnico em Informática",
      org: "Formação Técnica",
      description: "Base sólida em hardware, sistemas operacionais, suporte técnico, lógica de programação e redes."
    },
    {
      period: "Estudos contínuos",
      title: "Cibersegurança, Python & C",
      org: "Projetos próprios e prática",
      description: "Criação de ferramentas como analisador de logs e automações, além de laboratório contínuo com Linux e Kali."
    }
  ],

  // Projetos em destaque (selecionados do GitHub)
  // Categorias usadas no filtro: "Redes", "Infra & Segurança", "Python", "Automação"
  projects: [
    {
      title: "Projeto Hannya — Bots Multiplataforma",
      description: "Conjunto de bots em Python para Discord e Telegram, com música (YouTube, Spotify e FFmpeg), moderação avançada, slash commands, anti-spam e banco SQLite local.",
      categories: ["Python", "Automação"],
      tech: ["Python", "Discord.py", "Telegram", "SQLite", "FFmpeg"],
      status: "Ativo no GitHub",
      repoUrl: "https://github.com/Juliocesar1704/Hannya_bot",
      fallbackUrl: "https://github.com/Juliocesar1704/Hannya_bot",
      demoUrl: ""
    },
    {
      title: "NexusTech — Infraestrutura de ISP em Docker",
      description: "Simulação completa de um provedor de internet (ISP) e 3 clientes com redes isoladas em 17 contêineres Docker: PowerDNS, proxy reverso Nginx com TLS 1.2/1.3, e-mail seguro (Postfix/Dovecot), WordPress/MariaDB e validação via GitHub Actions.",
      categories: ["Redes", "Infra & Segurança"],
      tech: ["Docker", "Nginx", "PowerDNS", "Postfix/Dovecot", "TLS 1.3", "CI/CD"],
      status: "Projeto de ASA · GitHub",
      repoUrl: "https://github.com/Juliocesar1704/Projeto_ASA-2026.1",
      fallbackUrl: "https://github.com/Juliocesar1704/Projeto_ASA-2026.1",
      demoUrl: ""
    }
  ],

  // Mantido false para exibir apenas os projetos selecionados acima
  showGithubFeed: false,

  // Tecnologias e ferramentas (todos os ícones locais em imagens/, paleta unificada)
  technologies: [
    { name: "Linux", icon: "imagens/Linux.svg", category: "Sistema" },
    { name: "Kali Linux", icon: "imagens/Kali.svg", category: "Segurança" },
    { name: "Wireshark", icon: "imagens/Wireshark.svg", category: "Redes" },
    { name: "Nmap", icon: "imagens/Nmap.svg", category: "Redes & Sec" },
    { name: "Metasploit", icon: "imagens/Metasploit.svg", category: "Segurança" },
    { name: "Bash", icon: "imagens/Bash.svg", category: "Shell" },
    { name: "VirtualBox", icon: "imagens/VirtualBox.svg", category: "Lab / VMs" },
    { name: "Docker", icon: "imagens/Docker.svg", category: "Infra" },
    { name: "Windows", icon: "imagens/Windows.svg", category: "Sistema" },
    { name: "Python", icon: "imagens/Python.svg", category: "Linguagem" },
    { name: "Node.js", icon: "imagens/Node.svg", category: "Runtime" },
    { name: "JavaScript", icon: "imagens/JavaScript.svg", category: "Linguagem" },
    { name: "HTML5", icon: "imagens/HTML.svg", category: "Web" },
    { name: "CSS3", icon: "imagens/CSS.svg", category: "Web" },
    { name: "GitHub", icon: "imagens/GitHub.svg", category: "Versionamento" },
    { name: "VS Code", icon: "imagens/VScode.svg", category: "Editor" }
  ],

  // Contatos e redes sociais
  contact: {
    email: "juliobezerra.work@gmail.com",
    whatsappNumber: "5584994082394",
    whatsappDisplay: "+55 (84) 99408-2394",
    whatsappUrl: "https://wa.me/5584994082394",
    githubUrl: "https://github.com/Juliocesar1704",
    linkedinUrl: "https://www.linkedin.com/in/j%C3%BAlio-c%C3%A9sar-bezerra-da-silva-2360b5326/"
  }
};
