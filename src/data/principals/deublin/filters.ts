export const deublinFilters = [
  {
    id: "pressure",
    title: "Max Pressure",
    options: [
      "Less Than 10 Bar",
      "10-16 Bar",
      "17-33 Bar",
      "34-51 Bar",
      "52-68 Bar",
      "69-102 Bar",
      "More Than 102 Bar",
    ],
  },

  {
    id: "temperature",
    title: "Max Temperature",
    options: [
      "71 °C",
      "80 °C",
      "93 °C",
      "121 °C",
      "205 °C",
      "Not Applicable",
    ],
  },

  // {
  //   id: "industry",
  //   title: "Industry",
  //   options: [
  //     "Machine Tools",
  //     "Steel",
  //     "Engineering",
  //     "Rubber and Tyre",
  //     "Auto",
  //     "Packaging",
  //     "Plastic",
  //     "Metal",
  //     "Printing",
  //   ],
  // },
] as const;