document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('heart-container');
    const containerSize = 300; // heart-container'ın genişliği ve yüksekliği
    const heartPoints = [];
    
    // Parametrik denklem kullanarak kalp şeklinin noktalarını hesapla
    // x = 16 * sin^3(t)
    // y = 13 * cos(t) - 5 * cos(2t) - 2 * cos(3t) - cos(4t)
    
    // t değeri -π ile π arasında (veya 0 ile 2π arasında) olmalıdır.
    for (let t = 0; t <= 2 * Math.PI; t += 0.1) {
        const x_coord = 16 * Math.pow(Math.sin(t), 3);
        const y_coord = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        
        // Hesaplanan koordinatları kapsayıcının boyutuna ve merkezine ölçekle
        // -17 ile +17 arasında olan x/y'yi 0-300 aralığına çeviriyoruz.
        const scaledX = (x_coord * 8) + (containerSize / 2);
        const scaledY = (-y_coord * 8) + (containerSize / 2); // Y eksenini ters çevir
        
        heartPoints.push({ x: scaledX, y: scaledY });
    }

    // Her bir hesaplanan noktaya bir mini-heart elementi ekle
    heartPoints.forEach(point => {
        const heart = document.createElement('div');
        heart.classList.add('mini-heart');
        
        // Noktaları kalp kapsayıcısının içine yerleştir
        heart.style.left = `${point.x}px`;
        heart.style.top = `${point.y}px`;
        
        container.appendChild(heart);
    });
});