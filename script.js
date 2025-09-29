
document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule-container');
  const searchInput = document.getElementById('searchInput');
  let talks = [];

  fetch('talks.json')
    .then(response => response.json())
    .then(data => {
      talks = data;
      renderSchedule(talks);
    });

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredTalks = talks.filter(talk => 
      talk.categories.some(category => category.toLowerCase().includes(searchTerm))
    );
    renderSchedule(filteredTalks);
  });

  function renderSchedule(talksToRender) {
    scheduleContainer.innerHTML = '';
    let currentTime = new Date('2025-01-01T10:00:00');

    talksToRender.forEach((talk, index) => {
      const talkElement = document.createElement('div');
      talkElement.classList.add('talk');

      const talkTime = new Date(`2025-01-01T${talk.startTime.replace(' AM', ':00').replace(' PM', ':00')}`);
      if (talk.startTime.includes('PM') && !talk.startTime.startsWith('12')) {
        talkTime.setHours(talkTime.getHours() + 12);
      }

      if (index > 0) {
        const prevTalk = talksToRender[index - 1];
        const prevTalkTime = new Date(`2025-01-01T${prevTalk.startTime.replace(' AM', ':00').replace(' PM', ':00')}`);
        if (prevTalk.startTime.includes('PM') && !prevTalk.startTime.startsWith('12')) {
            prevTalkTime.setHours(prevTalkTime.getHours() + 12);
        }
        const diff = (talkTime - prevTalkTime) / (1000 * 60);

        if (diff > 70) { // Lunch break
            const breakElement = document.createElement('div');
            breakElement.classList.add('break');
            breakElement.textContent = 'Lunch Break (1 Hour)';
            scheduleContainer.appendChild(breakElement);
        }
      }

      talkElement.innerHTML = `
        <div class="time">${talk.startTime}</div>
        <h2>${talk.title}</h2>
        <div class="speakers">By: ${talk.speakers.join(', ')}</div>
        <p>${talk.description}</p>
        <div class="categories">
          ${talk.categories.map(category => `<span class="category">${category}</span>`).join('')}
        </div>
      `;
      scheduleContainer.appendChild(talkElement);
    });
  }
});

