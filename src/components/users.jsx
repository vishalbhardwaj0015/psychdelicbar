

const Users = () => {
  const users = [
    { name: 'Amit Kumar', email: 'amit@example.com', role: 'Premium Guest', status: 'Active' },
    { name: 'Sarah Smith', email: 'sarah@example.com', role: 'VIP', status: 'Active' },
    { name: 'Vikram Singh', email: 'vikram@example.com', role: 'Guest', status: 'Inactive' },
    { name: 'Priya Rai', email: 'priya@example.com', role: 'Premium Guest', status: 'Active' },
  ];

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">User Management</h2>
          <p className="text-gray-500 text-sm mt-1">Manage your guests and their membership status.</p>
        </div>
        <button className="btn-primary py-2 px-6 text-sm">Add New User</button>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden border border-white/5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 text-sm font-semibold text-gray-400">Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-400">Email</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-400">Role</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 border border-white/10 flex items-center justify-center text-xs font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">{user.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.role === 'VIP' ? 'bg-purple-600/20 text-purple-400' : 'bg-blue-600/20 text-blue-400'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="text-sm">{user.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="text-gray-500 hover:text-white transition-colors">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
