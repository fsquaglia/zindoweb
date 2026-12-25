export const dataComponentCompanyIdentity01 = [
  {
    optionGraph: {
      value: 0, // valor seleccionado actualmente
      showInputEdit: true, // debería ser true si el admin puede editarlo
      textInputEdit: "Tipo de ícono", // label que verá el admin en el dashboard
      inputEditOrder: "a", // orden del input en el formulario
      options: [
        // las opciones disponibles para el select
        { value: 0, label: "Íconos de línea" },
        { value: 1, label: "Íconos sólidos" },
        { value: 2, label: "Íconos de color" },
      ],
      inputType: "select", // para que el dashboard sepa qué tipo de input renderizar
    },
  },
  {
    titulo: {
      value: "Misión BD",
      showInputEdit: true,
      textInputEdit: "Título de la tarjeta 1",
      inputEditOrder: "a",
      limitCharacters: 50,
    },
    descripcion: {
      value:
        "Impulsar tu libertad sobre dos ruedas, conectándote con la moto perfecta a través de una experiencia transparente, rápida y segura.",
      showInputEdit: true,
      textInputEdit: "Texto de la tarjeta 1",
      inputEditOrder: "b",
      limitCharacters: 165,
    },
  },
  {
    titulo: {
      value: "Visión BD",
      showInputEdit: true,
      textInputEdit: "Título de la tarjeta 2",
      inputEditOrder: "a",
      limitCharacters: 50,
    },
    descripcion: {
      value:
        "Ser la plataforma líder y más confiable de Argentina para la compra y venta de motocicletas, innovando el mercado digital de las agencias.BD",
      showInputEdit: true,
      textInputEdit: "Descripción corta de la tarjeta 2",
      inputEditOrder: "b",
      limitCharacters: 165,
    },
  },
  {
    titulo: {
      value: "Valores BD",
      showInputEdit: true,
      textInputEdit: "Título de la tarjeta 3",
      inputEditOrder: "a",
      limitCharacters: 50,
    },
    descripcion: {
      value:
        "Pasión por los motores, transparencia absoluta en cada transacción, seguridad garantizada y un compromiso total con nuestra comunidad motoquera.BD",
      showInputEdit: true,
      textInputEdit: "Descripción corta de la tarjeta 3",
      inputEditOrder: "b",
      limitCharacters: 165,
    },
  },
];
