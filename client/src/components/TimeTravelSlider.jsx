// client/src/components/TimeTravelSlider.jsx
import React, { useState } from 'react';

export default function TimeTravelSlider({ workspaceId, minTime, maxTime }) {
  const [value, setValue] = useState(maxTime.getTime());

  function handleChange(e) {
    const ms = Number(e.target.value);
    setValue(ms);
    // TODO: implement snapshot fetch later
  }

  return (
    <input
      type="range"
      min={minTime.getTime()}
      max={maxTime.getTime()}
      value={value}
      onChange={handleChange}
      style={{ width: '100%' }}
    />
  );
}
