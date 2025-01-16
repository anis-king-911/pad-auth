// "use client";

import { useContext } from "react";
import { UserContext } from "@/app/(routes)/page";

import ActiveUser from "./ActiveUser";
import UnActiveUser from "./UnActiveUser";

function Authentication() {
  const { user } = useContext(UserContext);

  return !user ? <UnActiveUser /> : <ActiveUser data={user} />;
}

export default Authentication;