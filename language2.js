let Japanese = false;
const langtoggle = document.getElementById('lang');

// Modal
const modalTitle = document.getElementById("modal-title");
const cancelBtn = document.getElementById("cancel-btn");
const confirmBtn = document.getElementById("confirm-btn");

// Notes section
const notesTitle = document.getElementById("notes-title");
const newNoteBtn = document.getElementById("new-note-btn");

// Cards
const card1Title = document.getElementById("card1-title");
const card1Text = document.getElementById("card1-text");
const card2Title = document.getElementById("card2-title");
const card2Text = document.getElementById("card2-text");
const card3Title = document.getElementById("card3-title");
const card3Text = document.getElementById("card3-text");

// Footer
const footerApp = document.getElementById("footer-app");
const footerSlogan = document.getElementById("footer-slogan");
const footerFollow = document.getElementById("footer-follow");
const footerFb = document.getElementById("footer-fb");
const footerContact = document.getElementById("footer-contact");
const footerEmail = document.getElementById("footer-email");
const footerPhone = document.getElementById("footer-phone");
const footerSupport = document.getElementById("footer-support");
const footerPay1 = document.getElementById("footer-pay1");
const footerPay2 = document.getElementById("footer-pay2");

langtoggle.addEventListener('click', function() {
  Japanese = !Japanese;
  if (Japanese) {
    // Modal
    modalTitle.textContent = "ノートを追加";
    cancelBtn.textContent = "キャンセル";
    confirmBtn.textContent = "作成";

    // Notes section
    notesTitle.textContent = "ノート";
    newNoteBtn.innerHTML = '<i class="fas fa-plus"></i> 新しいノート';

    // Cards
    card1Title.textContent = "ノートマスターへようこそ！";
    card1Text.textContent = "生産性はここから始まります。";
    card2Title.textContent = "「新しいノート」をクリック";
    card2Text.textContent = "予定を整理しましょう";
    card3Title.textContent = "自分だけのTODOリスト";
    card3Text.textContent = "メール確認、資料準備、会議";

    // Footer
    footerApp.textContent = "ノートマスター";
    footerSlogan.textContent = "あなたのやり方でメモを！";
    footerFollow.textContent = "フォローしてね！";
    footerFb.textContent = "フェイスブックで";
    footerContact.textContent = "お問い合わせ";
    footerEmail.textContent = "メール: adventure@gmail.com";
    footerPhone.textContent = "電話番号: 090-xxxx-xxxx";
    footerSupport.textContent = "サポート:";
    footerPay1.textContent = "ペイパル";
    footerPay2.textContent = "VNPAY";
  } else {
    // Modal
    modalTitle.textContent = "Add Notes";
    cancelBtn.textContent = "Cancel";
    confirmBtn.textContent = "Create";

    // Notes section
    notesTitle.textContent = "Notes";
    newNoteBtn.innerHTML = '<i class="fas fa-plus"></i> New Note';

    // Cards
    card1Title.textContent = "Welcome to Note Master!";
    card1Text.textContent = "Your productivity starts here.";
    card2Title.textContent = "Click \"New Note\"";
    card2Text.textContent = "To keep your plans organized";
    card3Title.textContent = "Your own TODO List";
    card3Text.textContent = "Check emails, prepare materials, meetings";

    // Footer
    footerApp.textContent = "Note Master";
    footerSlogan.textContent = "Take notes your way!";
    footerFollow.textContent = "Follow us!";
    footerFb.textContent = "On Facebook";
    footerContact.textContent = "Contact us";
    footerEmail.textContent = "Email: adventure@gmail.com";
    footerPhone.textContent = "Phone number: 090-xxxx-xxxx";
    footerSupport.textContent = "We support:";
    footerPay1.textContent = "Paypal";
    footerPay2.textContent = "VNPAY";
  }
});
