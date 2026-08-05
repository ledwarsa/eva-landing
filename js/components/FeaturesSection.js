const FeaturesSection = {
    template: `
        <section class="features-section" style="background-color: #f1eef8; padding: 170px 0 120px; margin: 0 0 80px; border-radius: 0 0 50% 50% / 0 0 100px 100px; position: relative; z-index: 1; overflow: hidden;">
            
            <!-- Decorative White Curved Background Lines -->
            <div style="position: absolute; top: -30%; right: -10%; width: 60%; height: 160%; border: 4px solid rgba(255,255,255,0.5); border-radius: 50%; z-index: 0; pointer-events: none;"></div>
            <div style="position: absolute; bottom: -50%; left: -20%; width: 70%; height: 140%; border: 4px solid rgba(255,255,255,0.5); border-radius: 50%; z-index: 0; pointer-events: none;"></div>
            <div style="position: absolute; top: -20%; left: 30%; width: 40%; height: 80%; border: 3px solid rgba(255,255,255,0.3); border-radius: 50%; z-index: 0; pointer-events: none; transform: rotate(30deg);"></div>

            <div class="container" style="max-width: 950px; margin: 0 auto; padding: 0 20px; position: relative; z-index: 1;">
                <h2 style="text-align: center; color: #6353b3; font-size: 2.2rem; font-weight: 800; margin-bottom: 50px;">¿Preparada para unirte al Club?</h2>
                
                <div class="features-list" style="display: flex; flex-direction: column; gap: 30px;">
                    
                    <!-- Item 1 -->
                    <div class="feature-row" style="display: flex; align-items: flex-start; gap: 15px;">
                        <div style="flex-shrink: 0; width: 32px; margin-top: 3px;">
                            <img src="assets/mariposa-emoji.svg" alt="Mariposa" style="width: 100%;">
                        </div>
                        <div style="flex-grow: 1; font-style: italic; color: #222; font-size: 1.05rem; line-height: 1.8;">
                            <span style="background-color: #8972c8; color: white; padding: 4px 16px; border-radius: 8px; font-style: italic; margin-right: 8px; display: inline-block;">Requisitos:</span>
                            Ser mujer adolescente (edad entre 12 y 17 años) e inscribirte con la autorización de tus padres o acudientes, mediante la firma del consentimiento digital por parte de uno de ellos.
                        </div>
                    </div>

                    <!-- Item 2 -->
                    <div class="feature-row" style="display: flex; align-items: flex-start; gap: 15px;">
                        <div style="flex-shrink: 0; width: 32px; margin-top: 3px;">
                            <img src="assets/mariposa-emoji.svg" alt="Mariposa" style="width: 100%;">
                        </div>
                        <div style="flex-grow: 1; font-style: italic; color: #222; font-size: 1.05rem; line-height: 1.8;">
                            <span style="background-color: #8972c8; color: white; padding: 4px 16px; border-radius: 8px; font-style: italic; margin-right: 8px; display: inline-block;">Duración:</span>
                            3 meses del ciclo formativo (pero, una vez te gradúes, lo harás como “miembro oficial” del Club, ¡y vas a tener oportunidad de participar en diferentes talleres, encuentros sociales y tener beneficios exclusivos!).
                        </div>
                    </div>

                    <!-- Item 3 -->
                    <div class="feature-row" style="display: flex; align-items: flex-start; gap: 15px;">
                        <div style="flex-shrink: 0; width: 32px; margin-top: 3px;">
                            <img src="assets/mariposa-emoji.svg" alt="Mariposa" style="width: 100%;">
                        </div>
                        <div style="flex-grow: 1; font-style: italic; color: #222; font-size: 1.05rem; line-height: 1.8;">
                            <span style="background-color: #8972c8; color: white; padding: 4px 16px; border-radius: 8px; font-style: italic; margin-right: 8px; display: inline-block;">Modalidades:</span>
                            Presencial o virtual (en ambos casos necesitarás una computadora o tablet, y acceso a internet para completar actividades en nuestro Campus Virtual EVA).
                        </div>
                    </div>

                    <!-- Item 4 -->
                    <div class="feature-row" style="display: flex; align-items: flex-start; gap: 15px;">
                        <div style="flex-shrink: 0; width: 32px; margin-top: 3px;">
                            <img src="assets/mariposa-emoji.svg" alt="Mariposa" style="width: 100%;">
                        </div>
                        <div style="flex-grow: 1; font-style: italic; color: #222; font-size: 1.05rem; line-height: 1.8;">
                            <span style="background-color: #8972c8; color: white; padding: 4px 16px; border-radius: 8px; font-style: italic; margin-right: 8px; display: inline-block;">Servicio Social:</span>
                            También damos la posibilidad de hacer convenios con colegios de Colombia, en donde se podrá realizar el servicio social, con 80 horas de participación en el Club y con su trabajo final que podrán exponer en su colegio y a su comunidad educativa.
                        </div>
                    </div>

                </div>
            </div>
        </section>
    `
}
