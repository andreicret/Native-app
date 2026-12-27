import "@fontsource-variable/bricolage-grotesque";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { buzz } from "./components/Cheer";
import { findLesson } from "./content";
import { update, useStore } from "./lib/store";
import { isConfigured } from "./lib/track";
import { LessonPage } from "./pages/LessonPage";
import { Home, Lessons, Onboarding, Profile } from "./pages/pages";
import "./styles.css";

const links = [["#/", "Acasă"], ["#/lectii", "Lecții"], ["#/profil", "Profil"]];

function App() {
  const { lang, level, consent } = useStore();
  const [route, setRoute] = useState(location.hash || "#/");
  useEffect(() => {
    const change = () => setRoute(location.hash || "#/");
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);

  const lesson = findLesson(route.replace("#/lectie/", ""));
  const nav = (
    <nav aria-label="Principal">
      {links.map(([href, label]) => <a key={href} href={href} aria-current={route === href || (href === "#/lectii" && lesson) ? "page" : undefined}>{label}</a>)}
    </nav>
  );
  return (
    <>
      {!lang || !level ? <Onboarding /> : (
        <>
          <header className="top"><a href="#/" aria-label="Native, acasă"><img src="./native-logo.png" alt="" width="112" /></a>{nav}</header>
          <main className={lesson ? "narrow" : ""}>
            {lesson ? <LessonPage key={lesson.id} lesson={lesson} /> : route === "#/lectii" ? <Lessons /> : route === "#/profil" ? <Profile /> : <Home />}
          </main>
        </>
      )}
      {isConfigured && !consent && (
        <div className="consent" role="region" aria-label="Statistici">
          <p>Ne lași să măsurăm anonim cum e folosită aplicația? Nu trimitem numele sau răspunsurile tale.</p>
          <div className="row"><button type="button" className="secondary" onClick={() => update({ consent: "rejected" })}>Refuz</button><button type="button" className="secondary" onClick={() => update({ consent: "accepted" })}>Accept</button></div>
        </div>
      )}
    </>
  );
}

document.addEventListener("click", (event) => {
  if ((event.target as Element).closest("button, a")) buzz(8);
});

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
