import { Link } from 'react-router-dom';
import Placeholder from './Placeholder.jsx';

function NotFound() {
  return (
    <Placeholder icon="explore_off" title="Page not found" message="That page does not exist.">
      <Link className="back-link" to="/">Back to StreamList</Link>
    </Placeholder>
  );
}

export default NotFound;
