document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("note-modal");
  const newNoteBtn = document.getElementById("new-note-btn");
  const cancelBtn = document.querySelector(".cancel-btn");
  const confirmBtn = document.querySelector(".confirm-btn");
  const titleInput = document.getElementById("note-title");
  const contentInput = document.getElementById("note-content");

  const notesContainer = document.querySelector(".note-icons");

  // lấy từ localStorage
  //JSON.parse để chuyển chuỗi JSON thành mảng JS
  //nếu null thì trả về mảng rỗng
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let editingIndex = null;

  // ===== Helpers =====
  const openModal = () => modal.classList.add("show");
  const closeModal = () => {
    modal.classList.remove("show");
    editingIndex = null;
    resetInputs();
    editBtn.style.display = "none";
    confirmBtn.style.display = "inline-block";
  };
  const resetInputs = () => {
    titleInput.value = "";
    contentInput.value = "";
  };

  // ===== Nút Edit (dùng chung css confirm-btn) =====
  const editBtn = document.createElement("button");
  editBtn.textContent = "変更";
  editBtn.className = "confirm-btn edit-btn";
  confirmBtn.insertAdjacentElement("beforebegin", editBtn);
  editBtn.style.display = "none";

  // ===== Render notes (chỉ render những note do JS tạo ra) =====
  function renderNotes() {
    // xóa các note đã render từ JS lần trước
    notesContainer.querySelectorAll(".note-card[data-index]").forEach(el => el.remove());
    

    notes.forEach((note, index) => {
      const noteCard = document.createElement("div");
      noteCard.className = "note-card";
      noteCard.setAttribute("data-index", index); // đánh dấu là note JS tạo

      
      noteCard.innerHTML = `
      <button class="delete-btn.">X</button>
      <h4>${note.title.length > 20 ? note.title.slice(0, 20) + "..." : note.title}</h4>
      <p>${note.content.length > 20 ? note.content.slice(0, 20) + "..." : note.content}</p>
    `;


      // xoá note
      noteCard.querySelector(".delete-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
      });

      // mở modal khi click note
      noteCard.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) return;
        titleInput.value = note.title;
        contentInput.value = note.content;

        editingIndex = index;
        openModal();

        // show nút Edit
        editBtn.style.display = "inline-block";
        confirmBtn.style.display = "none";
      });

      notesContainer.appendChild(noteCard);
    });
  }

  // ===== Events =====
  newNoteBtn.addEventListener("click", () => {
    openModal();
    editBtn.style.display = "none";
    confirmBtn.style.display = "inline-block";
  });

  cancelBtn.addEventListener("click", closeModal);

  // Tạo mới note
  confirmBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    if (!title || !content) return;

    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));

    renderNotes();
    closeModal();
  });

  // Edit note
  editBtn.addEventListener("click", () => {
    if (editingIndex !== null) {
      notes[editingIndex] = {
        title: titleInput.value.trim(),
        content: contentInput.value.trim()
      };
      localStorage.setItem("notes", JSON.stringify(notes));
      renderNotes();
      closeModal();
    }
  });

  // render ban đầu
  renderNotes();
});
