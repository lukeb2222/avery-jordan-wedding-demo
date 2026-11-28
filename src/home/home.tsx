import { useEffect, useState } from "react";
import { Image } from "@/image";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import "./home.css";

const PORTRAIT = "/generated-assets/6c4a505705f65121b0ae08ec0cd522a466fa7626d6de5aedf4df3f33cebf1932.webp";
const VENUE = "/generated-assets/b442304cc9767155d80d665be5994e7712eb47bc8fa2e5217cd569601c64bc73.webp";
const HANDS = "/generated-assets/42bd8bf2db0cec5ee3083e467e58f1ec497d417045c161df3e14f25842c740f7.webp";

const days = [
  { day: "Friday, June 11", rows: [["6:30 pm", "Welcome supper", "Long tables and lawn games at the farmhouse. Casual dress."]] },
  { day: "Saturday, June 12", rows: [
    ["3:30 pm", "Guests arrive", "Park at the field gate and take a seat on the lawn."],
    ["4:00 pm", "Ceremony", "Outdoors beside the tree line, about twenty-five minutes."],
    ["4:45 pm", "Cocktail hour", "Cider, lemonade and small plates in the grass."],
    ["6:30 pm", "Dinner", "Family-style supper in the barn."],
    ["8:00 pm", "Dancing", "Barn doors open for the evening."],
    ["10:30 pm", "Shuttles depart", "Return rides to the hotel block every fifteen minutes."],
  ] },
  { day: "Sunday, June 13", rows: [["10:00 am", "Farewell brunch", "Coffee, pastries and goodbyes on the porch."]] },
];

const meals = [
  ["Herb-roasted chicken", "Pan jus, buttered sweet corn, new potatoes"],
  ["Braised short rib", "Soft polenta, roasted carrots"],
  ["Wild mushroom risotto", "Vegetarian, finished with parmesan"],
];

type Step = "attend" | "meal" | "review" | "done";

