import { NavLink, Outlet, useLocation } from "react-router-dom";
import { BottomNavigation } from "./BottomNavigation";

const screenTitles: Record<string, string> = {
  "/": "Inicio",
  "/saved": "Meu album",
  "/onboarding": "Onboarding",
};

export function AppShell() {
  const location = useLocation();
  const title = location.pathname.startsWith("/places/")
    ? "Detalhe do lugar"
    : (screenTitles[location.pathname] ?? "Inicio");

  return (
    <div className="app-shell">
      <aside className="side-panel" aria-label="Painel do produto">
        <div className="brand-row">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <p>produto conceito</p>
            <h1>App de Viagem</h1>
          </div>
        </div>

        <section className="pitch">
          <p className="eyebrow">album + mapa</p>
          <h2>Lugares lindos, remotos e reais.</h2>
          <p>
            Uma experiencia visual onde a pessoa descobre pela foto, toca no lugar e abre a
            localidade no mapa.
          </p>
        </section>

        <nav className="screen-tabs" aria-label="Telas do app">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/places/aitutaki">Detalhe</NavLink>
          <NavLink to="/saved">Salvos</NavLink>
          <NavLink to="/onboarding">Onboarding</NavLink>
        </nav>

        <section className="product-notes" aria-label="Notas de produto">
          <article>
            <span>01</span>
            <strong>Foto primeiro</strong>
            <p>A decisao emocional acontece antes de qualquer mapa ou logistica.</p>
          </article>
          <article>
            <span>02</span>
            <strong>Mapa como revelacao</strong>
            <p>Depois do clique, a coordenada real prova que aquele lugar existe.</p>
          </article>
          <article>
            <span>03</span>
            <strong>Album pessoal</strong>
            <p>Salvar cria colecao, recorrencia e identidade do usuario.</p>
          </article>
        </section>
      </aside>

      <main className="stage">
        <section className="desktop-board" aria-label="Preview das telas">
          <div className="board-header">
            <div>
              <p className="eyebrow">screens</p>
              <h2>{title}</h2>
            </div>
            <div className="device-toggle" aria-label="Estado do prototipo">
              <span>PWA</span>
              <strong>React</strong>
            </div>
          </div>

          <div className="phone-frame">
            <div className="phone-status">
              <span>09:41</span>
              <span>5G 100%</span>
            </div>
            <Outlet />
            <BottomNavigation />
          </div>
        </section>
      </main>
    </div>
  );
}

