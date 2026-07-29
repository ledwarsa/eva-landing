
const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            // State data if needed
        }
    }
});

// Register components
app.component('header-nav', Nav);
app.component('hero-banner', HeroBanner);
app.component('hero-section', HeroSection);
app.component('welcome-section', WelcomeSection);
app.component('features-section', FeaturesSection);
app.component('stages-section', StagesSection);
app.component('grades-section', GradesSection);
app.component('enrollment-section', EnrollmentSection);
app.component('footer-section', FooterSection);

// Mount the app
app.mount('#app');
