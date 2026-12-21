import { attributedAppLink } from "./landing.js";

window.location.replace(attributedAppLink(document.querySelector("a[href]").href));
