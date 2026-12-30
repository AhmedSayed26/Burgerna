import Badge from "@/components/shared/Badge";
import Button from "@/components/shared/Button";
import Card from "@/components/shared/Card";
import Input from "@/components/shared/Input";
import Price from "@/components/shared/Price";
import QuantityStepperDemo from "./QuantityStepperDemo";

export const metadata = {
  title: "Design system",
  robots: { index: false },
};

const colors = [
  ["navy", "#0A2470", "Text and footer", "bg-navy text-white"],
  ["brand", "#1649C8", "Main colour, large areas", "bg-brand text-white"],
  ["brand-light", "#2F6BE8", "Hover and borders", "bg-brand-light text-white"],
  ["red", "#E0252B", "Offers, main action on white", "bg-red text-white"],
  ["orange", "#F28C28", "Small accents, spicy tag", "bg-orange text-navy"],
  ["yellow", "#FFD23F", "Main action on blue", "bg-yellow text-navy"],
  ["white", "#FFFFFF", "Pages and cards", "bg-white text-navy"],
];

const shades = [
  ["red-dark", "#B91A20", "bg-red-dark text-white"],
  ["yellow-dark", "#F5BD1A", "bg-yellow-dark text-navy"],
  ["surface", "#F1F5FE", "bg-surface text-navy"],
  ["line", "#CFDAF5", "bg-line text-navy"],
  ["muted", "#4A5A8C", "bg-muted text-white"],
];

const type = [
  ["text-display", "font-display text-display", "Smash burgers"],
  ["text-h1", "font-display text-h1", "Page title"],
  ["text-h2", "font-display text-h2", "Section title"],
  ["text-h3", "text-h3 font-semibold", "Product name"],
  ["text-body", "text-body", "Body text for descriptions and paragraphs."],
  ["text-small", "text-small text-muted", "Small text for notes."],
];

function Section({ title, children }) {
  return (
    <section className="grid gap-6">
      <h2 className="font-display text-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl gap-16 px-4 py-12 sm:px-8">
      <h1 className="font-display text-h1">Design system</h1>

      <Section title="Colours">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {colors.map(([name, hex, use, classes]) => (
            <li
              key={name}
              className={`flex min-h-36 flex-col justify-end rounded-card border border-line p-4 ${classes}`}
            >
              <strong className="text-start">{name}</strong>
              <span className="text-start text-small">{hex}</span>
              <span className="text-small">{use}</span>
            </li>
          ))}
        </ul>
        <h3 className="text-h3 font-semibold">Supporting shades</h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {shades.map(([name, hex, classes]) => (
            <li key={name} className={`rounded-control p-3 text-small ${classes}`}>
              <strong className="block">{name}</strong>
              {hex}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        <dl className="grid gap-5">
          {type.map(([name, classes, sample]) => (
            <div key={name} className="grid items-baseline gap-1 border-b border-line pb-5 md:grid-cols-[9rem_1fr]">
              <dt className="text-small text-muted">{name}</dt>
              <dd className={classes}>{sample}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Buttons">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-wrap items-center gap-3 rounded-card border border-line p-6">
            <Button>Order now</Button>
            <Button variant="outline">See the menu</Button>
            <Button variant="ghost">Cancel</Button>
            <Button disabled>Sold out</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-card bg-brand p-6 text-white">
            <Button variant="accent">Order now</Button>
            <Button variant="outline">See the menu</Button>
            <Button variant="ghost">Cancel</Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section title="Badges, price and quantity">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="sale">20% off</Badge>
          <Badge variant="popular">Most ordered</Badge>
          <Badge variant="spicy">Spicy</Badge>
          <Badge variant="info">New</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <Price value={185} />
          <Price value={148} oldValue={185} />
          <QuantityStepperDemo />
        </div>
      </Section>

      <Section title="Card">
        <div className="rounded-card bg-surface p-6">
          <Card className="grid max-w-sm gap-3">
            <Badge variant="popular" className="justify-self-start">Most ordered</Badge>
            <h3 className="text-h3 font-semibold">Double cheeseburger</h3>
            <p className="text-muted">Two patties, double cheddar and house sauce.</p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Price value={185} />
              <Button size="sm">Add to cart</Button>
            </div>
          </Card>
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid gap-6 md:grid-cols-2">
          <Input label="Name" name="name" autoComplete="name" hint="As it should appear on the order" />
          <Input label="Mobile number" name="phone" type="tel" autoComplete="tel" error="Enter a mobile number so we can reach you" />
        </div>
      </Section>

      <Section title="Colour rules">
        <ul className="grid list-disc gap-2 ps-5">
          <li>The main button is red on white, and yellow on blue or navy.</li>
          <li>Never put red text or buttons directly on blue: they are unreadable.</li>
          <li>Text on yellow and orange is navy, not white.</li>
          <li>One main action per section.</li>
        </ul>
      </Section>
    </main>
  );
}
