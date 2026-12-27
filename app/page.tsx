import App from "@/components/App";
import { hasModel } from "@/lib/model";

export const dynamic = "force-dynamic";

export default function Page() {
  return <App ai={hasModel()} />;
}
