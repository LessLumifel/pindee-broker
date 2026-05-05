export function formDataToBoolean(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return false;
  }

  return value === "true" || value === "on" || value === "1";
}

export function formDataToNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return Number.NaN;
  }

  return Number(value);
}

export function formDataToString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : "";
}
