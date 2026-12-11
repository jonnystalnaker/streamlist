import { Link } from 'react-router-dom';
import Placeholder from './Placeholder.jsx';

function NotFound() {
  return (
    <>
      <Placeholder icon="explore_off" title="Page not found" message="That page does not exist." />
      <p className="center">
        <Link to="/" className="btn-secondary">
          Back to StreamList
        </Link>
      </p>
    </>
  );
}

export default NotFound;
