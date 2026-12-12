import type { SupportedLocale } from "@/lib/translations";

export interface UiDictionary {
  brandTagline: string;
  heroTitle: string;
  heroSubtitle: string;
  toursHeading: string;
  fromPrice: string;
  hoursLabel: string;
  exploreTour: string;
  featuredTestimonials: string;
  backToHome: string;
  highlightsTitle: string;
  itineraryTitle: string;
  pricingTitle: string;
  upToGuests: string;
  weatherTitle: string;
  bookingTitle: string;
  bookingName: string;
  bookingEmail: string;
  bookingPhone: string;
  bookingDate: string;
  bookingGuests: string;
  bookingTier: string;
  bookingNotes: string;
  bookingSubmit: string;
  bookingSending: string;
  bookingSuccess: string;
  bookingError: string;
  testimonialsTitle: string;
  noTestimonialsYet: string;
  leaveReviewTitle: string;
  reviewName: string;
  reviewCity: string;
  reviewRating: string;
  reviewComment: string;
  reviewSubmit: string;
  reviewSuccess: string;
  reviewError: string;
  mapStopPrefix: string;
}

const DICTIONARIES: Record<SupportedLocale, UiDictionary> = {
  pt: {
    brandTagline: "Passeios Privativos em Portugal",
    heroTitle: "Descubra Portugal ao seu ritmo",
    heroSubtitle: "Roteiros privativos desenhados com conforto, história e autenticidade.",
    toursHeading: "Nossos Passeios",
    fromPrice: "A partir de",
    hoursLabel: "h",
    exploreTour: "Ver mapa e itinerário",
    featuredTestimonials: "O que dizem os nossos viajantes",
    backToHome: "Voltar aos passeios",
    highlightsTitle: "Destaques do passeio",
    itineraryTitle: "Itinerário & Paragens",
    pricingTitle: "Valores por veículo",
    upToGuests: "até",
    weatherTitle: "Clima local",
    bookingTitle: "Solicitar Reserva / Orçamento",
    bookingName: "Nome completo",
    bookingEmail: "E-mail",
    bookingPhone: "WhatsApp / Telefone",
    bookingDate: "Data pretendida",
    bookingGuests: "Passageiros",
    bookingTier: "Veículo / Faixa",
    bookingNotes: "Observações (hotel, preferências...)",
    bookingSubmit: "Enviar solicitação",
    bookingSending: "A enviar...",
    bookingSuccess: "Solicitação recebida! Enviámos uma confirmação para o seu e-mail.",
    bookingError: "Não foi possível enviar. Verifique os dados e tente novamente.",
    testimonialsTitle: "Depoimentos de Clientes",
    noTestimonialsYet: "Seja o primeiro a partilhar a sua experiência neste passeio.",
    leaveReviewTitle: "Deixar um depoimento",
    reviewName: "O seu nome",
    reviewCity: "Cidade / País (opcional)",
    reviewRating: "Avaliação",
    reviewComment: "Conte como foi o passeio",
    reviewSubmit: "Enviar depoimento",
    reviewSuccess: "Obrigado! O seu depoimento foi enviado para moderação.",
    reviewError: "Não foi possível enviar o depoimento. Tente novamente.",
    mapStopPrefix: "Paragem",
  },
  en: {
    brandTagline: "Private Tours in Portugal",
    heroTitle: "Discover Portugal at your own pace",
    heroSubtitle: "Tailor-made private journeys crafted with comfort, history and authenticity.",
    toursHeading: "Our Private Tours",
    fromPrice: "From",
    hoursLabel: "h",
    exploreTour: "View map & itinerary",
    featuredTestimonials: "What our travelers say",
    backToHome: "Back to tours",
    highlightsTitle: "Tour highlights",
    itineraryTitle: "Itinerary & Stops",
    pricingTitle: "Private vehicle rates",
    upToGuests: "up to",
    weatherTitle: "Local weather",
    bookingTitle: "Request Booking / Quote",
    bookingName: "Full name",
    bookingEmail: "Email address",
    bookingPhone: "WhatsApp / Phone",
    bookingDate: "Preferred date",
    bookingGuests: "Guests",
    bookingTier: "Vehicle / Option",
    bookingNotes: "Notes (hotel, preferences...)",
    bookingSubmit: "Send request",
    bookingSending: "Sending...",
    bookingSuccess: "Request received! We sent a confirmation to your email.",
    bookingError: "Unable to submit. Please check your details and try again.",
    testimonialsTitle: "Guest Testimonials",
    noTestimonialsYet: "Be the first to share your experience on this tour.",
    leaveReviewTitle: "Leave a testimonial",
    reviewName: "Your name",
    reviewCity: "City / Country (optional)",
    reviewRating: "Rating",
    reviewComment: "Tell us about your experience",
    reviewSubmit: "Submit testimonial",
    reviewSuccess: "Thank you! Your testimonial was submitted for moderation.",
    reviewError: "Could not submit testimonial. Please try again.",
    mapStopPrefix: "Stop",
  },
  es: {
    brandTagline: "Tours Privados en Portugal",
    heroTitle: "Descubra Portugal a su propio ritmo",
    heroSubtitle: "Rutas privadas diseñadas con confort, historia y autenticidad.",
    toursHeading: "Nuestros Tours",
    fromPrice: "Desde",
    hoursLabel: "h",
    exploreTour: "Ver mapa e itinerario",
    featuredTestimonials: "Lo que dicen nuestros viajeros",
    backToHome: "Volver a los tours",
    highlightsTitle: "Lo más destacado",
    itineraryTitle: "Itinerario y Paradas",
    pricingTitle: "Tarifas por vehículo",
    upToGuests: "hasta",
    weatherTitle: "Clima local",
    bookingTitle: "Solicitar Reserva / Presupuesto",
    bookingName: "Nombre completo",
    bookingEmail: "Correo electrónico",
    bookingPhone: "WhatsApp / Teléfono",
    bookingDate: "Fecha deseada",
    bookingGuests: "Pasajeros",
    bookingTier: "Vehículo / Opción",
    bookingNotes: "Notas (hotel, preferencias...)",
    bookingSubmit: "Enviar solicitud",
    bookingSending: "Enviando...",
    bookingSuccess: "¡Solicitud recibida! Hemos enviado una confirmación a su correo.",
    bookingError: "No se pudo enviar. Revise los datos e inténtelo de nuevo.",
    testimonialsTitle: "Testimonios de Clientes",
    noTestimonialsYet: "Sea el primero en compartir su experiencia en este tour.",
    leaveReviewTitle: "Dejar un testimonio",
    reviewName: "Su nombre",
    reviewCity: "Ciudad / País (opcional)",
    reviewRating: "Valoración",
    reviewComment: "Cuéntenos su experiencia",
    reviewSubmit: "Enviar testimonio",
    reviewSuccess: "¡Gracias! Su testimonio fue enviado para moderación.",
    reviewError: "No se pudo enviar el testimonio. Inténtelo de nuevo.",
    mapStopPrefix: "Parada",
  },
};

export function getDictionary(locale: SupportedLocale): UiDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.pt;
}
