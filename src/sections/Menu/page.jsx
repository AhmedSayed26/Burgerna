import MenuSpotlight from "./components/MenuSpotlight";

export default function MenuPage() {
  return (
    <main className="flex grow flex-col">
      <h1 className="sr-only">Menu: pick your burger</h1>
      <MenuSpotlight />
    </main>
  );
}
