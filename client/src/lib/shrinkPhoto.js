const SIZE = 400;

// Phone photos can be 5 MB, so the browser crops them to a small square before they are sent
export const shrinkPhoto = async (file) => {
    const image = await createImageBitmap(file).catch(() => {
        throw new Error('Kjo foto nuk mund të hapet. Provo një tjetër.');
    });

    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;

    const context = canvas.getContext('2d');
    context.fillStyle = 'white'; // JPEG has no transparency, so empty parts would turn black
    context.fillRect(0, 0, SIZE, SIZE);

    // Takes the biggest square. In tall photos it sits above the middle, where the face usually is.
    const side = Math.min(image.width, image.height);
    const left = (image.width - side) / 2;
    const top = (image.height - side) / 4;
    context.drawImage(image, left, top, side, side, 0, 0, SIZE, SIZE);
    image.close();

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
};
