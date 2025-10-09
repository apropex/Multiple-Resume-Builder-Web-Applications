import * as React from "react";
import UserContext, { type IUserContext } from "../context/userContext";

//

export default function useUserContext() {
  return React.useContext(UserContext) as IUserContext;
}
