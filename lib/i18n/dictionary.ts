// lib/i18n/dictionary.ts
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
  continueWithGoogle: string;
  signedInAs: string;
  myBookings: string;
  signOutLabel: string;
  themeToggle: string;
  myBookingsTitle: string;
  myBookingsSubtitle: string;
  myBookingsEmpty: string;
  myBookingsLoginPrompt: string;
  viewTour: string;
  freeEntry: string;
  entryFeePrefix: string;
  ticketsNotIncludedNote: string;
  whatsappCta: string;
  whatsappFloatingLabel: string;
  whatsappDefaultMessage: string;
  whatsappTourMessagePrefix: string;
  carHeading: string;
  carIntro: string;
  carPhotoSoon: string;
  carFeatureElectric: string;
  carFeatureGuests: string;
  carFeatureRoof: string;
  carFeatureLuggage: string;
  contactHeading: string;
  policiesHeading: string;
  followInstagram: string;
  statusLabels: Record<"NEW" | "CONTACTED" | "CONFIRMED" | "ARCHIVED", string>;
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
    continueWithGoogle: "Preencher com Google",
    signedInAs: "Conectado como",
    myBookings: "Minhas Reservas",
    signOutLabel: "Sair",
    themeToggle: "Alternar tema claro/escuro",
    myBookingsTitle: "Minhas Solicitações & Reservas",
    myBookingsSubtitle: "Acompanhe o estado dos seus pedidos na Linstour.",
    myBookingsEmpty: "Ainda não encontrámos solicitações associadas ao seu e-mail.",
    myBookingsLoginPrompt: "Entre com a sua conta Google para visualizar as suas solicitações de passeio.",
    viewTour: "Ver passeio",
    freeEntry: "Entrada gratuita",
    entryFeePrefix: "Entrada:",
    ticketsNotIncludedNote:
      "* Ingressos de monumentos, museus e vinícolas não estão incluídos no valor do veículo.",
    whatsappCta: "Falar agora no WhatsApp",
    whatsappFloatingLabel: "WhatsApp",
    whatsappDefaultMessage:
      "Olá! Gostaria de saber mais sobre os passeios privativos da LinsTur em Portugal.",
    whatsappTourMessagePrefix:
      "Olá! Gostaria de informações sobre o passeio:",
    carHeading: "Seu carro nos passeios",
    carIntro:
      "Você viaja em um SUV 100% elétrico, silencioso e com teto panorâmico, com espaço de verdade para a família e para as malas. O mesmo carro, o mesmo anfitrião, do embarque ao retorno.",
    carPhotoSoon: "Foto em breve",
    carFeatureElectric: "100% elétrico e silencioso",
    carFeatureGuests: "Até 4 passageiros",
    carFeatureRoof: "Teto panorâmico",
    carFeatureLuggage: "Espaço para as malas",
    contactHeading: "Contato Direto",
    policiesHeading: "Garantias & Pagamento",
    followInstagram: "Siga no Instagram",
    statusLabels: {
      NEW: "Recebido",
      CONTACTED: "Em contacto",
      CONFIRMED: "Confirmado",
      ARCHIVED: "Arquivado",
    },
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
    continueWithGoogle: "Autofill with Google",
    signedInAs: "Signed in as",
    myBookings: "My Bookings",
    signOutLabel: "Sign out",
    themeToggle: "Toggle light/dark theme",
    myBookingsTitle: "My Requests & Bookings",
    myBookingsSubtitle: "Track the status of your Linstour tour requests.",
    myBookingsEmpty: "No tour requests found for your email yet.",
    myBookingsLoginPrompt: "Sign in with your Google account to view your tour requests.",
    viewTour: "View tour",
    freeEntry: "Free entry",
    entryFeePrefix: "Ticket:",
    ticketsNotIncludedNote:
      "* Entrance tickets for monuments, museums and wineries are not included in the vehicle rate.",
    whatsappCta: "Chat on WhatsApp",
    whatsappFloatingLabel: "WhatsApp",
    whatsappDefaultMessage:
      "Hello! I would like to know more about LinsTur private tours in Portugal.",
    whatsappTourMessagePrefix:
      "Hello! I would like more information about the tour:",
    carHeading: "Your car on tour",
    carIntro:
      "You travel in a fully electric, quiet SUV with a panoramic roof and real room for the family and the luggage. Same car, same host, from pickup to drop-off.",
    carPhotoSoon: "Photo coming soon",
    carFeatureElectric: "Fully electric and quiet",
    carFeatureGuests: "Up to 4 guests",
    carFeatureRoof: "Panoramic roof",
    carFeatureLuggage: "Room for your luggage",
    contactHeading: "Direct Contact",
    policiesHeading: "Guarantees & Payment",
    followInstagram: "Follow on Instagram",
    statusLabels: {
      NEW: "Received",
      CONTACTED: "In contact",
      CONFIRMED: "Confirmed",
      ARCHIVED: "Archived",
    },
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
    continueWithGoogle: "Rellenar con Google",
    signedInAs: "Conectado como",
    myBookings: "Mis Reservas",
    signOutLabel: "Salir",
    themeToggle: "Cambiar tema claro/oscuro",
    myBookingsTitle: "Mis Solicitudes y Reservas",
    myBookingsSubtitle: "Siga el estado de sus solicitudes en Linstour.",
    myBookingsEmpty: "Aún no encontramos solicitudes asociadas a su correo.",
    myBookingsLoginPrompt: "Inicie sesión con Google para ver sus solicitudes de tour.",
    viewTour: "Ver tour",
    freeEntry: "Entrada gratuita",
    entryFeePrefix: "Entrada:",
    ticketsNotIncludedNote:
      "* Las entradas a monumentos, museos y bodegas no están incluidas en la tarifa del vehículo.",
    whatsappCta: "Hablar por WhatsApp",
    whatsappFloatingLabel: "WhatsApp",
    whatsappDefaultMessage:
      "¡Hola! Me gustaría saber más sobre los tours privados de LinsTur en Portugal.",
    whatsappTourMessagePrefix:
      "¡Hola! Me gustaría información sobre el tour:",
    carHeading: "Su coche en los tours",
    carIntro:
      "Viaja en un SUV 100% eléctrico, silencioso y con techo panorámico, con espacio de verdad para la familia y las maletas. El mismo coche, el mismo anfitrión, de la recogida al regreso.",
    carPhotoSoon: "Foto próximamente",
    carFeatureElectric: "100% eléctrico y silencioso",
    carFeatureGuests: "Hasta 4 pasajeros",
    carFeatureRoof: "Techo panorámico",
    carFeatureLuggage: "Espacio para las maletas",
    contactHeading: "Contacto Directo",
    policiesHeading: "Garantías y Pago",
    followInstagram: "Seguir en Instagram",
    statusLabels: {
      NEW: "Recibido",
      CONTACTED: "En contacto",
      CONFIRMED: "Confirmado",
      ARCHIVED: "Archivado",
    },
  },
};

export function getDictionary(locale: SupportedLocale): UiDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.pt;
}
