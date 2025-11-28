import React from 'react';
import { useSelector } from 'react-redux';
import { useGetProjectsQuery } from '../api/api';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Dashboard() {
  // ✅ Get user from Redux
  const user = useSelector(state => state.auth.user);

  // ✅ Skip query if user is not loaded
  const { data: projects, isLoading, isError } = useGetProjectsQuery(undefined, { skip: !user });

  const colors = ['#8884d8', '#82ca9d', '#ffc658'];

  if (!user) return <div>Loading user...</div>;
  if (isLoading) return <div>Loading projects...</div>;
  if (isError) return <div>Failed to load projects</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        {projects?.map(project => (
          <Link
            key={project._id}
            to={`/project/${project._id}`}
            className="bg-white p-4 rounded shadow hover:shadow-lg"
          >
            <h2 className="font-bold">{project.name}</h2>
            <p className="text-sm text-gray-500">{project.description || 'No description'}</p>
            <div className="mt-2 w-full h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Todo', value: project.boards?.[0]?.tasks?.length || 0 },
                      { name: 'In-progress', value: project.boards?.[1]?.tasks?.length || 0 },
                      { name: 'Done', value: project.boards?.[2]?.tasks?.length || 0 }
                    ]}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={30}
                    outerRadius={50}
                  >
                    {colors.map((c, i) => (
                      <Cell key={i} fill={c} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
