import Link from 'next/link'
import { projects }     from '@/content/projects'
import { testimonials } from '@/content/testimonials'
import { Corner, BoxCorners, DividerWithCorners } from '@/components/ui/Corners'


/* ── Corner SVGs ─────────────────────────────────── */

const friesNormal = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 32 32"><path fill="#CA0B4A" d="M28.87 12.33C28.87 6.62 24.25 2 18.54 2H13.33C7.63 2 3 6.62 3 12.33L7.7 21.03H24.17L28.87 12.33Z"/><path fill="#FCD53F" d="M16.5301 3.60999H14.3101L13.6875 4.65625L13.7736 7.10132L11.76 7.31999L11.1875 8.375L11.7997 13.8456L10.63 6.83999C10.55 6.38999 10.12 6.07999 9.66998 6.15999L7.47998 6.52999L6.96875 7.5L10.56 25L12.75 24.63C12.8383 24.6143 12.9212 24.5851 12.9969 24.5449L13.1562 25.9688L16.01 25.7C16.47 25.65 16.8 25.24 16.75 24.78L16.6912 24.2442L18.95 24.56C19.41 24.62 19.83 24.3 19.89 23.84L20.9133 16.0058L20.53 25.66L22.73 25.95C23.19 26.01 23.61 25.69 23.67 25.23L25.88 8.30999C25.94 7.84999 25.62 7.42999 25.16 7.36999L22.96 7.07999L21.9896 7.76551L22.1 6.92C22.16 6.46 21.83 6.04 21.38 5.98L19.18 5.69L18.3438 6.40625L17.3601 14.0602V4.43999C17.3701 3.97999 16.9901 3.60999 16.5301 3.60999Z"/><path fill="#F8312F" d="M24.35 12.33C23.65 12.33 23.07 12.84 22.95 13.53C22.36 16.87 19.45 19.41 15.94 19.41C12.43 19.41 9.52001 16.87 8.93001 13.53C8.81001 12.84 8.23001 12.33 7.53001 12.33H3.01001L6.64001 28.29C6.88001 29.35 7.82001 30.1 8.91001 30.1H22.97C24.06 30.1 25 29.35 25.24 28.29L28.87 12.33H24.35Z"/></svg>`

const friesHovered = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 32 32">
  <g transform="translate(13,19) rotate(110) translate(-10,-9)">
    <path fill="#CA0B4A" d="M0 3 L20 3 L17 18 L3 18 Z"/>
    <ellipse cx="10" cy="3" rx="10" ry="3.5" fill="#F8312F"/>
    <rect x="1" y="3" width="4" height="11" fill="#b91c1c"/>
    <rect x="8" y="3" width="4" height="11" fill="#b91c1c"/>
    <rect x="15" y="3" width="4" height="11" fill="#b91c1c"/>
  </g>
  <rect width="2.5" height="10" rx="1.25" fill="#FCD53F" transform="translate(2,10) rotate(-35)"/>
  <rect width="2.5" height="9"  rx="1.25" fill="#FCD53F" transform="translate(25,4)  rotate(28)"/>
  <rect width="2.5" height="8"  rx="1.25" fill="#FCD53F" transform="translate(4,23)  rotate(55)"/>
  <rect width="2"   height="11" rx="1"    fill="#FCD53F" transform="translate(27,17) rotate(-58)"/>
  <rect width="2"   height="7"  rx="1"    fill="#FCD53F" transform="translate(14,2)  rotate(-12)"/>
