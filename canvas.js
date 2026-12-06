'use strict';
const input = document.getElementById('file');
const status = document.getElementById('status');
const canvas = document.getElementById('map');
const ctx = canvas.getContext('2d');
const MAX_BYTES = 8 * 1024 * 1024;
const MAX_SIDE = 2048;
let epoch = 0;
input.addEventListener('change', async () => {
    const token = ++epoch;
    const file = input.files[0];
    if (!file) return;
    let url;
    try {
        if (!ctx || file.size < 33 || file.size > MAX_BYTES) throw Error('size');
        const h = new DataView(await file.slice(0, 24).arrayBuffer());
        if (h.getUint32(0) !== 0x89504e47 || h.getUint32(4) !== 0x0d0a1a0a ||
            h.getUint32(8) !== 13 || h.getUint32(12) !== 0x49484452) throw Error('PNG');
        const w = h.getUint32(16), height = h.getUint32(20);
        if (!w || !height || w > MAX_SIDE || height > MAX_SIDE) throw Error('dimensions');
        if (token !== epoch) return;
        url = URL.createObjectURL(file);
        const image = new Image();
        image.src = url;
        await image.decode();
        if (token !== epoch) return;
        if (image.naturalWidth !== w || image.naturalHeight !== height) throw Error('dimensions');
        canvas.width = w;
        canvas.height = height;
        ctx.drawImage(image, 0, 0);
        status.textContent = `${w} × ${height}`;
    } catch (_) {
        if (token === epoch) status.textContent = 'PNG rejected. Choose a valid image up to 2048 × 2048 and 8 MiB.';
    } finally {
        if (url) URL.revokeObjectURL(url);
    }
});
