export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "email";
  label: string;
  handle: string;
  url: string;
}

export const CONTACT_EMAIL = "nagata.2140@gmail.com";

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@username",
    url: "https://github.com/NagataDarmawan",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Nagata Darmawan",
    url: "https://www.linkedin.com/in/nagata-darmawan?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@username",
    url: "https://www.instagram.com/nagatadrmwnn_?mdxt=ZjIwbGw2aDJmNmQ3",
  },
  {
    id: "email",
    label: "Email",
    handle: CONTACT_EMAIL,
    url: `mailto:${CONTACT_EMAIL}`,
  },
];