async function generateExcuse(scenario) {
  const response = await fetch('/api/excuse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenario })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Server error');
  }

  const data = await response.json();
  return data.excuse || 'My excuse spontaneously combusted. Try again.';

}