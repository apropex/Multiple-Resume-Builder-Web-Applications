//

import { format } from "date-fns";
import joinString from "./joinString";

export function formatYearMonth(date?: string): string {
  return date ? joinString(format(new Date(date), "MMM / yyyy")) : "";
}
