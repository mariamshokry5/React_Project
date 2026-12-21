
import { Link } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";

function NotFoundPage() {
  return (
    <div className="not-found-page">

      <AlertCircle size={75} color="#2563eb" />

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist
        or may have been moved.
      </p>

      <Link to="/" className="btn btn-primary">
        <Home size={18} />
        Back to Home
      </Link>

    </div>
  );
}

export default NotFoundPage;