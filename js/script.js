document.addEventListener('DOMContentLoaded', function() {
  const scheduleContainer = document.querySelector('#schedule .row');
  const artistsContainer = document.querySelector('#artists .row');
  const updatesContainer = document.getElementById('live-updates-container');

  const schedule = [
    { time: '3:00 PM', event: 'Doors Open', stage: 'Main Gate' },
    { time: '4:00 PM', event: 'The Local Band', stage: 'Side Stage' },
    { time: '5:30 PM', event: 'DJ Electronica', stage: 'Dance Tent' },
    { time: '7:00 PM', event: 'Rock Legends', stage: 'Main Stage' },
    { time: '9:00 PM', event: 'Headliner: The Globetrotters', stage: 'Main Stage' },
  ];

  const artists = [
    { name: 'The Globetrotters', genre: 'Indie Rock', img: 'https://picsum.photos/400/300?random=2' },
    { name: 'DJ Electronica', genre: 'EDM', img: 'https://picsum.photos/400/300?random=3' },
    { name: 'Rock Legends', genre: 'Classic Rock', img: 'https://picsum.photos/400/300?random=4' },
  ];

  const updates = [
    "Welcome to MusicFest 2025! Gates are now open.",
    "Don't miss The Local Band, starting in 15 minutes on the Side Stage!",
    "Merch alert: Limited edition t-shirts available at the main tent.",
    "Weather update: Clear skies for the rest of the day!",
  ];

  // Load Schedule
  schedule.forEach(item => {
    const scheduleItem = document.createElement('div');
    scheduleItem.className = 'col-md-12 mb-3';
    scheduleItem.innerHTML = `
      <div class="card">
        <div class="card-body d-flex justify-content-between">
          <span><strong>${item.time}</strong> - ${item.event}</span>
          <span class="badge bg-primary">${item.stage}</span>
        </div>
      </div>
    `;
    scheduleContainer.appendChild(scheduleItem);
  });

  // Load Artists
  artists.forEach(artist => {
    const artistCard = document.createElement('div');
    artistCard.className = 'col-md-4';
    artistCard.innerHTML = `
      <div class="card artist-card h-100 shadow">
        <img src="${artist.img}" class="card-img-top" alt="${artist.name}">
        <div class="card-body">
          <h5 class="card-title">${artist.name}</h5>
          <p class="card-text">${artist.genre}</p>
        </div>
      </div>
    `;
    artistsContainer.appendChild(artistCard);
  });

  // Simulate Live Updates
  let updateIndex = 0;
  function addUpdate() {
    if (updateIndex < updates.length) {
      const updateItem = document.createElement('a');
      updateItem.href = '#';
      updateItem.className = 'list-group-item list-group-item-action';
      updateItem.innerHTML = `<div class="d-flex w-100 justify-content-between"><h5 class="mb-1">Live Update</h5><small>${new Date().toLocaleTimeString()}</small></div><p class="mb-1">${updates[updateIndex]}</p>`;
      updatesContainer.prepend(updateItem);
      updateIndex++;
    }
  }

  addUpdate(); // Add initial update
  setInterval(addUpdate, 15000); // Add a new update every 15 seconds
});
