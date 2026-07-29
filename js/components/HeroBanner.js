const HeroBanner = {
    data() {
        return {
            images: [
                "https://redcontraelabusosexual.org/wp-content/uploads/2025/12/club_eva_2026.jpg",
                "./assets/club_eva_26.jpg"
            ],
            currentIndex: 0,
            intervalId: null
        }
    },
    mounted() {
        this.intervalId = setInterval(this.nextSlide, 5000);
    },
    beforeUnmount() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
    },
    methods: {
        nextSlide() {
            this.currentIndex = (this.currentIndex + 1) % this.images.length;
        },
        prevSlide() {
            this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        },
        goToSlide(index) {
            this.currentIndex = index;
            clearInterval(this.intervalId);
            this.intervalId = setInterval(this.nextSlide, 5000);
        }
    },
    template: `
        <section class="hero-banner" style="position: relative; overflow: hidden; width: 100%;">
            <div class="carousel-container" style="display: flex; transition: transform 0.5s ease-in-out;" :style="{ transform: 'translateX(-' + (currentIndex * 100) + '%)' }">
                <div v-for="(img, index) in images" :key="index" style="min-width: 100%; flex: 0 0 100%;">
                    <img :src="img" alt="Club EVA" style="width: 100%; display: block; object-fit: cover;">
                </div>
            </div>
            
            <!-- Controls -->
            <button @click="prevSlide" style="position: absolute; top: 50%; left: 20px; transform: translateY(-50%); background: rgba(0,0,0,0.4); color: white; border: none; cursor: pointer; border-radius: 50%; z-index: 10; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; transition: background 0.3s;" aria-label="Anterior" onmouseover="this.style.background='rgba(0,0,0,0.7)'" onmouseout="this.style.background='rgba(0,0,0,0.4)'">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button @click="nextSlide" style="position: absolute; top: 50%; right: 20px; transform: translateY(-50%); background: rgba(0,0,0,0.4); color: white; border: none; cursor: pointer; border-radius: 50%; z-index: 10; display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; transition: background 0.3s;" aria-label="Siguiente" onmouseover="this.style.background='rgba(0,0,0,0.7)'" onmouseout="this.style.background='rgba(0,0,0,0.4)'">
                <i class="fas fa-chevron-right"></i>
            </button>
            
            <!-- Indicators -->
            <div style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 10;">
                <span v-for="(img, index) in images" :key="'ind-'+index" 
                      @click="goToSlide(index)"
                      style="width: 12px; height: 12px; border-radius: 50%; background: white; cursor: pointer; transition: all 0.3s;"
                      :style="{ opacity: currentIndex === index ? '1' : '0.5', transform: currentIndex === index ? 'scale(1.2)' : 'scale(1)' }">
                </span>
            </div>
        </section>
    `
}
