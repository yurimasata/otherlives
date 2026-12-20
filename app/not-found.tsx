import Link from "next/link";

export default function NotFound() {
  return (
    <main><section><div className="wrap">
      <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>404</p>
      <p className="lead">Pagina non trovata · Page not found</p>
      <Link className="btn" href="/">Alternative Life</Link>
    </div></section></main>
  );
}
