import { createDbService } from "@packages/shared/db/dbService";
import type { ProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal";
import { createServerFn } from "@tanstack/react-start";
import _ from "lodash";
import { authMiddleware } from "~/api/authenticate/authMiddleware";
import type {
  MesskofferImportData,
  MessungSelectData,
} from "~/messkoffer/typesAndSchemas/messkofferImportData";

export const selectMessstellenWithoutNullwerteDMSServerFn = createServerFn({
  method: "POST",
})
  .middleware([authMiddleware])
  .validator((messstellen: number[]) => messstellen)
  .handler(async ({ data: messstellen }): Promise<Set<number>> => {
    // regarding createDbService:
    // a) it is ok to "create" it here on each call, because it is a Singleton
    // b) it may not be called on the module level, because then it would happen
    //    in the browser context (which would break if we are accessing an SQLite database
    //    because in the browser there is no SQLite file).
    //    Instead, it must run server side (here --> in a createServerFn() invocation)
    // c) Ann.: in a previous version it was called on the module level, which was no problem
    //    because it created an oracle-service, which is just a TypeScript object without file access

    const distinctMessstellen = [...new Set(messstellen)].sort();
    const batches = _.chunk(distinctMessstellen, 10);

    const dbService = await createDbService();
    let messstellenWithNullwerteDMS: Set<number> = new Set<number>();
    for (const bMessstellen of batches) {
      const bSelected =
        await dbService.selectMessstellenWithNullwerteDMSRecords(bMessstellen);
      messstellenWithNullwerteDMS =
        messstellenWithNullwerteDMS.union(bSelected);
    }
    return /* messstellenWithoutNullwerteDMS = */ new Set(
      distinctMessstellen,
    ).difference(messstellenWithNullwerteDMS);
  });

export const serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit =
  createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator(
      (selectMessungen: (MessungSelectData | null)[]) => selectMessungen,
    )
    .handler(
      async ({
        data: selectMessungen,
      }): Promise<(ProtokollDMSOriginal | null)[]> => {
        // regarding createDbService:
        // a) it is ok to "create" it here on each call, because it is a Singleton
        // b) it may not be called on the module level, because then it would happen
        //    in the browser context (which would break if we are accessing an SQLite database
        //    because in the browser there is no SQLite file).
        //    Instead, it must run server side (here --> in a createServerFn() invocation)
        // c) Ann.: in a previous version it was called on the module level, which was no problem
        //    because it created an oracle-service, which is just a TypeScript object without file access

        const dbService = await createDbService();
        // const nullwerteDMS: NullwerteDMSOriginal[] = await dbService.selectMessstellenWithNullwerteDMSRecords(

        const arrResult: (ProtokollDMSOriginal | null)[] = [];
        for (const selectMessung of selectMessungen) {
          const result: ProtokollDMSOriginal | null = _.isNil(selectMessung)
            ? null
            : await dbService.selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
                selectMessung,
              );
          arrResult.push(result);
        }
        // return arrResult.map((original) => {
        //   return _.isNil(original)
        //     ? null
        //     : convertDmsDataForProtokollDMS(original);
        // });
        return arrResult;
      },
    );

export const serverFnReplaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit =
  createServerFn({ method: "POST" })
    .middleware([authMiddleware])
    .validator((selectMessung: MesskofferImportData) => selectMessung)
    .handler(async ({ data: selectMessung }): Promise<boolean> => {
      // regarding createDbService:
      // a) it is ok to "create" it here on each call, because it is a Singleton
      // b) it may not be called on the module level, because then it would happen
      //    in the browser context (which would break if we are accessing an SQLite database
      //    because in the browser there is no SQLite file).
      //    Instead, it must run server side (here --> in a createServerFn() invocation)
      // c) Ann.: in a previous version it was called on the module level, which was no problem
      //    because it created an oracle-service, which is just a TypeScript object without file access

      const dbService = await createDbService();

      const nullwerteDMSOriginal = await dbService.fetchNullwerteForMessstelle(
        selectMessung.Messstelle,
        "DMS",
      );

      const protokollDMSOriginal: ProtokollDMSOriginal = {
        Messstelle: selectMessung.Messstelle,

        // Messdatum: selectMessung.MessdatumUhrzeit  -- wird nicht gebraucht, sondern MessdatumUhrzeit,
        // "Mess-Uhrzeit": selectMessung.MessdatumUhrzeit -- wird nicht gebraucht, sondern MessdatumUhrzeit
        MessdatumUhrzeit: selectMessung.MessdatumUhrzeit ?? null,

        PersonalNr: selectMessung.PersonalNr,
        // Wetter: selectMessung.Wetter  does not exist,
        Temperatur: selectMessung.Temperatur,
        // Leitungsdruck: selectMessung.Leitungsdruck does not exist,
        // Bemerkungen: selectMessung.Bemerkungen does not exist,
        Laengsdehnung1: selectMessung.Laengsdehnung1,
        Laengsdehnung2: selectMessung.Laengsdehnung2,
        Laengsdehnung3: selectMessung.Laengsdehnung3,
        Laengsdehnung4: selectMessung.Laengsdehnung4,
        Umfangsdehnung1: selectMessung.Umfangsdehnung1,
        Umfangsdehnung4: selectMessung.Umfangsdehnung4,
        IsowertLaengsdehnung1: selectMessung.IsowertLaengsdehnung1,
        IsowertLaengsdehnung2: selectMessung.IsowertLaengsdehnung2,
        IsowertLaengsdehnung3: selectMessung.IsowertLaengsdehnung3,
        IsowertLaengsdehnung4: selectMessung.IsowertLaengsdehnung4,
        IsowertUmfangsdehnung1: selectMessung.IsowertUmfangsdehnung1,
        IsowertUmfangsdehnung4: selectMessung.IsowertUmfangsdehnung1,
        NullwertMessdatum: nullwerteDMSOriginal.Messdatum,

        // "Mess-Anlass":  selectMessung["Mess-Anlass"]  does not exist,
        // KriteriumPressung:  todo: soll das berechnet und gespeichert werden?
        // KriteriumZerrung: todo: soll das berechnet und gespeichert werden?

        Grad1: 45,
        Grad2: 135,
        Grad3: 225,
        Grad4: 315,
        NullwertLaengsdehnung1: nullwerteDMSOriginal.Laengsdehnung1,
        NullwertLaengsdehnung2: nullwerteDMSOriginal.Laengsdehnung2,
        NullwertLaengsdehnung3: nullwerteDMSOriginal.Laengsdehnung3,
        NullwertLaengsdehnung4: nullwerteDMSOriginal.Laengsdehnung4,
        NullwertUmfangsdehnung1: nullwerteDMSOriginal.Umfangsdehnung1,
        NullwertUmfangsdehnung4: nullwerteDMSOriginal.Umfangsdehnung4,
        NullwertBemerkungen: nullwerteDMSOriginal.Bemerkungen,
        Berechnet_Alt_MaximaleLaengsdehnung: 0,
        Berechnet_Alt_Maximalwert: 0,
        Berechnet_Alt_Minimalwert: 0,
        Berechnet_Alt_Delta: 0,
        Berechnet_Alt_Plausibilität: 0,

        // PDF_ist_abgespeichert: 0 -- not used
      };

      return await dbService.replaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
        protokollDMSOriginal,
      );
    });
