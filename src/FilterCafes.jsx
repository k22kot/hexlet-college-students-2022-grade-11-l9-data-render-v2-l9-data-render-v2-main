import React from 'react';

const FilterCafes = ({ handleFilterChange }) => {
  const subwayStations = [
    { name: 'Арбатская', code: 'Arbat' },
    { name: 'Александровский сад', code: 'Alexanders Garden' },
    { name: 'Московская', code: 'Moscow' },
    { name: 'Парк Культуры', code: 'Culture' },
    { name: 'Театральная', code: 'Theatr' },
  ];

  return (
    <div className="controls">
      <select name="subway" id="subway" onChange={handleFilterChange}>
        <option value="All">Все</option>
        {subwayStations.map(({ name, code }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterCafes;