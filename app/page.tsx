import { redirect } from "next/navigation";
import { hasSession } from "./session";
import Workspace from "./workspace";
export default async function Home() {
  if (!(await hasSession().catch(() => false))) redirect("/login");
  return <Workspace />;
}
