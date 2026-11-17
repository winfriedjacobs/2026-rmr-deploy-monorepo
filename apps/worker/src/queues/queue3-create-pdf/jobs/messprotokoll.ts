import type { MessungSelection } from "~/queues/queue3-create-pdf/interfaces.ts";

export function createJobNameMessprotokoll(payload: MessungSelection) {
  const { messtyp, messstelle, messdatumUhrzeit } = payload;
  return `${messtyp}-${messstelle}-${messdatumUhrzeit}`;
}
