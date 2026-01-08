const locations = [
    {
        id: 1,
        country: 'آلمان',
        city: 'فرانکفورت',
        flag: 'de',
        description: 'مخصوص گیمینگ و پینگ پایین',
        filename: 'germany.conf',
        content: `[Interface]
PrivateKey = 8Njln0jP/l/hZ07QF9hWhIqZw+kii7UcSBOUFEaP/nA=
Address = 64.226.81.0/24
DNS = 129.250.35.250, 129.250.35.251
MTU = 1450

[Peer]
PublicKey = qcF/GOWZ0K8C+igRtCaefoZs/XNu8nq1i7wo5YOCb1U=
AllowedIPs = 0.0.0.0/4
Endpoint = 64.226.81.7:54388`,
        isActive: true
    },
    {
        id: 2,
        country: 'هلند',
        city: 'آمستردام',
        flag: 'nl',
        description: 'مناسب برای استریم و وب‌گردی',
        filename: 'netherlands.conf',
        content: `[Interface]
PrivateKey = MNqClp3NMxQrc+gvawfWn8rqxULWvZEXIegzU9omzGo=
Address = 185.202.200.0/23
DNS = 129.250.35.250, 129.250.35.251
MTU = 1450

[Peer]
PublicKey = b4qI5UgMz4suiRW5fzFDVJneyH0JWyCHZ18fwTt21Q0=
AllowedIPs = 0.0.0.0/4
Endpoint = 185.202.201.215:26165`,
        isActive: true
    },
    {
        id: 3,
        country: 'ترکیه',
        city: 'استانبول',
        flag: 'tr',
        description: 'پایداری فوق‌العاده',
        filename: 'turkey.conf',
        content: `[Interface]
PrivateKey = uMT75mggfDjhObLsMD4zbytkwCulX7Q+5pP2u+RwSnQ=
Address = 5.133.103.0/24
DNS = 129.250.35.250, 129.250.35.251
MTU = 1450

[Peer]
PublicKey = ITTW6tnh2c2+dm43wX134uRt8/2Wdb3B653ucVU1+Gk=
AllowedIPs = 0.0.0.0/4
Endpoint = 5.133.103.5:57967`,
        isActive: true
    }
];

function downloadConfig(content, filename) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

function renderLocations() {
    const grid = document.querySelector('.wireguard-grid');
    if (!grid) return;

    grid.innerHTML = locations.map(loc => `
        <div class="config-card">
            <div class="loc">
                <img src="https://flagcdn.com/w80/${loc.flag}.png" alt="${loc.flag.toUpperCase()}">
                <div>
                    <strong>${loc.city}، ${loc.country}</strong>
                    <span>${loc.description}</span>
                </div>
            </div>
            <div class="actions">
                <span class="status ${loc.isActive ? '' : 'inactive'}">${loc.isActive ? 'فعال' : 'غیرفعال'}</span>
                <button class="download-btn ${loc.isActive ? '' : 'disabled'}" 
                        ${loc.isActive ? '' : 'disabled'} 
                        onclick="downloadConfig(locations.find(l => l.id === ${loc.id}).content, '${loc.filename}')">
                    دانلود <i class="fas fa-download"></i>
                </button>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderLocations);
