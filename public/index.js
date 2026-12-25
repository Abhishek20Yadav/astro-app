const form = document.getElementById('astroForm');
const result = document.getElementById('result');
const backBtn = document.getElementById('backBtn');
const dob = document.getElementById('dob');
const value = (id) => document.getElementById(id).value.trim();

// DOB type karte waqt apne aap "/" lagata hai
dob.addEventListener('input', () => {
    const digits = dob.value.replace(/\D/g, '').slice(0, 8);
    dob.value = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)]
        .filter(Boolean)
        .join('/');
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const [day, month, year] = value('dob').split('/').map(Number);

    if (year < 1900 || new Date(year, month - 1, day) > new Date()) {
        result.textContent = 'Sahi date of birth daalo';
        return;
    }

    try {
        const response = await fetch('/api/insights', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: value('name'),
                surname: value('surname'),
                day,
                month,
                year
            })
        });
        const data = await response.json();

        if (!response.ok) {
            result.textContent = data.error;
            return;
        }

        result.textContent = data.text;
        form.hidden = true;
        backBtn.hidden = false;
        form.reset();
    } catch {
        result.textContent = 'Server se connect nahi ho paya';
    }
});

backBtn.addEventListener('click', () => {
    form.hidden = false;
    backBtn.hidden = true;
    result.textContent = '';
});