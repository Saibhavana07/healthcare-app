import React, { useState } from 'react';

const HealthGoals = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: 'Daily Steps',
      target: 10000,
      current: 7234,
      unit: 'steps',
      icon: '👟',
      color: 'from-purple-600 to-pink-600',
      progress: 72,
    },
    {
      id: 2,
      title: 'Water Intake',
      target: 8,
      current: 5,
      unit: 'glasses',
      icon: '💧',
      color: 'from-cyan-600 to-blue-600',
      progress: 63,
    },
    {
      id: 3,
      title: 'Sleep Duration',
      target: 8,
      current: 6.5,
      unit: 'hours',
      icon: '😴',
      color: 'from-indigo-600 to-purple-600',
      progress: 81,
    },
    {
      id: 4,
      title: 'Exercise',
      target: 30,
      current: 25,
      unit: 'minutes',
      icon: '💪',
      color: 'from-green-600 to-emerald-600',
      progress: 83,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    target: '',
    unit: 'minutes',
  });

  const goalTypes = ['Daily Steps', 'Water Intake', 'Sleep Duration', 'Exercise', 'Meditation', 'Stretching', 'Calories', 'Weight'];

  const handleAddGoal = (e) => {
    e.preventDefault();

    if (!newGoal.title || !newGoal.target) {
      alert('Please fill all fields');
      return;
    }

    const goal = {
      id: goals.length + 1,
      title: newGoal.title,
      target: parseInt(newGoal.target),
      current: 0,
      unit: newGoal.unit,
      icon: '🎯',
      color: 'from-pink-600 to-rose-600',
      progress: 0,
    };

    setGoals([...goals, goal]);
    setNewGoal({ title: '', target: '', unit: 'minutes' });
    setShowForm(false);
  };

  const handleProgress = (id, increase) => {
    setGoals(
      goals.map((goal) => {
        if (goal.id === id) {
          const newCurrent = Math.min(goal.current + increase, goal.target);
          return {
            ...goal,
            current: newCurrent,
            progress: Math.round((newCurrent / goal.target) * 100),
          };
        }
        return goal;
      })
    );
  };

  const handleRemoveGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 uppercase tracking-wider">
            Health Goals
          </h2>
          <p className="text-purple-200/70 text-sm mt-1">Track and achieve your wellness targets</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider text-sm"
        >
          + Add Goal
        </button>
      </div>

      {/* Add goal form */}
      {showForm && (
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-xl font-bold text-purple-300 mb-6 uppercase tracking-widest">Create New Goal</h3>
          <form onSubmit={handleAddGoal} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Goal type */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Goal Type
              </label>
              <input
                type="text"
                placeholder="e.g., Meditation"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                list="goalTypes"
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
              <datalist id="goalTypes">
                {goalTypes.map((type) => (
                  <option key={type} value={type} />
                ))}
              </datalist>
            </div>

            {/* Target amount */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Target Amount
              </label>
              <input
                type="number"
                placeholder="e.g., 30"
                value={newGoal.target}
                onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              />
            </div>

            {/* Unit */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 uppercase tracking-widest">
                Unit
              </label>
              <select
                value={newGoal.unit}
                onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
                <option value="steps">Steps</option>
                <option value="glasses">Glasses</option>
                <option value="calories">Calories</option>
                <option value="kg">Kg</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="md:col-span-3 flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Create Goal
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 text-purple-300 font-bold rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goals grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className={`bg-gradient-to-br ${goal.color} bg-opacity-10 backdrop-blur-2xl rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group`}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{goal.icon}</span>
                <div>
                  <h4 className="text-lg font-bold text-purple-300">{goal.title}</h4>
                  <p className="text-purple-200/70 text-sm">
                    {goal.current} / {goal.target} {goal.unit}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleRemoveGoal(goal.id)}
                className="text-red-400/0 group-hover:text-red-400 transition-all duration-300 font-bold text-xl"
              >
                ✕
              </button>
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden border border-purple-500/20">
                <div
                  className={`h-full bg-gradient-to-r ${goal.color} transition-all duration-500`}
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
              <p className="text-purple-200/70 text-xs mt-2 font-bold">{goal.progress}% Complete</p>
            </div>

            {/* Quick actions */}
            <div className="flex gap-2">
              <button
                onClick={() =>
                  handleProgress(goal.id, goal.target > 100 ? goal.target / 10 : goal.target > 50 ? 5 : 1)
                }
                className="flex-1 py-2 bg-green-600/50 hover:bg-green-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                + Update
              </button>
              <button
                onClick={() => handleRemoveGoal(goal.id)}
                className="flex-1 py-2 bg-red-600/50 hover:bg-red-600 text-white font-bold text-xs rounded-lg transition-all duration-300 uppercase tracking-wider"
              >
                Remove
              </button>
            </div>

            {/* Achievement badge */}
            {goal.progress === 100 && (
              <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-center">
                <p className="text-yellow-300 font-bold text-sm">🎉 Goal achieved!</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Weekly summary */}
      <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-6 border border-purple-500/20">
        <h3 className="text-xl font-bold text-purple-300 mb-4 uppercase tracking-widest">Weekly Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4 text-center border border-purple-500/20">
            <p className="text-2xl font-black text-cyan-400">{Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length)}%</p>
            <p className="text-purple-200/70 text-xs font-bold mt-2 uppercase tracking-wider">Average Progress</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 text-center border border-purple-500/20">
            <p className="text-2xl font-black text-pink-400">{goals.length}</p>
            <p className="text-purple-200/70 text-xs font-bold mt-2 uppercase tracking-wider">Active Goals</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 text-center border border-purple-500/20">
            <p className="text-2xl font-black text-green-400">{goals.filter((g) => g.progress === 100).length}</p>
            <p className="text-purple-200/70 text-xs font-bold mt-2 uppercase tracking-wider">Completed</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 text-center border border-purple-500/20">
            <p className="text-2xl font-black text-purple-400">32</p>
            <p className="text-purple-200/70 text-xs font-bold mt-2 uppercase tracking-wider">Day Streak</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthGoals;
