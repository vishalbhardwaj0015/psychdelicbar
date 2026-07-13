const RightPanel = () => {
  const activities = [
    { user: 'Amit Kumar', action: 'booked a VIP table', time: '2 mins ago' },
    { user: 'Sarah Smith', action: 'purchased Neon Jungle tickets', time: '15 mins ago' },
    { user: 'Vikram Singh', action: 'joined the newsletter', time: '1 hour ago' },
  ];

  return (
    <div className="w-80 h-screen bg-surface border-l border-border p-6 hidden lg:flex flex-col transition-colors duration-300">
      <h3 className="text-lg font-bold mb-8">Recent Activity</h3>
      
      <div className="space-y-6 mb-12">
        {activities.map((activity, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 shrink-0 shadow-lg shadow-purple-500/50"></div>
            <div>
              <p className="text-sm font-medium">
                <span className="text-foreground">{activity.user}</span>{' '}
                <span className="text-dim">{activity.action}</span>
              </p>
              <p className="text-xs text-faint mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-bold mb-6">Quick Stats</h3>
      <div className="space-y-4">
        <div className="glass-card p-4 rounded-2xl">
          <p className="text-dim text-xs mb-1">Total Bookings Today</p>
          <p className="text-2xl font-bold">24</p>
          <div className="w-full bg-card h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-purple-600 h-full w-3/4 rounded-full"></div>
          </div>
        </div>
        <div className="glass-card p-4 rounded-2xl">
          <p className="text-dim text-xs mb-1">Revenue Today</p>
          <p className="text-2xl font-bold">$1,240</p>
          <div className="w-full bg-card h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-600 h-full w-1/2 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
