// ============================================================================
// QuizParadox (Quiz) 2026 - Supabase & Payment Configuration
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Event Metadata & Table
    EVENT_NAME: "QuizParadox (Quiz) 2026",
    EVENT_SLUG: "QuizParadox",
    TABLE_NAME: "registrations_QuizParadox",

    // 2. Supabase Project URL & Anon Key
    SUPABASE_URL: "https://yfolftrnizksbxtufhsf.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_-F5AxZRINvtBsqKyhEXQyg_yH9BgUSR",

    // 3. Storage Bucket Name for payment screenshots
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Team Size & Payment QR / Fee Settings
    TEAM_SIZE_MIN: 2,
    TEAM_SIZE_MAX: 2,
    FEE_PER_PERSON: 50,
    PAYMENT_QR_BY_SIZE: {
        2: "./Qrcode 100.jpeg"
    },
    PAYMENT_QR_IMAGE_URL: "./Qrcode 100.jpeg",
    UPI_ID: "sahilsingh272003-1@oksbi",
    PAYEE_NAME: "Tantra Utsav - QuizParadox",
    REGISTRATION_FEE_TEXT: "Per Team ₹100)",

    // 5. Confirmation Email Settings (EmailJS client-side)
    ORGANIZER_EMAIL: "#tantrautsav26@gmail.com",
    EMAILJS_PUBLIC_KEY: "#1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "#tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "#template_coknkiq"
};
