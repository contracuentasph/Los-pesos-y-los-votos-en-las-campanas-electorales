const dashboardData = {
  metadata: {
    title: "Campañas presidenciales 2026: gasto reportado y votos",
    subtitle: "Un tablero para comparar recursos financieros reportados, propaganda electoral y rendimiento electoral del gasto.",
    financialCutoff: "Formularios consolidados cargados por el usuario",
    voteCutoff: "Preconteo nacional con 100 % de mesas informadas, consultado el 2 de junio de 2026",
    note: "Las cifras financieras corresponden a los formularios disponibles. Los resultados electorales deben actualizarse con el escrutinio definitivo antes de una publicación final. La relación pesos por voto es un indicador descriptivo: no demuestra que el gasto cause el resultado electoral."
  },
  candidates: [
    {
      id: "abelardo",
      name: "Abelardo de la Espriella",
      movement: "Defensores de la Patria",
      votes: 10361499,
      voteShare: 43.74,
      income: 36000000000,
      spend: 31915891616.35,
      categories: {
        "Propaganda electoral": 21709884020.30,
        "Administración": 6951408184.94,
        "Actos públicos": 1187808498.59,
        "Transporte y correo": 679888268.51,
        "Capacitación e investigación": 1104190469.00,
        "Otros conceptos": 272622177.01
      }
    },
    {
      id: "ivan",
      name: "Iván Cepeda",
      movement: "Pacto Histórico",
      votes: 9688361,
      voteShare: 40.90,
      income: 15000000000,
      spend: 14987519715.74,
      categories: {
        "Propaganda electoral": 11007203354.74,
        "Administración": 443508000.00,
        "Actos públicos": 1535692500.00,
        "Transporte y correo": 1693372511.00,
        "Capacitación e investigación": 182450000.00,
        "Otros conceptos": 125293350.00
      }
    },
    {
      id: "paloma",
      name: "Paloma Valencia",
      movement: "Centro Democrático",
      votes: 1639668,
      voteShare: 6.92,
      income: 34000000000,
      spend: 33391088813.04,
      categories: {
        "Propaganda electoral": 19333599447.00,
        "Administración": 7593968108.00,
        "Actos públicos": 2271294644.33,
        "Transporte y correo": 1912971817.81,
        "Capacitación e investigación": 1128781500.00,
        "Otros conceptos": 115473295.90
      }
    }
  ],
  sources: [
    {
      label: "Resultados electorales nacionales",
      detail: "Registraduría Nacional del Estado Civil: portal de resultados de elecciones presidenciales 2026.",
      href: "https://resultados.registraduria.gov.co/"
    },
    {
      label: "Formulario financiero: Abelardo de la Espriella",
      detail: "Archivo cargado: Total campaña Abelardo.pdf."
    },
    {
      label: "Formulario financiero: Iván Cepeda",
      detail: "Archivo cargado: Total campaña Cepeda.pdf."
    },
    {
      label: "Formulario financiero: Paloma Valencia",
      detail: "Archivo cargado: Total campaña- Valencia.pdf."
    },
    {
      label: "Contexto de financiación electoral",
      detail: "Archivo cargado: SEGUNDO-REPORTE-DE-FINANCIACION-DE-LAS-CAMPANAS-PRESIDENCIALES-2026-1.pdf."
    }
  ]
};