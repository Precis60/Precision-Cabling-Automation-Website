import { CREDENTIALS } from "../credentials";

export default function Credentials() {
  if (!CREDENTIALS.length) return null;

  return (
    <section className="section" aria-labelledby="credentials-title">
      <div className="wrap">
        <h2 id="credentials-title">Licences and insurance</h2>
        <ul className="cred-list">
          {CREDENTIALS.map((item) => (
            <li key={item.label}>
              <span className="label">{item.label}</span>
              <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