</svg>`

const notebookNormal = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 32 32"><rect width="20" height="26" x="2" y="4" fill="#ecf7fd" rx="3" ry="3"/><path fill="#c2def2" d="M6,12c0-.552,.448-1,1-1h10c.552,0,1,.448,1,1s-.448,1-1,1H7c-.552,0-1-.448-1-1Zm11,3H7c-.552,0-1,.448-1,1s.448,1,1,1h10c.552,0,1-.448,1-1s-.448-1-1-1Zm0,4H7c-.552,0-1,.448-1,1s.448,1,1,1h10c.552,0,1-.448,1-1s-.448-1-1-1Zm-4,4H7c-.552,0-1,.448-1,1s.448,1,1,1h6c.552,0,1-.448,1-1s-.448-1-1-1Z"/><path fill="#494c54" d="M7,3V7c0,.552-.448,1-1,1s-1-.448-1-1V3c0-.552,.448-1,1-1s1,.448,1,1Zm3-1c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Zm8,0c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Zm-4,0c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Z"/><path fill="#ffd15c" d="M30.06,23.65v.99c0,.1-.01,.19-.03,.28l-1.04,3.64c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-1.04-3.64c-.02-.09-.04-.18-.04-.27v-1l-.05-17.65-.01-2c0-1.1,.9-2,2-2h2c1.1,0,2,.9,2,2l.01,2,.05,17.65Z"/><path fill="#ef466b" d="M30.01,6h-6l-.01-2c0-1.1,.9-2,2-2h2c1.1,0,2,.9,2,2l.01,2Z"/><path fill="#edcdc8" d="M30.06,23.65v.99c0,.1-.01,.19-.03,.28l-.95,3.33-.09,.31c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-.09-.31-.95-3.33c-.02-.09-.04-.18-.04-.27v-1h6Z"/><path fill="#494c54" d="M29.08,28.25l-.09,.31c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-.09-.31h4.03Z"/></svg>`

const notebookHovered = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 32 32">
  <rect width="20" height="26" x="2" y="4" fill="#ecf7fd" rx="3" ry="3"/>
  <text x="4" y="14" font-family="Georgia,serif" font-size="5" fill="#3b82f6" font-style="italic" font-weight="bold">Hello!</text>
  <path fill="#c2def2" d="M6,20c0-.552,.448-1,1-1h8c.552,0,1,.448,1,1s-.448,1-1,1H7c-.552,0-1-.448-1-1Z"/>
  <path fill="#c2def2" d="M6,24c0-.552,.448-1,1-1h5c.552,0,1,.448,1,1s-.448,1-1,1H7c-.552,0-1-.448-1-1Z"/>
  <path fill="#494c54" d="M7,3V7c0,.552-.448,1-1,1s-1-.448-1-1V3c0-.552,.448-1,1-1s1,.448,1,1Zm3-1c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Zm8,0c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Zm-4,0c-.552,0-1,.448-1,1V7c0,.552,.448,1,1,1s1-.448,1-1V3c0-.552-.448-1-1-1Z"/>
  <path fill="#ffd15c" d="M30.06,23.65v.99c0,.1-.01,.19-.03,.28l-1.04,3.64c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-1.04-3.64c-.02-.09-.04-.18-.04-.27v-1l-.05-17.65-.01-2c0-1.1,.9-2,2-2h2c1.1,0,2,.9,2,2l.01,2,.05,17.65Z"/>
  <path fill="#ef466b" d="M30.01,6h-6l-.01-2c0-1.1,.9-2,2-2h2c1.1,0,2,.9,2,2l.01,2Z"/>
  <path fill="#edcdc8" d="M30.06,23.65v.99c0,.1-.01,.19-.03,.28l-.95,3.33-.09,.31c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-.09-.31-.95-3.33c-.02-.09-.04-.18-.04-.27v-1h6Z"/>
  <path fill="#494c54" d="M29.08,28.25l-.09,.31c-.25,.86-1.02,1.45-1.93,1.45-.9,0-1.67-.59-1.92-1.45l-.09-.31h4.03Z"/>
  <!-- Pen writing -->
  <g transform="translate(14,22) rotate(-35)">
    <rect x="0" y="-1" width="1.5" height="8" rx=".5" fill="#ffd15c"/>
    <polygon points="0,8 1.5,8 0.75,10" fill="#333"/>
  </g>
