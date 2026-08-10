const EnrollmentSection = {
    template: `
        <section class="enrollment-section">
            
            <!-- Top Part: Light Purple Background -->
            <div style="padding: 220px 0 100px; border-radius: 0 0 50% 50% / 0 0 100px 100px; position: relative; overflow: hidden; display: flex; justify-content: center; align-items: center;">
                <!-- Curved light-purple background, matching the mockup -->
                <div aria-hidden="true" style="position: absolute; top: 0; left: 0; width: 100%; height: 120px; background-color: #f1eef8; clip-path: polygon(0 0, 5% 19%, 10% 36%, 15% 51%, 20% 64%, 25% 75%, 30% 84%, 35% 91%, 40% 96%, 45% 99%, 50% 100%, 55% 99%, 60% 96%, 65% 91%, 70% 84%, 75% 75%, 80% 64%, 85% 51%, 90% 36%, 95% 19%, 100% 0, 100% 100%, 0 100%); z-index: 0; pointer-events: none;"></div>
                <div aria-hidden="true" style="position: absolute; top: 119px; right: 0; bottom: 0; left: 0; background-color: #f1eef8; z-index: 0; pointer-events: none;"></div>

                <div class="container" style="width: 100%; max-width: 900px; margin: 0 auto; padding: 0 20px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 40px; flex-wrap: wrap; position: relative; z-index: 1;">
                    
                    <!-- Left: Butterfly -->
                    <div style="flex: 0 1 400px; min-width: 280px; text-align: center; display: flex; justify-content: center; align-items: center;">
                        <img src="https://redcontraelabusosexual.org/wp-content/uploads/2026/02/mariposa.png" alt="Mariposa" style="width: 180px; filter: drop-shadow(0 20px 30px rgba(0,0,0,0.2)); transform: rotate(-5deg);">
                    </div>
                    
                    <!-- Right: Enrollment Details & Button -->
                    <div style="flex: 0 1 400px; min-width: 300px; text-align: left;">
                        <h2 style="color: #s; font-size: 1.8rem; font-weight: 800; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;">INSCRIPCIONES ABIERTAS</h2>
                        <p style="color: #444; font-size: 1.05rem; margin-bottom: 15px;">
                            <strong>FECHA DE CIERRE CONVOCATORIA:</strong> 10 de julio del 2026
                        </p>
                        
                        <p style="color: #222; font-size: 1.05rem; margin-bottom: 8px;">
                            <strong>INICIO E INDUCCIÓN:</strong> 24 de julio del 2026
                        </p>
                        <p style="color: #222; font-size: 1.05rem; margin-bottom: 30px;">
                            <strong>DURACIÓN DE LA ETAPA FORMATIVA:</strong> 3 meses.
                        </p>
                        
                        <!-- Button -->
                        <a href="https://redcontraelabusosexual.org/formulario-inscripcion-y-consentimiento-2026/" target="_blank" class="btn btn-purple" style="background-color: #8972c8; color: white; padding: 12px 35px; border-radius: 50px; font-weight: bold; text-decoration: none; font-size: 1.1rem; display: inline-block; letter-spacing: 2px; box-shadow: 0 4px 15px rgba(137, 114, 200, 0.4); border: none; text-transform: uppercase; transition: transform 0.3s, background-color 0.3s;" onmouseover="this.style.backgroundColor='#6a4eb0'; this.style.transform='translateY(-2px)';" onmouseout="this.style.backgroundColor='#8972c8'; this.style.transform='translateY(0)';">INSCRÍBETE</a>
                    </div>

                </div>
                
            
            </div>

             <!-- Embedded Grades Carousel -->
                <div style="margin-top: 120px; position: relative; z-index: 1; ">
                    <grades-section></grades-section>
                </div>

            <!-- Bottom Part: White Background -->
            <div style="background-color: #fff; padding: 80px 0 60px;">
                <div class="container" style="max-width: 900px; margin: 0 auto; padding: 0 20px; display: flex; align-items: flex-start; justify-content: space-between; gap: 50px; flex-wrap: wrap;">
                    
                    <!-- Left: Info Text -->
                    <div style="flex: 1; min-width: 300px; text-align: left;">
                        <p style="color: #444; font-size: 1.05rem; line-height: 1.7; margin-bottom: 30px;">
                            Y recuerda, una vez te gradúes, ¡serás oficialmente miembro del Club EVA! Todas las miembros tienen beneficios exclusivos. A continuación, da clic y mira el video del último evento que tuvimos en noviembre del 2025
                        </p>
                        
                        <div style="width: 150px; height: 1.5px; background-color: #8972c8; margin-bottom: 25px;"></div>
                        
                        <h3 style="color: #6353b3; font-size: 1.5rem; font-weight: 700; margin-bottom: 20px;">Más información</h3>
                        
                        <p style="color: #222; font-size: 1.05rem; margin-bottom: 10px;">
                            <strong>Teléfono:</strong> +57 318 6266792
                        </p>
                        <p style="color: #222; font-size: 1.05rem; margin-bottom: 0;">
                            <strong>Correo:</strong> social@redcontraelabusosexual.org
                        </p>
                    </div>
                    
                    <!-- Right: Video/Image Thumbnail -->
                    <div style="flex: 1; min-width: 300px; text-align: center; display: flex; justify-content: flex-end; align items: center;">
                        <div style="position: relative; display: inline-block; box-shadow: 0 10px 25px rgba(0,0,0,0.15); border-radius: 8px; overflow: hidden; max-width: 350px;">
                            <img src="https://redcontraelabusosexual.org/wp-content/uploads/2026/02/clausura-eva-25.png" alt="Graduación EVAs" style="width: 100%; display: block; border-radius: 8px;">
                            <!-- Fake Play Overlay (Optional, if it's supposed to be a clickable video) -->
                            <a href="#" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.1); text-decoration: none;">
                            </a>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    `
}
