//

import { format } from "date-fns";
import joinString from "./joinString";

export function formatYearMonth(date?: string): string {
  return date ? format(new Date(date), "MMM / yyyy") : "";
}

export function formatStartEndDate(startDate?: string, endDate?: string) {
  const formattedStartDate = startDate ? format(new Date(startDate), "MMM / yyyy") : null;
  const formattedEndDate = endDate ? format(new Date(endDate), "MMM / yyyy") : null;

  return formattedStartDate && formattedEndDate
    ? joinString(formattedStartDate, " - ", formattedEndDate)
    : formattedStartDate
    ? formattedStartDate
    : formattedEndDate || "";
}
