import Logo from './Logo';

const Sidebar = () => {
  const menuItems = [
    { icon: '🏠', label: 'Dashboard' },
    { icon: '📅', label: 'Events' },
    { icon: '👥', label: 'Customers' },
    { icon: '🍹', label: 'Menu Items' },
    { icon: '💰', label: 'Transactions' },
    { icon: '⚙️', label: 'Settings' },
  ];

  return (
    <div className="w-64 h-screen bg-surface border-r border-border flex flex-col p-6 transition-colors duration-300">
      <div className="flex items-center gap-2 mb-12 px-2">
        <Logo size={32} />
        <span className="text-xl font-bold tracking-tight">Admin</span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item, i) => (
          <a
            key={i}
            href="#"
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              i === 0 ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20' : 'text-dim hover:text-foreground hover:bg-card'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="pt-6 border-t border-border">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-700 to-gray-600 border border-border overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Admin&background=random" alt="Avatar" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold truncate">Admin User</p>
            <p className="text-xs text-dim truncate">admin@himpsych.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
