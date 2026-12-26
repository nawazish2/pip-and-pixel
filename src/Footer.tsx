import { useEffect, useState } from "react";
import camp from "./camp.svg?raw";
import "./afterhours.css";
const repo = "https://github.com/nawazish2/pip-and-pixel";
export function Footer() {
  useEffect(() => {
    const footer = document.querySelector("footer.campground")!;
    const visit = () => {
      if (location.hash === "#campfire")
        requestAnimationFrame(() => footer.scrollIntoView({ block: "end" }));
    };
    visit();
    window.addEventListener("hashchange", visit);
    return () => {
      window.removeEventListener("hashchange", visit);
    };
  }, []);
  const [wish, setWish] = useState(false);
  useEffect(() => {
    if (!wish) return;
    const t = setTimeout(() => setWish(false), 3200);
    return () => clearTimeout(t);
  }, [wish]);
  return (
    <footer id="campfire" className={"campground" + (wish ? " wishing" : "")}>
      <div className="skyline">
        <div className="shell dusk">
          <div className="signoff">
            <h2>
              Pip <em>&amp;</em> Pixel
            </h2>
            <p>Drawing little things in public, one icon at a time.</p>
            <button
              className="wish"
              aria-live="polite"
              onClick={() => setWish(true)}
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="#ffd05a"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m12 2 3.3 6.3 7 1-5 5 .9 7.1-6.2-3.3-6.5 3.3 1.2-7.1-5-5 7-1Z" />
              </svg>
              {wish ? "Wish sent!" : "Make a wish"}
            </button>
          </div>
          <div
            className="camp"
            role="img"
            aria-label="Pip and Pixel roast marshmallows beside a campfire under a crescent moon"
            dangerouslySetInnerHTML={{ __html: camp }}
          />
        </div>
        <div aria-hidden className="meteor-shower">
          {Array.from({ length: 8 }, (_, i) => (
            <i
              key={i}
              style={{
                left: i * 11 + 21 + "%",
                top: ((i * 17) % 38) + 3 + "%",
                animationDelay: i * 0.19 + "s",
              }}
            />
          ))}
        </div>
      </div>
      <div
        className="shell footnav"
        onClick={(e) => {
          const el = (e.target as HTMLElement).closest("a");
          if (el?.hash === "#guide" && location.hash === el.hash) {
            const guide =
              document.querySelector<HTMLDetailsElement>("#instructions");
            if (guide) {
              guide.open = true;
              guide.scrollIntoView();
            }
          } else if (el && el.hash && location.hash === el.hash)
            document.querySelector("header")?.scrollIntoView();
        }}
      >
        <div>
          <strong>Explore</strong>
          <a href="#library">Icons</a>
          <a href="#motion">Motion</a>
          <a href="#interactions">Interactions</a>
        </div>
        <div>
          <strong>Learn</strong>
          <a href="#docs">Docs</a>
          <a href="#agents">For agents</a>
          <a href="#mcp">MCP setup</a>
          <a href="#journal">Design notes</a>
          <a href="#guide">Usage guide</a>
        </div>
        <div>
          <strong>Community</strong>
          <a href={repo}>GitHub</a>
          <a href={repo + "/issues/new"}>Request an icon</a>
        </div>
        <div>
          {" "}
          <button
            className="up"
            onClick={() => {
              document.querySelector("header a")?.scrollIntoView({
                block: "center",
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
              document
                .querySelector<HTMLAnchorElement>("header a")
                ?.focus({ preventScroll: true });
            }}
          >
            Back to top
          </button>
        </div>
      </div>
      <div className="shell credits">
        <span>
          Built in public by{" "}
          <a href="https://github.com/nawazish2">@nawazish2</a>
        </span>
        <a href="#guide">Public preview · Reuse terms pending</a>
      </div>
    </footer>
  );
}