function ReplySheet() {
  const [step, setStep] = useState<Step>("attend");
  const [name, setName] = useState("Morgan Ellis");
  const [email, setEmail] = useState("morgan.ellis@example.com");
  const [attending, setAttending] = useState("");
  const [meal, setMeal] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const yes = attending === "yes";
  const order: Step[] = yes ? ["attend", "meal", "review"] : ["attend", "review"];

  const next = () => {
    setErr("");
    if (step === "attend") {
      if (!name.trim()) return setErr("Please enter a name for the reply.");
      if (!attending) return setErr("Please choose attending or declining.");
      setStep(yes ? "meal" : "review");
    } else if (step === "meal") {
      if (!meal) return setErr("Please choose a meal.");
      setStep("review");
    }
  };
  const back = () => { setErr(""); setStep(step === "review" && !yes ? "attend" : step === "review" ? "meal" : "attend"); };
  const reset = () => { setStep("attend"); setAttending(""); setMeal(""); setNote(""); setErr(""); };

  return (
    <div className="sheet" id="reply" aria-live="polite">
      {step !== "done" && (
        <div className="steps" aria-hidden="true">
          {order.map((s, i) => <span key={s} className={order.indexOf(step) >= i ? "on" : ""} />)}
        </div>
      )}
      {step === "attend" && (
        <form onSubmit={(e) => { e.preventDefault(); next(); }}>
          <p className="meta" style={{ margin: "0 0 6px" }}>Practice reply · Step 1</p>
          <h3>Will you join us?</h3>
          <div className="field">
            <label className="fl" htmlFor="g-name">Guest name</label>
            <Input id="g-name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
          </div>
          <div className="field">
            <label className="fl" htmlFor="g-email">Email</label>
            <Input id="g-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
          </div>
          <fieldset>
            <legend>Your reply</legend>
            <RadioGroup value={attending} onValueChange={setAttending} className="gap-0" aria-label="Your reply">
              <label className="opt"><RadioGroupItem value="yes" id="a-yes" /><span>Joyfully attending</span></label>
              <label className="opt"><RadioGroupItem value="no" id="a-no" /><span>Regretfully declining</span></label>
            </RadioGroup>
          </fieldset>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="row"><button type="submit" className="btn-line btn-solid">Continue</button></div>
        </form>
      )}
      {step === "meal" && (
        <form onSubmit={(e) => { e.preventDefault(); next(); }}>
          <p className="meta" style={{ margin: "0 0 6px" }}>Practice reply · Step 2</p>
          <h3>Choose your supper</h3>
          <fieldset>
            <legend>Meal for Saturday dinner</legend>
            <RadioGroup value={meal} onValueChange={setMeal} className="gap-0" aria-label="Meal for Saturday dinner">
              {meals.map(([m, d]) => (
                <label className="opt" key={m}><RadioGroupItem value={m} /><span>{m}<small>{d}</small></span></label>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="field">
            <label className="fl" htmlFor="g-note">Dietary notes (optional)</label>
            <Input id="g-note" type="text" value={note} onChange={(e) => setNote(e.target.value)} autoComplete="off" />
          </div>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="row">
            <button type="button" className="btn-line" onClick={back}>Back</button>
            <button type="submit" className="btn-line btn-solid">Review reply</button>
          </div>
        </form>
      )}
      {step === "review" && (
        <div>
          <p className="meta" style={{ margin: "0 0 6px" }}>Practice reply · Review</p>
          <h3>Check your reply</h3>
          <dl>
            <div><dt>Guest</dt><dd>{name}</dd></div>
            <div><dt>Email</dt><dd>{email || "—"}</dd></div>
            <div><dt>Reply</dt><dd>{yes ? "Joyfully attending" : "Regretfully declining"}</dd></div>
            {yes && <div><dt>Meal</dt><dd>{meal}</dd></div>}
            {yes && note && <div><dt>Notes</dt><dd>{note}</dd></div>}
          </dl>
          <div className="row">
            <button type="button" className="btn-line" onClick={back}>Back</button>
            <button type="button" className="btn-line btn-solid" onClick={() => setStep("done")}>Send practice reply</button>
          </div>
        </div>
      )}
      {step === "done" && (
        <div>
          <p className="meta" style={{ margin: "0 0 6px" }}>Practice reply · Confirmation</p>
          <h3>{yes ? "We’ll see you there" : "We’ll miss you"}</h3>
          <p style={{ margin: "0 0 16px" }}>
            {yes ? `Thank you, ${name}. Your reply for the weekend of June 12 would be on its way, with ${meal.toLowerCase()} for supper.` : `Thank you, ${name}. Your regrets would be on their way to Avery and Jordan.`}
          </p>
          <dl>
            <div><dt>Reply</dt><dd>{yes ? "Attending" : "Declining"}</dd></div>
            {yes && <div><dt>Meal</dt><dd>{meal}</dd></div>}
          </dl>
          <p className="meta" style={{ margin: "0 0 16px" }}>Practice only. Nothing was sent, saved or tracked.</p>
          <div className="row"><button type="button" className="btn-line" onClick={reset}>Try the reply again</button></div>
        </div>
      )}
    </div>
  );
}

export function Home() {
  const [barHidden, setBarHidden] = useState(false);
  useEffect(() => {
    const el = document.getElementById("rsvp");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBarHidden(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="wd">
      <p className="margin-note meta">Sample wedding · for demonstration only</p>
      <main>
        <header className="open wrap">
          <div className="open-text">
            <p className="meta kicker">Together with their families</p>
            <h1><span>Avery</span><span className="amp" aria-hidden="true">&amp;</span><span className="sr-only"> and </span><span>Jordan</span></h1>
            <p className="invite">request the pleasure of your company at their wedding</p>
            <div className="dateblock" aria-label="Saturday, June 12, 2027">
              <span className="dow">Saturday</span>
              <span className="num" aria-hidden="true">12</span>
              <span className="mon">June<br />2027</span>
            </div>
            <p className="place">Prairie Bend Farm<br /><span>near Peoria, Illinois</span></p>
            <a href="#reply" className="btn-line btn-solid">RSVP</a>
          </div>
          <figure className="portrait">
            <Image src={PORTRAIT} alt="A weathered stone arch in a garden wall, softly covered in white climbing roses and ivy" width={560} height={720} priority />
          </figure>
        </header>
        <a href="#reply" className="rsvp-bar btn-line btn-solid" data-hidden={barHidden ? "true" : undefined}>RSVP · Kindly reply by May 1</a>

        <section className="chapter wrap" aria-labelledby="weekend">
          <h2 id="weekend">The weekend</h2>
          {days.map((d) => (
            <div key={d.day}>
              <p className="meta day">{d.day}</p>
              <ol className="tl" >
                {d.rows.map(([t, h, p]) => (
                  <li key={t + h}><span className="t">{t}</span><div><h3>{h}</h3><p>{p}</p></div></li>
                ))}
              </ol>
            </div>
          ))}
        </section>

        <section className="chapter wrap" aria-labelledby="venue">
          <h2 id="venue">The venue</h2>
          <div className="venue-back">
            <div>
              <h3>Prairie Bend Farm</h3>
              <p>A working farm on the edge of the Illinois River bluffs, about twenty minutes from downtown Peoria. The ceremony is on the lawn; dinner and dancing are in the restored timber barn.</p>
              <p className="meta">Dunlap, Illinois · Outdoor ceremony, indoor reception</p>
            </div>
            <div>
              <h3>Good to know</h3>
              <p>Lawn and gravel paths: flat shoes are friendlier than heels. Evenings cool off, so bring a layer. Step-free access reaches the lawn and the barn.</p>
              <p>Dress is garden formal. In case of rain, the ceremony moves into the barn.</p>
            </div>
          </div>
        </section>
        <figure className="venue-photo">
          <Image src={VENUE} alt="The timber barn at Prairie Bend Farm with open doors, mown lawn, prairie grasses and a tree line beyond" width={1440} height={600} />
        </figure>

        <section className="chapter wrap" aria-labelledby="travel">
          <h2 id="travel">Getting here</h2>
          <div className="travel">
            <div><h3>By air</h3><p>Fly into General Wayne A. Downing Peoria International (PIA), about twenty-five minutes from the farm. Chicago airports are a three-hour drive.</p></div>
            <div><h3>By car</h3><p>Take I-74 to the Dunlap exit and follow the signs to the field gate. Parking is free and on site. Rideshare is limited late at night, so please use the shuttle.</p></div>
            <div><h3>Where to stay</h3><p>A block of rooms is held at a riverfront hotel in downtown Peoria. Shuttles run between the hotel and the farm on Friday, Saturday and Sunday.</p></div>
          </div>
        </section>

        <section className="spread wd-dark" aria-labelledby="rsvp">
          <div className="spread-in">
            <div>
              <p className="meta" style={{ marginBottom: 14 }}>Kindly reply by May 1</p>
              <h2 id="rsvp">Will you celebrate with us?</h2>
              <p style={{ maxWidth: 420 }}>Try the reply sheet as a guest would on a phone. Your details are filled in for you, and nothing you enter leaves this page.</p>
              <ReplySheet />
            </div>
            <figure className="spread-photo">
              <Image src={HANDS} alt="Two pairs of hands holding a blank cream reply card" width={360} height={480} />
            </figure>
          </div>
          <div className="colophon meta">Avery &amp; Jordan · June 12, 2027 · Peoria, Illinois</div>
        </section>
      </main>
    </div>
  );
}
