let Japanese = false;
const langtoggle = document.getElementById('lang');

// Navbar
const home = document.getElementById("home");
const notes = document.getElementById("notes");
const mindmap = document.getElementById("mindmap");
const calendar = document.getElementById("calendar");

// Stopwatch
const swTitle = document.getElementById("sw-title");
const swDesc = document.getElementById("sw-desc");
const swStart = document.getElementById("sw-start");
const swStop = document.getElementById("sw-stop");
const swLap = document.getElementById("sw-lap");
const swReset = document.getElementById("sw-reset");
const swLapsTitle = document.getElementById("sw-laps-title");
const swFooter = document.getElementById("sw-footer");

// Alarm
const alarmTitle = document.getElementById("alarm-title");
const alarmLabel = document.getElementById("alarm-label");
const alarmTimeLabel = document.getElementById("alarm-time-label");
const alarmSoundLabel = document.getElementById("alarm-sound-label");
const saveAlarm = document.getElementById("saveAlarm");
const yourAlarms = document.getElementById("your-alarms");
const noAlarms = document.getElementById("noAlarms");

// Alarm Modal
const alarmRing = document.getElementById("alarm-ring");
const alarmMessage = document.getElementById("alarmMessage");
const snoozeLabel = document.getElementById("snooze-label");
const snoozeAlarm = document.getElementById("snoozeAlarm");
const dismissAlarm = document.getElementById("dismissAlarm");

// Footer
const footerApp = document.getElementById("footer-app");
const footerSlogan = document.getElementById("footer-slogan");
const footerFollow = document.getElementById("footer-follow");
const footerContact = document.getElementById("footer-contact");
const footerEmail = document.getElementById("footer-email");
const footerPhone = document.getElementById("footer-phone");
const footerSupport = document.getElementById("footer-support");
const footerPay1 = document.getElementById("footer-pay1");
const footerPay2 = document.getElementById("footer-pay2");

langtoggle.addEventListener('click', () => {
  Japanese = !Japanese;
  if (Japanese) {
    // Navbar
    home.querySelector("a").innerHTML = '<i class="fas fa-home"></i> ホーム';
    notes.querySelector("a").innerHTML = '<i class="fas fa-sticky-note"></i> ノート';
    mindmap.querySelector("a").innerHTML = '<i class="fas fa-clock"></i> 時計';
    calendar.querySelector("a").innerHTML = '<i class="fas fa-calendar-alt"></i> カレンダー';

    // Stopwatch
    swTitle.textContent = "ラップタイマー付きストップウォッチ";
    swDesc.textContent = "正確に時間を記録";
    swStart.textContent = "開始";
    swStop.textContent = "停止";
    swLap.textContent = "ラップ";
    swReset.textContent = "リセット";
    swLapsTitle.textContent = "ラップタイム";
    swFooter.textContent = "「ラップ」をクリックして現在時刻を記録 | × をクリックで削除";

    // Alarm
    alarmTitle.textContent = "アラーム設定";
    alarmLabel.textContent = "アラームラベル";
    alarmTimeLabel.textContent = "アラーム時間";
    alarmSoundLabel.textContent = "アラーム音";
    saveAlarm.textContent = "アラームを設定";
    yourAlarms.textContent = "あなたのアラーム";
    noAlarms.textContent = "アラームはありません";

    // Modal
    alarmRing.textContent = "アラーム！";
    alarmMessage.textContent = "時間です！";
    snoozeLabel.textContent = "スヌーズ (分):";
    snoozeAlarm.textContent = "スヌーズ";
    dismissAlarm.textContent = "解除";

    // Footer
    footerApp.textContent = "ノートマスター";
    footerSlogan.textContent = "あなたのやり方でメモを！";
    footerFollow.textContent = "フォローしてね！";
    footerContact.textContent = "お問い合わせ";
    footerEmail.textContent = "メール: adventure@gmail.com";
    footerPhone.textContent = "電話: 090-xxxx-xxxx";
    footerSupport.textContent = "サポート:";
    footerPay1.textContent = "ペイパル";
    footerPay2.textContent = "VNPAY";
  } else {
    // Navbar
    home.querySelector("a").innerHTML = '<i class="fas fa-home"></i> Home';
    notes.querySelector("a").innerHTML = '<i class="fas fa-sticky-note"></i> Notes';
    mindmap.querySelector("a").innerHTML = '<i class="fas fa-clock"></i> Clock';
    calendar.querySelector("a").innerHTML = '<i class="fas fa-calendar-alt"></i> Calendar';

    // Stopwatch
    swTitle.textContent = "Stopwatch with Lap Timer";
    swDesc.textContent = "Record your time with precision";
    swStart.textContent = "Start";
    swStop.textContent = "Stop";
    swLap.textContent = "Lap";
    swReset.textContent = "Reset";
    swLapsTitle.textContent = "Lap Times";
    swFooter.textContent = 'Click "Lap" to record current time | Click × to delete a lap';

    // Alarm
    alarmTitle.textContent = "Alarm Settings";
    alarmLabel.textContent = "Alarm Label";
    alarmTimeLabel.textContent = "Alarm Time";
    alarmSoundLabel.textContent = "Alarm Sound";
    saveAlarm.textContent = "Set Alarm";
    yourAlarms.textContent = "Your Alarms";
    noAlarms.textContent = "No alarms set";

    // Modal
    alarmRing.textContent = "Alarm!";
    alarmMessage.textContent = "It's time!";
    snoozeLabel.textContent = "Snooze for (minutes):";
    snoozeAlarm.textContent = "Snooze";
    dismissAlarm.textContent = "Dismiss";

    // Footer
    footerApp.textContent = "Note Master";
    footerSlogan.textContent = "Take notes your way!";
    footerFollow.textContent = "Follow us!";
    footerContact.textContent = "Contact us";
    footerEmail.textContent = "Email: adventure@gmail.com";
    footerPhone.textContent = "Phone: 090-xxxx-xxxx";
    footerSupport.textContent = "We support:";
    footerPay1.textContent = "Paypal";
    footerPay2.textContent = "VNPAY";
  }
});
