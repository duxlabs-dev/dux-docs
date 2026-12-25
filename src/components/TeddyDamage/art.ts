import {bbossGlasses} from './bboss';
import {cigarArtwork} from './cigar';
import {notoTeddy} from './noto';

export function teddyDamageSvg(dark = true, animated = false) {
  const smokeColor = dark ? '#e8d9ee' : '#6b596e';
  const smoke = `<g transform="translate(-24 -17)" fill="none" stroke="${smokeColor}" stroke-width="4" stroke-linecap="round"><path class="smoke smokeA" d="M315 192c-9-12 21-16 12-31s-10-19 2-30"/><path class="smoke smokeB" d="M323 174c21-14 4-23 13-36s20-24 8-38"/></g>`;
  const motion = animated ? `<style>
    .smoke{animation:rise 9s linear infinite}
    .smokeB{animation-name:curl}
    @keyframes rise{0%,3%,42%,100%{opacity:0;transform:translate(0,0)}7%{opacity:.65;transform:translate(0,0)}40%{opacity:0;transform:translate(14px,-35px)}}
    @keyframes curl{0%,8%,42%,100%{opacity:0;transform:translate(0,0)}12%{opacity:.45;transform:translate(0,0)}40%{opacity:0;transform:translate(10px,-12px)}}
    @media(prefers-reduced-motion:reduce){.smoke{animation:none;opacity:.5}}
  </style>` : '<style>.smoke{opacity:.5}</style>';
  const cigar = `<g clip-path="url(#mouthOpening)"><g transform="translate(203 190) rotate(-5)"><g clip-path="url(#cigarTip)"><g transform="scale(-.22 .40) translate(-328 -307) rotate(22.3)">${cigarArtwork}</g></g></g></g>`;
  const mouth = '<path d="M179 177C182 186 190 191 201 190" fill="none" stroke="#633c24" stroke-width="7" stroke-linecap="round"/><path d="M196 190C203 184 212 183 219 185L219 192C211 197 201 197 196 190Z" fill="#58331f"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="460" viewBox="0 0 400 460">${motion}
    <defs><clipPath id="cigarTip"><path d="M-8-3H0C8-3 10-9 18-9H100V10H18C10 10 8 3 0 3H-8Z"/></clipPath><clipPath id="mouthOpening"><path d="M209 180Q201 190 209 199L400 250V100Z"/></clipPath></defs>
    <g transform="translate(-8 24) scale(3.25)">${notoTeddy}</g>
    <g fill="none" transform="rotate(7 210 130) translate(-12 -70) scale(.11)">${bbossGlasses}</g>
    ${mouth}${cigar}${smoke}
  </svg>`;
}

export const teddyDamageUrl = (dark = true, animated = false) =>
  `data:image/svg+xml,${encodeURIComponent(teddyDamageSvg(dark, animated))}`;
