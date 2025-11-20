const users = [];

function betweenInclusive(str, min, max) {
    if (typeof str !== 'string') return false;
    const len = str.trim().length;
    return len >= min && len <= max;
}

function showFeedback(message, type = 'error') {
    const f = document.getElementById('feedback');
    f.innerHTML = `<div class="msg ${type === 'error' ? 'error' : 'success'}">${message}</div>`;
    setTimeout(() => {
        if (f) f.innerHTML = '';
    }, 4000);
}

function renderUsers() {
    const list = document.getElementById('usersList');
    list.innerHTML = '';
    if (users.length === 0) {
        list.innerHTML = '<div class="small">Még nincsenek felhasználók.</div>';
        return;
    }
    users.forEach((u, idx) => {
        const el = document.createElement('div');
        el.className = 'user-item';
        el.innerHTML = `
          <div style="display:flex;justify-content:space-between;gap:12px;align-items:center">
            <div>
              <div><strong>${escapeHtml(u.username)}</strong></div>
              <div class="small">${escapeHtml(u.email)}</div>
            </div>
            <div class="small">#${idx + 1}</div>
          </div>
        `;
        list.appendChild(el);
    })
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

document.getElementById('addBtn').addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value.trim();

    if (!betweenInclusive(username, 4, 16)) {
        showFeedback('A felhasználónévnek 4 és 16 karakter közé kell esnie.');
        return;
    }
    if (!betweenInclusive(password, 8, 20)) {
        showFeedback('A jelszónak 8 és 20 karakter közé kell esnie.');
        return;
    }
    if (!betweenInclusive(email, 10, 100)) {
        showFeedback('Az e-mailnek 10 és 100 karakter közé kell esnie.');
        return;
    }

    const conflict = users.find(u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase());
    if (conflict) {
        showFeedback('Már létezik felhasználó ezzel a felhasználónévvel vagy e-mail címmel.');
        return;
    }

    const userObj = { username, password, email, createdAt: new Date().toISOString() };
    users.push(userObj);
    showFeedback('Felhasználó sikeresen hozzáadva.', 'success');

    renderUsers();
    clearForm();
});

document.getElementById('clearBtn').addEventListener('click', clearForm);
function clearForm() {
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('email').value = '';
}

document.getElementById('searchBtn').addEventListener('click', () => {
    const q = document.getElementById('searchInput').value.trim();
    const resultDiv = document.getElementById('searchResult');
    if (!q) {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<div class="small">Kérlek írj be egy felhasználónevet a kereséshez.</div>`;
        return;
    }
    const found = users.find(u => u.username.toLowerCase() === q.toLowerCase());
    if (!found) {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `<div class="msg error">Nincs ilyen felhasználó: <strong>${escapeHtml(q)}</strong></div>`;
        return;
    }

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <div><strong>Felhasználónév:</strong> ${escapeHtml(found.username)}</div>
        <div class="small"><strong>E-mail:</strong> ${escapeHtml(found.email)}</div>
        <div class="small"><strong>Jelszó:</strong> ${escapeHtml(found.password)}</div>
        <div class="small">Létrehozva: ${new Date(found.createdAt).toLocaleString()}</div>
      `;
});

document.getElementById('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('searchBtn').click();
});

renderUsers();
