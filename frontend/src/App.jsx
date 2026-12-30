import { useDispatch, useSelector } from 'react-redux';
import { vehicleEntry, vehicleExit } from './store/parkingSlice';

function formatTime(value) {
  return new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(value));
}

export default function App() {
  const dispatch = useDispatch();
  const { occupancy, capacity, activity } = useSelector((state) => state.parking);
  const available = capacity - occupancy;
  const percentage = Math.round((occupancy / capacity) * 100);

  return (
    <main className="shell">
      <nav className="nav">
        <div className="brand"><span className="brand-mark">P</span><span>parkwise</span></div>
        <div className="live"><span className="live-dot" />Live monitoring</div>
      </nav>

      <section className="hero">
        <p className="eyebrow">SMART PARKING SYSTEM</p>
        <h1>Parking, at a glance.</h1>
        <p className="intro">Keep track of every vehicle entering and leaving your space.</p>
      </section>

      <section className="dashboard-grid">
        <div className="occupancy-card">
          <div className="card-top"><span>Current occupancy</span><span className="capacity">Capacity {capacity}</span></div>
          <div className="number-row"><strong>{occupancy}</strong><span>vehicles parked</span></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${percentage}%` }} /></div>
          <div className="availability"><span><i className="green-dot" />{available} spaces available</span><span>{percentage}% full</span></div>
        </div>

        <div className="actions-card">
          <div className="card-top"><span>Update occupancy</span><span className="pulse">●</span></div>
          <div className="buttons">
            <button className="entry" onClick={() => dispatch(vehicleEntry())}><span>＋</span>Vehicle entry</button>
            <button className="exit" onClick={() => dispatch(vehicleExit())} disabled={occupancy === 0}><span>−</span>Vehicle exit</button>
          </div>
          <p className="hint">Occupancy cannot go below zero.</p>
        </div>
      </section>

      <section className="activity-section">
        <div className="section-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Today’s movement</h2></div><span className="count">{activity.length} {activity.length === 1 ? 'update' : 'updates'}</span></div>
        <div className="activity-list">
          {activity.length === 0 ? <div className="empty">No activity yet. Use the controls above to get started.</div> : activity.slice(0, 5).map((item, index) => (
            <div className="activity-row" key={`${item.time}-${index}`}>
              <span className={`activity-icon ${item.type}`}>{item.type === 'entry' ? '↗' : '↙'}</span>
              <div><b>Vehicle {item.type === 'entry' ? 'entered' : 'exited'}</b><small>{formatTime(item.time)}</small></div>
              <span className="activity-occupancy">{item.type === 'entry' ? '＋1' : '−1'}</span>
            </div>
          ))}
        </div>
      </section>
      <footer>Parkwise <span>•</span> A simple view of your parking space</footer>
    </main>
  );
}
