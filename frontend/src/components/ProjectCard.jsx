import { Link } from 'react-router-dom';
export default function ProjectCard({ project }) {
  return (
    <Link to={`/board/${project._id}`} className="bg-white p-4 rounded shadow hover:shadow-lg">
      <h3 className="font-bold">{project.name}</h3>
      <p className="text-gray-500">{project.description}</p>
    </Link>
  );
}
