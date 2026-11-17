export type MesskofferCsvRow = [
  intern1: string,
  intern2: string,
  Messstelle: string,
  tagUndMonat: string,
  jahr: string,
  stundeUndMinute: string,
  sekunde: string,
  PersonalNr: string,
  Laengsdehnung1: string,
  Laengsdehnung2: string,
  Laengsdehnung3: string,
  Laengsdehnung4: string,
  Umfangsdehnung1: string,
  Umfangsdehnung4: string,
  IsowertLaengsdehnung1: string,
  IsowertLaengsdehnung2: string,
  IsowertLaengsdehnung3: string,
  IsowertLaengsdehnung4: string,
  IsowertUmfangsdehnung1: string,
  IsowertUmfangsdehnung4: string,
  Feuchte: string,
  Temperatur: string,
];

export type MesskofferRawData = {
  intern1: string;
  intern2: string;
  Messstelle: string;
  tagUndMonat: string;
  jahr: string;
  stundeUndMinute: string;
  sekunde: string;
  PersonalNr: string;
  Laengsdehnung1: string;
  Laengsdehnung2: string;
  Laengsdehnung3: string;
  Laengsdehnung4: string;
  Umfangsdehnung1: string;
  Umfangsdehnung4: string;
  IsowertLaengsdehnung1: string;
  IsowertLaengsdehnung2: string;
  IsowertLaengsdehnung3: string;
  IsowertLaengsdehnung4: string;
  IsowertUmfangsdehnung1: string;
  IsowertUmfangsdehnung4: string;
  Feuchte: string;
  Temperatur: string;
};

export type ErrorStateOverWritten = Partial<MesskofferRawData> & {
  MessdatumUhrzeit?: Date;
};