</svg>`

const cheesecakeNormal = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 512 512"><path fill="#AB3051" d="M485.17,222.84v72.99c-20.83-6.01-32.75-15.33-69.75-15.33c-54.6,0-54.6,20.31-109.189,20.31c-54.59,0-54.59-20.31-109.181-20.31c-54.59,0-54.59,20.31-109.19,20.31c-33.39,0-46.35-7.6-63.88-13.5v-64.47H485.17z"/><path fill="#BD7E4A" d="M480.17,348c2.75,0,5,2.25,5,5v66.27c0,2.75-2.25,5-5,5H28.98c-2.75,0-5-2.25-5-5V353c0-2.75,2.25-5,5-5H480.17z"/><path fill="#FFE7BF" d="M485.17,295.83v80.75H23.98V287.31c17.53,5.9,30.49,13.5,63.88,13.5c54.6,0,54.6-20.31,109.19-20.31c54.59,0,54.59,20.31,109.181,20.31c54.59,0,54.59-20.31,109.189-20.31C452.42,280.5,464.34,289.82,485.17,295.83z"/><path fill="#A01C38" d="M485.17,222.84H23.98l1.74-4.2c0.05-0.13,0.1-0.28,0.16-0.42L77.83,92.35c0.01-0.02,0.02-0.05,0.03-0.07c1.08-2.5,4.04-3.83,6.62-2.97l353.31,117.74L485.17,222.84z"/><path fill="#2AB34B" d="M132.73,126.313c-2.478,14.586-14.496,21.484-14.496,21.484c-2.385,1.369-5.809,0.787-7.608-1.292c0,0-9.065-10.479-6.588-25.065c2.478-14.585,14.496-21.483,14.496-21.483c2.385-1.369,5.809-0.788,7.607,1.292C126.142,101.248,135.208,111.729,132.73,126.313z"/><path fill="#2AB34B" d="M102.98,120.314c13.722,5.53,17.898,18.744,17.898,18.744c0.829,2.622-0.47,5.843-2.886,7.157c0,0-12.171,6.623-25.893,1.09c-13.721-5.531-17.898-18.744-17.898-18.744c-0.829-2.622,0.47-5.843,2.885-7.157C77.086,121.404,89.258,114.782,102.98,120.314z"/><path fill="#DA2E2B" d="M139.456,141.11c8.531,9.221,21.634,38.382,12.413,46.913c-9.221,8.53-37.275-6.798-45.806-16.019c-8.532-9.222-7.972-23.614,1.25-32.145C116.533,131.329,130.924,131.889,139.456,141.11z"/></svg>`

const cheesecakeHovered = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 512 512">
  <defs><clipPath id="bite"><path d="M0,0 L512,0 L512,512 L0,512 Z M330,100 A90,90 0 1,0 200,170 Z"/></clipPath></defs>
  <g clip-path="url(#bite)">
    <path fill="#AB3051" d="M485.17,222.84v72.99c-20.83-6.01-32.75-15.33-69.75-15.33c-54.6,0-54.6,20.31-109.189,20.31c-54.59,0-54.59-20.31-109.181-20.31c-54.59,0-54.59,20.31-109.19,20.31c-33.39,0-46.35-7.6-63.88-13.5v-64.47H485.17z"/>
    <path fill="#BD7E4A" d="M480.17,348c2.75,0,5,2.25,5,5v66.27c0,2.75-2.25,5-5,5H28.98c-2.75,0-5-2.25-5-5V353c0-2.75,2.25-5,5-5H480.17z"/>
    <path fill="#FFE7BF" d="M485.17,295.83v80.75H23.98V287.31c17.53,5.9,30.49,13.5,63.88,13.5c54.6,0,54.6-20.31,109.19-20.31c54.59,0,54.59,20.31,109.181,20.31c54.59,0,54.59-20.31,109.189-20.31C452.42,280.5,464.34,289.82,485.17,295.83z"/>
    <path fill="#A01C38" d="M485.17,222.84H23.98l1.74-4.2c0.05-0.13,0.1-0.28,0.16-0.42L77.83,92.35c0.01-0.02,0.02-0.05,0.03-0.07c1.08-2.5,4.04-3.83,6.62-2.97l353.31,117.74L485.17,222.84z"/>
    <path fill="#2AB34B" d="M132.73,126.313c-2.478,14.586-14.496,21.484-14.496,21.484c-2.385,1.369-5.809,0.787-7.608-1.292c0,0-9.065-10.479-6.588-25.065c2.478-14.585,14.496-21.483,14.496-21.483c2.385-1.369,5.809-0.788,7.607,1.292C126.142,101.248,135.208,111.729,132.73,126.313z"/>
    <path fill="#2AB34B" d="M102.98,120.314c13.722,5.53,17.898,18.744,17.898,18.744c0.829,2.622-0.47,5.843-2.886,7.157c0,0-12.171,6.623-25.893,1.09c-13.721-5.531-17.898-18.744-17.898-18.744c-0.829-2.622,0.47-5.843,2.885-7.157C77.086,121.404,89.258,114.782,102.98,120.314z"/>
    <path fill="#DA2E2B" d="M139.456,141.11c8.531,9.221,21.634,38.382,12.413,46.913c-9.221,8.53-37.275-6.798-45.806-16.019c-8.532-9.222-7.972-23.614,1.25-32.145C116.533,131.329,130.924,131.889,139.456,141.11z"/>
  </g>
  <!-- Bite crumbs -->
  <circle cx="310" cy="108" r="8" fill="#FFE7BF"/>
  <circle cx="340" cy="90"  r="5" fill="#FFE7BF"/>
  <circle cx="295" cy="85"  r="6" fill="#A01C38"/>
