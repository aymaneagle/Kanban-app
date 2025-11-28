import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-200 p-4 flex flex-col space-y-4">
      <Link to="/dashboard" className="font-semibold hover:text-blue-600">Dashboard</Link>
    </div>
  );
}
