const outlines = [
  "M18 3q0 12 4 13c5 5 1 13-6 11C4 23 2 33 3 43h5c0-9 3-11 8-7 19 16 38-12 24-26-6-6-12-4-15 0l-2-7",
  "M4 40V20Q4 6 18 7h23q8 0 0 6c-9 5-7 12-15 12-14 0-6 11-15 10q-2 7-7 5M26 8q-6 4-4 17",
  "M11 36C0 35 2 20 12 19Q34 17 44 7c2 12-11 18-29 21q3 9-4 8",
  "M26 4q-2 15-10 21c-8-3-17 9-9 14s15-8 9-14q19-9 20 16M26 6l7-1",
  "M21 43v-8c-2-7 14 0 14-8V16H13v8c6 2 1 10-5 7Q3 28 5 16C1 6 10 3 16 7q8-3 16 0c10-4 14 3 11 11q4 8-2 11 0 9-11 9h-3v5",
  "M5 35C14 47 51 13 39 6 27-2 23 35 11 35c-2-11-13 0-6 0",
  "M20 4h6m-10 8q7 7 15 0M10 20q14 12 28 0M4 29q20 18 40 0",
  "M21 3v9h10q8 0 4 7H15q-6 0-6 5t6 5h17q7 0 5 6t-12 4v6M4 21v7m40-7v7M19 24h10",
];

export function CareIcon({ index }: { index: number }) {
  return <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={outlines[index]} /></svg>;
}
