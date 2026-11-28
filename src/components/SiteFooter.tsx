import { ClockIcon, PinIcon, SparkIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer class="site-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="footer-word">
            Christ <em>Cakes</em>
          </span>
          <p>
            Small-batch cakes, cupcakes, and pastries. Baked with grace in Kingston, Jamaica, and
            shared around tables that matter.
          </p>
        </div>

        <div class="footer-links">
          <a href="/menu">The menu</a>
          <a href="/about">Our story</a>
          <a href="/order">Start an order</a>
          <a href="https://github.com/titan-65/bug-free-octo-meme" target="_blank" rel="noreferrer">
            Original project
          </a>
        </div>

        <div class="footer-note">
          <p class="footer-label">Pickup & questions</p>
          <p>
            <PinIcon size={16} /> Kingston, Jamaica
          </p>
          <p>
            <ClockIcon size={16} /> Thursday–Saturday, 9am–5pm
          </p>
          <p>
            <SparkIcon size={16} /> Custom cakes need 5 days
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {new Date().getFullYear()} Christ Cakes</span>
        <a href="https://vantolbennett.com/learn/solidjs-christ-cakes">
          Built with SolidJS for the Vantol Bennett learn series.
        </a>
      </div>
    </footer>
  );
}
