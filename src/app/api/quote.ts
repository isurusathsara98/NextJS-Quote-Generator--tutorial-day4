export async function getData() {
  const res = await fetch('https://api.quotable.io/random', { cache: 'no-store' })
 
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }
 
  return res.json()
}