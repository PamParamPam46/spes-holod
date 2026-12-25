let currentRoomType = 'flat';

function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
}

function toggleEqCheckbox() {
    const cb = document.getElementById('needEquipment');
    cb.checked = !cb.checked;
    calculatePower();
}

function setRoomType(type, btnElement) {
    currentRoomType = type;
    document.querySelectorAll('.room-btn').forEach(btn => {
        btn.classList.remove('border-brand-600', 'bg-brand-50', 'text-brand-700');
        btn.classList.add('border-slate-200', 'text-slate-600');
    });
    btnElement.classList.remove('border-slate-200', 'text-slate-600');
    btnElement.classList.add('border-brand-600', 'bg-brand-50', 'text-brand-700');
    calculatePower();
}

function syncAreaFromRange() {
    const val = document.getElementById('areaRange').value;
    document.getElementById('areaInput').value = val;
    calculatePower();
}

function syncAreaFromInput() {
    const input = document.getElementById('areaInput');
    // Оставляем только цифры (убираем минусы, точки и буквы)
    let raw = input.value.replace(/\D/g, '');
    
    // Если получилось больше 200, отрезаем последнюю лишнюю цифру
    while (raw.length > 0 && parseInt(raw) > 200) {
        raw = raw.slice(0, -1);
    }
    
    input.value = raw;
    
    const val = parseInt(raw);
    if (!isNaN(val) && val > 0) {
        document.getElementById('areaRange').value = Math.min(val, 120);
        calculatePower();
    }
}



function calculatePower() {
    let area = parseInt(document.getElementById('areaInput').value);
    if (isNaN(area) || area < 1) area = 25;
    const needEq = document.getElementById('needEquipment').checked;

    const factor = currentRoomType === 'commerce' ? 0.12 : 0.10;
    const requiredKw = +(area * factor).toFixed(1);

    let btu = '07 BTU';
    let stdKw = '2.1 кВт';

    if (requiredKw <= 2.1) { btu = '07 BTU'; stdKw = '2.1 кВт'; }
    else if (requiredKw <= 2.7) { btu = '09 BTU'; stdKw = '2.6 кВт'; }
    else if (requiredKw <= 3.6) { btu = '12 BTU'; stdKw = '3.5 кВт'; }
    else if (requiredKw <= 5.3) { btu = '18 BTU'; stdKw = '5.2 кВт'; }
    else if (requiredKw <= 7.1) { btu = '24 BTU'; stdKw = '7.0 кВт'; }
    else { btu = 'от 30 BTU / Канальный'; stdKw = 'от ' + requiredKw + ' кВт'; }

    document.getElementById('resultModel').textContent = 'Модель ' + btu;
    document.getElementById('resultKw').textContent = stdKw + ' (расчет: ' + requiredKw + ' кВт)';

    document.getElementById('resultNote').textContent = needEq
        ? 'Подберем 2–3 надежные модели по минимальной розничной цене и привезем в день монтажа.'
        : 'Выполним аккуратный монтаж вашего оборудования с вакуумированием трассы и гарантией по договору ООО.';
}

function applyCalcToForm() {
    const area = document.getElementById('areaInput').value || 25;
    const model = document.getElementById('resultModel').textContent;
    const needEq = document.getElementById('needEquipment').checked ? 'нужна закупка техники по минимальной цене' : 'техника уже куплена';
    const roomNames = { flat: 'Квартира', house: 'Частный дом', commerce: 'Офис / коммерция' };
    document.getElementById('clientComment').value = roomNames[currentRoomType] + ', ' + area + ' м², ' + model + ' (' + needEq + ').';
}

function maskPhone(input) {
    let digits = input.value.replace(/\D/g, '');
    if (!digits || digits === '7' || digits === '8') {
        input.value = '';
        return;
    }

    if (digits[0] === '8' || digits[0] === '7') digits = '7' + digits.slice(1);
    else digits = '7' + digits;

    digits = digits.substring(0, 11);

    let formatted = '+7';
    if (digits.length > 1) formatted += ' (' + digits.substring(1, 4);
    if (digits.length >= 5) formatted += ') ' + digits.substring(4, 7);
    if (digits.length >= 8) formatted += '-' + digits.substring(7, 9);
    if (digits.length >= 10) formatted += '-' + digits.substring(9, 11);

    input.value = formatted;
}

function toggleSubmitButton() {
    const agreed = document.getElementById('fz152Check').checked;
    const btn = document.getElementById('submitBtn');

    if (agreed) {
        btn.disabled = false;
        btn.classList.remove('bg-slate-300', 'text-slate-500', 'cursor-not-allowed');
        btn.classList.add('bg-brand-600', 'hover:bg-brand-700', 'text-white', 'shadow-md', 'cursor-pointer');
    } else {
        btn.disabled = true;
        btn.classList.remove('bg-brand-600', 'hover:bg-brand-700', 'text-white', 'shadow-md', 'cursor-pointer');
        btn.classList.add('bg-slate-300', 'text-slate-500', 'cursor-not-allowed');
    }
}


function submitLeadForm() {
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value;
    const agreed = document.getElementById('fz152Check').checked;

    if (!name) { alert('Пожалуйста, укажите ваше имя.'); return; }
    if (phone.length < 18) { alert('Пожалуйста, введите корректный 11-значный номер телефона.'); return; }
    if (!agreed) { alert('Необходимо согласие на обработку персональных данных (ФЗ-152).'); return; }

    document.getElementById('successName').textContent = name;
    document.getElementById('formSuccess').classList.remove('hidden');
    document.getElementById('clientName').value = '';
    document.getElementById('clientPhone').value = '';
    document.getElementById('clientComment').value = '';
}

function openPrivacyModal() { document.getElementById('privacyModal').classList.remove('hidden'); }
function closePrivacyModal() { document.getElementById('privacyModal').classList.add('hidden'); }

calculatePower();
