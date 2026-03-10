import React, { useState } from 'react';
import SummaryPage from './SummaryPage'; 
import './Itinerary.css';

const Itinerary = () => {
  const trip = JSON.parse(localStorage.getItem('currentTrip')) || { to: 'Bali', days: 4 };
  const [activeDay, setActiveDay] = useState(1);
  const [showSummary, setShowSummary] = useState(false);
  
  const [itineraryData, setItineraryData] = useState(() => {
    const saved = localStorage.getItem('voyara_itinerary');
    return saved ? JSON.parse(saved) : {};
  });

  const [form, setForm] = useState({ time: '', activity: '', cost: '' });

  const handleRestart = () => {
    if (window.confirm("Start fresh? This deletes all activities.")) {
      localStorage.removeItem('voyara_itinerary');
      setItineraryData({});
      setActiveDay(1);
    }
  };

  const addActivity = (e) => {
    e.preventDefault();
    const newDayData = [...(itineraryData[`day${activeDay}`] || []), { id: Date.now(), ...form }];
    const updated = { ...itineraryData, [`day${activeDay}`]: newDayData };
    setItineraryData(updated);
    localStorage.setItem('voyara_itinerary', JSON.stringify(updated));
    setForm({ time: '', activity: '', cost: '' });
  };

  const getTotalItineraryCost = () => {
    let total = 0;
    for (let day = 1; day <= trip.days; day++) {
      const dayActivities = itineraryData[`day${day}`] || [];
      total += dayActivities.reduce((sum, act) => sum + (parseFloat(act.cost) || 0), 0);
    }
    return total;
  };

  const saveItinerary = () => {
    const totalCost = getTotalItineraryCost();
    const itineraryPayload = {
      itinerary: itineraryData,
      totalCost: totalCost,
      destination: trip.to,
      days: trip.days,
      savedDate: new Date().toLocaleDateString()
    };
    localStorage.setItem('voyara_itinerary_saved', JSON.stringify(itineraryPayload));
    
    const budgetData = JSON.parse(localStorage.getItem('voyara_budget_simple')) || {};
    budgetData.itineraryCost = totalCost;
    localStorage.setItem('voyara_budget_simple', JSON.stringify(budgetData));
    
    alert(`Itinerary saved successfully! Total cost: ₹${totalCost}`);
  };

  const loadItinerary = () => {
    const saved = localStorage.getItem('voyara_itinerary_saved');
    if (saved) {
      const parsed = JSON.parse(saved);
      setItineraryData(parsed.itinerary);
      localStorage.setItem('voyara_itinerary', JSON.stringify(parsed.itinerary));
      alert(`Itinerary loaded! Destination: ${parsed.destination}, Days: ${parsed.days}`);
    } else {
      alert('No saved itinerary found.');
    }
  };

  if (showSummary) return <SummaryPage itineraryData={itineraryData} trip={trip} onBack={() => setShowSummary(false)} />;

  return (
    <div className="planner-wrapper">
      <div className="itinerary-container">
        
        <div className="top-bar">
          <button onClick={handleRestart} className="btn-text-only">Restart Trip</button>
          <h1>{trip.to} Itinerary</h1>
          <div className="itinerary-actions">
            <button onClick={saveItinerary} className="btn-save">Save</button>
            <button onClick={loadItinerary} className="btn-load">Load</button>
          </div>
        </div>

        <div className="day-nav">
          {Array.from({ length: trip.days }, (_, i) => i + 1).map(d => (
            <button key={d} className={`day-tab ${activeDay === d ? 'active' : ''}`} onClick={() => setActiveDay(d)}>
              Day {d}
            </button>
          ))}
        </div>

        <div className="main-white-box">
          <div className="side list-side">
            <div className="side-header">
              <h2>Day {activeDay}</h2>
              <span className="price-tag">
                ₹{(itineraryData[`day${activeDay}`] || []).reduce((s, a) => s + (parseFloat(a.cost) || 0), 0)}
              </span>
            </div>
            <div className="scroll-list">
              {(itineraryData[`day${activeDay}`] || []).map(act => (
                <div key={act.id} className="row">
                  <div className="row-info">
                    <span className="row-time">{act.time}</span>
                    <span className="row-name">{act.activity}</span>
                  </div>
                  <span className="row-cost">₹{act.cost}</span>
                </div>
              ))}
              {(!itineraryData[`day${activeDay}`] || itineraryData[`day${activeDay}`].length === 0) && (
                <p className="placeholder-text">No activities planned yet.</p>
              )}
            </div>
          </div>

          <div className="side form-side">
            <h3>Add Activity</h3>
            <form onSubmit={addActivity}>
              <div className="field">
                <label>Activity Name</label>
                <input type="text" placeholder="e.g. Dinner at the Beach" value={form.activity} onChange={e => setForm({...form, activity: e.target.value})} required />
              </div>
              
              <div className="row-input">
                <div className="field">
                  <label>Time</label>
                  <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required />
                </div>
                <div className="field">
                  <label>Cost (₹)</label>
                  <input type="number" placeholder="0" value={form.cost} onChange={e => setForm({...form, cost: e.target.value})} />
                </div>
              </div>
              
              <button type="submit" className="btn-main">Add Activity</button>
            </form>
          </div>
        </div>

        <div className="bottom-nav">
          <button onClick={() => setShowSummary(true)} className="btn-outline">View Summary →</button>
        </div>

      </div>
    </div>
  );
};

export default Itinerary;