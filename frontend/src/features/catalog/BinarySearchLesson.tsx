import { useState } from 'react';
import { binarySearch } from './binarySearch';

const values = [2, 5, 8, 12, 16, 23, 38];

export function BinarySearchLesson() {
  const [target, setTarget] = useState('16');
  const number = Number(target);
  const index = target.trim() && Number.isFinite(number) ? binarySearch(values, number) : null;

  return (
    <section aria-labelledby="lesson-title" className="max-w-2xl space-y-5">
      <h2 id="lesson-title" className="text-2xl font-extrabold tracking-tight sm:text-4xl">Binary search</h2>
      <p>Search a sorted list by checking its midpoint. If the target is smaller, keep the left half. If it is larger, keep the right half. Repeat until you find the target or run out of values.</p>
      <p className="text-sm text-muted">Time complexity O(log n) · Extra space O(1)</p>
      <div className="rounded-control border border-divider bg-sidebar p-4">
        <h3 className="font-bold">Try a target</h3>
        <ol aria-label="Sorted values starting at index zero" className="my-3 flex flex-wrap gap-2 font-mono">
          {values.map((value, position) => (
            <li key={value} className={position === index
              ? 'rounded-control bg-accent-surface px-2 py-1 font-bold text-accent'
              : 'rounded-control border border-divider px-2 py-1'}>
              {value}
            </li>
          ))}
        </ol>
        <label className="block text-sm font-bold" htmlFor="search-target">Target</label>
        <input id="search-target" type="number" step="any" value={target}
          onChange={(event) => setTarget(event.target.value)}
          className="mt-1 w-32 rounded-control border border-divider bg-toolbar px-3 py-2" />
        <p className="mt-3 text-sm" role="status">
          {index === null ? 'Enter a number to search.' : index < 0 ? 'Target absent from the list.' : `Found at index ${index} (zero-based).`}
        </p>
      </div>
      <h3 className="font-bold">Worked example</h3>
      <ol className="list-decimal space-y-1 pl-5">
        <li>Search for 16. The middle value is 12, so keep [16, 23, 38].</li>
        <li>The new middle is 23. Keep the values to its left, leaving [16].</li>
        <li>The last midpoint equals 16, so return its original index, 4.</li>
      </ol>
    </section>
  );
}
