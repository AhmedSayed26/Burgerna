import BurgerBuilder from "./components/BurgerBuilder";
import BurgerStory from "./components/BurgerStory";

export default function HomePage() {
  return (
    <main>
      <BurgerStory />
      <BurgerBuilder />
    </main>
  );
}
