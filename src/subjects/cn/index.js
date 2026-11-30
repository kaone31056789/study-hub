// Computer Networks (24ITT-302 / 24CST-302). Course coordinator: Er. Monika.
// Sources: CU LMS syllabus + all unit PPTs, Dashrath Nandan's handwritten CN notes (81 pages),
// the 2025-26 end-semester paper, the student's assignments 2 & 3, Forouzan / Tanenbaum.
import unit1 from './unit1';
import unit2 from './unit2';
import unit3 from './unit3';
import formulas from './formulas';
import FIG from './figs';

// The 2025-26 end-semester paper (exact questions).
const P = {
  1: 'Recall when the OSI model was proposed and by whom?',
  2: 'Identify the net mask of the gateway interface in a subnetwork where a maximum of 25 hosts exist and the IP address of one of the hosts is 192.168.1.1.',
  3: 'Discuss the primary purpose of the Domain Name System (DNS).',
  4: 'Describe how a firewall operates to protect a network from unauthorized access.',
  5: 'Memorize the term WWW.',
  6: 'Illustrate the guided transmission media in computer networks with the help of examples.',
  7: 'Examine the working of the Shortest Path Routing Algorithm with an example.',
  8: 'Explain Cyclic Redundancy Check. Suppose we want to transmit the message 11001001 and protect it from errors using the CRC polynomial x³ + 1. Use polynomial long division to deduce the message that should be transmitted.',
  9: 'Examine the term Cryptography. Analyze the working of symmetric and asymmetric encryption.',
  10: 'Identify the devices at each layer of the OSI reference model and illustrate their working.',
  11: 'Explain the sliding window protocol for the data link layer in detail. Compare its various types.',
  12: '(a) Explain the various fields of the TCP header and the working of the TCP protocol. (b) A TCP connection is transferring a file of 5000 bytes. The first byte is numbered 10001. Evaluate the sequence number for each segment if data is sent in segments each carrying 1000 bytes.',
  13: '(a) Explain the features of UDP and its advantages and disadvantages over TCP. (b) A UDP header in hexadecimal is 0045000D0058FE20. Evaluate the source port, destination port, length of the user datagram and length of the data.'
};

const glossary = [
  ['Protocol', 'Set of rules (syntax, semantics, timing) governing communication.'],
  ['Simplex / half / full duplex', 'One way / both ways in turn / both ways together.'],
  ['Topology', 'Arrangement of nodes and links (bus, ring, star, mesh, tree, hybrid).'],
  ['MAC address', '48-bit hardware address of a NIC (data link layer).'],
  ['IP address', 'Logical network-layer address: 32-bit IPv4, 128-bit IPv6.'],
  ['Port number', '16-bit transport-layer address of a process.'],
  ['Socket address', 'IP address + port number (48 bits for IPv4).'],
  ['Hub / switch / router', 'L1 broadcaster / L2 MAC forwarder / L3 IP router.'],
  ['Gateway', 'Protocol converter between different networks.'],
  ['Encapsulation', 'Each layer adds its header going down the stack.'],
  ['Bit rate / baud rate', 'Bits per second / signal changes per second.'],
  ['Attenuation', 'Loss of signal energy with distance (dB).'],
  ['Nyquist / Shannon', '2B log₂L (noiseless) / B log₂(1 + SNR) (noisy).'],
  ['Multiplexing', 'Many signals on one link: FDM, TDM, WDM.'],
  ['Frame', 'Data-link-layer data unit (header + payload + trailer).'],
  ['CRC', 'Error detection by mod-2 division with a generator polynomial.'],
  ['Hamming distance', 'Number of differing bits between two words.'],
  ['ARQ', 'Automatic Repeat reQuest: retransmission-based error control.'],
  ['Sliding window', 'Set of frames that may be sent before an ACK.'],
  ['CSMA/CD', 'Carrier sense + collision detection (Ethernet).'],
  ['CSMA/CA', 'Carrier sense + collision avoidance (Wi-Fi).'],
  ['Subnet mask', 'Marks network bits of an address, e.g. 255.255.255.224 = /27.'],
  ['CIDR', 'Classless addressing a.b.c.d/n.'],
  ['Supernetting', 'Combining contiguous networks into a shorter prefix.'],
  ['Dijkstra', 'Shortest-path algorithm used by link-state routing.'],
  ['Count-to-infinity', 'Slow bad-news problem of distance-vector routing.'],
  ['Leaky bucket', 'Shapes bursty traffic to a constant output rate.'],
  ['Token bucket', 'Allows bursts up to saved tokens.'],
  ['Three-way handshake', 'SYN, SYN+ACK, ACK to open a TCP connection.'],
  ['Pseudo-header', 'IP fields included in the UDP/TCP checksum.'],
  ['FQDN', 'Fully qualified domain name, ends at the root.'],
  ['Firewall', 'Filters traffic between trusted and untrusted networks by rules.'],
  ['Digital signature', 'Hash encrypted with the sender\'s private key.'],
  ['IPSec', 'IP-layer security: AH + ESP, transport or tunnel mode.']
];

