import type { Connection } from "oracledb";
import oracledb from "oracledb";

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT; // TODO

let connection: Connection;

async function run(): Promise<void> {
  connection = await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING,
  });

  // console.log("Connected", connection);

  const result = await connection.execute(
    `SELECT * FROM DMSSDM."NullwerteDMS" where "Messstelle" = :mst`,
    [476], // bind value for :mst
  );

  console.log(JSON.stringify(result.rows, null, 2));
}

run()
  .catch((err) => console.error(err))
  .finally(() => connection.close());