</svg>`

const beachNormal = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 32 32"><g filter="url(#a)"><path fill="url(#b)" d="M4.99999 29.0343H26.98C28.64 29.0343 29.99 27.6843 29.99 26.0243V20.0243C29.99 18.9243 29.1 18.0243 27.99 18.0243H3.98999C2.88999 18.0243 1.98999 18.9143 1.98999 20.0243V26.0243C1.98999 27.6943 3.33999 29.0343 4.99999 29.0343Z"/></g><path fill="url(#c)" d="M27.99 17.0343H3.98999C2.88999 17.0343 1.98999 17.9243 1.98999 19.0343V21.0343H29.98V19.0343C29.98 17.9343 29.09 17.0343 27.99 17.0343Z"/><g filter="url(#d)"><path fill="url(#e)" d="M24.24 6.97434L7.10996 24.1043C6.90996 24.3043 6.90996 24.6243 7.10996 24.8243C7.30996 25.0243 7.62996 25.0243 7.82996 24.8243L24.96 7.69434C25.16 7.49434 25.16 7.17434 24.96 6.97434C24.76 6.77434 24.44 6.77434 24.24 6.97434Z"/></g><path fill="url(#f)" d="M22.81 24.9443C23.57 25.7043 24.76 25.7643 25.33 25.0243C29.23 19.9243 28.82 12.5643 24.12 7.86432C19.42 3.16432 12.04 2.74432 6.93998 6.64432C6.19998 7.20432 6.25998 8.39432 7.01998 9.15432L22.81 24.9443Z"/><path fill="url(#g)" d="M24.2231 7.99055C28.0085 11.9607 27.052 19.1523 22.03 24.1743L18.4543 20.596C23.4191 15.6353 25.9385 10.0758 24.2231 7.99055Z"/><path fill="url(#h)" d="M23.9496 7.71733C19.9789 3.93653 12.8003 4.89406 7.78003 9.91432L11.3309 13.4917C16.2942 8.5299 21.8611 6.00097 23.9496 7.71733Z"/><defs><linearGradient id="b" x1="27.009" x2="12.019" y1="28.221" y2="19.827" gradientUnits="userSpaceOnUse"><stop stop-color="#FFC250"/><stop offset="1" stop-color="#FFB000"/></linearGradient><linearGradient id="c" x1="1.99" x2="29.982" y1="19.038" y2="19.038" gradientUnits="userSpaceOnUse"><stop stop-color="#49ADE8"/><stop offset="1" stop-color="#6CEDFD"/></linearGradient><linearGradient id="e" x1="24.987" x2="7.136" y1="6.984" y2="24.835" gradientUnits="userSpaceOnUse"><stop stop-color="#A66459"/><stop offset=".589" stop-color="#8A3F42"/><stop offset="1" stop-color="#7B4230"/></linearGradient><linearGradient id="f" x1="22.12" x2="13.182" y1="13.472" y2="15.535" gradientUnits="userSpaceOnUse"><stop stop-color="#FF6072"/><stop offset="1" stop-color="#EC3A51"/></linearGradient><linearGradient id="g" x1="15.057" x2="23.995" y1="17.285" y2="8.347" gradientUnits="userSpaceOnUse"><stop stop-color="#E5DFEA"/><stop offset="1" stop-color="#FEFCFF"/></linearGradient><linearGradient id="h" x1="15.057" x2="23.995" y1="17.285" y2="8.347" gradientUnits="userSpaceOnUse"><stop stop-color="#E5DFEA"/><stop offset="1" stop-color="#FEFCFF"/></linearGradient><filter id="a" width="28.15" height="11.01" x="1.84" y="18.024" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dx="-.15"/><feGaussianBlur stdDeviation=".25"/><feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 0.886275 0 0 0 0 0.45098 0 0 0 1 0"/><feBlend in2="shape" result="effect1_innerShadow"/></filter><filter id="d" width="18.15" height="18.35" x="6.96" y="6.624" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" result="hardAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="-.2"/><feGaussianBlur stdDeviation=".25"/><feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic"/><feColorMatrix values="0 0 0 0 0.498039 0 0 0 0 0.262745 0 0 0 0 0.109804 0 0 0 1 0"/><feBlend in2="shape" result="effect1_innerShadow"/></filter></defs></svg>`

