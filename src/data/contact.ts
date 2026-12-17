import type { ContactInfo } from "../types";

export const MAPS_URL = "https://maps.app.goo.gl/ocqx9FiEUTUjNxqE8";

export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1200!2d13.8510122!3d44.8898582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477cd395c7530f67%3A0xf3d9302850fa0081!2sNK%20Veli%20Vrh!5e0!3m2!1shr!2shr!4v1700000000000";

export const contactInfo: ContactInfo = {
  clubName: "NK Veli Vrh",
  address: {
    street: "Veli Vrh 1",
    city: "Pula",
    postalCode: "52100",
    country: "Hrvatska",
  },
  email: "nkvelivrh@gmail.com",
  socialLinks: [
    {
      platform: "facebook",
      url: "https://www.facebook.com/velivrhpula",
      label: "Facebook",
    },
    {
      platform: "instagram",
      url: "https://www.instagram.com/nkvelivrh1975/",
      label: "Instagram",
    },
  ],
};
