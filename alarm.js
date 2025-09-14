document.addEventListener('DOMContentLoaded', function() {
  const alarmForm = document.getElementById('alarmForm');
  const alarmId = document.getElementById('alarmId');
  const alarmLabel = document.getElementById('alarmLabel');
  const alarmHour = document.getElementById('alarmHour');
  const alarmMinute = document.getElementById('alarmMinute');
  const alarmSecond = document.getElementById('alarmSecond');
  const alarmSound = document.getElementById('alarmSound');
  const customSoundContainer = document.getElementById('customSoundContainer');
  const customSound = document.getElementById('customSound');
  const alarmsList = document.getElementById('alarmsList');
  const noAlarms = document.getElementById('noAlarms');
  const alarmModal = document.getElementById('alarmModal');
  const alarmMessage = document.getElementById('alarmMessage');
  const snoozeTime = document.getElementById('snoozeTime');
  const snoozeAlarm = document.getElementById('snoozeAlarm');
  const dismissAlarm = document.getElementById('dismissAlarm');

  const alarmSounds = {
    classic: "https://raw.githubusercontent.com/aokumori/alarm/main/Miku%20Ringtone.mp3",
    digital: "https://assets.mixkit.co/sfx/preview/mixkit-digital-alarm-buzzer-989.mp3",
    chimes: "https://assets.mixkit.co/sfx/preview/mixkit-wind-chimes-1005.mp3",
    nature: "https://assets.mixkit.co/sfx/preview/mixkit-birds-chirping-124.mp3"
  };

  let alarms = JSON.parse(localStorage.getItem('alarms')) || [];
  let activeAlarmSound = null;
  let activeAlarm = null;

  alarmSound.addEventListener('change', function() {
    customSoundContainer.style.display = this.value === 'custom' ? 'block' : 'none';
  });

  function checkAlarms() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    alarms.forEach(alarm => {
      if (parseInt(alarm.hour) === hours &&
          parseInt(alarm.minute) === minutes &&
          parseInt(alarm.second) === seconds &&
          !alarm.triggered) {
        triggerAlarm(alarm);
      }
    });
  }

  function triggerAlarm(alarm) {
    alarm.triggered = true;
    localStorage.setItem('alarms', JSON.stringify(alarms));

    alarmMessage.textContent = `${alarm.label} - ${alarm.hour.padStart(2, '0')}:${alarm.minute.padStart(2, '0')}:${alarm.second.padStart(2, '0')}`;
    alarmModal.style.display = 'flex';
    activeAlarm = alarm;

    let soundUrl = alarm.soundUrl;
    if (alarm.soundType !== 'custom') {
      soundUrl = alarmSounds[alarm.soundType];
    }

    if (soundUrl) {
      activeAlarmSound = new Audio(soundUrl);
      activeAlarmSound.loop = true;
      activeAlarmSound.volume = 0.5;
      activeAlarmSound.play();
    }
  }

  dismissAlarm.addEventListener('click', function() {
    alarmModal.style.display = 'none';
    if (activeAlarmSound) {
      activeAlarmSound.pause();
      activeAlarmSound.currentTime = 0;
      activeAlarmSound = null;
    }
    if (activeAlarm) {
      activeAlarm.triggered = false;
      localStorage.setItem('alarms', JSON.stringify(alarms));
      activeAlarm = null;
    }
  });

  snoozeAlarm.addEventListener('click', function() {
    alarmModal.style.display = 'none';
    if (activeAlarmSound) {
      activeAlarmSound.pause();
      activeAlarmSound.currentTime = 0;
      activeAlarmSound = null;
    }

    if (activeAlarm) {
      const snoozeMinutes = parseInt(snoozeTime.value);
      let newHour = parseInt(activeAlarm.hour);
      let newMinute = parseInt(activeAlarm.minute) + snoozeMinutes;

      if (newMinute >= 60) {
        newHour += Math.floor(newMinute / 60);
        newMinute = newMinute % 60;
      }
      newHour = newHour % 24;

      activeAlarm.hour = newHour.toString().padStart(2, '0');
      activeAlarm.minute = newMinute.toString().padStart(2, '0');
      activeAlarm.triggered = false;

      localStorage.setItem('alarms', JSON.stringify(alarms));
      renderAlarms();
      activeAlarm = null;
    }
  });

  function renderAlarms() {
    if (alarms.length === 0) {
      noAlarms.style.display = 'block';
      alarmsList.innerHTML = '';
      alarmsList.appendChild(noAlarms);
      return;
    }

    noAlarms.style.display = 'none';
    alarmsList.innerHTML = '';

    alarms.forEach(alarm => {
      const alarmItem = document.createElement('div');
      alarmItem.className = 'alarm-item';

      let soundName = alarm.soundType;
      if (soundName === 'custom') {
        soundName = 'Custom Sound';
      } else {
        soundName = soundName.charAt(0).toUpperCase() + soundName.slice(1);
      }

      alarmItem.innerHTML = `
        <div class="alarm-info">
          <div class="alarm-time">${alarm.hour.padStart(2, '0')}:${alarm.minute.padStart(2, '0')}:${alarm.second.padStart(2, '0')}</div>
          <div class="alarm-label">${alarm.label}</div>
          <div class="alarm-sound">${soundName}</div>
        </div>
        <div class="alarm-actions">
          <button class="btn-edit" data-id="${alarm.id}">Edit</button>
          <button class="btn-delete" data-id="${alarm.id}">Delete</button>
        </div>
      `;
      alarmsList.appendChild(alarmItem);
    });

    document.querySelectorAll('.btn-edit').forEach(button => {
      button.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        editAlarm(id);
      });
    });

    document.querySelectorAll('.btn-delete').forEach(button => {
      button.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        deleteAlarm(id);
      });
    });
  }

  alarmForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let soundType = alarmSound.value;
    let soundUrl = '';

    if (soundType === 'custom') {
      soundUrl = customSound.value;
      if (!soundUrl) {
        alert('Please provide a custom sound URL');
        return;
      }
    }

    const alarm = {
      id: alarmId.value || Date.now().toString(),
      label: alarmLabel.value,
      hour: alarmHour.value,
      minute: alarmMinute.value,
      second: alarmSecond.value,
      soundType: soundType,
      soundUrl: soundUrl,
      triggered: false
    };

    if (alarmId.value) {
      const index = alarms.findIndex(a => a.id === alarmId.value);
      if (index !== -1) {
        alarms[index] = alarm;
      }
    } else {
      alarms.push(alarm);
    }

    localStorage.setItem('alarms', JSON.stringify(alarms));

    alarmForm.reset();
    alarmId.value = '';
    customSoundContainer.style.display = 'none';
    renderAlarms();
  });

  function editAlarm(id) {
    const alarm = alarms.find(a => a.id === id);
    if (alarm) {
      alarmId.value = alarm.id;
      alarmLabel.value = alarm.label;
      alarmHour.value = alarm.hour;
      alarmMinute.value = alarm.minute;
      alarmSecond.value = alarm.second;
      alarmSound.value = alarm.soundType;

      if (alarm.soundType === 'custom') {
        customSound.value = alarm.soundUrl;
        customSoundContainer.style.display = 'block';
      }

      alarmForm.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function deleteAlarm(id) {
    alarms = alarms.filter(a => a.id !== id);
    localStorage.setItem('alarms', JSON.stringify(alarms));
    renderAlarms();
  }

  setInterval(checkAlarms, 1000);
  renderAlarms();
});