export default {
  formulas,
  units: { 0: 'Start here', 1: 'Data Communication & Physical Layer', 2: 'Data Link & Network Layer', 3: 'Protocols, Security & Case Studies' },
  ideaSub: { en: 'Seeing this for the first time? Read this box and the steps below; they assume zero background. The exam answer comes after.' },
  pyqLabel: 'End-sem 2025-26 paper',
  lbl: { pyq: 'PYQ', asked: 'Asked in 2025-26', filter: 'PYQ', paper: 'Last year\'s paper', paperSub: '2025-26 · with answers', paperLead: 'The full 2025-26 end-semester paper, every question linked to its complete answer, plus your assignment questions. The 2-mark answers open right here.' },

  hero: {
    eyebrow: 'Exam tomorrow · first time? start here',
    title: 'Computer Networks in one night',
    titleBhai: 'Kal CN hai: aaj raat ka plan',
    titleGaali: 'Kal CN hai, aaj raat phaad de',
    text: 'Never studied CN before? Fine. Open the first topic: it explains the whole subject as one story (what happens when you open google.com), and every other topic is one step of that story. Then follow the plan top to bottom: last year’s questions first, they repeat. Tap any underlined word for a plain meaning.',
    textBhai: 'Pehli baar CN dekh rahe ho? Koi baat nahi. Pehla topic kholo: poora subject ek kahani mein (google.com kholne pe kya hota hai). Phir plan upar se neeche. Last year ke sawaal pehle, wahi repeat hote hain. Underlined word pe tap karo, simple meaning milega.',
    textGaali: 'Pehli baar dekh raha hai? Koi na. Pehla topic khol, poora CN ek kahani mein hai. Phir plan upar se neeche follow kar. Last year ke sawaal pehle, wahi aate hain. Phone side mein rakh.'
  },

  pattern: {
    title: 'Paper pattern · 60 marks · from the official model paper',
    note: 'Section A: Q1 Unit I, Q2 Unit II, Q3–Q5 Unit III. Section B: Q6 Unit I, Q7 Unit II, Q8–Q9 Unit III. Section C: Q10 Unit I and Q11 Unit II compulsory, then Q12 OR Q13 (both Unit III). Numericals last year: subnet mask, CRC, TCP sequence numbers, UDP hex header.',
    boxes: [['5 × 2', 'Section A · definitions (OSI, mask, DNS, firewall, WWW)'], ['4 × 5', 'Section B · media, routing, CRC, cryptography'], ['3 × 10', 'Section C · OSI devices, sliding window, TCP or UDP']]
  },

  plan: [
    { title: 'Read first: understand the subject (no memorising)', time: '≈ 25 min', why: 'One story that connects every topic, plus the 5 components of communication. After this, every other topic is just "one step of the story".', ids: ['c0-story', 'c0-basics'] },
    { title: 'Last year’s numericals (they repeat)', time: '≈ 1.5 hrs', why: 'Subnet mask, CRC, TCP sequence numbers, UDP hex header. Pure method: copy the format, practise once on paper.', ids: ['c2-subnet', 'c2-crc', 'c3-tcp', 'c3-udp'] },
    { title: 'Compulsory 10-markers', time: '≈ 1.5 hrs', why: 'Q10 (OSI layers and devices) and Q11 (sliding window) are compulsory every year. Learn the diagram first, then the table.', ids: ['c1-osi', 'c1-devices', 'c2-sliding'] },
    { title: 'Unit 3 short answers (easy marks)', time: '≈ 1 hr', why: 'DNS, WWW, firewall, cryptography: last year’s 2- and 5-markers. Read the 2-mark answer box for each.', ids: ['c3-dns', 'c3-app', 'c3-firewall', 'c3-crypto'] },
    { title: '5-markers from Units 1 & 2', time: '≈ 1.5 hrs', why: 'Media, routing, signals (Nyquist/Shannon), topologies, OSI vs TCP/IP, error detection, ALOHA/CSMA, congestion.', ids: ['c1-media', 'c2-routing', 'c1-signals', 'c1-topology', 'c1-tcpip', 'c2-error', 'c2-mac', 'c2-congestion'] },
    { title: 'If time is left', time: '≈ 1.5 hrs', why: 'Lower priority: read only the "idea" and the revise points of each.', ids: ['c3-ipv6', 'c2-ipaddr', 'c1-types', 'c1-design', 'c2-dll', 'c2-hdlc', 'c2-netlayer', 'c1-mux', 'c1-wireless', 'c3-case'] }
  ],

  tips: [
    '<b>Numericals:</b> write the formula, list the given values, then substitute step by step with units. Show every XOR line in CRC and every hex conversion (4×16 + 5 = 69).',
    '<b>2 marks:</b> definition + one key fact (ISO 1984; /27 = 255.255.255.224; DNS = phonebook, UDP 53). 4–5 lines.',
    '<b>5 marks:</b> definition → diagram → working in steps → small table.',
    '<b>10 marks:</b> intro → <b>diagram</b> → each part under a heading → comparison table → conclusion. For TCP/UDP, draw the header with field sizes.',
    'Compare questions (OSI vs TCP/IP, GBN vs SR, TCP vs UDP, IPv4 vs IPv6, symmetric vs asymmetric, leaky vs token): always a table.',
    'Draw the OSI stack, header formats, sliding-window timelines, routing graph and firewall boundary: diagrams carry marks on their own.'
  ],

  pyq: [
    { title: 'Section A · 5 × 2 = 10 marks', items: [
      [1, P[1], 2, 'c1-osi'],
      [2, P[2], 2, 'c2-subnet'],
      [3, P[3], 2, 'c3-dns'],
      [4, P[4], 2, 'c3-firewall'],
      [5, P[5], 2, 'c3-app']] },
    { title: 'Section B · 4 × 5 = 20 marks', items: [
      [6, P[6], 5, 'c1-media'],
      [7, P[7], 5, 'c2-routing'],
      [8, P[8], 5, 'c2-crc'],
      [9, P[9], 5, 'c3-crypto']] },
    { title: 'Section C · 3 × 10 = 30 marks · Q10 & Q11 compulsory, then Q12 OR Q13', items: [
      [10, P[10], 10, 'c1-devices'],
      [11, P[11], 10, 'c2-sliding'],
      [12, P[12], 10, 'c3-tcp'],
      [13, P[13], 10, 'c3-udp']] },
    { title: 'Your assignment questions', items: [
      [1, 'Advantages and disadvantages of combining OSI layers (as in TCP/IP).', 5, 'c1-tcpip'],
      [2, 'Compare transmission media: twisted pair, coaxial cable and optical fibre.', 5, 'c1-media'],
      [3, 'Bandwidth 3000 Hz, 2 signal levels: find the bit rate (Nyquist). Bandwidth 4 kHz, data rate 100 kbps: find the SNR in dB (Shannon).', 5, 'c1-signals'],
      [4, 'Explain CRC with an example (data 1101, generator 1011).', 5, 'c2-crc'],
      [5, 'Compare the sliding window protocols.', 5, 'c2-sliding'],
      [6, 'The UDP header in hex is BC82000D002B001D. Find the source port, destination port, total length, length of data and the client process.', 5, 'c3-udp'],
      [7, 'Explain congestion control.', 5, 'c2-congestion'],
      [8, 'Explain the Domain Name System in detail.', 10, 'c3-dns'],
      [9, 'Difference between service-point (port), logical and physical addresses.', 5, 'c1-devices']] }
  ],

  mock: {
    A: [
      ['Who proposed the OSI model and when?', 'c1-osi'],
      ['Find the subnet mask for a subnet of 60 hosts.', 'c2-subnet'],
      ['What is the primary purpose of DNS?', 'c3-dns'],
      ['How does a firewall protect a network?', 'c3-firewall'],
      ['Define WWW.', 'c3-app'],
      ['List the five components of data communication.', 'c0-basics'],
      ['How many links does a full mesh of 8 devices need?', 'c1-topology'],
      ['Differentiate bit rate and baud rate.', 'c1-signals'],
      ['State the Shannon capacity formula.', 'c1-signals'],
      ['Define Hamming distance with an example.', 'c2-error'],
      ['Write the window sizes of Go-Back-N and Selective Repeat.', 'c2-sliding'],
      ['What is the maximum throughput of slotted ALOHA?', 'c2-mac'],
      ['Find the class of 172.16.45.10.', 'c2-ipaddr'],
      ['Differentiate leaky bucket and token bucket.', 'c2-congestion'],
      ['List the TCP flags.', 'c3-tcp'],
      ['Why is UDP called connectionless?', 'c3-udp'],
      ['What is a digital signature?', 'c3-firewall'],
      ['Differentiate POP3 and IMAP.', 'c3-app'],
      ['Write two differences between IPv4 and IPv6.', 'c3-ipv6']
    ].map(([q, id]) => ({ q, id })),
    B: [
      [P[6], 'c1-media'], [P[7], 'c2-routing'], [P[8], 'c2-crc'], [P[9], 'c3-crypto'],
      ['Explain network topologies with advantages and disadvantages.', 'c1-topology'],
      ['Differentiate OSI and TCP/IP models.', 'c1-tcpip'],
      ['Explain pure and slotted ALOHA with throughput.', 'c2-mac'],
      ['Explain CSMA/CD. Find the minimum frame size for 10 Mbps with 25.6 µs propagation delay.', 'c2-mac'],
      ['Explain subnetting and supernetting with examples.', 'c2-subnet'],
      ['Explain HDLC and PPP.', 'c2-hdlc'],
      ['Compare datagram and virtual-circuit subnets.', 'c2-netlayer'],
      ['Draw and compare the IPv4 and IPv6 headers.', 'c3-ipv6'],
      ['Explain DNS name resolution (recursive and iterative).', 'c3-dns']
    ].map(([q, id]) => ({ q, id })),
    C: [
      [P[10], 'c1-devices'], [P[11], 'c2-sliding'], [P[12], 'c3-tcp'], [P[13], 'c3-udp'],
      ['Explain the seven layers of the OSI model with their functions and data units.', 'c1-osi'],
      ['Explain guided and unguided media. Solve: a noiseless 3000 Hz channel with 4 levels; a 4 kHz channel needing 100 kbps (find SNR).', 'c1-media'],
      ['Explain multiple-access protocols: ALOHA, CSMA, CSMA/CD, CSMA/CA and controlled access.', 'c2-mac'],
      ['Explain distance vector and link state routing; solve Dijkstra on a 6-router graph.', 'c2-routing'],
      ['Explain congestion control (open and closed loop), leaky bucket and token bucket.', 'c2-congestion'],
      ['Explain cryptography, digital signatures, firewalls and IPSec.', 'c3-crypto'],
      ['Design a campus area network for a university and its Wi-Fi deployment.', 'c3-case']
    ].map(([q, id]) => ({ q, id }))
  },

  topics: [...unit1.topics, ...unit2.topics, ...unit3.topics].map(t => (FIG[t.id] ? { ...t, dg: FIG[t.id] } : t)),
  cards: [...unit1.cards, ...unit2.cards, ...unit3.cards],
  glossary
};
