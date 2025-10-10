/* eslint-disable @typescript-eslint/no-explicit-any */
import toast from "react-hot-toast";

//

export default function errorHandler(error: any): string {
  const errMsg =
    error.response?.data?.message || "Something went wrong, please try again later";
  toast.error(errMsg);
  return errMsg;
}
