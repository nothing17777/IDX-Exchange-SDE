export const usd = (n) => '$' + Number(n).toLocaleString()
export const fmtOpen = (s) => {
  if (!s) return null
  const [d, t] = s.split('|'), [date, st] = d.split(' ')
  const dt = new Date(date + 'T00:00:00'), h = +st.slice(0, 2), e = +t.slice(0, 2)
  const f = (x) => (x % 12 || 12) + (x >= 12 ? 'pm' : 'am')
  return `Open: ${dt.toLocaleDateString('en-US', { weekday: 'short' })} ${f(h)}-${f(e)} (${dt.getMonth() + 1}/${dt.getDate()})`
}

// Sort lives in the URL, so it survives page changes (go() copies the existing
// params) and is shareable. The value is "<sortBy>:<sortOrder>" so one <select>
// drives both API parameters.
export const SORT_OPTIONS = [
  { value: '', label: 'Homes for You' },
  { value: 'price:asc', label: 'Price (Low to High)', rentLabel: 'Rent (Low to High)' },
  { value: 'price:desc', label: 'Price (High to Low)', rentLabel: 'Rent (High to Low)' },
  { value: 'listed:desc', label: 'Newest listings' },
  { value: 'listed:asc', label: 'Oldest listings' },
  { value: 'sqft:desc', label: 'Square feet (largest)' },
  { value: 'beds:desc', label: 'Bedrooms (most)' },
]

// A failed request used to land in setD as {error}, so the grid blew up on
// d.results.map and the whole page went blank. Normalising every outcome to a
// list shape keeps the page rendering and puts the message on screen instead.
export function loadList(url, setD) {
  return fetch(url)
    .then((r) => r.json())
    .then((j) => setD(Array.isArray(j?.results)
      ? j
      : { error: j?.error || 'Could not load listings.', results: [], total: 0, pages: 0 }))
    .catch(() => setD({ error: 'Could not reach the server. Check that the backend is running.', results: [], total: 0, pages: 0 }))
}

// "Showing 21-40 of 487 properties" for the current page. The API reports the
// limit it actually used, so the range stays right whatever the page size is.
export function resultRange(d) {
  if (!d) return 'Loading...'
  if (!d.total || !d.results.length) return 'Showing 0 of 0 properties'
  const limit = d.limit || d.results.length
  const first = ((d.page || 1) - 1) * limit + 1
  const last = first + d.results.length - 1
  return `Showing ${first.toLocaleString()}-${last.toLocaleString()} of ${d.total.toLocaleString()} properties`
}
