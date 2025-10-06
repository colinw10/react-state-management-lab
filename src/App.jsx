// src/App.jsx
import { useState } from 'react';

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
    },
  ]);

  // Display totals (non-state)
  const totalStrength = team.reduce((sum, f) => sum + f.strength, 0);
  const totalAgility = team.reduce((sum, f) => sum + f.agility, 0);
  const totalCost = 100 - money;

  // Add handler
  const handleAddFighter = (fighter) => {
    if (money < fighter.price) {
      console.log('Not enough money');
      return;
    }
    // add to team
    setTeam((prev) => [...prev, fighter]);
    // remove from zombieFighters
    setZombieFighters((prev) => prev.filter((z) => z.id !== fighter.id));
    // subtract price
    setMoney((prev) => prev - fighter.price);
  };

  // Remove handler
  const handleRemoveFighter = (fighter) => {
    // remove from team
    setTeam((prev) => prev.filter((t) => t.id !== fighter.id));
    // add back to zombieFighters
    setZombieFighters((prev) => [...prev, fighter]);
    // refund price
    setMoney((prev) => prev + fighter.price);
  };

  return (
    <>
      <h1>Zombie Apocalypse Team Builder</h1>

      {/* Money / totals */}
      <p>Money: ${money}</p>
      <p>Total Cost: ${totalCost}</p>
      <p>Total Strength: {totalStrength}</p>
      <p>Total Agility: {totalAgility}</p>

      {/* Available fighters */}
      <h2>Available Fighters</h2>
      <ul>
        {zombieFighters.map((f) => (
          <li key={f.id}>
            <img src={f.img} alt={f.name} width="100" height="100" />
            <h3>{f.name}</h3>
            <p>Price: ${f.price}</p>
            <p>Strength: {f.strength}</p>
            <p>Agility: {f.agility}</p>
            <button onClick={() => handleAddFighter(f)}>Add</button>
          </li>
        ))}
      </ul>

      {/* Team display */}
      <h2>Your Team</h2>
      {team.length === 0 ? (
        <p>Pick some team members!</p>
      ) : (
        <ul>
          {team.map((f) => (
            <li key={f.id}>
              <img src={f.img} alt={f.name} width="100" height="100" />
              <h3>{f.name}</h3>
              <p>Price: ${f.price}</p>
              <p>Strength: {f.strength}</p>
              <p>Agility: {f.agility}</p>
              <button onClick={() => handleRemoveFighter(f)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default App;


