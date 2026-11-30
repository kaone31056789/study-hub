// The exam formula sheet for Computer Networks: only what you need for the numericals.
const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;

export default [
  { unit: 1, title: 'Data Communication & Physical Layer', items: [
    ['Mesh links', `links = ${fr('n(n − 1)', '2')}, &nbsp; ports per device = n − 1`],
    ['Bit rate', `bit rate = baud rate × bits per baud, &nbsp; f = ${fr('1', 'T')}, &nbsp; B = f<sub>h</sub> − f<sub>l</sub>`],
    ['Attenuation', `dB = 10 log<sub>10</sub>${fr('P₂', 'P₁')}`],
    ['Nyquist (noiseless)', `bit rate = 2 × B × log<sub>2</sub>L`, true],
    ['Shannon (noisy)', `C = B × log<sub>2</sub>(1 + SNR), &nbsp; SNR<sub>dB</sub> = 10 log<sub>10</sub>SNR`, true],
  ] },
  { unit: 2, title: 'Data Link & Network Layer', items: [
    ['Hamming bits', `2<sup>r</sup> ≥ m + r + 1, &nbsp; distance = number of 1s in (a ⊕ b)`],
    ['Detect / correct', `detect d errors: d<sub>min</sub> ≥ d + 1, &nbsp; correct t errors: d<sub>min</sub> ≥ 2t + 1`],
    ['CRC', `append (degree) zeros, divide by generator (XOR), send message + remainder`, true],
    ['Window sizes', `Stop-and-Wait 1, &nbsp; GBN: sender 2<sup>m</sup> − 1, receiver 1, &nbsp; SR: 2<sup>m−1</sup> each`, true],
    ['Stop-and-Wait efficiency', `η = ${fr('1', '1 + 2a')}, &nbsp; a = ${fr('T<sub>p</sub>', 'T<sub>t</sub>')}`],
    ['Pure ALOHA', `S = G e<sup>−2G</sup>, &nbsp; S<sub>max</sub> = 0.184 at G = ½, &nbsp; vulnerable = 2T<sub>fr</sub>`],
    ['Slotted ALOHA', `S = G e<sup>−G</sup>, &nbsp; S<sub>max</sub> = 0.368 at G = 1, &nbsp; vulnerable = T<sub>fr</sub>`],
    ['CSMA/CD', `L ≥ 2 × T<sub>p</sub> × B, &nbsp; T<sub>p</sub> = ${fr('distance', 'velocity')}, &nbsp; η = ${fr('1', '1 + 6.44a')}`, true],
    ['Hosts and prefix', `hosts = 2<sup>32 − n</sup> − 2, &nbsp; pick h with 2<sup>h</sup> − 2 ≥ hosts → /(32 − h)`, true],
    ['Masks', `/25 .128 · /26 .192 · /27 .224 · /28 .240 · /29 .248 · /30 .252`],
    ['Distance vector', `D<sub>x</sub>(y) = min<sub>v</sub>{ c(x, v) + D<sub>v</sub>(y) }`],
  ] },
  { unit: 3, title: 'Transport Layer', items: [
    ['TCP sequence numbers', `seq(k + 1) = seq(k) + bytes in segment k, &nbsp; ack = next byte expected`, true],
    ['UDP header', `total length − 8 = data length, &nbsp; UDP length = IP length − IP header length`, true],
    ['Socket address', `IP address (32 bits) + port (16 bits) = 48 bits`],
    ['TCP window', `window = min(rwnd, cwnd)`],
  ] },
];
