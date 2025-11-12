import React from 'react';

const TenantListings = ({ properties = [], filtered = [], filter, setFilter, favorites = [], toggleFavorite, onApply }) => {
	const list = filtered && filtered.length ? filtered : properties;
	return (
		<section>
			<h3>Listings</h3>
			<div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
				<input className="form-input" placeholder="Location" value={filter.location} onChange={e=>setFilter(f=>({ ...f, location: e.target.value }))} />
				<input className="form-input" placeholder="Min price" value={filter.minPrice} onChange={e=>setFilter(f=>({ ...f, minPrice: e.target.value }))} />
				<input className="form-input" placeholder="Max price" value={filter.maxPrice} onChange={e=>setFilter(f=>({ ...f, maxPrice: e.target.value }))} />
			</div>
			{list.length === 0 && <p>No properties found</p>}
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
				{list.map(p => (
					<div key={p.id} className="card" style={{ padding: 12 }}>
						<h4>{p.title || p.name}</h4>
						<div>{p.location}</div>
						<div style={{ marginTop: 8 }}>${p.price}</div>
						<div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
							<button className="btn" onClick={() => onApply && onApply(p.id)}>Apply</button>
							<button className="btn" onClick={() => toggleFavorite && toggleFavorite(p.id)}>{favorites.includes(p.id) ? 'Saved' : 'Save'}</button>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default TenantListings;
