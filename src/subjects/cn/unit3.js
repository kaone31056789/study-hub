// CN Unit 3: Upper-layer protocols, Network Security & Case Studies (CO3, CO4, CO5).
// Sources: Dashrath Nandan's notes, CU LMS PPTs 2.3.2, 3.2.2, 3.3.1 to 3.3.4, Case Study 1–3, assignment 3, Forouzan.

const topics = [
{
  id: 'c3-ipv6', unit: 3, title: 'IPv4 vs IPv6: Packet Formats & Comparison', marks: '5', mins: 15,
  q: 'Draw and explain the IPv4 and IPv6 packet (header) formats. Compare IPv4 and IPv6.',
  simple: `<ul><li><b>IPv4</b>: 32-bit addresses (~4.3 billion), header 20–60 bytes, has a checksum, options and fragmentation fields.</li><li><b>IPv6</b>: 128-bit addresses (~3.4 × 10³⁸), fixed 40-byte header, no checksum, extension headers, flow label, built-in IPsec, auto-configuration.</li></ul>`,
  learn: [
    { title: 'IPv4 header (20–60 bytes)', body: `<p>Version (4) · HLEN (4) · Service type/DSCP (8) · Total length (16) · Identification (16) · Flags (3) · Fragment offset (13) · TTL (8) · Protocol (8) · Header checksum (16) · Source address (32) · Destination address (32) · Options (0–40 B). Total packet up to 65,535 bytes.</p>` },
    { title: 'IPv4 options', body: `<p>Single-byte: no operation, end of option. Multiple-byte: record route, strict source route, loose source route, timestamp.</p>` },
    { title: 'IPv6 header (40 bytes)', body: `<p>Version (4) · Traffic class (8) · Flow label (20) · Payload length (16) · Next header (8) · Hop limit (8) · Source address (128) · Destination address (128). Options move to <b>extension headers</b>.</p>` },
    { title: 'Why IPv6', body: `<p>Larger address space, better (simpler) header format, new options, allowance for extension, support for resource allocation (flow label), security (IPsec), auto-configuration. Transition: dual stack, tunnelling, header translation.</p>` }
  ],
  short: `<p><b>IPv4</b> uses 32-bit addresses and a 20–60 byte header with checksum and fragmentation fields. <b>IPv6</b> uses 128-bit addresses with a fixed 40-byte header, no checksum, flow label, extension headers, built-in security and auto-configuration.</p>`,
  answer: `<h3>IPv4 packet format</h3><p>A datagram = header (20–60 bytes) + data (total up to 65,535 bytes).</p>
<table class="tbl"><tr><th>Field</th><th>Bits</th><th>Purpose</th></tr><tr><td>Version</td><td>4</td><td>4 for IPv4</td></tr><tr><td>HLEN</td><td>4</td><td>Header length in 4-byte words</td></tr><tr><td>Service type</td><td>8</td><td>Priority / QoS</td></tr><tr><td>Total length</td><td>16</td><td>Header + data</td></tr><tr><td>Identification, flags, fragment offset</td><td>16, 3, 13</td><td>Fragmentation</td></tr><tr><td>TTL</td><td>8</td><td>Max hops before discard</td></tr><tr><td>Protocol</td><td>8</td><td>Upper protocol (6 = TCP, 17 = UDP)</td></tr><tr><td>Header checksum</td><td>16</td><td>Error check of header</td></tr><tr><td>Source / destination address</td><td>32 + 32</td><td>IP addresses</td></tr><tr><td>Options</td><td>0–320</td><td>Record route, source route, timestamp</td></tr></table>
<h3>IPv6 packet format</h3><p>Fixed 40-byte base header + extension headers + payload.</p>
<table class="tbl"><tr><th>Field</th><th>Bits</th></tr><tr><td>Version (6)</td><td>4</td></tr><tr><td>Traffic class</td><td>8</td></tr><tr><td>Flow label</td><td>20</td></tr><tr><td>Payload length</td><td>16</td></tr><tr><td>Next header</td><td>8</td></tr><tr><td>Hop limit</td><td>8</td></tr><tr><td>Source address</td><td>128</td></tr><tr><td>Destination address</td><td>128</td></tr></table>
<h3>Comparison</h3><table class="tbl"><tr><th>IPv4</th><th>IPv6</th></tr><tr><td>32-bit address</td><td>128-bit address</td></tr><tr><td>~4.3 billion addresses</td><td>~3.4 × 10³⁸ (340 undecillion)</td></tr><tr><td>Dotted decimal</td><td>Colon hexadecimal (2001:db8::1)</td></tr><tr><td>Header 20–60 bytes, variable</td><td>Fixed 40 bytes</td></tr><tr><td>Header checksum</td><td>No checksum</td></tr><tr><td>Fragmentation by routers and sender</td><td>Only by sender</td></tr><tr><td>Manual or DHCP configuration</td><td>Auto-configuration (SLAAC) and DHCPv6</td></tr><tr><td>Security (IPsec) optional</td><td>IPsec built in; encryption and authentication</td></tr><tr><td>Classes A–E, broadcast</td><td>No classes, no broadcast (anycast, multicast)</td></tr></table>`,
  dg: [
    { h: 'IPv6 base header (40 bytes)' },
    { cells: ['Ver 4', 'Traffic class 8', 'Flow label 20'], cap: 'row 1 · 32 bits' },
    { cells: ['Payload length 16', 'Next header 8', 'Hop limit 8'], cap: 'row 2' },
    { cells: ['Source address 128'], cap: '4 rows' },
    { cells: ['Destination address 128'], cap: '4 rows' },
    { grid: [{ t: 'IPv4', s: '32-bit · 20–60 B header · checksum', tone: 'u1' }, { t: 'IPv6', s: '128-bit · 40 B header · no checksum', tone: 'u2' }] }
  ],
  quiz: [
    { q: 'IPv6 base header length', o: ['20 bytes', '40 bytes', '60 bytes', 'Variable'], a: 1, why: 'Fixed 40 bytes.' },
    { q: 'Which field was removed in IPv6?', o: ['Hop limit', 'Header checksum', 'Payload length', 'Version'], a: 1, why: 'IPv6 drops the header checksum for faster processing.' },
    { q: 'Protocol field value for TCP in IPv4', o: ['1', '6', '17', '41'], a: 1, why: '6 = TCP, 17 = UDP, 1 = ICMP.' }
  ],
  rev: ['IPv4: 32-bit, header 20–60 B, checksum, TTL, fragmentation fields', 'IPv6: 128-bit, fixed 40 B, flow label, next header, hop limit, no checksum', 'IPv6: auto-config, IPsec built in, no broadcast, extension headers', 'Transition: dual stack, tunnelling, translation'],
  trick: 'IPv6 numbers: <b>128-bit</b> address, <b>40-byte</b> header, <b>20-bit</b> flow label → "128 · 40 · 20".',
  easy: {
    en: { s: 'IPv6 is IPv4 with way more addresses and a cleaner, fixed header.', story: 'IPv4 is a city that ran out of house numbers; IPv6 adds enough numbers to give every grain of sand an address.', words: [['TTL / Hop limit', 'Max routers a packet may cross.'], ['Flow label', 'Tags packets of one stream.'], ['Extension header', 'Optional extra header in IPv6.']], how: ['Draw both headers.', 'One line per field.', 'Comparison table.'], exam: 'Header diagrams (draw as 32-bit rows) + comparison table.', yaad: '128 · 40 · 20.' },
    bhai: { s: 'IPv6 = IPv4 jaisa par bahut zyada addresses aur saaf header.', story: 'IPv4 shehar mein ghar number khatam, IPv6 har ret ke daane ko number de de.', words: [['TTL', 'Kitne router paar.'], ['Flow label', 'Stream ka tag.'], ['Extension header', 'Extra header.']], how: ['Dono header.', 'Fields.', 'Table.'], exam: 'Diagram + table.', yaad: '128 · 40 · 20.' },
    gaali: { s: 'Address khatam hue toh IPv6 aaya bc.', story: 'Har ret ke daane ka address. Tera address koi nahi poochta.', words: [['TTL', 'Kitne hop.'], ['Flow label', 'Tag.'], ['Extension', 'Extra.']], how: ['Header bana.', 'Table bana.'], exam: 'Diagram bana gadhe.', yaad: '128, 40, 20.' }
  }
},
{
  id: 'c3-tcp', unit: 3, title: 'TCP: Services, Header Fields, Handshake & Sequence Numbers', marks: '10', mins: 25, pyq: 'Q12 · 10M', imp: true,
  q: '(a) Explain the various fields of the TCP header and the working of the TCP protocol. (b) Suppose a TCP connection is transferring a file of 5000 bytes. The first byte is numbered 10001. Evaluate the sequence number for each segment if data is sent in segments each carrying 1000 bytes. <i>(PYQ 2025-26 · Q12 · 10M)</i>',
  simple: `<p><b>TCP</b> is the reliable, connection-oriented transport protocol.</p>
<ul><li>It opens a connection with a <b>3-way handshake</b> (SYN, SYN+ACK, ACK), sends a <b>stream of bytes</b>, and closes with FIN.</li><li>Every byte is numbered; a segment's <b>sequence number</b> = number of its first byte; the <b>ACK number</b> = the next byte expected.</li><li>Header: 20–60 bytes with ports, seq, ack, flags (URG ACK PSH RST SYN FIN), window, checksum, urgent pointer.</li></ul>`,
  learn: [
    { title: 'TCP services', body: `<p>Process-to-process communication (port numbers), stream delivery (sending/receiving buffers), segments, full-duplex, connection-oriented, reliable (ACKs). Features: numbering system, flow control (sliding window), error control, congestion control.</p>` },
    { title: 'Header fields', body: `<p>Source port (16), destination port (16), sequence number (32), acknowledgement number (32), HLEN (4), reserved (6), flags (6): URG, ACK, PSH, RST, SYN, FIN, window size (16), checksum (16), urgent pointer (16), options and padding.</p>` },
    { title: 'Connection: 3 phases', body: `<p><b>Establishment</b>: client SYN (seq = x) → server SYN+ACK (seq = y, ack = x+1) → client ACK (ack = y+1). <b>Data transfer</b> with ACK and PSH flags. <b>Termination</b>: FIN → FIN+ACK → ACK (3-way) or half-close (4-way).</p>` },
    { title: 'Sequence-number numerical', body: `<p>First byte 10001, 1000 bytes per segment: seg 1 = <b>10001</b> (10001–11000), seg 2 = <b>11001</b>, seg 3 = <b>12001</b>, seg 4 = 13001, seg 5 = 14001 (bytes 14001–15000). Rule: next seq = previous seq + bytes carried.</p>` }
  ],
  short: `<p><b>TCP</b> is a connection-oriented, reliable, full-duplex, byte-stream transport protocol. Header (20–60 B): ports, 32-bit sequence and acknowledgement numbers, HLEN, flags (URG, ACK, PSH, RST, SYN, FIN), window size, checksum, urgent pointer. Connection uses a 3-way handshake (SYN, SYN+ACK, ACK).</p>`,
  answer: `<h3>(a) TCP: Transmission Control Protocol</h3><p>TCP is a connection-oriented, reliable transport-layer protocol. A connection is established with a three-way handshake; data is transferred; then the connection is terminated, closing the established virtual circuit.</p>
<p><b>Services:</b> process-to-process communication (ports), stream delivery service, sending and receiving buffers, segments, full-duplex communication, connection-oriented service, reliable service.</p>
<p><b>Features:</b> numbering system (byte number, sequence number, acknowledgement number), flow control, error control, congestion control.</p>
<h3>TCP header fields</h3><table class="tbl"><tr><th>Field</th><th>Size</th><th>Use</th></tr><tr><td>Source port</td><td>16 bits</td><td>Sending process</td></tr><tr><td>Destination port</td><td>16 bits</td><td>Receiving process</td></tr><tr><td>Sequence number</td><td>32 bits</td><td>Number of the first byte in this segment</td></tr><tr><td>Acknowledgement number</td><td>32 bits</td><td>Next byte expected from the other side</td></tr><tr><td>HLEN</td><td>4 bits</td><td>Header length in 4-byte words (5–15 → 20–60 bytes)</td></tr><tr><td>Reserved</td><td>6 bits</td><td>Future use</td></tr><tr><td>Flags</td><td>6 bits</td><td>URG, ACK, PSH, RST, SYN, FIN</td></tr><tr><td>Window size</td><td>16 bits</td><td>Receiver window (flow control)</td></tr><tr><td>Checksum</td><td>16 bits</td><td>Error detection (with pseudo-header)</td></tr><tr><td>Urgent pointer</td><td>16 bits</td><td>End of urgent data (if URG)</td></tr><tr><td>Options + padding</td><td>0–40 bytes</td><td>MSS, window scale, timestamps</td></tr></table>
<h3>Working of TCP</h3><p><b>1. Connection establishment (3-way handshake):</b><br>① Client sends a SYN segment (only SYN flag set), seq = 8000.<br>② Server replies SYN + ACK, seq = 15000, ack = 8001.<br>③ Client sends ACK, seq = 8000, ack = 15001.</p>
<p><b>2. Data transfer:</b> segments carry data with ACK/PSH flags; e.g. seq 8001, bytes 8001–9000; the server acknowledges with ack = 9001. Sliding window: window size = min(rwnd, cwnd).</p>
<p><b>3. Connection termination:</b> client sends FIN; server replies FIN + ACK; client sends ACK (or half-close with 4 segments).</p>
<h3>(b) Sequence-number numerical</h3><p>File = 5000 bytes, first byte number = 10001, each segment carries 1000 bytes. Sequence number of a segment = number of its first byte.</p>
<table class="tbl"><tr><th>Segment</th><th>Sequence number</th><th>Byte range</th></tr><tr><td>1</td><td><b>10001</b></td><td>10001 – 11000</td></tr><tr><td>2</td><td><b>11001</b></td><td>11001 – 12000</td></tr><tr><td>3</td><td><b>12001</b></td><td>12001 – 13000</td></tr><tr><td>4</td><td>13001</td><td>13001 – 14000</td></tr><tr><td>5</td><td>14001</td><td>14001 – 15000</td></tr></table>
<p>The paper asks for three segments: <b>10001, 11001, 12001</b>. (The full 5000-byte file needs five such segments, so the remaining two would be 13001 and 14001.)</p>`,
  dg: [
    { h: '3-way handshake' },
    { flow: [{ t: 'Client', s: 'SYN · seq 8000', tone: 'u1' }, { t: 'Server', s: 'SYN+ACK · seq 15000, ack 8001', tone: 'u2' }, { t: 'Client', s: 'ACK · ack 15001', tone: 'ok' }], labels: ['→', '→'] },
    { h: 'TCP header (20 bytes + options)' },
    { cells: ['Source port 16', 'Destination port 16'] },
    { cells: ['Sequence number 32'] },
    { cells: ['Acknowledgement number 32'] },
    { cells: ['HLEN 4', 'Rsvd 6', 'URG ACK PSH RST SYN FIN', 'Window 16'] },
    { cells: ['Checksum 16', 'Urgent pointer 16'] },
    { h: 'PYQ (b): seq = first byte' },
    { cells: ['10001', '11001', '12001', '13001', '14001'], cap: '+1000 each segment' }
  ],
  quiz: [
    { q: 'Minimum TCP header size', o: ['8 bytes', '20 bytes', '40 bytes', '60 bytes'], a: 1, why: '20 bytes without options (HLEN = 5).' },
    { q: 'Second step of the 3-way handshake', o: ['SYN', 'SYN + ACK', 'ACK', 'FIN'], a: 1, why: 'Server answers the client\'s SYN with SYN + ACK.' },
    { q: 'First byte 2001, segments of 500 bytes: 3rd segment seq?', o: ['2501', '3000', '3001', '3501'], a: 2, why: '2001, 2501, 3001.' }
  ],
  rev: ['TCP: connection-oriented, reliable, full-duplex, byte stream, ports', 'Header 20–60 B: ports 16+16, seq 32, ack 32, HLEN 4, flags 6, window 16, checksum 16, urgent 16', 'Flags: <b>URG ACK PSH RST SYN FIN</b>', '3-way: SYN → SYN+ACK → ACK; close with FIN', 'Seq = first byte; ack = next byte expected', '<b>PYQ</b>: 10001, 11001, 12001 (then 13001, 14001)'],
  trick: 'Flags in order: <b>"Unskilled Attackers Pester Real Security Folks"</b>: URG, ACK, PSH, RST, SYN, FIN.',
  easy: {
    en: { s: 'TCP is a registered-post service for bytes: it shakes hands, numbers every byte, and confirms delivery.', story: 'Calling a friend: "Hello?" (SYN), "Hi, I can hear you, can you hear me?" (SYN+ACK), "Yes!" (ACK). Then you read out a book page by page, and they say "got up to page 12, send 13".', words: [['Sequence number', 'Number of the first byte in a segment.'], ['ACK number', 'Next byte expected.'], ['Window', 'How much the receiver can take.']], how: ['Define TCP + services.', 'Draw the header with sizes.', 'Explain each field.', 'Handshake + termination diagram.', 'Solve the seq numerical in a table.'], exam: '10-mark PYQ: header diagram, field table, handshake diagram, and the seq table. Box the answers.', yaad: 'Seq = first byte; 10001 → 11001 → 12001.' },
    bhai: { s: 'TCP = bytes ki registered post: haath milao, har byte pe number, delivery confirm.', story: 'Phone: "Hello?" (SYN), "Haan sun raha, tum sun rahe?" (SYN+ACK), "Haan!" (ACK). Phir page-page padho, dost bole "12 tak mila, 13 bhejo".', words: [['Seq number', 'Segment ka pehla byte.'], ['ACK number', 'Agla byte chahiye.'], ['Window', 'Kitna le sakta.']], how: ['TCP + services.', 'Header diagram.', 'Fields.', 'Handshake.', 'Seq table.'], exam: 'Diagram + table + handshake + numerical.', yaad: '10001, 11001, 12001.' },
    gaali: { s: 'Haath mila, number laga, confirm kar. TCP itna hi hai bc.', story: 'Hello, haan, haan. Phir page bhej. Dost bole 12 mila.', words: [['Seq', 'Pehla byte.'], ['ACK', 'Agla chahiye.'], ['Window', 'Kitna jhel sakta.']], how: ['Header bana.', 'Table bhar.'], exam: '10 marks ka hai. 11000 likha toh galat, 11001 hota hai gadhe.', yaad: 'Pehla byte = seq.' }
  }
},
{
  id: 'c3-udp', unit: 3, title: 'UDP (and SCTP): Header, Features, TCP vs UDP, Hex Numerical', marks: '10', mins: 20, pyq: 'Q13 · 10M', imp: true,
  q: '(a) Explain the features of UDP and its advantages and disadvantages over TCP. (b) Suppose a UDP header in hexadecimal format is 0045000D0058FE20. Evaluate: (i) source port number, (ii) destination port number, (iii) length of the user datagram, (iv) length of the data. <i>(PYQ 2025-26 · Q13 · 10M)</i>',
  simple: `<p><b>UDP</b> = connectionless, unreliable, fast. No handshake, no ACK, no ordering. Header is only <b>8 bytes</b>: source port, destination port, total length, checksum (16 bits each).</p>
<p>Hex trick: split the 16 hex digits into four groups of 4: <b>0045 | 000D | 0058 | FE20</b> → 69 | 13 | 88 | checksum. Data = 88 − 8 = <b>80 bytes</b>.</p>`,
  learn: [
    { title: 'UDP features', body: `<p>Connectionless (each datagram independent), unreliable (no ACK), no flow/congestion control, minimal error control (optional checksum), stateless, simple, small header. Good for one-direction streaming, DNS, RIP, TFTP, Kerberos, VoIP, video.</p>` },
    { title: 'UDP header', body: `<p>Source port (16) | Destination port (16) | Total length (16) | Checksum (16). Total length = header + data; data = total − 8. UDP length = IP length − IP header length. Checksum covers a <b>pseudo-header</b> (source IP, destination IP, protocol 17, UDP length).</p>` },
    { title: 'Hex decoding', body: `<p>0x0045 = 4×16 + 5 = <b>69</b> (TFTP's well-known port) · 0x000D = <b>13</b> (Daytime) · 0x0058 = 5×16 + 8 = <b>88</b> bytes · data = 88 − 8 = <b>80</b> bytes · checksum 0xFE20.</p>` },
    { title: 'SCTP', body: `<p>Stream Control Transmission Protocol: reliable and message-oriented, combining the best of TCP and UDP. Multi-stream, multi-homing (several IPs per end), 4-way handshake (INIT, INIT ACK, COOKIE ECHO, COOKIE ACK) with a cookie against SYN floods; data chunks numbered by TSN.</p>` }
  ],
  short: `<p><b>UDP</b> is a connectionless, unreliable transport protocol with an 8-byte header (source port, destination port, total length, checksum). It is faster with less overhead than TCP but gives no acknowledgement, ordering, flow or congestion control. For 0045000D0058FE20: source port 69, destination port 13, total length 88 bytes, data 80 bytes.</p>`,
  answer: `<h3>(a) UDP: User Datagram Protocol</h3><p>A connectionless, unreliable transport protocol. The receiver does not generate an acknowledgement, and the sender does not wait for one.</p>
<p><b>Need:</b> in video streaming thousands of packets go to the user; acknowledging every packet is troublesome and wastes huge bandwidth.</p>
<p><b>Features:</b> connectionless (each user datagram is independent); no flow control and minimal error control (checksum only); encapsulation/decapsulation; good for data flowing in one direction; simple; stateless; suitable for streaming. Uses queues per port (incoming and outgoing).</p>
<p><b>Applications:</b> DNS, RIP, TFTP, SNMP, Kerberos, DHCP, VoIP, online games.</p>
<h3>UDP header (8 bytes)</h3><table class="tbl"><tr><th>Source port (16)</th><th>Destination port (16)</th></tr><tr><th>Total length (16)</th><th>Checksum (16)</th></tr></table><p>Total length = header + data; UDP length = IP length − IP header length. The checksum is computed over a pseudo-header (source IP, destination IP, zeros, protocol 17, UDP length) + header + data.</p>
<h3>Advantages and disadvantages over TCP</h3><table class="tbl"><tr><th></th><th>TCP</th><th>UDP</th></tr><tr><td>Connection</td><td>Connection-oriented</td><td>Connectionless</td></tr><tr><td>Reliability</td><td>Reliable (ACK, retransmit)</td><td>Less reliable</td></tr><tr><td>Error control</td><td>Mandatory</td><td>Optional checksum</td></tr><tr><td>Speed</td><td>Slower</td><td>Faster</td></tr><tr><td>Overhead</td><td>More</td><td>Less</td></tr><tr><td>Flow / congestion control</td><td>Yes</td><td>No</td></tr><tr><td>Ordering</td><td>In order</td><td>No guarantee</td></tr><tr><td>Header size</td><td>20–60 bytes</td><td>8 bytes</td></tr></table>
<p><b>Advantages of UDP:</b> low latency, small header, no connection setup, supports broadcast/multicast. <b>Disadvantages:</b> packets may be lost, duplicated or arrive out of order; the application must handle reliability.</p>
<h3>(b) Hex numerical: 0045000D0058FE20</h3><p>Split into four 16-bit fields: <b>0045 | 000D | 0058 | FE20</b>.</p><ol><li><b>Source port</b> = 0x0045 = 4 × 16 + 5 = <b>69</b>.</li><li><b>Destination port</b> = 0x000D = <b>13</b>.</li><li><b>Total length of the user datagram</b> = 0x0058 = 5 × 16 + 8 = <b>88 bytes</b>.</li><li><b>Length of data</b> = 88 − 8 (header) = <b>80 bytes</b>.</li></ol><p>Checksum = 0xFE20. Both ports are well-known (69 = TFTP, 13 = Daytime).</p>
<p><i>Assignment variant:</i> BC82000D002B001D → source port 0xBC82 = 48258 (ephemeral, so this is a client), destination 13 (Daytime server), total length 0x002B = 43 bytes, data 35 bytes.</p>
<h3>SCTP (brief)</h3><p>A reliable, message-oriented transport protocol combining the best features of TCP and UDP: multiple streams per association, multi-homing, packets of chunks, 4-way handshake (INIT, INIT ACK, COOKIE ECHO, COOKIE ACK).</p>`,
  dg: [
    { h: 'UDP header = 8 bytes' },
    { cells: ['Source port · 0045', 'Destination port · 000D'] },
    { cells: ['Total length · 0058', 'Checksum · FE20'] },
    { h: 'PYQ (b) decoded' },
    { flow: [{ t: '0045', s: '= 69', tone: 'u1' }, { t: '000D', s: '= 13', tone: 'u2' }, { t: '0058', s: '= 88 bytes', tone: 'u3' }, { t: 'Data', s: '88 − 8 = 80 bytes', tone: 'ok' }] },
    { h: 'Where they sit' },
    { flow: [{ t: 'Application', s: 'DNS SNMP TFTP', tone: 'a' }, { t: 'Transport', s: 'TCP · UDP · SCTP', tone: 'u2' }, { t: 'Network', s: 'IP ICMP IGMP ARP', tone: 'u1' }], col: true }
  ],
  quiz: [
    { q: 'UDP header size', o: ['4 bytes', '8 bytes', '20 bytes', '40 bytes'], a: 1, why: 'Four 16-bit fields = 8 bytes.' },
    { q: 'Total length 0x0030: data length?', o: ['48', '40', '30', '22'], a: 1, why: '0x30 = 48 bytes; 48 − 8 = 40.' },
    { q: 'Which uses UDP?', o: ['HTTP', 'FTP', 'DNS queries', 'SMTP'], a: 2, why: 'DNS queries are small and fast: UDP port 53.' }
  ],
  rev: ['UDP: connectionless, unreliable, stateless, 8-byte header', 'Header: source port | dest port | total length | checksum (16 bits each)', 'Data length = total length − 8', '<b>PYQ</b>: 0045|000D|0058|FE20 → <b>69, 13, 88 B, data 80 B</b>', 'Assignment: BC82000D002B001D → 48258, 13, 43 B, data 35 B', 'SCTP: multi-stream, multi-homing, 4-way handshake with cookie'],
  trick: 'Hex header → <b>"cut in fours"</b>: 16 hex digits = 4 fields × 4 digits. Then minus 8 for the data.',
  easy: {
    en: { s: 'UDP just throws the packet and moves on: fast, small, no promises.', story: 'TCP is a registered letter with a receipt; UDP is shouting across the hostel corridor. Great for live cricket streaming: if one frame is lost, nobody wants it late anyway.', words: [['Datagram', 'One independent UDP packet.'], ['Pseudo-header', 'IP info included in the checksum.'], ['Ephemeral port', 'Temporary client port (49152+).']], how: ['Define UDP + features.', 'Header diagram.', 'TCP vs UDP table.', 'Hex: split into 4, convert, subtract 8.'], exam: 'For the hex part show each conversion (4×16 + 5 = 69). Write units (bytes).', yaad: 'Cut in fours, minus 8.' },
    bhai: { s: 'UDP packet phenk ke aage: tez, chhota, koi guarantee nahi.', story: 'TCP = registered post with receipt, UDP = corridor mein chillana. Live cricket ke liye best.', words: [['Datagram', 'Ek UDP packet.'], ['Pseudo-header', 'Checksum mein IP info.'], ['Ephemeral port', 'Client ka temporary port.']], how: ['UDP features.', 'Header.', 'TCP vs UDP.', 'Hex: 4 mein todo, convert, minus 8.'], exam: 'Har conversion dikhao, bytes likho.', yaad: 'Cut in fours, minus 8.' },
    gaali: { s: 'Phenk aur bhaag. UDP tera jaisa hai bc, koi zimmedari nahi.', story: 'TCP registered post, UDP chillana.', words: [['Datagram', 'Packet.'], ['Pseudo-header', 'IP wala jugaad.'], ['Ephemeral', 'Temporary.']], how: ['4 mein tod.', 'Convert kar.', '8 minus kar.'], exam: '10 marks ka option hai, aasan wala. Chhod mat, gadhe.', yaad: '69, 13, 88, 80.' }
  }
},
{
  id: 'c3-dns', unit: 3, title: 'DNS (and SNMP)', marks: '2 / 5', mins: 18, pyq: 'Q3 · 2M', imp: true,
  q: 'Discuss the primary purpose of the Domain Name System (DNS). Explain the domain name space, zones, root/primary/secondary servers and name resolution (recursive and iterative). Briefly explain SNMP. <i>(PYQ 2025-26 · Q3 · 2M)</i>',
  simple: `<p><b>DNS</b> is the <b>phonebook of the Internet</b>: it maps human names (www.google.com) to IP addresses (142.250.x.x), because computers talk with numbers and humans remember names.</p>
<ul><li>Names form an inverted <b>tree</b>: root → TLD (.com, .in) → second level (google) → subdomains.</li><li><b>Resolution</b>: your resolver asks root → TLD → authoritative server, recursively or iteratively.</li></ul>`,
  learn: [
    { title: 'Purpose', body: `<p>Translate domain names into IP addresses (and back, via the inverse domain). Distributed, hierarchical, so no single server holds everything. Runs over <b>UDP port 53</b> (TCP for zone transfers).</p>` },
    { title: 'Name space', body: `<p>Flat or hierarchical; DNS is hierarchical. Each node has a <b>label</b> (max 63 characters); the <b>domain name</b> is the sequence of labels up to the root. <b>FQDN</b> ends at the root (challenger.atc.fhda.edu.); <b>PQDN</b> does not. A <b>domain</b> is a subtree.</p>` },
    { title: 'Servers and zones', body: `<p><b>Zone</b>: what a server is responsible for. <b>Root server</b>: zone = whole tree. <b>Primary server</b>: stores the zone file it is authoritative for. <b>Secondary server</b>: copies the zone from the primary (zone transfer). DNS in the Internet: generic domains (.com, .edu), country domains (.in, .us), inverse domain (in-addr.arpa).</p>` },
    { title: 'Resolution, SNMP', body: `<p><b>Recursive</b>: the local server does all the work and returns the answer or an error. <b>Iterative</b>: each server returns the address of the next server to ask. <b>SNMP</b> (Simple Network Management Protocol, UDP 161/162): manager and agents; uses SMI and MIB; GetRequest, SetRequest, Trap.</p>` }
  ],
  short: `<p>The primary purpose of <b>DNS</b> is to translate human-readable domain names (e.g. www.google.com) into machine-readable IP addresses, so users don't have to remember numbers. It is a distributed, hierarchical database (root, TLD, authoritative servers), often called the phonebook of the Internet; it uses UDP port 53.</p>`,
  answer: `<h3>Domain Name System</h3><p>DNS is a decentralized naming system and an application-layer protocol that translates human-readable domain names into machine-readable IP addresses.</p>
<p><b>Purpose:</b> computers communicate using numerical IP addresses, but it is impractical for humans to memorize them for every website. DNS bridges this gap by mapping memorable names to exact network locations; hence it is called the <b>"phonebook of the Internet"</b>.</p>
<h3>Domain name space</h3><p>Names are organized in an inverted tree. Each node has a <b>label</b> (max 63 characters); the root label is empty. A <b>domain name</b> is the sequence of labels from a node up to the root, separated by dots. A <b>domain</b> is a subtree of the name space.<br><b>FQDN</b> (fully qualified): contains the full name of the host, ends at the root, e.g. challenger.atc.fhda.edu.<br><b>PQDN</b> (partially qualified): starts from a node but does not reach the root.</p>
<h3>Distribution of the name space</h3><ul><li><b>Hierarchy of name servers</b>: root server → .com / .edu / .in servers → organisation servers.</li><li><b>Zone</b>: the part of the tree a server is responsible for.</li><li><b>Root server</b>: a server whose zone is the whole tree; refers queries to TLD servers.</li><li><b>Primary server</b>: stores the zone file it has authority for.</li><li><b>Secondary server</b>: transfers the complete zone information from the primary and stores it on its local disk.</li></ul>
<h3>DNS in the Internet</h3><p>(i) <b>Generic domains</b> (.com, .edu, .org, .gov), (ii) <b>country domains</b> (.in, .us, .uk: two-character country abbreviations), (iii) <b>inverse domain</b> (in-addr.arpa: maps an address to a name).</p>
<h3>Resolution</h3><p>Mapping a name to an address is <b>name-address resolution</b>.<br><b>Recursive resolution</b>: the client asks its local server, which (if it doesn't know) asks the root, then the TLD, then the authoritative server, and returns the final mapping or an error.<br><b>Iterative resolution</b>: a server that doesn't know the mapping sends back the IP address of the next server to ask; the client queries each in turn.</p>
<p>Typical lookup: browser → DNS recursor (ISP) → root name server → TLD name server (.com) → authoritative name server → IP returned → browser connects.</p>
<h3>SNMP</h3><p>Simple Network Management Protocol manages devices on an IP network. A <b>manager</b> (station) controls <b>agents</b> (on routers, switches). Uses <b>SMI</b> (naming/types) and <b>MIB</b> (management information base). Messages: GetRequest, GetNextRequest, SetRequest, Response, Trap. Runs on UDP ports 161 (agent) and 162 (traps).</p>`,
  dg: [
    { tree: { t: 'Root', tone: 'a', kids: [{ t: 'edu', tone: 'u1', kids: [{ t: 'fhda', kids: [{ t: 'atc', kids: ['challenger'] }] }] }, { t: 'com', tone: 'u2', kids: ['google', 'mhhe'] }, { t: 'in', tone: 'u3', kids: ['ac'] }, { t: 'arpa', s: 'inverse', tone: 'dim' }] } },
    { h: 'Lookup path' },
    { flow: [{ t: 'Browser', tone: 'dim' }, { t: 'Resolver', s: 'ISP', tone: 'u1' }, { t: 'Root', tone: 'a' }, { t: 'TLD .com', tone: 'u2' }, { t: 'Authoritative', s: 'returns IP', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'DNS mainly uses', o: ['TCP port 80', 'UDP port 53', 'UDP port 69', 'TCP port 21'], a: 1, why: 'Queries go over UDP port 53.' },
    { q: 'Max length of a DNS label', o: ['32', '63', '127', '255'], a: 1, why: 'Each label is at most 63 characters.' },
    { q: 'The server that copies a zone from another is the', o: ['Root server', 'Primary server', 'Secondary server', 'Resolver'], a: 2, why: 'Secondary servers get the zone by zone transfer.' }
  ],
  rev: ['DNS: name → IP; "phonebook of the Internet"; UDP 53', 'Inverted tree; label ≤ 63 chars; FQDN ends at root, PQDN doesn\'t', 'Zone; root, primary, secondary servers', 'Generic, country, inverse (in-addr.arpa) domains', 'Recursive (server does the work) vs iterative (client follows referrals)', 'SNMP: manager + agents, MIB/SMI, UDP 161/162'],
  trick: 'Lookup chain: <b>"Really Rich Teens Avoid"</b>: Resolver, Root, TLD, Authoritative.',
  easy: {
    en: { s: 'DNS turns website names into IP numbers, like contacts turning names into phone numbers.', story: 'You save "Mom" in contacts, not her number. DNS is the Internet\'s contact list, split across many offices: the root knows where .com lives, .com knows where google lives, google knows its own IP.', words: [['TLD', 'Top-level domain like .com or .in.'], ['Authoritative server', 'The one that owns the answer.'], ['Resolver', 'Your ISP\'s DNS helper.']], how: ['Purpose in 2 lines (2-mark answer).', 'Tree diagram.', 'Servers and zones.', 'Recursive vs iterative.'], exam: '2 marks: purpose + phonebook line + port 53. 5 marks: add tree + resolution.', yaad: 'Resolver → Root → TLD → Authoritative.' },
    bhai: { s: 'DNS website ke naam ko IP number mein badalta hai, contacts jaisa.', story: '"Mummy" save karte ho, number nahi. Root ko pata .com kahan, .com ko pata google kahan, google ko apna IP.', words: [['TLD', '.com, .in.'], ['Authoritative', 'Asli jawab wala.'], ['Resolver', 'ISP ka helper.']], how: ['Purpose 2 line.', 'Tree.', 'Servers.', 'Recursive vs iterative.'], exam: '2 marks: purpose + phonebook + port 53.', yaad: 'Resolver, Root, TLD, Authoritative.' },
    gaali: { s: 'Naam se number. Contacts jaisa. Itna toh aata hoga bc.', story: 'Mummy ka number yaad nahi, naam save hai. DNS wahi hai.', words: [['TLD', '.com.'], ['Authoritative', 'Asli wala.'], ['Resolver', 'Beech wala.']], how: ['Purpose likh.', 'Tree bana.'], exam: 'Last year 2 marks. Phonebook likh de gadhe.', yaad: 'Port 53.' }
  }
},
{
  id: 'c3-app', unit: 3, title: 'Application Protocols: WWW, HTTP, FTP, Email, TELNET/SSH, DHCP', marks: '2 / 5', mins: 20, pyq: 'Q5 · 2M', imp: true,
  q: 'Memorize the term WWW. Explain HTTP, FTP (and TFTP, SFTP), electronic mail (SMTP, POP3, IMAP), TELNET/SSH and DHCP. <i>(PYQ 2025-26 · Q5 · 2M)</i>',
  simple: `<ul><li><b>WWW</b> (World Wide Web, Tim Berners-Lee 1989): a distributed client-server service; a <b>browser</b> fetches linked <b>web pages</b> from servers using <b>HTTP</b> and URLs.</li><li><b>HTTP</b>: port 80 (HTTPS 443); stateless; GET/POST.</li><li><b>FTP</b>: file transfer, ports 20 (data) + 21 (control).</li><li><b>Email</b>: SMTP sends (25), POP3 (110) / IMAP (143) read.</li><li><b>TELNET</b> (23) remote login; <b>SSH</b> (22) secure version. <b>DHCP</b> gives IP addresses automatically.</li></ul>`,
  learn: [
    { title: 'WWW', body: `<p>A distributed client/server service in which a client using a browser accesses a service on servers spread over many sites. A browser has a <b>controller</b> (takes input), <b>client protocols</b> (HTTP, FTP) and <b>interpreters</b> (HTML, Java, JavaScript). Pages are named by <b>URLs</b> and linked by hypertext.</p>` },
    { title: 'HTTP', body: `<p>Uses TCP port 80 (HTTPS = HTTP + SSL/TLS on 443). HTTP/1.0 non-persistent (one object per connection), HTTP/1.1 persistent. Methods: GET, POST, HEAD, PUT, DELETE, CONNECT. Stateless (cookies add state). Status codes 200, 301, 404, 500.</p>` },
    { title: 'FTP, TFTP, SFTP', body: `<p><b>FTP</b>: two connections: control (21, persistent) and data (20); reliable, stateful. <b>TFTP</b>: trivial, uses UDP port 69, no authentication. <b>SFTP</b>: secure file transfer over SSH.</p>` },
    { title: 'Email, TELNET, DHCP', body: `<p>Email components: <b>user agent</b> (compose, read, reply, forward, mailboxes), <b>MTA</b> (transfers mail using SMTP), mailbox, spool file. Envelope (MAIL FROM, RCPT TO) + message (header + body). Retrieve with POP3 (download) or IMAP (keep on server). <b>TELNET</b>: remote login (plain text); SSH encrypts. <b>DHCP</b>: static or dynamic allocation of IP address, mask, gateway, DNS.</p>` }
  ],
  short: `<p><b>WWW</b> (World Wide Web) is a distributed client-server information system, created by Tim Berners-Lee in 1989, in which a browser retrieves linked hypertext documents (web pages, identified by URLs) from web servers using HTTP.</p>`,
  answer: `<h3>WWW (World Wide Web)</h3><p>The WWW today is a distributed client/server service in which a client using a browser can access a service using a server; services are distributed over many locations called sites. Proposed by Tim Berners-Lee (CERN, 1989).</p><p><b>Browser</b> = ① controller (receives input from keyboard/mouse and uses client programs), ② client protocols (HTTP, FTP), ③ interpreters (HTML, Java, JavaScript). Documents are static, dynamic or active; addressed by <b>URL</b> (protocol://host:port/path).</p>
<h3>HTTP</h3><ul><li>Port 80; uses TCP for reliability. HTTPS (port 443) adds SSL/TLS encryption.</li><li>HTTP/1.0 non-persistent; HTTP/1.1 persistent connections.</li><li>Commands: HEAD, GET, POST, PUT, DELETE, CONNECT.</li><li>Stateless: each request is independent.</li></ul>
<h3>FTP, TFTP, SFTP</h3><ul><li><b>FTP</b>: port 20 (data), port 21 (control). The control connection is persistent; the data connection opens per file. Reliable and stateful.</li><li><b>TFTP</b>: simple protocol for transferring files; uses UDP, port 69; no authentication.</li><li><b>SFTP</b>: secure version of FTP; transfers data over a Secure Shell (SSH) stream.</li></ul>
<h3>Electronic mail</h3><p>Components: <b>User Agent</b> (program to send and receive mail: compose, read, reply, forward, handle mailboxes), <b>MTA</b> (Message Transfer Agent: transfers mail using SMTP, port 25), <b>mailbox</b> (stores received mail), <b>spool file</b> (mails waiting to be sent).<br>Format: <b>envelope</b> (MAIL FROM, RCPT TO) + <b>message</b> (header: From, To, Date, Subject; body).<br>Access: <b>POP3</b> (port 110, downloads and usually deletes) and <b>IMAP</b> (port 143, keeps mail on the server, folders, sync).</p>
<h3>TELNET / SSH</h3><p><b>TELNET</b> (TErminaL NETwork, port 23): TCP/IP protocol for remote login; the terminal driver passes keystrokes to the remote OS. Sends plain text. <b>SSH</b> (port 22): encrypted remote login and command execution.</p>
<h3>DHCP</h3><p>Dynamic Host Configuration Protocol maps physical to logical addresses: <b>static allocation</b> (a client always gets a fixed address) and <b>dynamic allocation</b> (lease from a pool, needed when a host moves between networks). Process: Discover, Offer, Request, Acknowledge (DORA).</p>`,
  dg: [
    { h: 'Ports to remember' },
    { cells: ['FTP 20/21', 'SSH 22', 'TELNET 23', 'SMTP 25', 'DNS 53', 'TFTP 69', 'HTTP 80', 'POP3 110', 'IMAP 143', 'SNMP 161', 'HTTPS 443'] },
    { h: 'Email path' },
    { flow: [{ t: 'Alice UA', tone: 'u1' }, { t: 'MTA client', s: 'SMTP', tone: 'a' }, { t: 'MTA server', tone: 'a' }, { t: 'Mailbox', tone: 'u2' }, { t: 'Bob UA', s: 'POP3 / IMAP', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'FTP control connection port', o: ['20', '21', '22', '23'], a: 1, why: '21 = control, 20 = data.' },
    { q: 'Which protocol keeps mail on the server?', o: ['POP3', 'IMAP', 'SMTP', 'TFTP'], a: 1, why: 'IMAP syncs folders while keeping mail on the server.' },
    { q: 'TFTP runs over', o: ['TCP', 'UDP', 'SCTP', 'ICMP'], a: 1, why: 'Trivial FTP uses UDP port 69.' }
  ],
  rev: ['<b>WWW</b>: distributed client-server service; browser = controller + client protocols + interpreters; Tim Berners-Lee 1989', 'HTTP 80 / HTTPS 443; 1.0 non-persistent, 1.1 persistent; GET, POST…', 'FTP 20 data / 21 control · TFTP UDP 69 · SFTP over SSH', 'Email: UA, MTA (SMTP 25), mailbox, spool; POP3 110, IMAP 143', 'TELNET 23 (plain) vs SSH 22 (encrypted)', 'DHCP: static/dynamic; DORA'],
  trick: 'Ports: <b>"20-21 FTP, 22 SSH, 23 TELNET, 25 SMTP"</b> count up together; <b>53</b> DNS, <b>69</b> TFTP, <b>80</b> web.',
  easy: {
    en: { s: 'Each app protocol is one service: web (HTTP), files (FTP), mail (SMTP/POP/IMAP), remote login (TELNET/SSH), auto IP (DHCP).', story: 'The web is a giant library where every book (page) has an address (URL) and links to other books; your browser is the librarian who fetches them using HTTP.', words: [['URL', 'Address of a web resource.'], ['MTA', 'Mail transfer agent (SMTP).'], ['Persistent', 'One connection reused for many objects.']], how: ['WWW definition (2-mark answer).', 'HTTP points.', 'FTP family.', 'Email components + POP vs IMAP.', 'TELNET, DHCP.'], exam: 'For "memorize the term WWW": definition + client-server + browser + HTTP/URL in 4–5 lines.', yaad: '20-21-22-23-25, 53, 69, 80.' },
    bhai: { s: 'Har protocol ek service: web, files, mail, remote login, auto IP.', story: 'Web = badi library, har kitaab ka address (URL), browser librarian jo HTTP se laata hai.', words: [['URL', 'Web ka address.'], ['MTA', 'Mail bhejne wala.'], ['Persistent', 'Ek connection kai baar.']], how: ['WWW definition.', 'HTTP.', 'FTP.', 'Email.', 'TELNET, DHCP.'], exam: 'WWW: definition + browser + HTTP + URL.', yaad: 'Ports ratt lo.' },
    gaali: { s: 'Web, file, mail, login, IP. Paanch kaam bc.', story: 'Library aur librarian. Tu library kabhi gaya nahi hoga.', words: [['URL', 'Address.'], ['MTA', 'Mail wala.'], ['Persistent', 'Ek hi connection.']], how: ['Ports ratt.', 'Definition likh.'], exam: 'WWW 2 marks free the last year, gadhe.', yaad: '21, 25, 53, 80.' }
  }
},
{
  id: 'c3-crypto', unit: 3, title: 'Security Attacks & Cryptography: Symmetric vs Asymmetric', marks: '5', mins: 20, pyq: 'Q9 · 5M', imp: true,
  q: 'Examine the term cryptography. Analyze the working of symmetric and asymmetric encryption. Also explain security attacks, types of ciphers and security services. <i>(PYQ 2025-26 · Q9 · 5M)</i>',
  simple: `<p><b>Cryptography</b> = the science of transforming messages to make them secure and immune to attack.</p>
<ul><li><b>Plaintext</b> → (encryption with a key) → <b>ciphertext</b> → (decryption) → plaintext.</li><li><b>Symmetric</b> (secret key): the same shared key encrypts and decrypts (DES, AES). Fast; key sharing is the problem.</li><li><b>Asymmetric</b> (public key): encrypt with the receiver's <b>public key</b>, decrypt with their <b>private key</b> (RSA). No shared secret; slower.</li></ul>`,
  learn: [
    { title: 'Components', body: `<p><b>Plaintext</b>: original message. <b>Ciphertext</b>: transformed message. <b>Cipher</b>: encryption/decryption algorithm. <b>Key</b>: a set of numbers the cipher operates on.</p>` },
    { title: 'Symmetric key', body: `<p>Alice and Bob share one secret key. Alice encrypts the plaintext with it, Bob decrypts with the same key. Fast, good for bulk data (AES, DES, 3DES). Problems: secure key distribution; n users need n(n−1)/2 keys.</p>` },
    { title: 'Asymmetric key', body: `<p>Two keys: a <b>public key</b> announced to everyone and a <b>private key</b> kept by the receiver. Alice encrypts with Bob's public key; only Bob's private key can decrypt. RSA, Diffie-Hellman, ECC. Solves key distribution; slower; also enables digital signatures.</p>` },
    { title: 'Attacks, ciphers, services', body: `<p><b>Attacks</b>: passive (eavesdropping, traffic analysis) and active (masquerade, replay, modification, denial of service). <b>Ciphers</b>: substitution (Caesar, monoalphabetic, polyalphabetic), transposition, stream vs block. <b>Services</b>: confidentiality, integrity, authentication, non-repudiation, entity authentication.</p>` }
  ],
  short: `<p><b>Cryptography</b> is the science of transforming messages to make them secure. In <b>symmetric</b> encryption both parties use the same secret key (fast, e.g. AES). In <b>asymmetric</b> encryption the sender encrypts with the receiver's public key and the receiver decrypts with its private key (e.g. RSA), avoiding the need to share a secret.</p>`,
  answer: `<h3>Cryptography</h3><p>Cryptography refers to the science of transforming messages to make them secure and immune to attack.</p><p><b>Components:</b> plaintext (original message before transformation), ciphertext (message after transformation), cipher (encryption and decryption algorithm), key (a set of numbers the cipher operates on).</p><p>Sender: plaintext → <b>encryption</b> → ciphertext → <b>decryption</b> → plaintext at the receiver.</p>
<h3>Types</h3><p><b>1. Symmetric-key (secret-key) cryptography</b>: the same key is used by both parties. The sender uses this key to encrypt data and the receiver uses it to decrypt.<br>Working: Alice and Bob share a secret key K → Alice computes C = E<sub>K</sub>(P) → sends C → Bob computes P = D<sub>K</sub>(C).<br>Examples: DES, 3DES, AES.<br>Adv: fast, efficient for large data. Disadv: key must be shared securely; many keys for many users (n(n−1)/2).</p>
<p><b>2. Asymmetric-key (public-key) cryptography</b>: two keys, a <b>private key</b> kept by the receiver and a <b>public key</b> announced to the public.<br>Working: Bob publishes his public key → Alice encrypts C = E<sub>Bob-public</sub>(P) → only Bob's private key decrypts P = D<sub>Bob-private</sub>(C).<br>Examples: RSA, Diffie-Hellman, ECC.<br>Adv: no secret sharing, supports digital signatures and non-repudiation. Disadv: slower, larger keys.</p>
<table class="tbl"><tr><th>Symmetric</th><th>Asymmetric</th></tr><tr><td>One shared secret key</td><td>Public + private key pair</td></tr><tr><td>Fast</td><td>Slow</td></tr><tr><td>Key distribution problem</td><td>Public key can be shared openly</td></tr><tr><td>Confidentiality</td><td>Confidentiality, authentication, non-repudiation</td></tr><tr><td>AES, DES</td><td>RSA, ECC</td></tr></table>
<h3>Security attacks</h3><p><b>Passive</b>: release of message contents (eavesdropping), traffic analysis. <b>Active</b>: masquerade, replay, modification of messages, denial of service.</p>
<h3>Types of ciphers</h3><p><b>Substitution</b> (replace symbols: Caesar shift, monoalphabetic, polyalphabetic like Vigenère), <b>transposition</b> (rearrange positions), <b>stream</b> (bit by bit) vs <b>block</b> (fixed-size blocks: DES 64-bit, AES 128-bit).</p>
<h3>Security services</h3><p>Message: <b>confidentiality</b> (encrypt at sender, decrypt at receiver), <b>integrity</b> (data arrives exactly as sent; hash → message digest), <b>authentication</b> (receiver is sure of the sender's identity), <b>non-repudiation</b> (the sender cannot deny sending). Entity: <b>entity authentication</b> (one party proves its identity to another, e.g. challenge-response with R<sub>B</sub>).</p>`,
  dg: [
    { h: 'Symmetric' },
    { flow: [{ t: 'Plaintext', tone: 'u1' }, { t: 'Encrypt', s: 'shared key K', tone: 'a' }, { t: 'Ciphertext', tone: 'warn' }, { t: 'Decrypt', s: 'same key K', tone: 'a' }, { t: 'Plaintext', tone: 'ok' }] },
    { h: 'Asymmetric' },
    { flow: [{ t: 'Plaintext', tone: 'u1' }, { t: 'Encrypt', s: 'Bob\'s PUBLIC key', tone: 'u2' }, { t: 'Ciphertext', tone: 'warn' }, { t: 'Decrypt', s: 'Bob\'s PRIVATE key', tone: 'u3' }, { t: 'Plaintext', tone: 'ok' }] },
    { tree: { t: 'Security services', tone: 'a', kids: [{ t: 'Message', kids: ['Confidentiality', 'Integrity', 'Authentication', 'Non-repudiation'] }, { t: 'Entity', kids: ['Authentication'] }] } }
  ],
  quiz: [
    { q: 'In public-key encryption, Alice encrypts a message to Bob with', o: ['Alice\'s private key', 'Bob\'s public key', 'Bob\'s private key', 'A shared key'], a: 1, why: 'Only Bob\'s private key can then decrypt it.' },
    { q: 'AES is', o: ['Asymmetric', 'Symmetric', 'A hash', 'A signature'], a: 1, why: 'AES uses one shared secret key.' },
    { q: 'Eavesdropping is a', o: ['Passive attack', 'Active attack', 'DoS', 'Replay'], a: 0, why: 'It only reads, doesn\'t change data.' }
  ],
  rev: ['Cryptography: plaintext → cipher + key → ciphertext', 'Symmetric: one shared key; fast; key distribution problem; AES/DES', 'Asymmetric: encrypt with receiver\'s <b>public</b>, decrypt with <b>private</b>; RSA; slower', 'Attacks: passive (eavesdrop, traffic analysis) vs active (masquerade, replay, modification, DoS)', 'Ciphers: substitution, transposition; stream vs block', 'Services: confidentiality, integrity, authentication, non-repudiation'],
  trick: 'Asymmetric: <b>"Public locks, Private unlocks."</b> Anyone can lock the box with Bob\'s padlock; only Bob has the key.',
  easy: {
    en: { s: 'Lock the message so only the right person can read it: one shared key, or a public lock with a private key.', story: 'Symmetric is a diary with one key you and your best friend both have copies of. Asymmetric is Bob handing out open padlocks: anyone can snap one shut on a box, but only Bob\'s key opens it.', words: [['Key', 'Secret number used by the cipher.'], ['Ciphertext', 'The scrambled message.'], ['Non-repudiation', 'Sender can\'t deny sending.']], how: ['Define cryptography + 4 components.', 'Symmetric: diagram + working + example.', 'Asymmetric: diagram + working + example.', 'Comparison table.'], exam: 'PYQ "analyze the working": two flow diagrams + steps with E/D notation + table.', yaad: 'Public locks, private unlocks.' },
    bhai: { s: 'Message pe taala: ya ek shared chaabi, ya public taala + private chaabi.', story: 'Symmetric = diary, dono ke paas chaabi. Asymmetric = Bob khule taale baantta hai, koi bhi band kar sakta, kholega sirf Bob.', words: [['Key', 'Secret number.'], ['Ciphertext', 'Ulta-pulta message.'], ['Non-repudiation', 'Mukar nahi sakta.']], how: ['Define + components.', 'Symmetric diagram.', 'Asymmetric diagram.', 'Table.'], exam: 'Do diagrams + steps + table.', yaad: 'Public band, private khole.' },
    gaali: { s: 'Taala laga message pe bc. Ek chaabi ya do chaabi.', story: 'Diary aur Bob ke taale. Itna seedha hai.', words: [['Key', 'Chaabi.'], ['Ciphertext', 'Kachra dikhne wala message.'], ['Non-repudiation', 'Mukarna mana.']], how: ['Diagram bana.', 'Table bana.'], exam: 'Last year 5 marks. Diagram ke bina mat likhna, gadhe.', yaad: 'Public locks, private unlocks.' }
  }
},
{
  id: 'c3-firewall', unit: 3, title: 'Digital Signatures, Firewalls, IDS & IPSec', marks: '2 / 5', mins: 18, pyq: 'Q4 · 2M', imp: true,
  q: 'Describe how a firewall operates to protect a network from unauthorized access. Explain digital signatures, types/generations of firewalls, IDS and IPSec. <i>(PYQ 2025-26 · Q4 · 2M)</i>',
  simple: `<ul><li><b>Firewall</b>: a hardware/software security device between a trusted internal network and the untrusted Internet. It <b>inspects every packet</b> against predefined <b>rules</b> (IP, port, protocol, connection state) and allows or blocks it.</li><li><b>Digital signature</b>: hash the message, encrypt the hash with the sender's <b>private key</b>; anyone verifies with the public key → authentication, integrity, non-repudiation.</li><li><b>IDS</b> detects attacks; <b>IPSec</b> secures IP packets (AH, ESP).</li></ul>`,
  learn: [
    { title: 'How a firewall works', body: `<p>Sits at the boundary. Each incoming and outgoing packet is checked against an ordered rule list (allow/deny by source/destination IP, port, protocol, state); default deny. Logs and alerts. Can also do NAT and VPN.</p>` },
    { title: 'Generations and types', body: `<p>1st gen <b>packet filtering</b>: checks IP and TCP headers of each packet (network and transport layers); can block an IP or a whole network. 2nd gen <b>stateful inspection</b>: tracks connection state. 3rd gen <b>application-layer</b> (proxy): filters on content at any OSI layer. Host-based (software on each node) vs network-based (protects the whole network). Cloud firewalls (e.g. Magic Firewall) guard against SQL injection and more.</p>` },
    { title: 'Digital signature', body: `<p>Sender: message → hash function → digest → encrypt with <b>sender's private key</b> = signature; send message + signature. Receiver: decrypt signature with the sender's <b>public key</b>, hash the message, compare. Match → authentic and unaltered. Gives authentication, integrity, non-repudiation.</p>` },
    { title: 'IDS and IPSec', body: `<p><b>IDS</b> (Intrusion Detection System): monitors traffic for suspicious activity; signature-based (known patterns) or anomaly-based; NIDS (network) vs HIDS (host); alerts only (IPS blocks). <b>IPSec</b>: secures IP at the network layer; <b>AH</b> (authentication, integrity) and <b>ESP</b> (encryption + authentication); <b>transport</b> and <b>tunnel</b> modes; used for VPNs.</p>` }
  ],
  short: `<p>A <b>firewall</b> is a hardware or software security device placed between a trusted internal network and an untrusted external network. It monitors all incoming and outgoing packets and allows or blocks them according to predefined rules (source/destination IP, port, protocol, connection state), so unauthorized access is denied.</p>`,
  answer: `<h3>Firewall</h3><p>A firewall is a hardware- or software-based network security device that monitors and controls incoming and outgoing traffic based on predefined rules. It separates the <b>internal (private, trusted)</b> network from the <b>external (public, untrusted)</b> network.</p>
<p><b>How it operates:</b> every packet crossing the boundary is compared with an ordered rule set (source/destination IP, port number, protocol, direction, connection state). If a rule allows it, it passes; otherwise it is dropped (default deny). Firewalls log traffic, raise alerts and can hide internal addresses (NAT).</p>
<h3>Firewall generations</h3><table class="tbl"><tr><th>1st generation</th><th>2nd generation</th><th>3rd generation</th></tr><tr><td>Packet-filtering firewall</td><td>Stateful inspection firewall</td><td>Application-layer firewall</td></tr><tr><td>Checks the IP header and TCP header of each packet</td><td>Determines the connection state of packets</td><td>Can filter packets at any OSI layer (content-aware)</td></tr><tr><td>Works on network and transport layers; can block an IP address or a whole network</td><td>Keeps track of the state of network connections travelling across it</td><td>Proxy; inspects application data</td></tr></table>
<h3>Types</h3><p><b>Host-based firewall</b>: installed on each network node; controls each incoming and outgoing packet; software-based.<br><b>Network-based firewall</b>: functions at the network level; protects the internal network by filtering traffic using predefined rules.<br><b>Cloud firewall</b> (e.g. Magic Firewall): protection against a wide range of threats such as SQL injection.<br><b>Advantages</b>: protection from unauthorized access, prevention of malware and other threats, monitoring of network activity, network segmentation.</p>
<h3>Digital signature</h3><p>A mathematical technique used to validate the authenticity and integrity of a digital document, message or software.</p><p><b>Sender's side:</b> data → hashing function → message digest → encrypted with the <b>sender's private key</b> = digital signature; sent with the data (the data itself may be encrypted with the receiver's public key).<br><b>Receiver's side:</b> decrypts the signature with the sender's public key, re-hashes the data and compares.<br><b>Importance:</b> message authentication, data integrity, privacy, <b>non-repudiation</b> (no party can deny that it sent or received a message).</p>
<h3>IDS</h3><p>An Intrusion Detection System monitors network or host activity for malicious behaviour or policy violations and raises alerts. Signature-based (known attack patterns) and anomaly-based (deviation from normal). NIDS vs HIDS.</p>
<h3>IPSec</h3><p>A suite of protocols securing communication at the IP layer. <b>AH</b> (Authentication Header): source authentication and integrity. <b>ESP</b> (Encapsulating Security Payload): encryption plus authentication. Modes: <b>transport</b> (protects the payload) and <b>tunnel</b> (protects the whole packet; used in VPNs). Uses IKE for key exchange.</p>`,
  dg: [
    { h: 'Firewall at the boundary' },
    { flow: [{ t: 'Internal network', s: 'trusted / private', tone: 'ok' }, { t: 'Firewall', s: 'rules: IP · port · protocol · state', tone: 'a' }, { t: 'Internet', s: 'untrusted / public', tone: 'bad' }], both: true },
    { h: 'Digital signature' },
    { flow: [{ t: 'Message', tone: 'u1' }, { t: 'Hash', s: 'digest', tone: 'dim' }, { t: 'Encrypt', s: 'sender PRIVATE key', tone: 'u3' }, { t: 'Signature', tone: 'ok' }] },
    { grid: [{ t: '1st gen', s: 'packet filter', tone: 'u1' }, { t: '2nd gen', s: 'stateful', tone: 'u2' }, { t: '3rd gen', s: 'application layer', tone: 'u3' }] }
  ],
  quiz: [
    { q: 'A digital signature is created with the', o: ['Receiver\'s public key', 'Sender\'s private key', 'Shared secret', 'Receiver\'s private key'], a: 1, why: 'Only the sender has its private key, so the signature proves origin.' },
    { q: 'A firewall that tracks connection state is', o: ['Packet filter', 'Stateful inspection', 'Proxy', 'Host-based only'], a: 1, why: '2nd generation: stateful inspection.' },
    { q: 'IPSec\'s ESP provides', o: ['Only authentication', 'Encryption (and authentication)', 'Routing', 'Compression'], a: 1, why: 'Encapsulating Security Payload encrypts the payload.' }
  ],
  rev: ['Firewall: between trusted internal and untrusted external; checks every packet against rules; default deny', 'Generations: packet filter (IP/TCP headers) → stateful → application layer', 'Host-based vs network-based; benefits: block access, stop malware, monitor, segment', 'Digital signature: hash → encrypt with <b>sender\'s private key</b>; verify with public key; non-repudiation', 'IDS: detects (signature/anomaly; NIDS/HIDS) · IPSec: AH + ESP; transport/tunnel'],
  trick: 'Signature is the <b>reverse</b> of secrecy: <b>sign with private, verify with public</b> (secrecy: lock with public, open with private).',
  easy: {
    en: { s: 'A firewall is the security guard at the gate with a rule book; a digital signature is your unforgeable seal on a document.', story: 'The college gate guard checks every ID card against a list: students in, outsiders out, delivery boys only to the canteen. A digital signature is like a wax seal only you own: anyone can recognise it, nobody can fake it.', words: [['Rule set', 'Allow/deny list of the firewall.'], ['Digest', 'Short hash of a message.'], ['VPN', 'Secure tunnel over the Internet (IPSec).']], how: ['Define firewall (2-mark answer).', 'Operation: rules, allow/deny.', 'Generations table + types.', 'Digital signature steps.', 'IDS, IPSec one paragraph each.'], exam: '2 marks: definition + "checks each packet against rules; trusted vs untrusted" + a tiny diagram.', yaad: 'Sign private, verify public.' },
    bhai: { s: 'Firewall = gate pe guard rule book ke saath; digital signature = teri asli mohar.', story: 'College guard ID card check karta, list ke hisaab se andar ya bahar. Signature = tera wax seal, sab pehchaante, koi nakli nahi bana sakta.', words: [['Rule set', 'Allow/deny list.'], ['Digest', 'Message ka hash.'], ['VPN', 'Secure tunnel.']], how: ['Firewall define.', 'Rules.', 'Generations.', 'Signature steps.', 'IDS, IPSec.'], exam: '2 marks: definition + rules + diagram.', yaad: 'Sign private, verify public.' },
    gaali: { s: 'Gate ka guard aur teri mohar. Bas itna bc.', story: 'Guard tujhe bhi andar nahi aane deta bina ID ke.', words: [['Rules', 'Allow/deny.'], ['Digest', 'Hash.'], ['VPN', 'Tunnel.']], how: ['Definition likh.', 'Diagram bana.'], exam: 'Last year 2 marks. Trusted vs untrusted likh, gadhe.', yaad: 'Sign private.' }
  }
},
{
  id: 'c3-case', unit: 3, title: 'Case Studies: Campus Network, Campus Wi-Fi, Drone Networks', marks: '5 / 10', mins: 15,
  q: 'Case studies: (1) design and implementation of a Campus Area Network (CAN) for a university; (2) Wi-Fi network deployment in educational institutions; (3) drone communication networks.',
  simple: `<ul><li><b>CAN</b>: a university network linking buildings with a <b>3-tier design</b>: core, distribution, access; fibre backbone, VLANs per department, firewall at the edge, redundancy.</li><li><b>Campus Wi-Fi</b>: site survey, AP placement and channel planning, controller-based management, WPA2/WPA3-Enterprise, captive portal, bandwidth limits.</li><li><b>Drone networks</b>: UAVs talking drone-to-drone and drone-to-ground (FANETs); high mobility, changing topology, low latency and security needs.</li></ul>`,
  learn: [
    { title: 'Campus Area Network design', body: `<p>Requirements: thousands of users, labs, hostels, admin, Wi-Fi. <b>Hierarchical model</b>: core (high-speed L3 switches), distribution (per building, routing/VLANs, ACLs), access (switches/APs for users). Fibre between buildings, Cat6 inside. IP plan with subnetting per department, DHCP, DNS, firewall/IDS at the Internet edge, redundant links, monitoring with SNMP.</p>` },
    { title: 'Wi-Fi in institutions', body: `<p>Steps: needs assessment → <b>site survey</b> (heat maps) → AP placement for coverage and capacity → channel planning (non-overlapping 1/6/11 at 2.4 GHz, more at 5 GHz) → wireless controller → security (WPA2/WPA3-Enterprise with 802.1X/RADIUS, guest SSID, captive portal) → QoS and bandwidth limits → testing and monitoring. Challenges: interference, density in lecture halls, roaming.</p>` },
    { title: 'Drone communication', body: `<p>UAV networks: drone-to-drone (FANET), drone-to-ground station, drone-to-satellite/cellular. Uses: delivery, surveillance, disaster relief, agriculture. Challenges: high mobility and changing topology, limited battery, latency for control, interference, security (jamming, spoofing). Solutions: mesh routing, 4G/5G links, encryption, swarm coordination.</p>` }
  ],
  short: `<p>A <b>campus area network</b> uses a hierarchical core-distribution-access design with a fibre backbone, VLANs per department, subnetted IP plan, and a firewall at the edge. <b>Campus Wi-Fi</b> needs a site survey, AP and channel planning, a controller and WPA2/WPA3-Enterprise security. <b>Drone networks</b> (FANETs) connect UAVs to each other and to ground stations, coping with high mobility, latency and security threats.</p>`,
  answer: `<h3>Case study 1: Campus Area Network (CAN) for a university</h3><p><b>Goal:</b> connect academic blocks, labs, library, hostels and administration with reliable, secure, scalable connectivity.</p><ol><li><b>Requirement analysis</b>: number of users/devices per building, applications (LMS, video lectures, labs), growth.</li><li><b>Topology</b>: hierarchical (star of stars): <b>core layer</b> (redundant high-speed L3 switches in the data centre), <b>distribution layer</b> (one per building: inter-VLAN routing, ACLs), <b>access layer</b> (switches and Wi-Fi APs for end users).</li><li><b>Media</b>: optical fibre backbone between buildings; Cat6 twisted pair inside buildings.</li><li><b>Addressing</b>: private IP range (10.0.0.0/8) subnetted per department/VLAN; DHCP and DNS servers.</li><li><b>Security</b>: firewall and IDS at the Internet edge, VLAN isolation, authentication (802.1X).</li><li><b>Reliability</b>: redundant links and power, link aggregation; monitoring with SNMP.</li></ol>
<h3>Case study 2: Wi-Fi network deployment in educational institutions</h3><ol><li><b>Site survey</b>: measure coverage, interference and user density (heat maps).</li><li><b>AP planning</b>: placement for coverage and capacity (lecture halls need more APs); 802.11ac/ax.</li><li><b>Channel planning</b>: non-overlapping channels (1, 6, 11 on 2.4 GHz; many on 5 GHz) to reduce co-channel interference.</li><li><b>Management</b>: central wireless LAN controller; seamless roaming.</li><li><b>Security</b>: WPA2/WPA3-Enterprise with 802.1X/RADIUS for students and staff; separate guest SSID with captive portal.</li><li><b>QoS</b>: bandwidth limits per user, priority for academic traffic; continuous monitoring.</li></ol><p>Challenges: high device density, interference, dead zones, security of open networks.</p>
<h3>Case study 3: Drone communication networks</h3><p>Drones (UAVs) form networks for delivery, surveillance, disaster management and agriculture.</p><ul><li><b>Links</b>: drone-to-drone (Flying Ad hoc Network, FANET), drone-to-ground control station, drone-to-cellular/satellite.</li><li><b>Challenges</b>: high mobility → rapidly changing topology; limited battery and payload; low latency for control; interference; security threats (jamming, GPS spoofing, hijacking).</li><li><b>Solutions</b>: mesh/ad hoc routing protocols, 4G/5G connectivity, encrypted control links, swarm coordination, edge computing.</li></ul>`,
  dg: [
    { h: 'CAN: three-tier design' },
    { tree: { t: 'Core', s: 'L3 switches · data centre · firewall to ISP', tone: 'a', kids: [{ t: 'Distribution', s: 'Block A', tone: 'u2', kids: ['Access switch', 'Wi-Fi AP'] }, { t: 'Distribution', s: 'Hostel', tone: 'u2', kids: ['Access switch', 'Wi-Fi AP'] }] } },
    { h: 'Campus Wi-Fi rollout' },
    { flow: [{ t: 'Site survey', tone: 'u1' }, { t: 'AP + channel plan', tone: 'u2' }, { t: 'Controller', tone: 'u3' }, { t: 'WPA3 / 802.1X', tone: 'a' }, { t: 'Monitor', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'The CAN layer that end users plug into', o: ['Core', 'Distribution', 'Access', 'Backbone'], a: 2, why: 'Access layer switches and APs serve users.' },
    { q: 'Non-overlapping 2.4 GHz Wi-Fi channels', o: ['1, 2, 3', '1, 6, 11', '2, 7, 12', '1, 5, 9'], a: 1, why: 'Channels 1, 6 and 11 do not overlap.' },
    { q: 'A network of drones talking to each other is a', o: ['VANET', 'FANET', 'WAN', 'PAN'], a: 1, why: 'Flying Ad hoc NETwork.' }
  ],
  rev: ['CAN: core / distribution / access; fibre backbone, Cat6 inside; VLANs + subnetting; firewall + IDS; redundancy; SNMP', 'Wi-Fi: site survey → AP + channel plan (1/6/11) → controller → WPA2/3-Enterprise, guest captive portal → QoS', 'Drones: FANET, drone-ground, drone-cellular; mobility, battery, latency, jamming/spoofing'],
  trick: 'CAN layers like a tree: <b>Core</b> = trunk, <b>Distribution</b> = branches, <b>Access</b> = leaves.',
  easy: {
    en: { s: 'Real designs: how you would wire a university, put Wi-Fi in it, and connect a swarm of drones.', story: 'Think of your own campus: the server room is the core, each block\'s switch room is distribution, and the switch/AP in your lab is access.', words: [['VLAN', 'Logical network separating departments.'], ['Site survey', 'Measuring signal before installing APs.'], ['FANET', 'Drones forming an ad hoc network.']], how: ['Requirements.', 'Design (diagram).', 'Addressing + security.', 'Challenges and solutions.'], exam: 'Treat it like a design answer: numbered steps + one diagram + challenges.', yaad: 'Trunk, branches, leaves.' },
    bhai: { s: 'Asli designs: university ka network, Wi-Fi, aur drones ka network.', story: 'Apna campus socho: server room = core, har block ka switch room = distribution, lab ka switch/AP = access.', words: [['VLAN', 'Department alag karne wala.'], ['Site survey', 'AP se pehle signal naapna.'], ['FANET', 'Drones ka network.']], how: ['Requirements.', 'Design.', 'Addressing + security.', 'Challenges.'], exam: 'Steps + diagram + challenges.', yaad: 'Tana, daaliyan, patte.' },
    gaali: { s: 'Campus ka network, Wi-Fi, drone. Bas design kar bc.', story: 'Server room core, block distribution, lab access. Tera Wi-Fi hostel mein kyun nahi chalta, yahi wajah hai.', words: [['VLAN', 'Alag network.'], ['Survey', 'Pehle naap.'], ['FANET', 'Drone gang.']], how: ['Steps likh.', 'Diagram bana.'], exam: 'Steps + diagram, gadhe.', yaad: 'Core, distribution, access.' }
  }
}
];

const cards = [
  [3, 'IPv4 vs IPv6 address size?', '32-bit vs 128-bit.'],
  [3, 'IPv6 header size?', 'Fixed 40 bytes (IPv4: 20–60 bytes).'],
  [3, 'Field dropped in IPv6?', 'Header checksum.'],
  [3, 'TCP flags?', 'URG, ACK, PSH, RST, SYN, FIN.'],
  [3, 'TCP header size?', '20–60 bytes.'],
  [3, '3-way handshake?', 'SYN → SYN+ACK → ACK.'],
  [3, 'TCP sequence number means?', 'Number of the first byte carried in the segment.'],
  [3, 'First byte 10001, 1000-byte segments?', '10001, 11001, 12001, 13001, 14001.'],
  [3, 'UDP header fields?', 'Source port, destination port, total length, checksum (16 bits each, 8 bytes).'],
  [3, 'UDP 0045000D0058FE20?', 'Src 69, dst 13, total 88 B, data 80 B.'],
  [3, 'TCP vs UDP in one line?', 'TCP reliable, ordered, slower; UDP connectionless, fast, no guarantee.'],
  [3, 'SCTP handshake?', '4-way: INIT, INIT ACK, COOKIE ECHO, COOKIE ACK.'],
  [3, 'Purpose of DNS?', 'Map domain names to IP addresses ("phonebook of the Internet"), UDP 53.'],
  [3, 'Recursive vs iterative DNS?', 'Server does all the work vs server returns the next server to ask.'],
  [3, 'Primary vs secondary DNS server?', 'Primary stores the zone file; secondary copies it by zone transfer.'],
  [3, 'What is WWW?', 'Distributed client-server service: browsers fetch linked pages from servers via HTTP + URLs.'],
  [3, 'FTP ports?', '20 data, 21 control.'],
  [3, 'POP3 vs IMAP?', 'POP3 (110) downloads; IMAP (143) keeps mail on the server.'],
  [3, 'TELNET vs SSH?', 'Port 23 plain text vs port 22 encrypted.'],
  [3, 'Symmetric vs asymmetric?', 'One shared key (AES) vs public/private pair (RSA).'],
  [3, 'Public-key encryption to Bob?', 'Encrypt with Bob\'s public key, Bob decrypts with his private key.'],
  [3, 'Four security services?', 'Confidentiality, integrity, authentication, non-repudiation.'],
  [3, 'How a firewall works?', 'Checks each packet against rules (IP, port, protocol, state) between trusted and untrusted networks.'],
  [3, 'Firewall generations?', 'Packet filter → stateful inspection → application layer.'],
  [3, 'Digital signature?', 'Hash the message, encrypt the digest with the sender\'s private key; verify with the public key.'],
  [3, 'IPSec parts?', 'AH (authentication) and ESP (encryption); transport and tunnel modes.'],
  [3, 'CAN three tiers?', 'Core, distribution, access.']
];

export default { topics, cards };
