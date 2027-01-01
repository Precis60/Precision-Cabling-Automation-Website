import { Link } from "react-router-dom";
import { AREA_PAGES } from "../landingContent";
import { SERVICE_AREAS } from "../site";

export default function ServiceAreas() {
  return (
    <details className="areas-details">
      <summary>Suburbs we cover</summary>
      <div className="disclosure-body">
        <div className="grid-3">
          {SERVICE_AREAS.map((area) => (
            <article className="area-copy" key={area.region}>
              <h3>{area.region}</h3>
              <p>{area.suburbs.join(", ")}.</p>
            </article>
          ))}
        </div>
        <p className="after-block">
          Other locations by arrangement. More about{" "}
          {AREA_PAGES.map((page, index) => (
            <span key={page.path}>
              {index === 0 ? "" : index === AREA_PAGES.length - 1 ? " and " : ", "}
              <Link to={page.path}>{page.nav}</Link>
            </span>
          ))}.
        </p>
      </div>
    </details>
  );
}
