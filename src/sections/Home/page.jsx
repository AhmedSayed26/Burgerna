import CurtainPage from "@/components/layout/CurtainPage";
import BurgerBuilder from "./components/BurgerBuilder";
import BurgerStory from "./components/BurgerStory";

export default function HomePage() {
  return (
    <CurtainPage place="home">
      <BurgerStory />
      <BurgerBuilder />
    </CurtainPage>
  );
}
