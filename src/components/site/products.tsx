import { useEffect, useState } from "react";
import { PHONE_LINES, PRODUCT_RANGE } from "@/lib/content";
import { loadShopData, saveShopData } from "@/lib/shop-auth";

const DETAILS: Record<string, string> = {
  "Turmeric Powder": "Ground turmeric for the daily pot.",
  "Red Chilli Powder": "Dried red chilli, ground for cooking.",
  "Coriander Powder": "Coriander seed, ground fine.",
  "Garam Masala": "A warm spice blend for curries and rice.",
  "Sambar Powder": "Lentil-stew masala for sambar.",
  "Rasam Powder": "Spice mix for rasam.",
  "Biryani Masala": "Whole-spice blend for biryani and pulao.",
  "Cumin Powder": "Jeera, ground for tempering and gravies.",
  "Coconut Powder": "Dried coconut, ground for chutney and curry.",
  "Millet Mix": "A mix of millets for porridge and batter.",
  "Ragi": "Finger millet, for mudde, dosa and malt.",
  "Ragi Malt": "Ragi flour ready to mix as a drink.",
  "Groundnut Oil": "Pressed groundnut oil for cooking.",
  "Sesame Oil": "Pressed sesame oil for cooking and tempering.",
  "Herbal Bathing Soap": "A bathing bar made with herbs.",
  "Ayurvedic Shampoo": "Hair wash made with herbs, not added chemicals.",
  "Hair Conditioner": "A light rinse after the herbal shampoo.",
  "Moisturising Lotion": "A simple lotion for dry skin.",
  "Herbal Hair Oil": "Oil for the scalp, made with herbs.",
  "Face Wash": "A mild wash for the face.",
  "Handwash": "Hand wash for the basin.",
  "Body Wash": "A daily body wash without added chemicals.",
  "Aloe Vera Gel": "Aloe gel for the skin.",
  "Perfume / Body Spray": "A light body spray.",
  "White Phenyl": "A white phenyl for floors.",
  "Black Phenyl": "A stronger phenyl for floors and drains.",
  "Floor Cleaner": "Liquid cleaner for tiled and stone floors.",
  "Toilet Cleaner": "Cleaner for the toilet bowl.",
  "Glass Cleaner": "Cleaner for windows and glass.",
  "Liquid Detergent": "Liquid for clothes, by hand or machine.",
  "Washing Powder": "Powder for a regular clothes wash.",
  "Dishwash Liquid": "Liquid for vessels and the sink.",
  "Dishwash Bar": "A bar for scrubbing vessels.",
  "Room Freshener": "A light freshener for the room.",
  "Cotton Wicks (Pooja Batti)": "Cotton wicks for the lamp.",
  "Agarbatti (Incense Sticks)": "Incense sticks for the daily pooja.",
  "Dhoop Sticks": "Dhoop for the evening lamp.",
  "Camphor (Kapoor)": "Camphor tablets for aarti.",
  "Haldi Powder": "Turmeric for kumkum and the pooja plate.",
  "Kumkum": "Kumkum for the forehead and the altar.",
  "Pooja Oil": "Oil for the lamp.",
  "Ghee Wicks": "Wicks prepared with ghee.",
  "Sambrani Cups": "Sambrani cups for the dhoop stand.",
  "Havan Samagri": "A mix of offerings for havan.",
};
const productLine = PHONE_LINES.find((line) => line.title.startsWith("INCHARA"));
const CART_KEY = "sakhi-cart";

function orderText(lines: { name: string; qty: number }[]) {
  const list = lines.map((line, index) => `${index + 1}. ${line.name} — Qty ${line.qty}`).join("\n");
  return ["Hello Nirmata Group,", "", "I would like to order your INCHARA Home products.", "", list, "", "Thank you."].join(
    "\n",
  );
}

