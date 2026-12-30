import React, { useState } from 'react';

/**
 * Exercise 3: Render Props Component.
 * Encapsulates reusable search & department filter logic and delegates rendering
 * to the caller via the `render` prop function.
 */
function FilterProvider({ items, searchField, render }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('ALL');

  const filteredItems = items.filter((item) => {
    const fieldVal = String(item[searchField] || '').toLowerCase();
    const matchesQuery = fieldVal.includes(query.trim().toLowerCase());
    const matchesDept = department === 'ALL' || item.department === department;
    return matchesQuery && matchesDept;
  });

  return render({
    query,
    setQuery,
    department,
    setDepartment,
    filteredItems,
    totalCount: items.length
  });
}

export default FilterProvider;
