import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

// Paste the foundation's own page address between the quotes.
// An icon stays hidden everywhere until its address is filled in.
const accounts = [
  { name: "Instagram", href: "", Icon: FaInstagram, className: "instagram" },
  { name: "Facebook", href: "", Icon: FaFacebookF, className: "facebook" },
  { name: "YouTube", href: "", Icon: FaYoutube, className: "youtube" },
  { name: "LinkedIn", href: "", Icon: FaLinkedinIn, className: "linkedin" },
];

export const socials = accounts.filter(({ href }) => href);