function whatsappHref(tel: string, text: string) {
  const digits = tel.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function ProductsPanel() {
  const phones = productLine?.phones ?? [];
  const [cart, setCart] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  const [searches, setSearches] = useState<string[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let local: Record<string, number> = {};
    try {
      const saved = sessionStorage.getItem(CART_KEY);
      if (saved) local = JSON.parse(saved) as Record<string, number>;
    } catch {
      /* keep an empty cart */
    }
    void loadShopData()
      .then((data) => {
        const accountCart = data.cart ?? {};
        const next = data.phone && Object.keys(accountCart).length ? accountCart : local;
        setPhone(data.phone);
        setSearches(data.searches ?? []);
        setCart(next);
        if (data.phone && !Object.keys(accountCart).length && Object.keys(local).length) {
          void saveShopData({ data: { cart: local, searches: data.searches ?? [] } });
        }
      })
      .catch(() => setCart(local))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
    if (phone) void saveShopData({ data: { cart, searches } });
  }, [cart, searches, ready, phone]);

  function setQty(name: string, qty: number) {
    setCart((current) => {
      const next = { ...current };
      if (qty < 1) delete next[name];
      else next[name] = qty;
      return next;
    });
  }

  function rememberSearch(value: string) {
    const term = value.trim();
    if (!phone || term.length < 2) return;
    setSearches((current) => [term, ...current.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 8));
  }

  const needle = query.trim().toLowerCase();
  const groups = PRODUCT_RANGE.groups
    .map((group) => ({
      ...group,
      items: needle ? group.items.filter((item) => item.name.toLowerCase().includes(needle)) : group.items,
    }))
    .filter((group) => group.items.length > 0);

  const lines = Object.entries(cart).map(([name, qty]) => ({ name, qty }));
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const message = orderText(lines);

  return (
    <div className="mt-8 grid gap-10">
      <img
        src="/photos/products/inchara-home-2.webp"
        alt="Nirmata Groups, INCHARA Home Products, with the women who make them"
        width={1100}
        height={619}
        loading="lazy"
        decoding="async"
        className="-mx-4 w-[calc(100%+2rem)] max-w-none border-y border-line sm:mx-0 sm:w-full sm:rounded-lg sm:border"
      />
      <div className="max-w-3xl">
        {PRODUCT_RANGE.background.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-muted first:mt-0">
            {paragraph}
          </p>
        ))}
        <p className="mt-4 text-sm leading-relaxed text-navy">
          Add items and a quantity, then send the list on WhatsApp. Price is confirmed on that chat.
        </p>
        {phone ? (
          <p className="mt-2 text-sm text-muted">Signed in as +91 {phone}. Cart and searches are saved to this number.</p>
        ) : (
          <p className="mt-2 text-sm text-muted">
            <a href="/login" className="font-semibold text-navy">
              Sign in with OTP
            </a>{" "}
            to keep your cart and search history.
          </p>
        )}
      </div>
      <form
        className="max-w-xl"
        onSubmit={(event) => {
          event.preventDefault();
          rememberSearch(query);
        }}
      >
        <label htmlFor="product-search" className="text-sm font-semibold text-navy">
          Search products
        </label>
        <input
          id="product-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onBlur={() => rememberSearch(query)}
          placeholder="Turmeric, soap, plates"
          className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm"
        />
      </form>
      {phone && searches.length > 0 ? (
        <div>
          <p className="text-sm font-semibold text-navy">Recent searches</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {searches.map((term) => (
              <li key={term}>
                <button
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-navy"
                >
                  {term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <CartBox phones={phones} lines={lines} message={message} count={count} onQty={setQty} />
      {groups.map((group) => (
        <section key={group.title} aria-labelledby={`products-${group.title}`}>
          <h3 id={`products-${group.title}`} className="font-display text-2xl font-semibold text-navy">
            {group.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">{group.note}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {group.items.map((item) => {
              const qty = cart[item.name] ?? 0;
              return (
                <li key={item.name} className="flex flex-col overflow-hidden rounded-md border border-line bg-paper [content-visibility:auto]">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={200}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-2">
                    <p className="text-sm font-semibold leading-snug text-navy">{item.name}</p>
                    <p className="mt-1 text-xs leading-snug text-muted">{DETAILS[item.name] ?? item.note}</p>
                    {qty > 0 ? (
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Reduce ${item.name}`}
                          onClick={() => setQty(item.name, qty - 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-lg font-semibold text-navy"
                        >
                          −
                        </button>
                        <span className="min-w-4 text-center text-sm font-semibold text-navy">{qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          onClick={() => setQty(item.name, qty + 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line text-lg font-semibold text-navy"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setQty(item.name, 1)}
                        className="mt-2 inline-flex h-8 items-center self-start rounded-md bg-navy px-3 text-xs font-semibold text-on-navy"
                      >
                        Add
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <CartBox phones={phones} lines={lines} message={message} count={count} onQty={setQty} />
    </div>
  );
}

function CartBox({
  phones,
  lines,
  message,
  count,
  onQty,
}: {
  phones: readonly { display: string; tel: string }[];
  lines: { name: string; qty: number }[];
  message: string;
  count: number;
  onQty: (name: string, qty: number) => void;
}) {
  return (
    <section className="rounded-md border border-line bg-card px-4 py-4 sm:px-5" aria-label="Shopping cart">
      <h3 className="font-display text-xl font-semibold text-navy">Cart{count > 0 ? ` · ${count}` : ""}</h3>
      {lines.length === 0 ? (
        <p className="mt-2 text-sm text-muted">No items yet. Add a product and set the quantity.</p>
      ) : (
        <ul className="mt-3 divide-y divide-line">
          {lines.map((line) => (
            <li key={line.name} className="flex items-center justify-between gap-3 py-2">
              <span className="text-sm font-semibold text-navy">{line.name}</span>
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Reduce ${line.name}`}
                  onClick={() => onQty(line.name, line.qty - 1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-navy"
                >
                  −
                </button>
                <span className="min-w-6 text-center text-sm font-semibold text-navy">Qty {line.qty}</span>
                <button
                  type="button"
                  aria-label={`Increase ${line.name}`}
                  onClick={() => onQty(line.name, line.qty + 1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-navy"
                >
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {phones.map((phone) => (
          <a
            key={phone.tel}
            href={lines.length ? whatsappHref(phone.tel, message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={lines.length === 0}
            className={`inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold ${
              lines.length
                ? "bg-navy text-on-navy"
                : "pointer-events-none bg-line text-muted"
            }`}
          >
            WhatsApp list {phone.display}
          </a>
        ))}
      </div>
    </section>
  );
}