/* Beach hovered: same scene but umbrella tilted other way + wave arrows reversed */
const beachHovered = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 32 32">
  <g transform="scale(-1,1) translate(-32,0)">
    <path fill="#FFC250" d="M4.99999 29.0343H26.98C28.64 29.0343 29.99 27.6843 29.99 26.0243V20.0243C29.99 18.9243 29.1 18.0243 27.99 18.0243H3.98999C2.88999 18.0243 1.98999 18.9143 1.98999 20.0243V26.0243C1.98999 27.6943 3.33999 29.0343 4.99999 29.0343Z"/>
    <path fill="#49ADE8" d="M27.99 17.0343H3.98999C2.88999 17.0343 1.98999 17.9243 1.98999 19.0343V21.0343H29.98V19.0343C29.98 17.9343 29.09 17.0343 27.99 17.0343Z"/>
    <path fill="#6CEDFD" d="M27.99 17.0343H3.98999C2.88999 17.0343 1.98999 17.9243 1.98999 19.0343V21.0343H29.98V19.0343C29.98 17.9343 29.09 17.0343 27.99 17.0343Z" opacity=".4"/>
    <path fill="#8A3F42" d="M24.24 6.97434L7.10996 24.1043C6.90996 24.3043 6.90996 24.6243 7.10996 24.8243C7.30996 25.0243 7.62996 25.0243 7.82996 24.8243L24.96 7.69434C25.16 7.49434 25.16 7.17434 24.96 6.97434C24.76 6.77434 24.44 6.77434 24.24 6.97434Z"/>
    <path fill="#FF6072" d="M22.81 24.9443C23.57 25.7043 24.76 25.7643 25.33 25.0243C29.23 19.9243 28.82 12.5643 24.12 7.86432C19.42 3.16432 12.04 2.74432 6.93998 6.64432C6.19998 7.20432 6.25998 8.39432 7.01998 9.15432L22.81 24.9443Z"/>
    <path fill="#FEFCFF" d="M24.2231 7.99055C28.0085 11.9607 27.052 19.1523 22.03 24.1743L18.4543 20.596C23.4191 15.6353 25.9385 10.0758 24.2231 7.99055Z"/>
    <path fill="#E5DFEA" d="M23.9496 7.71733C19.9789 3.93653 12.8003 4.89406 7.78003 9.91432L11.3309 13.4917C16.2942 8.5299 21.8611 6.00097 23.9496 7.71733Z"/>
  </g>
  <!-- Wave arrows showing reversed flow -->
  <path d="M6 22 Q10 20 14 22 Q18 24 22 22" stroke="#49ADE8" stroke-width="1" fill="none" stroke-dasharray="1.5 1"/>
  <polygon points="22,21 24,22 22,23" fill="#49ADE8"/>
