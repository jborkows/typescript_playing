export type CSVRow = Array<string>
export type ExportableMessage = {
  message: string,
  // Tip: use createCSV for type safety
  asTable: Array<CSVRow>
}

export type MatchLength<Header extends readonly string[], RowType = string> = {
  [K in keyof Header]: RowType;
};

interface CSVConfig<T extends readonly string[]> {
  header: T;
  data: MatchLength<T>[];
}

function aaa() {
  const header = ["one", "two"] as const;
  const data = [[1, 2, 3], [3, 5, 4]]
  createCSV({ header: header, data: data.map((i): MatchLength<typeof header> => [i[0] + '', i[1] + '']) })
}

export function createCSV<T extends readonly string[]>(config: CSVConfig<T>): Array<CSVRow> {
  let data: Array<CSVRow> = []
  data.push(config.header.map(i => '' + i))
  config.data.forEach(item => {
    const parsed = item.map(i => '' + i)
    data.push(parsed)
  })
  return data;
}
