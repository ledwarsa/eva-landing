const Nav = {
    data() {
        return {
            isMobileMenuOpen: false
        }
    },
    methods: {
        toggleMobileMenu() {
            this.isMobileMenuOpen = !this.isMobileMenuOpen;
        }
    },
    template: `
        <header class="site-header">
            <!-- Top Bar -->
            <div class="top-bar">
                <div class="container top-bar-container">
                    <div class="top-bar-left">
                        <a href="https://api.whatsapp.com/send?phone=573186266792" target="_blank" rel="noopener noreferrer" class="contact-btn">
                            <i class="fa-brands fa-whatsapp"></i> Contáctenos +57 318 626 6792
                        </a>
                    </div>
                    
                    <div class="top-bar-center">
                        <a href="https://redcontraelabusosexual.org/donaciones/" target="_blank" rel="noopener noreferrer" class="donate-btn-outline">
                            <i class="fa-solid fa-hand-holding-dollar"></i> DONAR AHORA
                        </a>
                    </div>
                    
                    <div class="top-bar-right social-icons">
                        <a href="https://www.tiktok.com/@fundacionred" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-tiktok"></i></a>
                        <a href="https://www.facebook.com/RedFundacion/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="https://twitter.com/FundacionRed" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-x-twitter"></i></a>
                        <a href="https://www.youtube.com/user/redcontraabusosexual" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube"></i></a>
                        <a href="https://instagram.com/redfundacion" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://open.spotify.com/show/3h2JEpRWbiL3jvwb6gptLe" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-spotify"></i></a>
                    </div>
                </div>
            </div>

            <!-- Main Navigation -->
            <div class="main-nav">
                <div class="container main-nav-container">
                    <div class="logo">
                        <a href="https://redcontraelabusosexual.org/">
                            <img src="https://redcontraelabusosexual.org/wp-content/uploads/2025/10/logo-site.png" alt="Fundación Red Logo">
                        </a>
                    </div>
                    
                    <!-- Hamburger Menu Button -->
                    <button class="mobile-menu-btn" @click="toggleMobileMenu" style="display: none; background: transparent; border: none; font-size: 1.8rem; cursor: pointer; color: var(--primary);">
                        <i :class="isMobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
                    </button>
                    
                    <nav class="nav-links" :class="{ 'mobile-open': isMobileMenuOpen }">
                        <a href="https://redcontraelabusosexual.org/" class="nav-item">INICIO</a>
                        
                        <div class="nav-item has-dropdown">
                            <a href="https://redcontraelabusosexual.org/nosotros/">NOSOTROS <i class="fa-solid fa-caret-down" style="font-size:0.7em;"></i></a>
                            <div class="dropdown-content">
                                <a href="https://redcontraelabusosexual.org/nosotros/alexandra-moreno-piraquive/">Alexandra Moreno Piraquive</a>
                                <a href="https://redcontraelabusosexual.org/nosotros/lisa-marie-wills-moreno/">Lisa Marie Wills Moreno</a>
                            </div>
                        </div>
                        
                        <div class="nav-item has-dropdown">
                            <a href="https://redcontraelabusosexual.org/lineas-de-accion/">LÍNEAS DE ACCIÓN <i class="fa-solid fa-caret-down" style="font-size:0.7em;"></i></a>
                            <div class="dropdown-content">
                                <div class="nested-dropdown">
                                    <a href="https://redcontraelabusosexual.org/servicio-de-orientacion-y-enrutamiento-en-caso-de-asi/">Tu Defensa es Tu Voz <i class="fa-solid fa-chevron-right nested-indicator"></i></a>
                                    <div class="nested-dropdown-content">
                                        <a href="https://redcontraelabusosexual.org/definiciones/">Definiciones</a>
                                        <a href="https://redcontraelabusosexual.org/normatividad/">Normatividad</a>
                                    </div>
                                </div>
                                <div class="nested-dropdown">
                                    <a href="https://redcontraelabusosexual.org/formacion-y-accion/">Formación y Acción <i class="fa-solid fa-chevron-right nested-indicator"></i></a>
                                    <div class="nested-dropdown-content">
                                        <a href="https://redcontraelabusosexual.org/blog/">Blog</a>
                                        <a href="https://redcontraelabusosexual.org/gestion-social/">Gestión Social</a>
                                        <a href="https://redcontraelabusosexual.org/talleres/">Solicitar un taller</a>
                                    </div>
                                </div>
                                <div class="nested-dropdown">
                                    <a href="https://redcontraelabusosexual.org/ludica-y-confianza/">Lúdica y Confianza <i class="fa-solid fa-chevron-right nested-indicator"></i></a>
                                    <div class="nested-dropdown-content">
                                        <a href="https://redcontraelabusosexual.org/taller-de-yako-y-lila/">Taller de Yako y Lila</a>
                                        <a href="https://redcontraelabusosexual.org/shows/">Shows</a>
                                    </div>
                                </div>
                                <a href="https://redcontraelabusosexual.org/los-pequenos-valientes/">Los Pequeños Valientes</a>
                                <div class="nested-dropdown">
                                    <a href="https://redcontraelabusosexual.org/mi-pijama-mi-escudo/">Mi Pijama Mi Escudo <i class="fa-solid fa-chevron-right nested-indicator"></i></a>
                                    <div class="nested-dropdown-content">
                                        <a href="https://redcontraelabusosexual.org/mi-pijama-mi-escudo/">Proyecto</a>
                                    </div>
                                </div>
                                <div class="nested-dropdown">
                                    <a href="https://redcontraelabusosexual.org/donaciones/">Gestión en red <i class="fa-solid fa-chevron-right nested-indicator"></i></a>
                                    <div class="nested-dropdown-content">
                                        <a href="https://redcontraelabusosexual.org/donaciones/">Donaciones</a>
                                        <a href="https://redcontraelabusosexual.org/entrega-de-gafas/">Campaña Cuidamos tu mirada</a>
                                        <a href="https://redcontraelabusosexual.org/solidaridad-ante-el-covid-19/">Solidaridad ante el Covid-19</a>
                                        <a href="https://redcontraelabusosexual.org/voluntariado/">Voluntariado</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="nav-item has-dropdown active">
                            <a href="https://redcontraelabusosexual.org/club-eva/">CLUB EVA <i class="fa-solid fa-caret-down" style="font-size:0.7em;"></i></a>
                            <div class="dropdown-content">
                                <a href="http://campus.fundacionred.org/my/courses.php">Campus EVA</a>
                                <a href="https://evaemprendedora.fundacionred.org/">EVA Emprendedora</a>
                            </div>
                        </div>
                        
                        <a href="https://redcontraelabusosexual.org/taller-de-yako-y-lila/" class="nav-item">TALLER DE YAKO Y LILA</a>
                        <a href="https://redcontraelabusosexual.org/contacto/" class="nav-item">CONTÁCTENOS</a>
                    </nav>
                </div>
            </div>
        </header>
    `
}
