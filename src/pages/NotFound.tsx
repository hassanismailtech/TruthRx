import { Link } from "react-router-dom";
import { PageMeta } from "./PageMeta";

const NotFound = () => (
  <main className="not-found-page" id="main-content">
    <PageMeta title="Page not found — TruthRx" description="This TruthRx page does not exist." path="/404" noIndex />
    <p>TruthRx / 404</p>
    <h1>Page not found</h1>
    <p>The address may have changed, or the page is not part of the current prototype.</p>
    <Link className="primary-button" to="/">Return to TruthRx</Link>
  </main>
);

export default NotFound;
