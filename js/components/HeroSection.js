const HeroSection = {
    template: `
        <section class="hero-section" style="position: relative; overflow: hidden; padding: 100px 0 120px; background-color: #f8f6fc;">
            <!-- Decorative Elements -->
            
            <div class="container hero-content" style="position: relative; z-index: 1; display: flex; align-items: center; gap: 60px; margin-bottom: 60px;">
                <div class="hero-video-wrapper" style="flex: 1; position: relative; margin-left: 20px; margin-top: 20px;">
                    <div class="blob-shape" style="position: absolute; top: -15%; left: -15%; width: 65%; height: 130%; background: linear-gradient(180deg, #c8b8f2 0%, #7d60ba 100%); border-radius: 160px 160px 160px 0; z-index: 0;"></div>
                    <div class="hero-video" style="border-radius: 12px; overflow: hidden; box-shadow: 0 15px 30px rgba(0,0,0,0.15); position: relative; background: #000; cursor: pointer; z-index: 1;">
                        <!-- Video placeholder image to avoid iframe error, linking to youtube -->
                        <a href="https://www.youtube.com/watch?v=-i615p1uUmA" target="_blank">
                            <img src="https://img.youtube.com/vi/-i615p1uUmA/maxresdefault.jpg" alt="Video Club EVA" style="width: 100%; display: block; opacity: 0.8; transition: opacity 0.3s;" onerror="this.src='https://redcontraelabusosexual.org/wp-content/uploads/2026/02/fondo-eva.jpg'">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_play_button_icon_%282013%E2%80%932017%29.svg" alt="Play" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 70px;">
                        </a>
                    </div>
                </div>
                <div class="hero-text" style="flex: 1; text-align: left; padding-left: 20px;">
                    <h1 style="color: #6353b3; font-size: 3.5rem; margin-bottom: 25px; font-weight: 800; position: relative; display: inline-block;">
                        Club EVA
                        <svg class="sparkle-star" viewBox="0 0 100 100" style="position: absolute; top: -15px; right: -40px; width: 45px; height: 45px; fill: #8972c8; opacity: 0.9; z-index: 0;">
                            <path d="M 50 0 Q 50 50 100 50 Q 50 50 50 100 Q 50 50 0 50 Q 50 50 50 0 Z"></path>
                        </svg>
                    </h1>
                    <p style="margin-bottom: 30px; font-size: 1.05rem; line-height: 1.8; color: #444;">
                        El Club EVA es un proyecto desarrollado por la Fundación Red Contra el Abuso Sexual Infantil, dirigido a mujeres entre los 12 y 17 años. Su objetivo principal es brindar los conocimientos, para el desarrollo de habilidades y capacidades para prevenir, detectar, actuar y denunciar la violencia sexual.
                    </p>
                    
                    <div class="hero-action" style="text-align: center; position: relative; z-index: 2; margin-top: 50px; padding-bottom: 100px;">
                        <a href="https://redcontraelabusosexual.org/formulario-inscripcion-y-consentimiento-2026/" target="_blank" class="btn btn-purple" style="background-color: #8972c8; color: white; padding: 14px 45px; border-radius: 30px; font-weight: bold; text-decoration: none; font-size: 1.15rem; box-shadow: 0 4px 15px rgba(137, 114, 200, 0.4); display: inline-block; position: relative; z-index: 2; letter-spacing: 2px;">INSCRÍBETE</a>
                        
                        <!-- Decorations Container -->
                        <div style="position: absolute; top: 0; left: 50%; width: 600px; height: 200px; transform: translateX(-50%); pointer-events: none; z-index: 1;">
                            <!-- Small sparkle right of button -->
                            <svg viewBox="0 0 100 100" style="position: absolute; top: 15px; left: 420px; width: 24px; height: 24px; fill: #8972c8; opacity: 0.8;">
                                <path d="M 50 0 Q 50 50 100 50 Q 50 50 50 100 Q 50 50 0 50 Q 50 50 50 0 Z"></path>
                            </svg>
                            
                            <!-- Left star + swoosh -->
                            <svg viewBox="0 0 200 100" style="position: absolute; top: 70px; left: 50px; width: 220px; height: 100px; fill: none; stroke: #8972c8; stroke-width: 3.5; stroke-linecap: round; opacity: 0.8; overflow: visible;">
                                <!-- Star at 20, 20 (radius 20) -->
                                <path d="M 20 0 Q 20 20 40 20 Q 20 20 20 40 Q 20 20 0 20 Q 20 20 20 0 Z" fill="#8972c8" stroke="none"></path>
                                <!-- Swoosh -->
                                <path d="M 40 20 Q 120 50 180 40"></path>
                            </svg>
                            
                            <!-- Right star + swoosh -->
                            <svg viewBox="0 0 200 100" style="position: absolute; top: 100px; left: 350px; width: 200px; height: 100px; fill: none; stroke: #8972c8; stroke-width: 3.5; stroke-linecap: round; opacity: 0.8; overflow: visible;">
                                <!-- Star at 20, 20 (radius 20) -->
                                <path d="M 20 0 Q 20 20 40 20 Q 20 20 20 40 Q 20 20 0 20 Q 20 20 20 0 Z" fill="#8972c8" stroke="none"></path>
                                <!-- Swoosh -->
                                <path d="M 40 20 Q 110 50 180 -10"></path>
                            </svg>
                            
                            <!-- Mariposa (Butterfly) -->
                            <img src="https://redcontraelabusosexual.org/wp-content/uploads/2026/02/mariposa.png" class="butterfly" style="position: absolute; top: -10px; left: 450px; width: 110px; z-index: 10; transform: rotate(-5deg);" alt="Mariposa">
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `
}

