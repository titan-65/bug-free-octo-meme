export default function NotFound() {
  return (
    <section class="empty-state empty-state-large not-found">
      <p class="eyebrow">404</p>
      <h1>This slice is missing.</h1>
      <p>The page you were looking for is not on the counter. Try the menu instead.</p>
      <a class="button button-primary" href="/menu">
        Back to the cakes
      </a>
    </section>
  );
}
