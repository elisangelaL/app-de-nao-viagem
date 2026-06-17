import { Link } from "react-router-dom";

export function OnboardingPage() {
  return (
    <section className="screen-page onboarding-page" aria-label="Onboarding">
      <div className="onboarding-art">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82"
          alt="Praia remota vista do alto"
        />
      </div>
      <div className="onboarding-copy">
        <p className="eyebrow">atlas impossivel</p>
        <h2>Monte um album de lugares que parecem longe demais para serem reais.</h2>
        <p>Descubra fotos, salve destinos e abra o mapa para entender onde cada paisagem vive.</p>
        <Link className="primary-action" to="/">
          Comecar exploracao
        </Link>
      </div>
    </section>
  );
}

