import CurtainPage from "@/components/layout/CurtainPage";
import MenuSpotlight from "./components/MenuSpotlight";

export default function MenuPage() {
  return (
    <CurtainPage place="menu" className="flex grow flex-col">
      <h1 className="sr-only">Menu: pick your burger</h1>
      <MenuSpotlight />
    </CurtainPage>
  );
}
