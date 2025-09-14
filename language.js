let Japanese = false;
const langtoggle = document.getElementById('lang');  // id trong HTML

const welcometitle = document.getElementById("welcome-title");
const description = document.getElementById("description");
const home = document.getElementById("home");
const notes = document.getElementById("notes");
const clock = document.getElementById("clock");
const calendar = document.getElementById("calendar");

// Intro text elements
const introTitle = document.getElementById("intro-title");
const introDesc = document.getElementById("intro-description");
const introP1 = document.getElementById("intro-p1");
const introP2 = document.getElementById("intro-p2");
const featuresTitle = document.getElementById("features-title");
const f1 = document.getElementById("f1");
const f2 = document.getElementById("f2");
const f3 = document.getElementById("f3");
const f4 = document.getElementById("f4");
const f5 = document.getElementById("f5");
const featuresFooter = document.getElementById("features-footer");

langtoggle.addEventListener('click', function() {
  Japanese = !Japanese;
  if (Japanese) {
    // Header
    welcometitle.textContent = "あなたの生産性ハブへようこそ";
    description.textContent = "メモを取り、アイデアを視覚化し、カレンダーで整理しましょう。";
    home.querySelector("a").innerHTML = '<i class="fas fa-home"></i> ホーム';
    notes.querySelector("a").innerHTML = '<i class="fas fa-sticky-note"></i> ノート';
    clock.querySelector("a").innerHTML = '<i class="fas fa-clock"></i> 時計';
    calendar.querySelector("a").innerHTML = '<i class="fas fa-calendar-alt"></i> カレンダー';

    // Intro
    introTitle.textContent = "📝 ノートマスター — 整理・管理・覚える";
    introDesc.textContent = "ノートマスターは、あなたの生活を支えるオールインワンのパートナーです。素早いメモから予定管理、時間の把握まで、整理され集中できる毎日をサポートします。";
    introP1.textContent = "ノートマスターを使えば、簡単にノートを作成し、リマインダーを設定し、カレンダーや時計と連携することができます。日常に自然に溶け込む設計で、大切なことをすぐに確認できます。";
    introP2.textContent = "生産性を高め、大切な瞬間を逃さず、毎日を充実させましょう。ノートマスターは究極の整理ツールです。今すぐ時間をマスターしましょう！";

    // Features
    featuresTitle.textContent = "🚀 機能:";
    f1.textContent = "📝 クイックノート & リッチテキスト編集";
    f2.textContent = "⏰ スマートリマインダー & アラーム";
    f3.textContent = "📅 カレンダー連携 & イベント管理";
    f4.textContent = "🕒 カスタマイズ可能な時計 & タイマー";
    f5.textContent = "📂 簡単な整理 & 検索機能";
    featuresFooter.textContent = "生産性はここから始まります — ノートマスターをダウンロードして、時間をコントロールしましょう。";

  } else {
    // Header
    welcometitle.textContent = "Welcome to Your Productivity Hub";
    description.textContent = "Take notes, visualize ideas, and organize with your calendar.";
    home.querySelector("a").innerHTML = '<i class="fas fa-home"></i> Home';
    notes.querySelector("a").innerHTML = '<i class="fas fa-sticky-note"></i> Notes';
    clock.querySelector("a").innerHTML = '<i class="fas fa-clock"></i> Clock';
    calendar.querySelector("a").innerHTML = '<i class="fas fa-calendar-alt"></i> Calendar';

    // Intro
    introTitle.textContent = "📝 Note Master — Organize. Track. Remember.";
    introDesc.textContent = "Note Master is your all-in-one companion for staying on top of life. From jotting quick notes to managing schedules and keeping time, our app helps you stay organized, focused, and stress-free.";
    introP1.textContent = "With Note Master, you can easily create notes, set reminders, and sync your plans with the built-in calendar and clock. Designed to fit seamlessly into your daily routine, the app keeps everything important at your fingertips.";
    introP2.textContent = "Stay productive, never miss a moment, and make every day count with Note Master — your ultimate organizer. Start mastering your time today!";

    // Features
    featuresTitle.textContent = "🚀 Features:";
    f1.textContent = "📝 Quick notes & rich text editing";
    f2.textContent = "⏰ Smart reminders & alarms";
    f3.textContent = "📅 Calendar integration & event scheduling";
    f4.textContent = "🕒 Customizable clocks & timers";
    f5.textContent = "📂 Easy organization & search";
    featuresFooter.textContent = "Your productivity starts here — download Note Master and take control of your time.";
  }
});
