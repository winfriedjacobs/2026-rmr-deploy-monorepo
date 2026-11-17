import { Badge } from "~/components/ui/badge";

export const classesForMessstellenBadge =
  "h-[30px] px-3 text-[16px] bg-blue-500 text-white"; // is re-used by an input element to make it look similar

export function MessstellenBadge({ number }: { number: number }) {
  return <Badge className={classesForMessstellenBadge}>{number}</Badge>;
}