</svg>`

/* ── Shared prose styles ─────────────────────────── */
const h2Style: React.CSSProperties = {
  fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em',
  marginTop: 40, marginBottom: 14,
  display: 'flex', alignItems: 'center', gap: 8,
  scrollMarginTop: 80,
}

const pStyle: React.CSSProperties = {
  fontSize: 14.5, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 14,
}

const chipStyle: React.CSSProperties = {
  fontSize: 11, background: '#eef5ee', color: '#2c6a34',
  borderRadius: 99, padding: '4px 12px', whiteSpace: 'nowrap', flexShrink: 0,
}

const stats = [
  { bold: '5+', rest: ' years of experience' },
  { bold: '2M+', rest: ' users impacted' },
  { bold: '3', rest: ' case studies' },
]

const companies = [
  { name: 'Good Glamm Group', sub: 'Beauty & D2C' },
  { name: 'FlyFin AI',        sub: 'Fintech · AI' },
  { name: 'Rigi',             sub: 'Creator Economy' },
  { name: 'FutureAGI',        sub: 'AI Infrastructure' },
]


export default function HomePage() {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>

      {/* ════════════════════════════════════════════════
          INTRO — Langfuse-style framed hero
          ════════════════════════════════════════════════ */}
      <section id="hero" style={{
        padding: '24px 32px 0',
        borderBottom: '1px solid var(--border)',
        height: 'calc(100vh - var(--nav-h))',
        display: 'flex',
        flexDirection: 'column',
      }}>

        {/* Outer framed box — fills the section height */}
        <div style={{ position: 'relative', border: '1px solid var(--border)', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <BoxCorners />

          {/* Stats bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '14px 32px', flexWrap: 'wrap' }}>
            {stats.map((s, i) => (
              <>
                <span key={s.bold} style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{s.bold}</strong>{s.rest}
                </span>
                {i < stats.length - 1 && (
                  <span key={`dot-${i}`} style={{ color: 'var(--border)', userSelect: 'none' }}>·</span>
                )}
              </>
            ))}
          </div>

          <DividerWithCorners />

          {/* Headline + subtitle + CTAs — flex: 1 fills remaining height */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 48px', textAlign: 'center', position: 'relative' }}>

            {/* ── Corner decorations ── */}
            <div style={{ position: 'absolute', top: 24,    left: 24,  transform: 'rotate(-8deg)', width: 80, height: 80 }} dangerouslySetInnerHTML={{ __html: friesNormal }}      />
            <div style={{ position: 'absolute', top: 20,    right: 20, transform: 'rotate(7deg)',  width: 80, height: 80 }} dangerouslySetInnerHTML={{ __html: beachNormal }}      />
            <div style={{ position: 'absolute', bottom: 20, left: 24,  transform: 'rotate(5deg)',  width: 80, height: 80 }} dangerouslySetInnerHTML={{ __html: notebookNormal }}   />
            <div style={{ position: 'absolute', bottom: 16, right: 20, transform: 'rotate(-6deg)', width: 80, height: 80 }} dangerouslySetInnerHTML={{ __html: cheesecakeNormal }} />
            <h1 style={{
              fontSize: 'clamp(48px, 5vw, 60px)',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
              color: 'var(--text-primary)',
              margin: '0 auto 32px',
              maxWidth: 820,
            }}>
              <span style={{
                background: '#e8f04a',
                WebkitBoxDecorationBreak: 'clone',
                boxDecorationBreak: 'clone',
                padding: '4px 6px',
              }}>
                Product Designer crafting<br />experiences that make sense.
              </span>
            </h1>

            <p style={{
              fontSize: 16,
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: 500,
              margin: '0 auto 40px',
            }}>
              Based in Mumbai. 5 years shipping across SaaS, mobile, and design systems.
              I work at the intersection of clarity and craft.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
              <Link href="#work" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: 'var(--black)', color: '#fff',
                fontSize: 14, fontWeight: 500, textDecoration: 'none',
                padding: '10px 22px', borderRadius: 7,
              }}>
                View my work
                <span style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 4, fontSize: 11, fontWeight: 600, padding: '2px 7px' }}>W</span>
              </Link>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: 'transparent', color: 'var(--text-primary)',
                fontSize: 14, fontWeight: 500, textDecoration: 'none',
                padding: '10px 22px', borderRadius: 7,
                border: '1px solid var(--border)',
              }}>
                Download résumé
                <span style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 4, fontSize: 11, fontWeight: 600, padding: '2px 7px' }}>R</span>
              </a>
            </div>
          </div>

          <DividerWithCorners />

          {/* Company logos — horizontal row */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', padding: '36px 48px' }}>
            {companies.map((c, i) => (
              <>
                <span key={c.name} style={{
                  fontSize: 15, fontWeight: 500,
                  color: '#bbb',
                  padding: '0 32px',
                  letterSpacing: '-0.01em',
                }}>
                  {c.name}
                </span>
                {i < companies.length - 1 && (
                  <span key={`sep-${i}`} style={{ width: 1, height: 18, background: 'var(--border)', display: 'block' }} />
                )}
              </>
            ))}
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════
          REST — prose column
          ════════════════════════════════════════════════ */}
      <div style={{ padding: '0 32px 80px' }}>
        <div style={{ margin: '0 auto', width: '100%', maxWidth: 680, paddingTop: 40 }}>

          {/* Breadcrumb */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)', marginBottom: 32 }}>
            <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Portfolio</Link>
            <span style={{ color: 'var(--border)' }}>›</span>
            <span>Home Page</span>
          </nav>

          {/* ── Work ── */}
          <h2 id="work" style={h2Style}>
            Selected Work
            <a href="#work" style={{ opacity: 0, fontSize: 14, color: 'var(--text-muted)', textDecoration: 'none' }} className="anchor">#</a>
          </h2>
          <p style={pStyle}>
            A selection of work I&rsquo;m proud of — each is a full case study covering the problem, my process, and what shipped.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
            {projects.map(p => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="work-card"
                data-cursor="view-study"
                style={{
                  position: 'relative',
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  background: 'var(--bg)',
                }}
              >
                <BoxCorners />

                {/* Image area */}
                <div style={{
                  width: '100%',
                  height: '50vh',
                  background: 'var(--bg-secondary)',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  {/* Mock browser chrome */}
                  <div style={{
                    position: 'absolute', top: 16, left: 16, right: 16, bottom: 16,
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    overflow: 'hidden',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  }}>
                    {/* Title bar */}
                    <div style={{ height: 32, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 6 }}>
                      {['#ff5f57','#febc2e','#28c840'].map(c => (
                        <span key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c, display: 'block' }} />
                      ))}
                      <span style={{ marginLeft: 8, fontSize: 10, color: 'var(--text-muted)', flex: 1, textAlign: 'center' }}>
                        {p.title}
                      </span>
                    </div>
                    {/* Placeholder body */}
                    <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, width: '60%' }} />
                      <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, width: '40%' }} />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 8 }}>
                        {[1,2,3].map(i => (
                          <div key={i} style={{ height: 60, background: 'var(--bg-secondary)', borderRadius: 4, border: '1px solid var(--border)' }} />
                        ))}
                      </div>
                      <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, width: '80%' }} />
                      <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, width: '55%' }} />
                    </div>
                  </div>
                </div>

                {/* Info row */}
                <div style={{ padding: '16px 20px 0' }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>{p.title}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>{p.subtext}</p>
                </div>

                {/* Impact strip */}
                <div style={{
                  margin: '12px 20px 0',
                  padding: '10px 0',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={chipStyle}>{p.impact}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>View case study →</span>
                </div>

                {/* Bottom padding */}
                <div style={{ height: 16 }} />
              </Link>
            ))}
          </div>

          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderLeft: '3px solid var(--black)', borderRadius: 8, padding: '16px 20px', margin: '20px 0', fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>Note:</strong> Some work is under NDA. Reach out and I&rsquo;ll walk you through the full case study in a call.
          </div>

          {/* ── Philosophy ── */}
          <h2 id="philosophy" style={h2Style}>
            Work Philosophy
            <a href="#philosophy" style={{ opacity: 0, fontSize: 14, color: 'var(--text-muted)', textDecoration: 'none' }} className="anchor">#</a>
          </h2>
          <p style={pStyle}>The principles I return to when the work gets complicated — not rules, but defaults that have served me well.</p>

          {/* Outer framed 2×2 grid */}
          <div style={{ position: 'relative', border: '1px solid var(--border)' }}>
            <BoxCorners />

            {/* Center cross marks at the intersection of the 4 cells */}
            <span style={{ position: 'absolute', top: 'calc(50% - 13px)', left: 'calc(50% - 13px)', lineHeight: 0, zIndex: 2 }}><Corner flip flipY /></span>
            <span style={{ position: 'absolute', top: 'calc(50% - 13px)', left: 'calc(50% + 1px)',  lineHeight: 0, zIndex: 2 }}><Corner flipY /></span>
            <span style={{ position: 'absolute', top: 'calc(50% + 1px)',  left: 'calc(50% - 13px)', lineHeight: 0, zIndex: 2 }}><Corner flip /></span>
            <span style={{ position: 'absolute', top: 'calc(50% + 1px)',  left: 'calc(50% + 1px)',  lineHeight: 0, zIndex: 2 }}><Corner /></span>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
              {[
                {
                  title: 'Start with the problem.',
                  points: [
                    'Understand what people are actually trying to do',
                    'Not what they say they want — what\'s in their way',
                    'Good design solves the real problem',
                  ],
                  border: { borderRight: '1px solid var(--border)', borderBottom: '1px solid var(--border)' },
                },
                {
                  title: 'If in doubt, cut it out.',
                  points: [
                    'Every element costs the user attention',
                    'A design is finished when there\'s nothing left to remove',
                    'Complexity is easy — simplicity is the hard work',
                  ],
                  border: { borderBottom: '1px solid var(--border)' },
                },
                {
                  title: 'Feedback from real use.',
                  points: [
                    'No internal review replaces watching real use',
                    'Ship fast, even rough — learn faster',
                    'Treat every design as a hypothesis',
                  ],
                  border: { borderRight: '1px solid var(--border)' },
                },
                {
                  title: 'Design is a conversation.',
                  points: [
                    'The Figma file is never the point',
                    'Shared understanding between all stakeholders',
                    'One hour talking beats two days polishing alone',
                  ],
                  border: {},
                },
              ].map((card, i) => (
                <div key={i} style={{ padding: '28px 28px 32px', ...card.border }}>
                  <p style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--text-primary)', marginBottom: 16 }}>
                    {card.title}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {card.points.map(pt => (
                      <li key={pt} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        <span style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 1 }}>·</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* ── Testimonials ── */}
          <h2 id="testimonials" style={h2Style}>
            Testimonials
            <a href="#testimonials" style={{ opacity: 0, fontSize: 14, color: 'var(--text-muted)', textDecoration: 'none' }} className="anchor">#</a>
          </h2>
          <p style={pStyle}>Words from people I&rsquo;ve shipped products with — PMs, engineers, and founders who saw the work up close.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px' }}>
                <p style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 16 }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.name}</strong> · {t.title}, {t.company}
                </p>
              </div>
            ))}
          </div>

          {/* Page nav */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
            <Link href="/about" style={{ textDecoration: 'none', textAlign: 'right' }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Next →</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>About Me</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
