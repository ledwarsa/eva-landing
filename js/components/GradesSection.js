const GradesSection = {
    data() {
        return {
            images: [
                "./assets/grados/1.jpeg",
                "./assets/grados/2.jpeg",
                "./assets/grados/3.jpeg",
                "./assets/grados/4.jpeg",
                "./assets/grados/5.jpeg",
                "./assets/grados/6.jpeg"
            ],
            currentIndex: 0,
            intervalId: null,
            visibleItems: 4
        }
    },
    computed: {
        maxIndex() {
            return Math.max(0, this.images.length - this.visibleItems);
        }
    },
    mounted() {
        this.intervalId = setInterval(this.nextSlide, 4000);
        window.addEventListener('resize', this.handleResize);
        this.handleResize();
    },
    beforeUnmount() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }
        window.removeEventListener('resize', this.handleResize);
    },
    methods: {
        handleResize() {
            this.visibleItems = window.innerWidth <= 768 ? 1 : 4;
            if (this.currentIndex > this.maxIndex) {
                this.currentIndex = Math.max(0, this.maxIndex);
            }
        },
        nextSlide() {
            this.currentIndex = (this.currentIndex >= this.maxIndex) ? 0 : this.currentIndex + 1;
        },
        prevSlide() {
            this.currentIndex = (this.currentIndex <= 0) ? this.maxIndex : this.currentIndex - 1;
        },
        goToSlide(index) {
            this.currentIndex = index;
            clearInterval(this.intervalId);
            this.intervalId = setInterval(this.nextSlide, 4000);
        }
    },
    template: `
        <div class="grades-section" style="text-align: center; padding-top: 10px;">
            <div class="container" style="max-width: 1200px; margin: 0 auto; padding: 0 20px;">
                <h2 style="color: #6353b3; font-size: 1.8rem; font-weight: 800; margin-bottom: 50px; text-transform: uppercase; letter-spacing: 1px;">CONOCE NUESTROS GRADOS</h2>
                
                <div style="position: relative; overflow: hidden; max-width: 1100px; margin: 0 auto;">
                    <div style="display: flex; gap: 15px; transition: transform 0.5s ease-in-out;" :style="{ transform: 'translateX(calc(-' + (currentIndex * (100 / visibleItems)) + '% - ' + (currentIndex * (15 / visibleItems)) + 'px))' }">
                        <div v-for="(img, index) in images" :key="index" :style="{ flex: '0 0 calc(' + (100 / visibleItems) + '% - ' + (15 * (visibleItems - 1) / visibleItems) + 'px)', minWidth: 'calc(' + (100 / visibleItems) + '% - ' + (15 * (visibleItems - 1) / visibleItems) + 'px)' }" style="border-radius: 20px; overflow: hidden; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
                            <img :src="img" alt="Grados EVA" style="width: 100%; height: 350px; display: block; object-fit: cover; transition: transform 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                        </div>
                    </div>
                    
                    <!-- Controls -->
                    <button @click="prevSlide" style="position: absolute; top: 50%; left: 0px; transform: translateY(-50%); background: rgba(99, 83, 179, 0.9); color: white; border: none; cursor: pointer; border-radius: 50%; z-index: 10; display: flex; align-items: center; justify-content: center; width: 45px; height: 45px; font-size: 1.2rem; transition: background 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.2);" aria-label="Anterior" onmouseover="this.style.background='rgba(99, 83, 179, 1)'" onmouseout="this.style.background='rgba(99, 83, 179, 0.9)'">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button @click="nextSlide" style="position: absolute; top: 50%; right: 0px; transform: translateY(-50%); background: rgba(99, 83, 179, 0.9); color: white; border: none; cursor: pointer; border-radius: 50%; z-index: 10; display: flex; align-items: center; justify-content: center; width: 45px; height: 45px; font-size: 1.2rem; transition: background 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.2);" aria-label="Siguiente" onmouseover="this.style.background='rgba(99, 83, 179, 1)'" onmouseout="this.style.background='rgba(99, 83, 179, 0.9)'">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
                
                <!-- Indicators -->
                <div style="display: flex; justify-content: center; gap: 10px; margin-top: 30px;">
                    <span v-for="n in (maxIndex + 1)" :key="'ind-'+n" 
                          @click="goToSlide(n - 1)"
                          style="width: 12px; height: 12px; border-radius: 50%; background: #6353b3; cursor: pointer; transition: all 0.3s;"
                          :style="{ opacity: currentIndex === (n - 1) ? '1' : '0.3', transform: currentIndex === (n - 1) ? 'scale(1.2)' : 'scale(1)' }">
                    </span>
                </div>
            </div>
        </div>
    `
}
