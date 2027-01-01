import { SOCIAL } from "../site";

export default function SocialLinks() {
  if (!SOCIAL.length) return null;

  return (
    <p className="social-links">
      {SOCIAL.map((item) => (
        <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>
      ))}
    </p>
  );
}
