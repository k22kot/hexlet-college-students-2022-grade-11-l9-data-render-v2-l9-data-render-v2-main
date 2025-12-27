import React, { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes.jsx';

const CafesTable = () => {
  const [cafes, setCafes] = useState([]);
  const [selectedSubway, setSelectedSubway] = useState('All');

  useEffect(() => {
    const fetchCafes = async () => {
      const response = await fetch('/cafes');
      const data = await response.json();
      setCafes(data.cafes);
    };

    fetchCafes();
  }, []);

  const handleFilterChange = (e) => {
    setSelectedSubway(e.target.value);
  };

  const filteredCafes =
    selectedSubway === 'All'
      ? cafes
      : cafes.filter((cafe) => cafe.subwayCode === selectedSubway);

  return (
    <div className="cafesTable">
      <FilterCafes handleFilterChange={handleFilterChange} />

      <ul className="cardsList">
        {filteredCafes.map((cafe) => (
          <li className="card" key={cafe.id}>
            <img
              src={cafe.img || 'https://via.placeholder.com/150'}
              alt=""
            />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>Subway: {cafe.subwayCode}</p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CafesTable;