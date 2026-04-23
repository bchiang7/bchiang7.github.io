import SiteClientEffects from '../components/site-client-effects';

function ThemeSwitch() {
  return (
    <div className="switch-wrapper">
      <div className="sun"></div>
      <div className="toggle-wrapper">
        <input id="switch" type="checkbox" />
        <label htmlFor="switch" id="toggle">
          Toggle
        </label>
      </div>
      <div className="moon"></div>
    </div>
  );
}

export default function NotFoundPage() {
  return (
    <>
      <SiteClientEffects />
      <div className="not-found">
        <ThemeSwitch />
        <div className="name">Brittany Chiang</div>
        <img src="/img/emojis/thinking-face.png" alt="thinking face" />
        <h1>Hmmm...</h1>
        <h2>
          Looks like there&apos;s nothing here.
          <br />
          Maybe you should go back <a href="/">home</a>.
        </h2>
      </div>
    </>
  );
}
