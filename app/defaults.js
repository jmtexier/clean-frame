/* Personal first-run defaults for this fork (owner's Frame setup, 2026-12-20).
   Used only when the TV has no saved preferences, e.g. a fresh install on a second Frame.
   Same shape as saved preferences; main.js validates every value, so unknown IDs fall back.
   The browser harness sets window.CleanFrameDefaults = {} first to keep the built-in defaults. */
(function () {
  if (window.CleanFrameDefaults) return;
  window.CleanFrameDefaults = {
    look: {
      layout: 'dock', apps: 'both', title: 'below', controls: 'both', clock: 'datetime',
      font: 'manrope', focus: 'glass', material: 'tint',
      bg: 'photo', wall: 'forest', frame: 'off', border: 'paper', idle: '20', brightness: '70'
    },
    mode: '60',
    home: ['appletv', 'netflix', 'primevideo', 'disneyplus', 'rJeHak5zRg.Spotify', 'youtube'],
    appRecords: [{ id: 'rJeHak5zRg.Spotify', appId: 'rJeHak5zRg.Spotify', name: 'Spotify', brand: 'spotify', icon: '' }]
  };
}());
