//

export default function joinString(...params: (string | number)[]): string {
  return params?.join("") ?? "";
}

//

export const mthd = {
  joinString: (...params: (string | number)[]): string => params.join("") ?? "",
};
