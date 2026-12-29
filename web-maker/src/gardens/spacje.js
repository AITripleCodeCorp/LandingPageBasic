// Twarda spacja po „i”, „w”, „z” itd., żeby nie zostawały na końcu wiersza
export const tw = (o) => JSON.parse(JSON.stringify(o).replace(/(?<=[\s"(])([aiouwzAIOUWZ]) (?=\S)/g, '$1\u00a0'))
