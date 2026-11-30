// CN Unit 1: Data Communication, Physical Layer & Transmission Media (CO1, CO2).
// Sources: Dashrath Nandan's handwritten CN notes, CU LMS PPTs 1.1.1 to 1.3.3 (Er. Monika), Forouzan / Tanenbaum.
// PYQ = the 2025-26 end-semester paper.

const topics = [
{
  id: 'c0-story', unit: 0, title: 'Read First: the Whole Subject in One Story', marks: '—', mins: 15,
  q: 'What actually happens when you type google.com on your phone and press Enter? (This one story covers every unit of the syllabus.)',
  simple: `<p>Computer Networks is just <b>one journey</b>: a message leaving your phone and reaching Google's computer, and the reply coming back. Every topic in this subject is one step of that journey.</p>
<p>The trick that makes it understandable: the journey is split into <b>layers</b>. Each layer does <b>one small job</b>, wraps the data in its own envelope, and hands it down. The other side opens the envelopes in reverse order.</p>
<ul><li><b>Unit 3</b> (top): find Google's address, write the request, make delivery reliable, keep it secure.</li><li><b>Unit 2</b> (middle): pick the route across the Internet, deliver hop by hop, fix errors, take turns on shared wires.</li><li><b>Unit 1</b> (bottom): turn bits into electrical, light or radio signals and push them down a wire or through the air.</li></ul>`,
  learn: [
    { title: '1 · Find the address (DNS, Unit 3)', body: `<p>Computers don't know names, they know numbers. Your phone asks <b>DNS</b>, the Internet's phonebook: "what is google.com's number?" Answer: an <b>IP address</b> like 142.250.183.14. → topic <i>DNS</i>.</p>` },
    { title: '2 · Write the request (HTTP, Unit 3)', body: `<p>The browser writes a message: "GET me the home page". The rules for this message are <b>HTTP</b> (application layer). → topic <i>Application Protocols</i>.</p>` },
    { title: '3 · Make delivery reliable (TCP, Unit 3)', body: `<p><b>TCP</b> first shakes hands with Google (SYN, SYN+ACK, ACK), cuts the message into numbered pieces called <b>segments</b>, and adds <b>port numbers</b> so the right app receives it. Lost pieces are resent. <b>UDP</b> is the fast, no-guarantee alternative (video calls). → topics <i>TCP</i>, <i>UDP</i>.</p>` },
    { title: '4 · Find the route (IP & routing, Unit 2)', body: `<p>Each segment goes into a <b>packet</b> with the from/to <b>IP addresses</b>. <b>Routers</b> read the address and pass the packet towards Google using routing tables (built by shortest-path algorithms). Big networks are cut into <b>subnets</b> using a <b>mask</b>. If too much traffic piles up: <b>congestion control</b>. → topics <i>IP addressing</i>, <i>Subnetting</i>, <i>Routing</i>, <i>Congestion</i>.</p>` },
    { title: '5 · One hop at a time (data link, Unit 2)', body: `<p>Between two neighbouring devices, the packet travels inside a <b>frame</b> with <b>MAC addresses</b>. The frame carries check bits (<b>CRC</b>) so errors are caught; <b>sliding window</b> controls how many frames fly before an "OK" (ACK); on a shared Wi-Fi channel, <b>CSMA</b> decides who talks. → topics <i>DLL</i>, <i>CRC</i>, <i>Sliding window</i>, <i>Multiple access</i>.</p>` },
    { title: '6 · Bits become signals (physical, Unit 1)', body: `<p>Finally the 0s and 1s become voltages on copper (<b>twisted pair</b>), light pulses in glass (<b>optical fibre</b>) or radio waves (<b>Wi-Fi</b>). Signals get weaker and noisy on the way (<b>attenuation, noise</b>); <b>Nyquist and Shannon</b> say how fast a channel can go. → topics <i>Signals</i>, <i>Media</i>, <i>Wireless</i>.</p>` },
    { title: '7 · The reply and the guards', body: `<p>Google's server opens the envelopes bottom to top, reads the request and sends the page back the same way. On the path, a <b>firewall</b> blocks strangers and <b>encryption</b> (HTTPS) keeps the page secret. → topics <i>Cryptography</i>, <i>Firewalls</i>.</p>` }
  ],
  short: `<p>When you open google.com: DNS turns the name into an IP address → HTTP writes the request → TCP makes delivery reliable (handshake, segments, ports) → IP and routers choose the route (packets) → the data link layer delivers frames hop by hop with error checks (CRC) → the physical layer sends bits as signals over cable, fibre or radio. The reply comes back the same way. This layered journey is the OSI / TCP-IP model.</p>`,
  answer: `<h3>How to use this subject tonight</h3><p>Don't try to memorise everything. Learn this one story, then for each topic ask: <b>"which step of the story is this?"</b></p>
<table class="tbl"><tr><th>Step</th><th>Layer</th><th>Data is called</th><th>Address used</th><th>Topics (unit)</th></tr>
<tr><td>Find Google's number</td><td>Application</td><td>Message</td><td>Domain name → IP</td><td>DNS (3)</td></tr>
<tr><td>Write the request</td><td>Application</td><td>Message</td><td>URL</td><td>WWW, HTTP, FTP, email (3)</td></tr>
<tr><td>Reliable delivery to the right app</td><td>Transport</td><td>Segment</td><td>Port number</td><td>TCP, UDP (3)</td></tr>
<tr><td>Route across the Internet</td><td>Network</td><td>Packet</td><td>IP address</td><td>IPv4/IPv6, subnetting, routing, congestion (2, 3)</td></tr>
<tr><td>Hop to the next device</td><td>Data link</td><td>Frame</td><td>MAC address</td><td>CRC, sliding window, HDLC/PPP, ALOHA/CSMA (2)</td></tr>
<tr><td>Send as signals</td><td>Physical</td><td>Bits</td><td>—</td><td>Signals, media, multiplexing, Wi-Fi (1)</td></tr></table>
<h3>The 12 words you must know</h3><ul>
<li><b>Protocol</b>: rules both sides follow.</li><li><b>Layer</b>: one job in the journey.</li><li><b>Header</b>: the envelope info each layer adds.</li><li><b>Packet / frame / segment</b>: the data's name at network / data link / transport layer.</li>
<li><b>IP address</b>: which computer (like a house address). <b>MAC address</b>: which network card (like the person's name). <b>Port</b>: which app (like a room number).</li>
<li><b>Router</b>: device that chooses the route. <b>Switch</b>: device that connects computers in one building.</li>
<li><b>ACK</b>: "got it" message. <b>Bandwidth</b>: how wide the pipe is.</li></ul>
<h3>Which units give the most marks</h3><p>From the official pattern: Unit 3 = 3 two-markers + 2 five-markers + the Q12/Q13 ten-marker (≈ 26 marks). Unit 1 and Unit 2 each = 1 two-marker + 1 five-marker + 1 compulsory ten-marker (≈ 17 marks each).</p>`,
  dg: [
    { h: 'Going down at your phone' },
    { flow: [{ t: 'DNS + HTTP', s: 'Application · message', tone: 'a' }, { t: 'TCP / UDP', s: 'Transport · segment · port', tone: 'u3' }, { t: 'IP + routers', s: 'Network · packet · IP address', tone: 'u2' }, { t: 'Frame + CRC', s: 'Data link · MAC address', tone: 'u1' }, { t: 'Signals', s: 'Physical · cable / fibre / Wi-Fi', tone: 'dim' }], col: true },
    { note: 'At Google\'s server the same envelopes are opened bottom → top. The reply travels back the same way.' },
    { h: 'Addresses at each level' },
    { grid: [{ t: 'Port', s: 'which app (room)', tone: 'u3' }, { t: 'IP address', s: 'which computer (house)', tone: 'u2' }, { t: 'MAC address', s: 'which network card (person)', tone: 'u1' }] }
  ],
  quiz: [
    { q: 'Which turns google.com into an IP address?', o: ['HTTP', 'DNS', 'TCP', 'Router'], a: 1, why: 'DNS is the Internet\'s phonebook.' },
    { q: 'Data at the network layer is called a', o: ['Frame', 'Segment', 'Packet', 'Bit'], a: 2, why: 'Transport = segment, network = packet, data link = frame.' },
    { q: 'Which address picks the app on a computer?', o: ['MAC', 'IP', 'Port number', 'URL'], a: 2, why: 'Ports identify processes, e.g. 80 for web.' }
  ],
  rev: ['Story: DNS → HTTP → TCP → IP/routing → frame/CRC → signals; reply comes back', 'Data names: message → <b>segment</b> → <b>packet</b> → <b>frame</b> → bits', 'Addresses: <b>port</b> (app) · <b>IP</b> (computer) · <b>MAC</b> (network card)', 'Unit 3 ≈ 26 marks · Unit 1 ≈ 17 · Unit 2 ≈ 17'],
  trick: 'Envelope inside envelope: <b>"Some People Fear Bits"</b>: Segment, Packet, Frame, Bits (going down).',
  easy: {
    en: { s: 'Networks = sending a parcel. Each layer adds a wrapper; the other side removes them.', story: 'Sending a gift to a friend in another city: you look up their address (DNS), write a note (HTTP), pack it in numbered boxes so nothing is lost (TCP), the courier picks the route city to city (IP, routers), each truck carries it to the next depot (data link), and the road itself carries the truck (physical).', words: [['Layer', 'One job in the journey.'], ['Header', 'Label each layer sticks on.'], ['Protocol', 'Rules both sides follow.']], how: ['Learn the 6 steps of the story.', 'Learn the data names: segment, packet, frame.', 'Learn the 3 addresses: port, IP, MAC.', 'Then open each topic and place it in the story.'], exam: 'This page is not a question itself, but it makes every 10-mark answer easier: start answers with where the topic sits in the layers.', yaad: 'Some People Fear Bits.' },
    bhai: { s: 'Network = parcel bhejna. Har layer ek wrapper lagati hai, dusri taraf utarte hain.', story: 'Dost ko doosre shehar gift: address dhoondo (DNS), note likho (HTTP), numbered boxes mein pack (TCP), courier route chune (IP, router), har truck agle depot tak (data link), sadak (physical).', words: [['Layer', 'Safar ka ek kaam.'], ['Header', 'Har layer ka label.'], ['Protocol', 'Dono taraf ke rules.']], how: ['Kahani ke 6 step.', 'Segment, packet, frame.', 'Port, IP, MAC.', 'Har topic ko kahani mein fit karo.'], exam: 'Har 10-mark answer ki shuruaat: ye topic kis layer pe hai.', yaad: 'Some People Fear Bits.' },
    gaali: { s: 'Parcel bhejna hai bc, bas itna. Har layer ek packing, udhar khol do.', story: 'Address dhoondha, note likha, box mein pack, courier ne route chuna, truck chala, sadak pe gaya. Poora CN yahi hai gadhe.', words: [['Layer', 'Ek kaam.'], ['Header', 'Label.'], ['Protocol', 'Rules.']], how: ['6 step ratt.', 'Segment-packet-frame.', 'Port-IP-MAC.'], exam: 'Pehle ye padh, baaki sab samajh aayega. Kal paper hai, abhi shuru kar.', yaad: 'Some People Fear Bits.' }
  }
},
{
  id: 'c0-basics', unit: 0, title: 'Data Communication: the 5 Components', marks: '2', mins: 10,
  q: 'What is data communication? Explain its five components, the three data-flow modes and the types of connection.',
  simple: `<p>Data communication = <b>exchanging data between two devices</b> over some medium. Every exchange has five parts:</p>
<ul><li><b>Message</b>: the data itself (text, picture, audio, video).</li><li><b>Sender</b> and <b>Receiver</b>: the two devices.</li><li><b>Medium</b>: the path (cable, air, fibre).</li><li><b>Protocol</b>: the rules both sides agree on.</li></ul>`,
  learn: [
    { title: 'Five components', body: `<p>Message, Sender, Receiver, Medium, Protocol. A protocol has three key elements: <b>Syntax</b> (format of the data), <b>Semantics</b> (meaning of each field) and <b>Timing</b> (when and how fast to send).</p>` },
    { title: 'Data flow', body: `<p><b>Simplex</b>: one direction only (keyboard → CPU, TV broadcast). <b>Half-duplex</b>: both directions, but one at a time (walkie-talkie). <b>Full-duplex</b>: both directions at the same time (phone call).</p>` },
    { title: 'Type of connection', body: `<p><b>Point-to-point</b>: a dedicated link between exactly two devices. <b>Multipoint</b>: more than two devices share one link (by space or by time).</p>` },
    { title: 'Four characteristics', body: `<p>An effective system needs <b>delivery</b> (to the right device), <b>accuracy</b> (no corruption), <b>timeliness</b> (on time, e.g. live video) and low <b>jitter</b> (even arrival times).</p>` }
  ],
  short: `<p><b>Data communication</b> is the exchange of data between two devices through a transmission medium. Its five components are <b>message, sender, receiver, medium and protocol</b>. A protocol is a set of rules (syntax, semantics, timing) that governs the communication.</p>`,
  answer: `<h3>Definition</h3><p>The term <i>telecommunication</i> means communication at a distance; <i>data</i> means information. <b>Data communication</b> is the exchange of data between two or more networked devices through a transmission medium.</p>
<h3>Five components</h3><ol><li><b>Message</b>: the information to be communicated.</li><li><b>Sender</b>: the device that sends the message.</li><li><b>Receiver</b>: the device that receives it.</li><li><b>Medium</b>: the physical path from sender to receiver (twisted pair, fibre, radio waves).</li><li><b>Protocol</b>: a set of rules that governs data communication. Key elements: <b>syntax</b>, <b>semantics</b>, <b>timing</b>.</li></ol>
<h3>Data flow (transmission modes)</h3><table class="tbl"><tr><th>Mode</th><th>Direction</th><th>Example</th></tr><tr><td>Simplex</td><td>One way only</td><td>Keyboard, TV broadcast</td></tr><tr><td>Half-duplex</td><td>Both ways, one at a time</td><td>Walkie-talkie</td></tr><tr><td>Full-duplex</td><td>Both ways simultaneously</td><td>Telephone</td></tr></table>
<h3>Types of connection</h3><p><b>Point-to-point</b>: dedicated link between two devices. <b>Multipoint</b>: more than two devices share a single link.</p>`,
  dg: [
    { h: 'Five components' },
    { flow: [{ t: 'Sender', tone: 'u1' }, { t: 'Medium', s: 'carries the message', tone: 'a' }, { t: 'Receiver', tone: 'u2' }], labels: ['message →', '→'] },
    { note: 'Both ends follow the same protocol: syntax + semantics + timing.' },
    { h: 'Data flow' },
    { grid: [{ t: 'Simplex', s: 'A → B only', tone: 'dim' }, { t: 'Half-duplex', s: 'A ⇄ B, one at a time', tone: 'warn' }, { t: 'Full-duplex', s: 'A ⇄ B together', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'A walkie-talkie works in', o: ['Simplex', 'Half-duplex', 'Full-duplex', 'Multipoint'], a: 1, why: 'Both can talk, but only one at a time: half-duplex.' },
    { q: 'Which is NOT one of the 5 components?', o: ['Protocol', 'Medium', 'Router', 'Message'], a: 2, why: 'The five are message, sender, receiver, medium, protocol.' },
    { q: 'The "when and how fast" element of a protocol is', o: ['Syntax', 'Semantics', 'Timing', 'Medium'], a: 2, why: 'Timing = when data is sent and how fast.' }
  ],
  rev: ['5 components: <b>message, sender, receiver, medium, protocol</b>', 'Protocol elements: <b>syntax, semantics, timing</b>', 'Simplex (one way) · half-duplex (both, one at a time) · full-duplex (both together)', 'Point-to-point = dedicated link; multipoint = shared link'],
  trick: '<b>MS-RMP</b>: <b>M</b>essage, <b>S</b>ender, <b>R</b>eceiver, <b>M</b>edium, <b>P</b>rotocol. Protocol = <b>S</b>yntax <b>S</b>emantics <b>T</b>iming ("SST").',
  easy: {
    en: { s: 'Someone sends a message to someone else, over something, following agreed rules.', story: 'Posting a letter: you (sender) write a letter (message), the post office (medium) carries it to your friend (receiver), and you both follow the address-and-stamp rules (protocol).', words: [['Medium', 'The road the data travels on.'], ['Protocol', 'Rules both sides agree on.'], ['Duplex', 'Talking both ways.']], how: ['Name the 5 components.', 'Give protocol\'s 3 elements.', 'Draw the 3 data-flow modes.'], exam: 'Definition, the five components as a list, protocol elements, then a small table of simplex/half/full duplex with examples.', yaad: 'MS-RMP + SST.' },
    bhai: { s: 'Ek banda message bhejta hai, dusra leta hai, beech mein raasta, aur dono ke rules same.', story: 'Chitthi bhejna: tum likhte ho (sender), chitthi (message), post office (medium), dost (receiver), aur address-stamp ke rules (protocol).', words: [['Medium', 'Data ka raasta.'], ['Protocol', 'Dono taraf ke rules.'], ['Duplex', 'Dono taraf baat.']], how: ['5 components bolo.', 'Protocol ke 3 elements.', '3 data-flow modes draw karo.'], exam: 'Definition, 5 components list, protocol elements, aur simplex/half/full ki table.', yaad: 'MS-RMP + SST.' },
    gaali: { s: 'Message bhejna hai bc: bhejne wala, lene wala, raasta, aur rules. Bas.', story: 'Chitthi likh, post office de, dost ko mile. Address galat likha toh protocol fail, gadhe.', words: [['Medium', 'Raasta.'], ['Protocol', 'Rules, jo tu kabhi follow nahi karta.'], ['Duplex', 'Dono taraf bakwaas.']], how: ['5 components ratt le.', 'SST likh.', 'Teen modes draw kar.'], exam: 'List + table. Itna toh likh lega na?', yaad: 'MS-RMP, SST. Bas kar ab.' }
  }
},
{
  id: 'c1-types', unit: 1, title: 'Types of Networks: PAN, LAN, MAN, WAN', marks: '2 / 5', mins: 10,
  q: 'What is a computer network? Differentiate between PAN, LAN, MAN and WAN. List uses of computer networks.',
  simple: `<p>A <b>network</b> is a set of devices (nodes) connected by links so they can share data. Networks are named by how far they reach:</p>
<ul><li><b>PAN</b>: inside one room (Bluetooth earbuds).</li><li><b>LAN</b>: one building or campus.</li><li><b>MAN</b>: one city.</li><li><b>WAN</b>: countries and continents (the Internet).</li></ul>`,
  learn: [
    { title: 'Network', body: `<p>A set of devices (computers, printers, phones) connected by communication links. A <b>node</b> is any device that can send or receive data.</p>` },
    { title: 'By range', body: `<p>PAN 1–100 m · LAN up to ~2 km · MAN 5–50 km · WAN above 50 km. Speed falls as the area grows; LANs are private, MANs/WANs can be public.</p>` },
    { title: 'Uses', body: `<p>Resource sharing (printers, files), communication (email, chat), the Internet, online banking and shopping, remote access, entertainment.</p>` }
  ],
  short: `<p><b>PAN</b> (1–100 m, one room), <b>LAN</b> (up to ~2 km, one building, private, very fast), <b>MAN</b> (5–50 km, a city, private or public), <b>WAN</b> (above 50 km, countries; slower, usually public; e.g. the Internet).</p>`,
  answer: `<h3>Computer network</h3><p>A computer network is a set of devices (nodes) connected by communication links to share data and resources. A node can be a computer, printer or any device that can send/receive data.</p>
<h3>Comparison</h3><table class="tbl"><tr><th></th><th>PAN</th><th>LAN</th><th>MAN</th><th>WAN</th></tr>
<tr><td>Full form</td><td>Personal Area Network</td><td>Local Area Network</td><td>Metropolitan Area Network</td><td>Wide Area Network</td></tr>
<tr><td>Range</td><td>1–100 m</td><td>Up to 2 km</td><td>5–50 km</td><td>Above 50 km</td></tr>
<tr><td>Speed</td><td>Very high</td><td>Very high</td><td>Average</td><td>Low</td></tr>
<tr><td>Area</td><td>Within a room</td><td>Within an office / campus</td><td>Within a city</td><td>Across countries</td></tr>
<tr><td>Ownership</td><td>Private</td><td>Private</td><td>Private or public</td><td>Private or public</td></tr>
<tr><td>Example</td><td>Bluetooth</td><td>College lab</td><td>Cable TV network</td><td>Internet</td></tr></table>
<h3>Uses of computer networks</h3><ul><li>Resource sharing (printers, storage, software)</li><li>Communication: email, video calls</li><li>Information access: the Internet, a world-wide system of networks</li><li>E-commerce, online banking</li><li>Remote access and cloud services</li></ul>`,
  dg: [
    { h: 'From a room to the world' },
    { flow: [{ t: 'PAN', s: '1–100 m', tone: 'u1' }, { t: 'LAN', s: '≤ 2 km', tone: 'u2' }, { t: 'MAN', s: '5–50 km', tone: 'u3' }, { t: 'WAN', s: '> 50 km', tone: 'a' }], labels: ['bigger', 'bigger', 'bigger'] },
    { note: 'Bigger area → lower speed, more likely public ownership.' }
  ],
  quiz: [
    { q: 'A college computer lab is a', o: ['PAN', 'LAN', 'MAN', 'WAN'], a: 1, why: 'One building/campus: LAN.' },
    { q: 'The Internet is the best example of a', o: ['LAN', 'MAN', 'WAN', 'PAN'], a: 2, why: 'It spans the world: WAN.' },
    { q: 'Typical range of a MAN', o: ['1–100 m', 'Up to 2 km', '5–50 km', 'Above 1000 km'], a: 2, why: 'A MAN covers a city: about 5–50 km.' }
  ],
  rev: ['PAN 1–100 m · LAN ≤ 2 km · MAN 5–50 km · WAN > 50 km', 'Speed: PAN, LAN very high → MAN average → WAN low', 'LAN/PAN private; MAN/WAN private or public', 'Internet = network of networks (WAN)'],
  trick: '<b>P-L-M-W</b> grows like <b>P</b>ocket → <b>L</b>ab → <b>M</b>etro → <b>W</b>orld.',
  easy: {
    en: { s: 'Networks are named by size: room, building, city, world.', story: 'Your earbuds and phone (PAN), your hostel Wi-Fi (LAN), the city cable TV network (MAN), the Internet (WAN).', words: [['Node', 'Any device on the network.'], ['LAN', 'Network of one building.'], ['WAN', 'Network across countries.']], how: ['Write full forms.', 'Draw the comparison table.', 'Add one example each.'], exam: 'Definition + the 6-row comparison table + uses as bullets.', yaad: 'Pocket, Lab, Metro, World.' },
    bhai: { s: 'Size se naam: kamra, building, shehar, duniya.', story: 'Earbuds-phone = PAN, hostel ka Wi-Fi = LAN, shehar ka cable = MAN, Internet = WAN.', words: [['Node', 'Network ka koi bhi device.'], ['LAN', 'Ek building ka network.'], ['WAN', 'Desh-videsh ka network.']], how: ['Full forms likho.', 'Table banao.', 'Har ek ka example.'], exam: 'Definition + table + uses.', yaad: 'Pocket, Lab, Metro, World.' },
    gaali: { s: 'Kamra, building, shehar, duniya. Itna simple hai bc.', story: 'Earbuds PAN, hostel Wi-Fi LAN jisme tu reels dekhta hai, shehar MAN, Internet WAN.', words: [['Node', 'Device, tere jaisa bekaar bhi chalega.'], ['LAN', 'Ek building.'], ['WAN', 'Poori duniya.']], how: ['Full form likh.', 'Table bana.', 'Example de.'], exam: 'Table bana de, marks mil jayenge gadhe.', yaad: 'P-L-M-W.' }
  }
},
{
  id: 'c1-topology', unit: 1, title: 'Network Topologies', marks: '5', mins: 15,
  q: 'Describe the different network topologies (bus, ring, star, mesh, tree, hybrid) with their advantages and disadvantages.',
  simple: `<p><b>Topology</b> = the <b>shape</b> in which devices are wired together.</p>
<ul><li><b>Bus</b>: everyone on one cable.</li><li><b>Ring</b>: a closed loop.</li><li><b>Star</b>: everyone to a central hub.</li><li><b>Mesh</b>: everyone to everyone.</li><li><b>Tree</b>: stars connected in a hierarchy. <b>Hybrid</b>: a mix.</li></ul>`,
  learn: [
    { title: 'Bus', body: `<p>All stations connected to a single <b>backbone</b> cable with terminators. Cheap, easy; but a backbone break kills everything and collisions/attenuation grow with length.</p>` },
    { title: 'Ring', body: `<p>Like a bus with the ends joined. Data goes around (often with a token). Simple; but one break or failure can stop the ring and adds delay.</p>` },
    { title: 'Star', body: `<p>Every node connects to a central <b>hub/switch</b>. Easy troubleshooting, one bad cable affects one node; but the hub is a <b>single point of failure</b>.</p>` },
    { title: 'Mesh', body: `<p>Every node linked to every other. Links needed = <b>n(n − 1)/2</b>, I/O ports per node = n − 1. Very reliable and secure; costly and hard to install.</p>` }
  ],
  short: `<p><b>Topology</b> is the arrangement of links and nodes in a network. Types: <b>bus</b> (single backbone), <b>ring</b> (closed loop), <b>star</b> (central hub), <b>mesh</b> (all-to-all, n(n−1)/2 links), <b>tree</b> (hierarchy of stars) and <b>hybrid</b> (combination).</p>`,
  answer: `<h3>Definition</h3><p>Topology defines the structure of the network: how all components are interconnected to each other (physical) and how data flows (logical).</p>
<h3>Types</h3>
<p><b>1. Bus</b>: all stations are connected through a single cable called the backbone.<br>Adv: low cost, moderate data speed, easy to extend. Disadv: extensive cabling, difficult troubleshooting, a backbone fault stops the network, attenuation.</p>
<p><b>2. Ring</b>: like a bus but with connected ends; each node connects to two neighbours, data travels in one direction.<br>Adv: low cost, reliable, no collisions with a token. Disadv: difficult troubleshooting, one failure breaks the ring, delay grows with nodes.</p>
<p><b>3. Star</b>: every node is connected to a central hub/switch.<br>Adv: efficient troubleshooting, cost effective, high data speed, limited failure (one cable affects one node). Disadv: central point of failure; more cable than bus.</p>
<p><b>4. Mesh</b>: all computers are interconnected with each other.<br>Links = <b>n(n − 1)/2</b>; ports per device = n − 1.<br>Adv: reliable, fast, secure, fault tolerant. Disadv: costly, complex cabling.</p>
<p><b>5. Tree</b>: a hierarchy of star networks joined to a backbone. Easy expansion, but the root/backbone is critical.</p>
<p><b>6. Hybrid</b>: a combination of two or more topologies (e.g. star-bus). Flexible but complex.</p>
<table class="tbl"><tr><th>Topology</th><th>Cost</th><th>Single failure</th><th>Troubleshooting</th></tr><tr><td>Bus</td><td>Lowest</td><td>Backbone kills all</td><td>Hard</td></tr><tr><td>Ring</td><td>Low</td><td>Breaks ring</td><td>Hard</td></tr><tr><td>Star</td><td>Medium</td><td>Hub kills all</td><td>Easy</td></tr><tr><td>Mesh</td><td>Highest</td><td>Survives</td><td>Easy</td></tr></table>
<p><b>Example:</b> a mesh of 6 devices needs 6 × 5 / 2 = <b>15 links</b>.</p>`,
  dg: [
    { h: 'Topologies' },
    { grid: [
      { t: 'Bus', s: 'one backbone', tone: 'u1', kids: ['S1', 'S2', 'S3'] },
      { t: 'Ring', s: 'closed loop', tone: 'u2', kids: ['S1 → S2', 'S3 → S1'] },
      { t: 'Star', s: 'central hub', tone: 'u3', kids: [{ t: 'Hub', tone: 'a' }] },
      { t: 'Mesh', s: 'n(n−1)/2 links', tone: 'ok', kids: ['all ↔ all'] }
    ] },
    { tree: { t: 'Tree', s: 'stars in a hierarchy', tone: 'a', kids: [{ t: 'Hub', kids: ['PC', 'PC'] }, { t: 'Hub', kids: ['PC', 'PC'] }] } }
  ],
  quiz: [
    { q: 'Links needed for a full mesh of 5 devices', o: ['5', '10', '20', '25'], a: 1, why: 'n(n−1)/2 = 5×4/2 = 10.' },
    { q: 'Single point of failure in a star topology', o: ['Any node', 'The hub', 'The terminator', 'None'], a: 1, why: 'If the central hub fails, every node is cut off.' },
    { q: 'Which topology uses a backbone cable?', o: ['Star', 'Bus', 'Mesh', 'Ring'], a: 1, why: 'Bus: all stations tap one backbone.' }
  ],
  rev: ['Bus: single backbone; cheap, backbone failure = all down', 'Ring: closed loop; one break stops it, delay', 'Star: central hub; easy troubleshooting, hub = single point of failure', 'Mesh: links = <b>n(n−1)/2</b>, ports = n−1; reliable, costly', 'Tree = hierarchy of stars; Hybrid = mix'],
  trick: 'Mesh links: <b>handshakes at a party</b>. Everyone shakes everyone once → n(n−1)/2.',
  easy: {
    en: { s: 'Topology is just the shape of the wiring.', story: 'A bus is one corridor everyone opens onto; a ring is people holding hands in a circle; a star is a teacher with students around her; a mesh is a WhatsApp group where everyone DMs everyone.', words: [['Backbone', 'Main cable in a bus.'], ['Hub', 'Centre of a star.'], ['n(n−1)/2', 'Mesh links formula.']], how: ['Define topology.', 'Draw each shape.', 'Adv and disadv for each.', 'Add the mesh formula.'], exam: 'Definition, a small diagram + 2 adv + 2 disadv per topology, comparison table, mesh numerical.', yaad: 'Mesh = party handshakes.' },
    bhai: { s: 'Topology = wiring ki shakal.', story: 'Bus = ek corridor, ring = gol ghera, star = teacher beech mein, mesh = sab sabko DM karte hain.', words: [['Backbone', 'Bus ki main cable.'], ['Hub', 'Star ka centre.'], ['n(n−1)/2', 'Mesh links.']], how: ['Define karo.', 'Har shape draw karo.', 'Adv/disadv.', 'Mesh formula.'], exam: 'Diagram + adv/disadv + table + mesh numerical.', yaad: 'Mesh = party mein sabse haath milao.' },
    gaali: { s: 'Wire kaise lagaye, bas wahi topology hai bc.', story: 'Bus ek gali, ring gol ghera, star mein hub boss, mesh mein sab sabke peeche.', words: [['Backbone', 'Main cable, tootegi toh sab gaya.'], ['Hub', 'Boss, mara toh sab mare.'], ['n(n−1)/2', 'Ratt le.']], how: ['Shape bana.', 'Adv/disadv likh.', 'Formula laga.'], exam: 'Diagram bana, warna zero, gadhe.', yaad: 'Handshake formula.' }
  }
},
{
  id: 'c1-devices', unit: 1, title: 'Network Devices & the OSI Layer Each Works At', marks: '5 / 10', mins: 20, pyq: 'Q10 · 10M', imp: true,
  q: 'Identify the devices at each layer of the OSI reference model and illustrate their working. (Repeater, hub, NIC, bridge, switch, router, gateway.) <i>(PYQ 2025-26 · Q10 · 10M)</i>',
  simple: `<p>Each network box works at a particular OSI layer, and the higher the layer, the smarter it is:</p>
<ul><li><b>Physical (L1)</b>: repeater, hub, cables, connectors, transceivers. They only move bits.</li><li><b>Data link (L2)</b>: NIC, bridge, switch. They read <b>MAC</b> addresses.</li><li><b>Network (L3)</b>: router. Reads <b>IP</b> addresses and picks a path.</li><li><b>All layers (L4–L7)</b>: gateway. Translates between different protocols.</li></ul>`,
  learn: [
    { title: 'Layer 1 devices', body: `<p><b>Repeater</b>: regenerates a weak signal to extend distance (2 ports, no filtering). <b>Hub</b>: a multiport repeater; broadcasts every frame to all ports (one collision domain). <b>Connectors</b> (RJ-45, BNC, ST/SC) and <b>transceivers</b> convert/attach signals to the medium.</p>` },
    { title: 'Layer 2 devices', body: `<p><b>NIC</b>: network card with a unique 48-bit MAC address. <b>Bridge</b>: joins two LAN segments and filters frames using a MAC table. <b>Switch</b>: a multiport bridge; sends a frame only to the port of the destination MAC (each port its own collision domain).</p>` },
    { title: 'Layer 3 device', body: `<p><b>Router</b>: connects different networks; reads the destination <b>IP address</b>, looks up its <b>routing table</b> and forwards the packet on the best path. Separates broadcast domains.</p>` },
    { title: 'Gateway', body: `<p>Works at the upper layers (transport to application). Connects networks using <b>different protocols</b> and translates between them (e.g. email gateway, IoT gateway).</p>` }
  ],
  short: `<p>Physical layer: <b>repeater, hub</b> (move bits). Data link: <b>NIC, bridge, switch</b> (use MAC addresses). Network: <b>router</b> (uses IP addresses and routing tables). Transport to application: <b>gateway</b> (protocol converter).</p>`,
  answer: `<h3>Introduction</h3><p>Network devices connect computers and pass data along. Each device works up to a particular layer of the OSI model; a device at a higher layer understands more of the packet.</p>
<table class="tbl"><tr><th>OSI layer</th><th>Device</th><th>Works on</th></tr><tr><td>7–4 Application to Transport</td><td>Gateway</td><td>Whole message, protocol conversion</td></tr><tr><td>3 Network</td><td>Router, L3 switch</td><td>IP address (packet)</td></tr><tr><td>2 Data link</td><td>Bridge, switch, NIC</td><td>MAC address (frame)</td></tr><tr><td>1 Physical</td><td>Repeater, hub, cables, connectors, transceivers</td><td>Bits / signal</td></tr></table>
<h3>1. Repeater (L1)</h3><p>Receives a weak, corrupted signal and <b>regenerates</b> it bit by bit before it becomes too weak, so the LAN can be extended. Two ports, no filtering, no addressing.</p>
<h3>2. Hub (L1)</h3><p>A <b>multiport repeater</b>. A frame arriving on one port is copied to all other ports. All devices share one collision domain. Active hubs regenerate; passive hubs just connect.</p>
<h3>3. NIC (L2)</h3><p>Network Interface Card: hardware that connects a computer to the medium. Holds a unique 48-bit <b>MAC address</b>, does framing and access control.</p>
<h3>4. Bridge (L2)</h3><p>Connects two LAN segments. Keeps a table of MAC addresses and <b>filters</b>: forwards a frame only if the destination is on the other side. Reduces traffic and collisions.</p>
<h3>5. Switch (L2)</h3><p>A <b>multiport bridge</b>. Learns which MAC address is on which port and sends each frame only to the destination port. Full duplex, every port is its own collision domain.</p>
<h3>6. Router (L3)</h3><p>Connects <b>different networks</b>. Reads the destination IP address, consults its <b>routing table</b>, and forwards the packet on the best route. Breaks broadcast domains. Example: the home Wi-Fi router joining the LAN to the ISP.</p>
<h3>7. Gateway (L4–L7)</h3><p>A protocol converter that connects networks running different protocol suites, translating format, addressing and data so they can talk.</p>
<p><b>Conclusion:</b> moving up the layers, devices go from simply copying bits (repeater, hub) to intelligent forwarding by MAC (switch) and IP (router) to full translation (gateway).</p>`,
  dg: [
    { h: 'Devices on the OSI stack' },
    { flow: [{ t: 'Gateway', s: 'L4–L7 · protocol converter', tone: 'a' }, { t: 'Router', s: 'L3 · IP address', tone: 'u3' }, { t: 'Switch / Bridge / NIC', s: 'L2 · MAC address', tone: 'u2' }, { t: 'Repeater / Hub', s: 'L1 · bits', tone: 'u1' }], col: true, labels: ['', '', ''] },
    { h: 'Hub vs switch' },
    { grid: [{ t: 'Hub', s: 'frame → ALL ports', tone: 'warn', kids: ['one collision domain'] }, { t: 'Switch', s: 'frame → destination port only', tone: 'ok', kids: ['collision domain per port'] }] }
  ],
  quiz: [
    { q: 'Which device works at the network layer?', o: ['Hub', 'Switch', 'Router', 'Repeater'], a: 2, why: 'The router uses IP addresses: network layer.' },
    { q: 'A switch forwards frames using', o: ['IP address', 'MAC address', 'Port number', 'Domain name'], a: 1, why: 'Switches are layer-2 devices using MAC addresses.' },
    { q: 'A multiport repeater is a', o: ['Bridge', 'Hub', 'Router', 'Gateway'], a: 1, why: 'A hub copies the signal to all ports like a repeater.' }
  ],
  rev: ['L1: <b>repeater</b> (regenerates signal), <b>hub</b> (multiport repeater, broadcasts)', 'L2: <b>NIC</b> (MAC address), <b>bridge</b> (filters by MAC), <b>switch</b> (multiport bridge)', 'L3: <b>router</b>, IP address + routing table, best path', 'L4–L7: <b>gateway</b>, protocol converter', 'Hub = one collision domain; switch = one per port; router splits broadcast domains'],
  trick: '<b>"Real Hackers Never Buy Small Routers, Go!"</b>: Repeater, Hub (L1) · NIC, Bridge, Switch (L2) · Router (L3) · Gateway (top).',
  easy: {
    en: { s: 'Dumber boxes sit low in the OSI stack, smarter ones sit high.', story: 'A hub is a loudspeaker shouting to the whole class. A switch is a peon who reads the name on the envelope and hands it to that one student. A router is the postman who reads the city in the address. A gateway is a translator for a foreign letter.', words: [['MAC address', '48-bit hardware address on the NIC.'], ['Routing table', 'Router\'s list of best paths.'], ['Collision domain', 'Area where frames can collide.']], how: ['Draw the OSI table with devices.', 'Explain each device in 2–3 lines.', 'Compare hub vs switch vs router.'], exam: 'Start with the layer table (it is the "identify" part), then one heading per device with its working, then a conclusion.', yaad: 'Real Hackers Never Buy Small Routers, Go!' },
    bhai: { s: 'Jitna smart device, utni upar ki layer.', story: 'Hub = loudspeaker, sabko sunata hai. Switch = peon, naam padh ke usi ko deta hai. Router = postman, sheher padhta hai. Gateway = translator.', words: [['MAC', 'NIC ka 48-bit address.'], ['Routing table', 'Router ki raaston ki list.'], ['Collision domain', 'Jahan frames takra sakte hain.']], how: ['Layer table banao.', 'Har device 2–3 line.', 'Hub vs switch vs router.'], exam: 'Pehle table (identify), phir har device ka working, phir conclusion.', yaad: 'Real Hackers Never Buy Small Routers, Go!' },
    gaali: { s: 'Bewakoof device neeche, smart device upar. Tu toh hub hai bc.', story: 'Hub sabko chilla ke batata hai jaise tera group chat. Switch sirf jisko chahiye usko deta hai. Router address padhta hai. Gateway translator hai.', words: [['MAC', 'Card ka address.'], ['Routing table', 'Raaston ki list.'], ['Collision domain', 'Takkar wali jagah.']], how: ['Table bana.', 'Har device likh.', 'Compare kar.'], exam: '10 marks ka hai, table + har device. Aadha likha toh aadhe marks, chutiye.', yaad: 'Real Hackers Never Buy Small Routers, Go!' }
  }
},
{
  id: 'c1-osi', unit: 1, title: 'OSI Reference Model', marks: '2 / 5 / 10', mins: 20, pyq: 'Q1 · 2M', imp: true,
  q: 'Recall when the OSI model was proposed and by whom. Explain the seven layers of the OSI reference model with their functions. <i>(PYQ 2025-26 · Q1 · 2M)</i>',
  simple: `<p>The <b>OSI model</b> (Open Systems Interconnection) splits networking into <b>7 layers</b>, each doing one job and serving the layer above.</p>
<p>It was proposed by the <b>ISO</b> (International Organization for Standardization); work started in <b>1977</b> and the standard (ISO 7498) was published in <b>1984</b>.</p>
<p>From bottom: <b>P</b>hysical, <b>D</b>ata link, <b>N</b>etwork, <b>T</b>ransport, <b>S</b>ession, <b>P</b>resentation, <b>A</b>pplication.</p>`,
  learn: [
    { title: 'Who and when', body: `<p>Developed by <b>ISO</b>. Proposal began in 1977–78; published as the standard ISO 7498 in <b>1984</b>. It is a reference (conceptual) model, not an implemented protocol suite.</p>` },
    { title: 'Lower layers (1–3)', body: `<p><b>Physical</b>: raw bits over the medium (voltages, cables, bit rate). <b>Data link</b>: framing, MAC addressing, error and flow control, access control (hop-to-hop). <b>Network</b>: logical (IP) addressing and routing (source to destination).</p>` },
    { title: 'Transport (4)', body: `<p>End-to-end (process-to-process) delivery using <b>port numbers</b>; segmentation, reassembly, flow and error control. TCP, UDP.</p>` },
    { title: 'Upper layers (5–7)', body: `<p><b>Session</b>: sets up, manages and ends sessions; dialog control, synchronization (checkpoints). <b>Presentation</b>: translation, encryption, compression (data in a usable format). <b>Application</b>: services for the user: HTTP, FTP, SMTP, DNS.</p>` }
  ],
  short: `<p>The OSI model was proposed by <b>ISO</b> (International Organization for Standardization); work began in <b>1977</b> and it was published in <b>1984</b> as ISO 7498. It has 7 layers: physical, data link, network, transport, session, presentation and application.</p>`,
  answer: `<h3>Introduction</h3><p>The <b>Open Systems Interconnection (OSI)</b> model was proposed by the <b>International Organization for Standardization (ISO)</b>. Work started in 1977 and it was published in <b>1984</b>. It divides communication into seven layers so that systems from different vendors can interoperate.</p>
<h3>The seven layers (bottom to top)</h3>
<p><b>1. Physical layer</b>: transmits the raw bit stream over the physical medium. Defines cables, connectors, voltages, bit rate, line configuration, topology and transmission mode.</p>
<p><b>2. Data link layer</b>: turns bits into <b>frames</b>; physical (MAC) addressing, error control, flow control and access control. Node-to-node (hop-to-hop) delivery.</p>
<p><b>3. Network layer</b>: source-to-destination delivery of <b>packets</b>; logical (IP) addressing and <b>routing</b> (decides which physical path the data takes).</p>
<p><b>4. Transport layer</b>: process-to-process delivery of the whole message; port addressing, segmentation and reassembly, connection control, flow and error control (TCP, UDP).</p>
<p><b>5. Session layer</b>: establishes, maintains and terminates sessions; dialog control (half/full duplex) and synchronization by checkpoints.</p>
<p><b>6. Presentation layer</b>: makes data usable: translation (encoding), <b>encryption</b> and <b>compression</b>.</p>
<p><b>7. Application layer</b>: human-computer interaction; network services like email, file transfer, web (HTTP, FTP, SMTP, DNS).</p>
<table class="tbl"><tr><th>#</th><th>Layer</th><th>Data unit</th><th>Key job</th></tr><tr><td>7</td><td>Application</td><td>Data</td><td>User services</td></tr><tr><td>6</td><td>Presentation</td><td>Data</td><td>Encrypt, compress, translate</td></tr><tr><td>5</td><td>Session</td><td>Data</td><td>Dialog, checkpoints</td></tr><tr><td>4</td><td>Transport</td><td>Segment</td><td>Port-to-port delivery</td></tr><tr><td>3</td><td>Network</td><td>Packet</td><td>IP address, routing</td></tr><tr><td>2</td><td>Data link</td><td>Frame</td><td>MAC, error/flow control</td></tr><tr><td>1</td><td>Physical</td><td>Bits</td><td>Signals on the medium</td></tr></table>
<p>As data goes down, each layer adds its own <b>header</b> (encapsulation); the receiver removes them going up.</p>`,
  dg: [
    { h: 'OSI · 7 layers' },
    { flow: [{ t: '7 Application', s: 'HTTP, FTP, DNS', tone: 'a' }, { t: '6 Presentation', s: 'encrypt, compress', tone: 'a' }, { t: '5 Session', s: 'dialog, checkpoints', tone: 'a' }, { t: '4 Transport', s: 'segment · port', tone: 'u3' }, { t: '3 Network', s: 'packet · IP, routing', tone: 'u2' }, { t: '2 Data link', s: 'frame · MAC', tone: 'u1' }, { t: '1 Physical', s: 'bits · signals', tone: 'dim' }], col: true },
    { note: 'ISO · started 1977 · published 1984 (ISO 7498).' }
  ],
  quiz: [
    { q: 'The OSI model was developed by', o: ['IEEE', 'ISO', 'ARPANET', 'IETF'], a: 1, why: 'International Organization for Standardization, published 1984.' },
    { q: 'Encryption and compression happen at the', o: ['Session layer', 'Presentation layer', 'Transport layer', 'Network layer'], a: 1, why: 'Presentation layer makes data usable: translate, encrypt, compress.' },
    { q: 'Routing is the job of the', o: ['Data link layer', 'Network layer', 'Transport layer', 'Physical layer'], a: 1, why: 'Network layer chooses the path using IP addresses.' }
  ],
  rev: ['OSI by <b>ISO</b>; started 1977, published <b>1984</b>', 'Physical (bits) · Data link (frame, MAC) · Network (packet, IP, routing)', 'Transport (segment, ports, end-to-end) · Session (dialog, checkpoints)', 'Presentation (encrypt, compress) · Application (HTTP, FTP, DNS)', 'Each layer adds a header going down (encapsulation)'],
  trick: 'Bottom → top: <b>"Please Do Not Throw Sausage Pizza Away"</b>.',
  easy: {
    en: { s: 'Seven floors; each floor does one job and hands the parcel to the next.', story: 'Sending a gift: you write a note (application), translate it to their language (presentation), call to say it is coming (session), split it into boxes (transport), the courier picks the route (network), each van moves it town to town (data link), and the road carries the van (physical).', words: [['ISO', 'Body that made OSI.'], ['Encapsulation', 'Each layer adds its header.'], ['PDU', 'Data unit: bits, frame, packet, segment.']], how: ['Write ISO, 1977, 1984.', 'Draw the 7-layer stack.', 'One function line per layer.', 'Add the PDU table.'], exam: 'For 2 marks: "proposed by ISO in 1977, published 1984". For 10 marks: diagram + each layer with 2 functions + PDU table.', yaad: 'Please Do Not Throw Sausage Pizza Away.' },
    bhai: { s: '7 manzil, har manzil ek kaam karke parcel upar-neeche deti hai.', story: 'Gift bhejna: note likha (application), language badli (presentation), call kiya (session), box mein todha (transport), courier ne route chuna (network), van ne shehar-shehar pahuchaya (data link), sadak (physical).', words: [['ISO', 'Jisne OSI banaya.'], ['Encapsulation', 'Har layer header jodti hai.'], ['PDU', 'Bits, frame, packet, segment.']], how: ['ISO, 1977, 1984 likho.', '7 layer stack.', 'Har layer ka kaam.', 'PDU table.'], exam: '2 marks: ISO, 1984. 10 marks: diagram + har layer + table.', yaad: 'Please Do Not Throw Sausage Pizza Away.' },
    gaali: { s: '7 layer, har ek ka ek kaam. Tera ek bhi nahi hai bc.', story: 'Gift bheja: note, translate, call, box, route, van, sadak. Bas yahi OSI hai gadhe.', words: [['ISO', 'Jisne banaya, 1984 mein.'], ['Encapsulation', 'Header pe header.'], ['PDU', 'Bits se data tak.']], how: ['ISO 1984 likh.', 'Stack bana.', 'Kaam likh.'], exam: 'Last year 2 marks mein poocha tha "kab aur kisne". ISO, 1984. Ratt le.', yaad: 'Please Do Not Throw Sausage Pizza Away.' }
  }
},
{
  id: 'c1-tcpip', unit: 1, title: 'TCP/IP Model & OSI vs TCP/IP', marks: '5', mins: 12,
  q: 'Explain the TCP/IP protocol suite. Differentiate between the OSI and TCP/IP models.',
  simple: `<p><b>TCP/IP</b> is the model the real Internet runs on. It squeezes OSI's 7 layers into <b>4</b>:</p>
<ul><li><b>Host-to-network / Link</b> (OSI physical + data link)</li><li><b>Internet</b> (IP, ICMP, ARP)</li><li><b>Transport</b> (TCP, UDP)</li><li><b>Application</b> (OSI session + presentation + application: HTTP, FTP, DNS, SMTP)</li></ul>`,
  learn: [
    { title: 'Origin', body: `<p>Developed for <b>ARPANET</b> by the US Department of Defense; adopted in <b>1982–83</b>. It is protocol-driven: built first, modelled later.</p>` },
    { title: 'Layers', body: `<p><b>Link</b>: hardware and frames. <b>Internet</b>: IP addressing and routing (IP, ICMP, IGMP, ARP, RARP). <b>Transport</b>: TCP (reliable), UDP (fast), SCTP. <b>Application</b>: everything the user touches.</p>` },
    { title: 'Versus OSI', body: `<p>OSI: 7 layers, ISO 1984, a reference model, protocol independent, strict layering. TCP/IP: 4 layers, ARPANET 1982, practical, protocol dependent, widely used.</p>` }
  ],
  short: `<p><b>TCP/IP</b> is a 4-layer model (link, internet, transport, application) developed for ARPANET (1982). Unlike OSI (7 layers, ISO, reference model), TCP/IP is protocol-dependent and is the model actually used on the Internet.</p>`,
  answer: `<h3>TCP/IP model</h3><p>Transmission Control Protocol / Internet Protocol, developed for <b>ARPANET</b> in 1982. It has four layers:</p>
<ol><li><b>Host-to-network (link)</b>: physical transmission and framing; corresponds to OSI physical + data link.</li><li><b>Internet</b>: logical addressing and routing of datagrams. Protocols: IP, ICMP, IGMP, ARP, RARP.</li><li><b>Transport</b>: process-to-process delivery. TCP (connection-oriented, reliable), UDP (connectionless, fast), SCTP.</li><li><b>Application</b>: combines OSI session, presentation and application. HTTP, FTP, SMTP, DNS, TELNET, SNMP.</li></ol>
<h3>OSI vs TCP/IP</h3><table class="tbl"><tr><th>OSI</th><th>TCP/IP</th></tr><tr><td>Open Systems Interconnection</td><td>Transmission Control Protocol / Internet Protocol</td></tr><tr><td>By ISO, 1984</td><td>By ARPANET (US DoD), 1982</td></tr><tr><td>7 layers</td><td>4 layers</td></tr><tr><td>Vertical approach; model first, protocols later</td><td>Horizontal approach; protocols first, model later</td></tr><tr><td>Protocol independent, strict layering</td><td>Protocol dependent, loosely layered</td></tr><tr><td>Separate session and presentation layers</td><td>Folded into the application layer</td></tr><tr><td>Reference model, less used</td><td>Practical, used on the Internet</td></tr></table>`,
  dg: [
    { h: 'How the layers line up' },
    { grid: [
      { t: 'OSI', tone: 'u1', col: true, kids: ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'] },
      { t: 'TCP/IP', tone: 'u2', col: true, kids: [{ t: 'Application', s: 'HTTP FTP DNS SMTP' }, { t: 'Transport', s: 'TCP UDP' }, { t: 'Internet', s: 'IP ICMP ARP' }, { t: 'Host-to-network', s: 'Ethernet, Wi-Fi' }] }
    ] }
  ],
  quiz: [
    { q: 'How many layers in TCP/IP?', o: ['4', '5', '7', '3'], a: 0, why: 'Link, internet, transport, application.' },
    { q: 'ARP works in which TCP/IP layer?', o: ['Application', 'Transport', 'Internet', 'Link'], a: 2, why: 'ARP, IP, ICMP are internet-layer protocols.' },
    { q: 'TCP/IP\'s application layer covers which OSI layers?', o: ['Only application', 'Session, presentation, application', 'Transport and application', 'Network and transport'], a: 1, why: 'The top three OSI layers fold into one.' }
  ],
  rev: ['TCP/IP: 4 layers: link, internet, transport, application', 'ARPANET (US DoD), 1982; OSI: ISO, 1984', 'OSI = reference, protocol independent; TCP/IP = practical, protocol dependent', 'Session + presentation folded into TCP/IP application'],
  trick: 'TCP/IP layers: <b>"LITA"</b>: Link, Internet, Transport, Application.',
  easy: {
    en: { s: 'TCP/IP is the 4-layer version the Internet actually uses.', story: 'OSI is the textbook recipe with 7 steps; TCP/IP is how your mother actually cooks it in 4 steps.', words: [['ARPANET', 'The first network, ancestor of the Internet.'], ['Internet layer', 'IP addressing and routing.'], ['Protocol suite', 'A family of protocols that work together.']], how: ['List the 4 layers with protocols.', 'Draw the side-by-side mapping.', 'Make a 6-row comparison table.'], exam: 'The comparison table is the whole answer. Add the mapping diagram.', yaad: 'LITA.' },
    bhai: { s: 'TCP/IP = 4 layer, jo Internet pe sach mein chalta hai.', story: 'OSI = kitaab wali 7 step recipe, TCP/IP = mummy ki 4 step wali asli recipe.', words: [['ARPANET', 'Internet ka purkhaa.'], ['Internet layer', 'IP aur routing.'], ['Protocol suite', 'Protocols ka parivaar.']], how: ['4 layers + protocols.', 'Mapping diagram.', 'Comparison table.'], exam: 'Table hi answer hai, diagram bhi daal do.', yaad: 'LITA.' },
    gaali: { s: '4 layer, OSI ka chhota bhai jo kaam karta hai. OSI sirf gyaan deta hai bc.', story: 'OSI kitaab ki recipe, TCP/IP asli khana.', words: [['ARPANET', 'Internet ka dada.'], ['Internet layer', 'IP wala.'], ['Suite', 'Protocols ki gang.']], how: ['4 layer likh.', 'Mapping bana.', 'Table bana.'], exam: 'Table bana warna khatam.', yaad: 'LITA.' }
  }
},
{
  id: 'c1-design', unit: 1, title: 'Design Issues, Services & Service Primitives', marks: '5', mins: 12,
  q: 'Explain the design issues of network layers. Differentiate connection-oriented and connectionless services. What are service primitives?',
  simple: `<p>When you build any layer you must solve the same problems: <b>addressing</b>, <b>error control</b>, <b>flow control</b>, <b>multiplexing</b>, <b>routing</b>, <b>security</b>.</p>
<p>A layer offers its service in two styles: <b>connection-oriented</b> (set up a call first, like a phone) or <b>connectionless</b> (just send, like a letter).</p>
<p><b>Service primitives</b> are the commands a user calls: LISTEN, CONNECT, ACCEPT, SEND, RECEIVE, DISCONNECT.</p>`,
  learn: [
    { title: 'Design issues', body: `<p><b>Reliability</b> (error detection/correction), <b>addressing</b> (who is who), <b>flow control</b> (fast sender, slow receiver), <b>multiplexing</b> (many conversations, one link), <b>routing</b> (which path), <b>scalability</b> and <b>security</b> (confidentiality, authentication).</p>` },
    { title: 'Interfaces and services', body: `<p>Each layer gives a <b>service</b> to the layer above through an <b>interface</b>, using its <b>protocol</b> with the peer layer on the other machine. Entities in the same layer on different machines are <b>peers</b>.</p>` },
    { title: 'Connection-oriented vs connectionless', body: `<p>CO: establish, use, release (telephone, TCP); ordered and reliable. CL: each message carries the full address and is routed independently (postal system, UDP); fast but may arrive out of order.</p>` },
    { title: 'Service primitives', body: `<p>LISTEN (wait for a connection), CONNECT (set one up), ACCEPT (accept it), RECEIVE (wait for a message), SEND (send one), DISCONNECT (end it). Four classes: request, indication, response, confirm.</p>` }
  ],
  short: `<p><b>Connection-oriented</b> service sets up a connection before data transfer and releases it after (like a phone call, TCP); data arrives in order. <b>Connectionless</b> service sends each message independently with the full address (like post, UDP). <b>Service primitives</b> (LISTEN, CONNECT, ACCEPT, SEND, RECEIVE, DISCONNECT) are operations a user calls to access a service.</p>`,
  answer: `<h3>Design issues for the layers</h3><ul><li><b>Reliability</b>: error detection and correction codes.</li><li><b>Addressing</b>: identify senders and receivers.</li><li><b>Flow control</b>: stop a fast sender swamping a slow receiver.</li><li><b>Multiplexing / demultiplexing</b>: many conversations share one connection.</li><li><b>Routing</b>: choose a path when there are many.</li><li><b>Scalability, resource allocation, security</b>.</li></ul>
<h3>Interfaces and services</h3><p>Layer n provides <b>services</b> to layer n+1 at the <b>interface</b> (service access point). Peer entities in the same layer use a <b>protocol</b>.</p>
<h3>Connection-oriented vs connectionless</h3><table class="tbl"><tr><th>Connection-oriented</th><th>Connectionless</th></tr><tr><td>Connection set up first, then released</td><td>No setup</td></tr><tr><td>Like a telephone call</td><td>Like the postal system</td></tr><tr><td>Same path, in-order delivery</td><td>Each packet routed independently</td></tr><tr><td>Reliable, more overhead</td><td>Fast, less reliable</td></tr><tr><td>TCP, virtual circuit</td><td>UDP, IP datagram</td></tr></table>
<h3>Service primitives</h3><table class="tbl"><tr><th>Primitive</th><th>Meaning</th></tr><tr><td>LISTEN</td><td>Block waiting for an incoming connection</td></tr><tr><td>CONNECT</td><td>Establish a connection with a waiting peer</td></tr><tr><td>ACCEPT</td><td>Accept an incoming connection</td></tr><tr><td>RECEIVE</td><td>Block waiting for a message</td></tr><tr><td>SEND</td><td>Send a message to the peer</td></tr><tr><td>DISCONNECT</td><td>Terminate the connection</td></tr></table>
<p>Client-server example: server LISTEN → client CONNECT → server ACCEPT → client SEND request → server RECEIVE, SEND reply → DISCONNECT.</p>`,
  dg: [
    { h: 'Primitives in a client-server exchange' },
    { flow: [{ t: 'LISTEN', s: 'server waits', tone: 'dim' }, { t: 'CONNECT', s: 'client', tone: 'u1' }, { t: 'ACCEPT', s: 'server', tone: 'u2' }, { t: 'SEND / RECEIVE', tone: 'a' }, { t: 'DISCONNECT', tone: 'warn' }] },
    { grid: [{ t: 'Connection-oriented', s: 'phone call · TCP', tone: 'u2' }, { t: 'Connectionless', s: 'letter · UDP', tone: 'u3' }] }
  ],
  quiz: [
    { q: 'Which is connectionless?', o: ['TCP', 'Virtual circuit', 'UDP', 'Telephone'], a: 2, why: 'UDP sends independent datagrams with no setup.' },
    { q: 'The primitive a server calls to wait for a client', o: ['CONNECT', 'LISTEN', 'SEND', 'ACCEPT'], a: 1, why: 'LISTEN blocks until a connection request arrives.' },
    { q: 'Postal mail is an analogy for', o: ['Connection-oriented', 'Connectionless', 'Circuit switching', 'Multiplexing'], a: 1, why: 'Each letter carries its own address and travels independently.' }
  ],
  rev: ['Design issues: reliability, addressing, flow control, multiplexing, routing, security', 'Service (to layer above) · interface (where) · protocol (between peers)', 'CO = setup → transfer → release (TCP, phone); CL = independent messages (UDP, post)', 'Primitives: <b>LISTEN, CONNECT, ACCEPT, RECEIVE, SEND, DISCONNECT</b>'],
  trick: 'Primitives in order of a call: <b>"Listen, Connect, Accept, Receive, Send, Disconnect"</b> → <b>LCARSD</b>: "Lucky Cats Always Run Straight Down".',
  easy: {
    en: { s: 'Every layer faces the same problems, and offers either a "call first" or a "just post it" service.', story: 'A phone call needs dialling and picking up before you talk (connection-oriented). A postcard needs no setup; you just drop it in the box (connectionless).', words: [['Peer', 'Same layer on the other machine.'], ['Interface', 'Boundary between two layers.'], ['Primitive', 'A command to use a service.']], how: ['List 5–6 design issues.', 'Table: CO vs CL.', 'Table of 6 primitives.'], exam: 'Bullets for design issues, two tables, one line on the client-server sequence.', yaad: 'Lucky Cats Always Run Straight Down.' },
    bhai: { s: 'Har layer ki same problems hain, aur service do tarah ki: pehle call ya seedha post.', story: 'Phone mein pehle dial aur uthana (connection-oriented). Postcard bas daal do (connectionless).', words: [['Peer', 'Dusri machine ki wahi layer.'], ['Interface', 'Do layers ki boundary.'], ['Primitive', 'Service ki command.']], how: ['Design issues list.', 'CO vs CL table.', 'Primitives table.'], exam: 'Bullets + 2 tables.', yaad: 'Lucky Cats Always Run Straight Down.' },
    gaali: { s: 'Call karke baat ya seedha chitthi. Bas do tarike hain bc.', story: 'Phone uthaya tabhi baat (CO). Chitthi daal di, pahuchi ya nahi teri kismat (CL).', words: [['Peer', 'Barabar wala.'], ['Interface', 'Boundary.'], ['Primitive', 'Command.']], how: ['Issues likh.', 'Tables bana.'], exam: 'Do tables, ho gaya, gadhe.', yaad: 'LCARSD.' }
  }
},
{
  id: 'c1-signals', unit: 1, title: 'Signals, Bit/Baud Rate, Impairments, Nyquist & Shannon', marks: '5', mins: 20, imp: true,
  q: 'Define bit rate, baud rate and bandwidth. Explain transmission impairments. State the Nyquist and Shannon formulas and solve: (a) a noiseless channel of 3000 Hz with 2 signal levels; (b) a 4 kHz channel needs 100 kbps; find the required SNR in dB.',
  simple: `<p>To travel, data becomes an electromagnetic <b>signal</b>, analog (smooth) or digital (steps).</p>
<ul><li><b>Bit rate</b>: bits sent per second. <b>Baud rate</b>: signal changes per second. Bit rate = baud × bits per signal.</li><li><b>Bandwidth</b> = f<sub>high</sub> − f<sub>low</sub>.</li><li>Signals get damaged by <b>attenuation</b> (weaker), <b>distortion</b> (shape changes), <b>noise</b> (junk added).</li><li>Max data rate: <b>Nyquist</b> (no noise) C = 2B log₂L; <b>Shannon</b> (with noise) C = B log₂(1 + SNR).</li></ul>`,
  learn: [
    { title: 'Analog vs digital', body: `<p>Analog data/signals are continuous (infinite values); digital are discrete. A sine wave s(t) = A sin(2πft + φ): amplitude A, frequency f = 1/T, phase φ.</p>` },
    { title: 'Bit rate, baud rate, bandwidth', body: `<p><b>Bit rate</b> = bits per second. <b>Baud rate</b> = signal elements per second. <b>Bit rate = baud rate × number of bits per baud</b>. Bandwidth = f<sub>h</sub> − f<sub>l</sub> (Hz).</p>` },
    { title: 'Impairments', body: `<p><b>Attenuation</b>: loss of energy with distance; dB = 10 log₁₀(P₂/P₁) (negative = loss). <b>Distortion</b>: composite signal changes shape because frequency components travel at different speeds. <b>Noise</b>: thermal, induced, crosstalk, impulse.</p>` },
    { title: 'Capacity formulas', body: `<p><b>Nyquist</b> (noiseless): BitRate = 2 × B × log₂L. <b>Shannon</b> (noisy): C = B × log₂(1 + SNR). SNR<sub>dB</sub> = 10 log₁₀ SNR. Use Shannon for the upper limit, Nyquist for the number of levels.</p>` }
  ],
  short: `<p><b>Bit rate</b> is the number of bits sent per second; <b>baud rate</b> is the number of signal changes per second; bit rate = baud rate × bits per baud. <b>Nyquist</b> (noiseless): C = 2B log₂L. <b>Shannon</b> (noisy): C = B log₂(1 + SNR).</p>`,
  answer: `<h3>Definitions</h3><ul><li><b>Bit rate</b>: number of bits transmitted per second (bps).</li><li><b>Baud rate</b>: number of signal elements (changes) per second. <b>Bit rate = baud rate × bits per baud</b>.</li><li><b>Bandwidth</b>: range of frequencies, B = f<sub>h</sub> − f<sub>l</sub>.</li><li><b>Throughput</b> = efficiency × bandwidth.</li></ul>
<h3>Transmission impairments</h3><p>The received signal differs from the transmitted one because of:</p><ol><li><b>Attenuation</b>: loss of energy as the signal travels; compensated by amplifiers/repeaters. Measured in decibels: dB = 10 log₁₀(P₂/P₁).</li><li><b>Distortion</b>: a composite signal changes its form because its frequency components arrive with different delays.</li><li><b>Noise</b>: unwanted signal added: thermal, induced, crosstalk, impulse.</li></ol>
<h3>Data rate limits</h3><p><b>Nyquist (noiseless channel):</b> BitRate = 2 × B × log₂L, where L = number of signal levels.<br><b>Shannon capacity (noisy channel):</b> C = B × log₂(1 + SNR), SNR = signal power / noise power.</p>
<h3>Numerical (a): Nyquist</h3><p>B = 3000 Hz, L = 2.<br>BitRate = 2 × 3000 × log₂2 = 2 × 3000 × 1 = <b>6000 bps = 6 kbps</b>.</p>
<h3>Numerical (b): Shannon</h3><p>B = 4 kHz = 4000 Hz, C = 100 kbps.<br>100000 = 4000 × log₂(1 + SNR) → log₂(1 + SNR) = 25 → SNR = 2²⁵ − 1 ≈ 33,554,431.<br>SNR<sub>dB</sub> = 10 log₁₀(2²⁵ − 1) ≈ <b>75.26 dB</b>.</p>
<p><b>Rule of thumb:</b> Shannon gives the upper limit; Nyquist then tells how many levels are needed to reach a chosen rate.</p>`,
  dg: [
    { h: 'Bit rate vs baud rate' },
    { flow: [{ t: 'Baud rate', s: 'signal changes / s', tone: 'u1' }, { t: '× bits per baud', tone: 'dim' }, { t: 'Bit rate', s: 'bits / s', tone: 'ok' }] },
    { h: 'Which formula?' },
    { grid: [{ t: 'Nyquist', s: 'no noise · C = 2B log₂L', tone: 'u2' }, { t: 'Shannon', s: 'with noise · C = B log₂(1 + SNR)', tone: 'u3' }] },
    { h: 'Impairments' },
    { grid: [{ t: 'Attenuation', s: 'weaker · dB', tone: 'warn' }, { t: 'Distortion', s: 'shape changes', tone: 'warn' }, { t: 'Noise', s: 'junk added', tone: 'bad' }] }
  ],
  quiz: [
    { q: 'Noiseless 3000 Hz channel, 4 levels: max bit rate', o: ['6 kbps', '12 kbps', '3 kbps', '24 kbps'], a: 1, why: '2 × 3000 × log₂4 = 2 × 3000 × 2 = 12,000 bps.' },
    { q: 'Shannon capacity with SNR = 0 is', o: ['B', '2B', '0', 'Infinite'], a: 2, why: 'log₂(1 + 0) = 0.' },
    { q: 'Baud 1000, 4 bits per signal → bit rate', o: ['250 bps', '1000 bps', '4000 bps', '16000 bps'], a: 2, why: 'Bit rate = baud × bits per baud = 4000 bps.' }
  ],
  rev: ['Bit rate = baud rate × bits per baud', 'Bandwidth = f<sub>h</sub> − f<sub>l</sub>', 'Impairments: <b>attenuation</b> (dB = 10 log₁₀ P₂/P₁), <b>distortion</b>, <b>noise</b>', '<b>Nyquist</b>: 2B log₂L (no noise)', '<b>Shannon</b>: B log₂(1 + SNR); SNR<sub>dB</sub> = 10 log₁₀ SNR', '3000 Hz, L = 2 → 6 kbps · 4 kHz, 100 kbps → SNR ≈ 75.26 dB'],
  trick: '<b>N</b>yquist = <b>N</b>o noise (has "2"). <b>S</b>hannon = <b>S</b>ignal-to-noise (has "1 + SNR").',
  easy: {
    en: { s: 'How fast can a wire carry bits? Nyquist says with no noise, Shannon says with noise.', story: 'A road (bandwidth) can carry more cars if each car carries more people (levels). But fog (noise) limits how fast anyone can safely drive, no matter what.', words: [['Baud', 'Signal changes per second.'], ['SNR', 'Signal power / noise power.'], ['Attenuation', 'Signal getting weaker with distance.']], how: ['Write the definitions.', 'List 3 impairments.', 'Write both formulas.', 'Solve numericals with units.'], exam: 'Formula → given values → substitution → answer with unit. Convert kHz to Hz first.', yaad: 'Nyquist = No noise, Shannon = SNR.' },
    bhai: { s: 'Wire kitni speed se bits le ja sakti hai: bina noise Nyquist, noise ke saath Shannon.', story: 'Sadak (bandwidth) pe zyada log tabhi jayenge jab har gaadi mein zyada baithein (levels). Par kohra (noise) speed limit kar deta hai.', words: [['Baud', 'Signal changes per second.'], ['SNR', 'Signal / noise power.'], ['Attenuation', 'Doori se signal kamzor.']], how: ['Definitions.', '3 impairments.', 'Dono formula.', 'Numerical units ke saath.'], exam: 'Formula, values, substitute, answer + unit. kHz ko Hz karo.', yaad: 'Nyquist = No noise, Shannon = SNR.' },
    gaali: { s: 'Noise nahi toh Nyquist, noise hai toh Shannon. Teri life Shannon hai bc.', story: 'Sadak pe gaadi, kohra aa gaya toh speed khatam.', words: [['Baud', 'Signal badle per second.'], ['SNR', 'Signal by noise.'], ['Attenuation', 'Kamzor signal, tere jaisa.']], how: ['Formula likh.', 'Values daal.', 'Unit likh, bhoola toh marks gaye.'], exam: 'Numerical pakka aata hai, kar le chutiye.', yaad: 'Nyquist No-noise.' }
  }
},
{
  id: 'c1-media', unit: 1, title: 'Transmission Media: Guided & Unguided', marks: '5', mins: 18, pyq: 'Q6 · 5M', imp: true,
  q: 'Illustrate the guided transmission media in computer networks with the help of examples. Compare guided and unguided media. <i>(PYQ 2025-26 · Q6 · 5M)</i>',
  simple: `<p><b>Transmission media</b> = the channel that carries the signal.</p>
<ul><li><b>Guided (wired)</b>: twisted pair, coaxial cable, optical fibre. The signal follows a physical path.</li><li><b>Unguided (wireless)</b>: radio waves, microwaves, infrared. The signal travels through air.</li></ul>`,
  learn: [
    { title: 'Twisted pair', body: `<p>Two insulated copper wires twisted together to cancel interference. <b>UTP</b> (unshielded) and <b>STP</b> (shielded). Categories CAT 3, 5, 5e, 6. Connector RJ-45. Used in telephone lines and LANs. Cheap, easy, but limited distance and noise-prone.</p>` },
    { title: 'Coaxial cable', body: `<p>A central copper conductor, insulation, a metal shield (braid) and an outer jacket. Standards RG-6, RG-8, RG-11, RG-58, RG-59. BNC connectors. Used for cable TV and older Ethernet. Higher bandwidth, less noise than twisted pair.</p>` },
    { title: 'Optical fibre', body: `<p>Light travels through a glass <b>core</b> surrounded by <b>cladding</b>, by <b>total internal reflection</b>. Modes: multimode (step-index, graded-index) and single-mode. Very high bandwidth, immune to EMI, light and secure; costly and hard to install. Internet backbones.</p>` },
    { title: 'Unguided media', body: `<p><b>Radio waves</b> (3 kHz–1 GHz): omnidirectional, penetrate walls; AM/FM radio, TV (multicast). <b>Microwaves</b> (1–300 GHz): unidirectional, line of sight; cellular, satellite (unicast). <b>Infrared</b> (300 GHz–400 THz): short range, cannot pass walls; TV remotes.</p>` }
  ],
  short: `<p><b>Guided media</b> carry signals along a physical path: <b>twisted pair</b> (telephone, LAN), <b>coaxial cable</b> (cable TV) and <b>optical fibre</b> (light by total internal reflection; Internet backbone). <b>Unguided media</b> are wireless: radio, microwave, infrared.</p>`,
  answer: `<h3>Transmission media</h3><p>A transmission medium is the communication channel that carries information from sender to receiver. It is classified as <b>guided (wired)</b> and <b>unguided (wireless)</b>.</p>
<h3>Guided media</h3>
<p><b>1. Twisted-pair cable</b>: two insulated copper conductors twisted together; twisting cancels electromagnetic interference and crosstalk.<br>Types: <b>UTP</b> (unshielded, common in LANs) and <b>STP</b> (with a metal foil shield).<br>Categories: CAT 3, CAT 5, CAT 5e, CAT 6. Connector: RJ-45.<br>Examples: telephone lines, Ethernet LANs.<br>Adv: cheap, flexible, easy to install. Disadv: low bandwidth, short distance, noise.</p>
<p><b>2. Coaxial cable</b>: a central inner conductor surrounded by an insulating layer, a metallic shield (braid) and an outer plastic cover.<br>Standards: RG-6, RG-8, RG-11, RG-58, RG-59. Connector: BNC.<br>Examples: cable TV, older Ethernet (10Base2).<br>Adv: higher bandwidth than twisted pair, better noise immunity. Disadv: bulky, more costly.</p>
<p><b>3. Optical fibre</b>: carries data as <b>light</b>. A glass core is surrounded by cladding of lower refractive index, so light stays inside by <b>total internal reflection</b>.<br>Modes: multimode step-index, multimode graded-index, single-mode.<br>Examples: Internet backbone, FTTH. Connectors: SC, ST.<br>Adv: very high bandwidth, low attenuation, immune to EMI, secure. Disadv: costly, fragile, hard to install.</p>
<h3>Comparison</h3><table class="tbl"><tr><th>Feature</th><th>Twisted pair</th><th>Coaxial</th><th>Optical fibre</th></tr><tr><td>Signal</td><td>Electrical</td><td>Electrical</td><td>Light</td></tr><tr><td>Cost</td><td>Low</td><td>Medium</td><td>High</td></tr><tr><td>Installation</td><td>Easy</td><td>Moderate</td><td>Difficult</td></tr><tr><td>Speed/bandwidth</td><td>Moderate</td><td>High</td><td>Very high</td></tr><tr><td>Noise</td><td>More affected</td><td>Less affected</td><td>Immune</td></tr><tr><td>Used in</td><td>Telephone, LAN</td><td>Cable TV</td><td>Internet backbone</td></tr></table>
<h3>Guided vs unguided</h3><table class="tbl"><tr><th>Guided</th><th>Unguided</th></tr><tr><td>Wired media</td><td>Wireless media</td></tr><tr><td>Point-to-point</td><td>Broadcast</td></tr><tr><td>Signal follows a physical path</td><td>Signal radiates through air</td></tr><tr><td>Twisted pair, coax, fibre</td><td>Radio, microwave, infrared</td></tr></table>`,
  dg: [
    { tree: { t: 'Transmission media', tone: 'a', kids: [
      { t: 'Guided (wired)', tone: 'u1', kids: [{ t: 'Twisted pair', s: 'UTP/STP · RJ-45' }, { t: 'Coaxial', s: 'RG-59 · BNC' }, { t: 'Optical fibre', s: 'light · TIR' }] },
      { t: 'Unguided (wireless)', tone: 'u2', kids: [{ t: 'Radio', s: 'omni · walls ok' }, { t: 'Microwave', s: 'line of sight' }, { t: 'Infrared', s: 'short range' }] }
    ] } },
    { h: 'Optical fibre cross-section' },
    { t: 'Jacket', tone: 'dim', kids: [{ t: 'Cladding', s: 'lower refractive index', tone: 'u2', kids: [{ t: 'Core', s: 'light bounces by total internal reflection', tone: 'a' }] }] }
  ],
  quiz: [
    { q: 'Light stays inside an optical fibre because of', o: ['Refraction', 'Total internal reflection', 'Diffraction', 'Attenuation'], a: 1, why: 'Core has a higher refractive index than cladding → TIR.' },
    { q: 'RJ-45 is the connector for', o: ['Coaxial cable', 'Twisted pair', 'Optical fibre', 'Microwave'], a: 1, why: 'Ethernet twisted-pair cables use RJ-45.' },
    { q: 'TV remote uses', o: ['Radio waves', 'Microwaves', 'Infrared', 'Coaxial cable'], a: 2, why: 'Infrared: short range, line of sight, cannot pass walls.' }
  ],
  rev: ['Guided: <b>twisted pair</b> (UTP/STP, CAT5/6, RJ-45), <b>coax</b> (RG-59, BNC, cable TV), <b>fibre</b> (light, TIR)', 'Fibre: core + cladding; single-mode, multimode step/graded index', 'Unguided: radio (omni), microwave (line of sight), infrared (short range)', 'Cost/speed: twisted pair < coax < fibre; fibre immune to noise'],
  trick: 'Guided media in order of speed: <b>"Tiny Cats Fly"</b>: Twisted, Coax, Fibre.',
  easy: {
    en: { s: 'Data travels either along a wire (guided) or through the air (unguided).', story: 'Twisted pair is a phone cord, coax is the thick cable to your set-top box, fibre is a glass hair that carries light like a pipe carries water.', words: [['TIR', 'Light bouncing inside the fibre core.'], ['UTP', 'Unshielded twisted pair.'], ['Line of sight', 'Sender and receiver must see each other.']], how: ['Draw the media tree.', 'Explain the 3 guided media with structure + example.', 'Comparison table.'], exam: 'PYQ asked "illustrate guided media with examples": a structure sketch + example for each of the 3, then the comparison table.', yaad: 'Tiny Cats Fly.' },
    bhai: { s: 'Data wire se jaata hai (guided) ya hawa se (unguided).', story: 'Twisted pair = phone ki wire, coax = set-top box wali moti cable, fibre = kaanch ka baal jo light le jaata hai.', words: [['TIR', 'Fibre mein light ka bounce.'], ['UTP', 'Bina shield wala twisted pair.'], ['Line of sight', 'Dono ek dusre ko dekhein.']], how: ['Tree banao.', '3 guided media + example.', 'Table.'], exam: 'PYQ: structure + example har ek ka, phir table.', yaad: 'Tiny Cats Fly.' },
    gaali: { s: 'Wire se ya hawa se. Bas do raaste hain bc.', story: 'Phone ki wire, TV ki moti cable, kaanch ka baal. Itna bhi nahi samjha toh kya karega.', words: [['TIR', 'Light andar hi ghoomti hai.'], ['UTP', 'Bina shield.'], ['Line of sight', 'Seedha dikhna chahiye.']], how: ['Tree bana.', 'Teeno likh.', 'Table.'], exam: 'Last year aaya tha, phir aayega. Likh le gadhe.', yaad: 'Tiny Cats Fly.' }
  }
},
{
  id: 'c1-mux', unit: 1, title: 'Modulation, Multiplexing & Switching', marks: '5', mins: 15,
  q: 'Explain digital-to-analog conversion (ASK, FSK, PSK). What is multiplexing? Explain FDM, TDM and WDM. Compare circuit, message and packet switching.',
  simple: `<p>Three ideas for using a link well:</p>
<ul><li><b>Modulation</b>: carry digital bits on an analog wave by changing its amplitude (ASK), frequency (FSK) or phase (PSK).</li><li><b>Multiplexing</b>: many signals share one link: by frequency (FDM), time slots (TDM) or light colour (WDM).</li><li><b>Switching</b>: how data crosses many links: a dedicated path (circuit), whole message hop by hop (message), or small packets routed independently (packet).</li></ul>`,
  learn: [
    { title: 'ASK, FSK, PSK', body: `<p>ASK changes amplitude (simple, poor noise immunity). FSK changes frequency (more bandwidth, better immunity). PSK changes phase (efficient, needs synchronization, complex).</p>` },
    { title: 'Multiplexing', body: `<p><b>FDM</b>: the bandwidth is split into frequency bands, one per user (radio, cable TV). <b>TDM</b>: each user gets a time slot in a repeating frame (synchronous or statistical). <b>WDM</b>: FDM for light in optical fibre, different wavelengths.</p>` },
    { title: 'Switching', body: `<p><b>Circuit</b>: dedicated path set up first (telephone). <b>Message</b>: store-and-forward of the whole message, one hop at a time (slow, not for voice). <b>Packet</b>: message split into packets with source/destination addresses, each routed independently (Internet).</p>` }
  ],
  short: `<p><b>Multiplexing</b> combines multiple data streams over a single medium: FDM (frequency bands), TDM (time slots), WDM (wavelengths of light). <b>Packet switching</b> breaks messages into packets that are routed independently; circuit switching reserves a dedicated path first.</p>`,
  answer: `<h3>Digital-to-analog conversion</h3><table class="tbl"><tr><th></th><th>ASK</th><th>FSK</th><th>PSK</th></tr><tr><td>Changes</td><td>Amplitude</td><td>Frequency</td><td>Phase</td></tr><tr><td>Bandwidth</td><td>Less</td><td>More</td><td>Less</td></tr><tr><td>Noise immunity</td><td>Poor</td><td>Better</td><td>Better</td></tr><tr><td>Synchronization</td><td>Not required</td><td>Not required</td><td>Required</td></tr><tr><td>Bit rate</td><td>Low</td><td>Moderate</td><td>High</td></tr><tr><td>Implementation</td><td>Simple</td><td>Complex</td><td>Very complex</td></tr></table>
<h3>Multiplexing</h3><p>A technique used to combine and send multiple data streams over a single medium (MUX at sender, DEMUX at receiver).</p><ol><li><b>FDM</b>: the frequency range is divided into bands allocated to each user; analog.</li><li><b>TDM</b>: total time is divided into slots; signals transmitted in frames, one slot per source; digital. Synchronous or asynchronous (statistical).</li><li><b>WDM</b>: same as FDM but optical signals of different wavelengths are carried through fibre.</li></ol>
<h3>Switching</h3><table class="tbl"><tr><th></th><th>Circuit</th><th>Message</th><th>Packet</th></tr><tr><td>Path</td><td>Dedicated, set up first</td><td>Hop by hop (store and forward)</td><td>Each packet routed independently</td></tr><tr><td>Unit</td><td>Continuous stream</td><td>Whole message</td><td>Packets (with addresses)</td></tr><tr><td>Delay</td><td>Setup delay, then none</td><td>High</td><td>Low</td></tr><tr><td>Example</td><td>Telephone</td><td>Telegram, email (old)</td><td>Internet</td></tr></table>`,
  dg: [
    { h: 'Multiplexing' },
    { merge: { from: ['Signal 1', 'Signal 2', 'Signal 3'], to: 'MUX → one link → DEMUX', label: 'FDM · TDM · WDM' } },
    { h: 'TDM frame' },
    { cells: ['1', '2', '3', '4', '1', '2', '3', '4'], cap: 'each source gets its slot in every frame' }
  ],
  quiz: [
    { q: 'WDM is used with', o: ['Twisted pair', 'Coaxial cable', 'Optical fibre', 'Radio'], a: 2, why: 'Wavelength division multiplexing = FDM for light.' },
    { q: 'Which modulation needs synchronization?', o: ['ASK', 'FSK', 'PSK', 'None'], a: 2, why: 'PSK must know the phase reference.' },
    { q: 'The Internet mainly uses', o: ['Circuit switching', 'Message switching', 'Packet switching', 'No switching'], a: 2, why: 'IP datagrams are packet switched.' }
  ],
  rev: ['ASK = amplitude, FSK = frequency, PSK = phase (needs sync)', 'FDM = frequency bands (analog) · TDM = time slots (digital) · WDM = light wavelengths', 'Circuit = dedicated path (phone) · Message = store-and-forward whole message · Packet = independent packets (Internet)', 'Frame = digital data unit; packet = small segment of a large message'],
  trick: 'Multiplexing: <b>F</b>requency, <b>T</b>ime, <b>W</b>avelength → "<b>Free Time Wasted</b>".',
  easy: {
    en: { s: 'Make one wire carry many conversations, and get data across many wires.', story: 'FDM is radio stations on different frequencies; TDM is friends taking turns on one mic; packet switching is sending a book as numbered pages by different couriers.', words: [['MUX', 'Combines signals.'], ['Slot', 'A user\'s turn in TDM.'], ['Store and forward', 'Receive fully, then pass on.']], how: ['ASK/FSK/PSK table.', 'Define + 3 types of multiplexing.', 'Switching comparison.'], exam: 'Three short tables earn most of the marks.', yaad: 'Free Time Wasted.' },
    bhai: { s: 'Ek wire pe kai baatein, aur kai wire se data paar.', story: 'FDM = alag frequency pe radio stations, TDM = ek mic pe baari-baari, packet switching = kitaab ke pages alag courier se.', words: [['MUX', 'Signals jodta hai.'], ['Slot', 'TDM mein baari.'], ['Store and forward', 'Poora lo, phir aage do.']], how: ['ASK/FSK/PSK table.', 'Multiplexing types.', 'Switching table.'], exam: 'Teen table.', yaad: 'Free Time Wasted.' },
    gaali: { s: 'Ek wire pe sab ki bakwaas. Bas.', story: 'Radio stations, ek mic, courier. Samjha? Nahi? Teri marzi.', words: [['MUX', 'Jodne wala.'], ['Slot', 'Baari.'], ['Store-forward', 'Leke aage pel.']], how: ['Tables bana.'], exam: 'Table bana de bc.', yaad: 'Free Time Wasted.' }
  }
},
{
  id: 'c1-wireless', unit: 1, title: 'Wireless Networks: Wi-Fi, Bluetooth, 5G & IEEE 802', marks: '5', mins: 12,
  q: 'Explain IEEE 802.11 (Wi-Fi) architecture, Bluetooth (piconet, scatternet) and the basics of 5G. Compare IEEE 802.3, 802.4 and 802.5.',
  simple: `<ul><li><b>Wi-Fi (IEEE 802.11)</b>: wireless LAN. A group of stations is a <b>BSS</b>; with an access point it is an <b>infrastructure</b> network, without one an <b>ad hoc</b> network.</li><li><b>Bluetooth (802.15)</b>: short-range PAN. A <b>piconet</b> = 1 primary + up to 7 secondaries; piconets joined together = <b>scatternet</b>.</li><li><b>5G</b>: 5th-generation cellular: very high speed, very low latency, massive device count.</li></ul>`,
  learn: [
    { title: 'IEEE 802.11', body: `<p>Defines the physical and data link layers of wireless LANs. <b>BSS</b> (basic service set): stations + optional <b>AP</b>. BSSs joined by a distribution system form an <b>ESS</b>. MAC uses <b>CSMA/CA</b>. Standards 802.11 a/b/g/n/ac/ax.</p>` },
    { title: 'Bluetooth', body: `<p>Connects phones, laptops, headsets over ~10 m in the 2.4 GHz band. <b>Piconet</b>: 1 primary, ≤ 7 active secondaries. <b>Scatternet</b>: several piconets where a station can be a secondary in one and primary in another.</p>` },
    { title: '5G basics', body: `<p>Three goals: <b>eMBB</b> (enhanced mobile broadband, multi-Gbps), <b>URLLC</b> (ultra-reliable low latency, ~1 ms), <b>mMTC</b> (massive IoT). Uses mm-wave bands, massive MIMO, small cells, network slicing.</p>` },
    { title: '802.3 vs 802.4 vs 802.5', body: `<p>802.3 Ethernet: bus, CSMA/CD, frame ≤ 1518 bytes, no priority. 802.4 Token Bus: bus/tree, token, priorities. 802.5 Token Ring: ring, token, priorities.</p>` }
  ],
  short: `<p><b>IEEE 802.11</b> defines wireless LANs; a BSS without an access point is an <b>ad hoc</b> network, with an AP an <b>infrastructure</b> network. <b>Bluetooth</b> forms <b>piconets</b> (1 primary + up to 7 secondaries) that combine into <b>scatternets</b>. <b>5G</b> offers multi-Gbps speed, ~1 ms latency and massive IoT support.</p>`,
  answer: `<h3>IEEE 802.11 (Wi-Fi)</h3><p>IEEE has defined the specification for wireless LANs, called IEEE 802.11, covering the physical and data link layers.</p><ul><li><b>BSS</b> (Basic Service Set): the building block, stations with or without an <b>AP</b> (Access Point).</li><li>A BSS without an AP is an <b>ad hoc network</b>; a BSS with an AP is an <b>infrastructure network</b>.</li><li><b>ESS</b> (Extended Service Set): two or more BSSs with APs connected through a distribution system.</li><li>MAC sublayer uses <b>CSMA/CA</b> with RTS/CTS.</li></ul>
<h3>Bluetooth</h3><p>A wireless LAN/PAN technology designed to connect devices of different functions (mobiles, computers, cameras). Range ~10 m.</p><ul><li><b>Piconet</b>: up to 8 stations: 1 primary and up to 7 secondaries.</li><li><b>Scatternet</b>: piconets combined; a secondary in one piconet can be the primary of another.</li></ul>
<h3>5G basics</h3><ul><li>Peak speeds in Gbps (eMBB), latency about 1 ms (URLLC), millions of devices per km² (mMTC).</li><li>Technologies: mm-wave spectrum, massive MIMO, beamforming, small cells, network slicing.</li><li>Uses: AR/VR, autonomous vehicles, smart cities, remote surgery.</li></ul>
<h3>IEEE 802.3 vs 802.4 vs 802.5</h3><table class="tbl"><tr><th>802.3 (Ethernet)</th><th>802.4 (Token bus)</th><th>802.5 (Token ring)</th></tr><tr><td>Bus topology</td><td>Bus or tree</td><td>Ring</td></tr><tr><td>Frame up to 1518 bytes</td><td>Up to 8202 bytes</td><td>Variable size</td></tr><tr><td>No priority</td><td>Supports priorities</td><td>Priorities possible</td></tr><tr><td>Data 0–1500 bytes</td><td>0–8182 bytes</td><td>No limit</td></tr><tr><td>Simple protocol (CSMA/CD)</td><td>Extremely complex</td><td>Moderately complex</td></tr></table>`,
  dg: [
    { h: 'Wi-Fi BSS' },
    { grid: [{ t: 'Ad hoc', s: 'no AP · stations talk directly', tone: 'u1', kids: ['S', 'S', 'S'] }, { t: 'Infrastructure', s: 'via an AP', tone: 'u2', kids: [{ t: 'AP', tone: 'a' }, 'S', 'S'] }] },
    { h: 'Bluetooth' },
    { tree: { t: 'Primary', tone: 'a', kids: ['Secondary', 'Secondary', { t: 'Secondary / Primary', s: 'joins another piconet → scatternet', tone: 'u3' }] } }
  ],
  quiz: [
    { q: 'Max active secondaries in a Bluetooth piconet', o: ['3', '7', '8', '255'], a: 1, why: '1 primary + up to 7 active secondaries.' },
    { q: 'A BSS without an access point is', o: ['Infrastructure', 'Ad hoc', 'ESS', 'Scatternet'], a: 1, why: 'Stations talk directly: ad hoc network.' },
    { q: 'Wi-Fi\'s MAC method is', o: ['CSMA/CD', 'CSMA/CA', 'Token passing', 'Polling'], a: 1, why: 'Collisions cannot be detected in air, so they are avoided: CSMA/CA.' }
  ],
  rev: ['802.11 Wi-Fi: BSS; no AP = ad hoc, with AP = infrastructure; ESS = many BSSs', 'Wi-Fi uses <b>CSMA/CA</b> (RTS/CTS)', 'Bluetooth piconet: 1 primary + ≤ 7 secondaries; scatternet = joined piconets', '5G: eMBB (Gbps), URLLC (~1 ms), mMTC (massive IoT)', '802.3 Ethernet bus · 802.4 token bus · 802.5 token ring'],
  trick: '<b>8</b> people in a piconet: <b>1</b> boss + <b>7</b> workers, like 1 + 7 = 8 days a week (that\'s Bluetooth).',
  easy: {
    en: { s: 'Wi-Fi joins laptops in a building, Bluetooth joins gadgets near you, 5G joins everything to the phone tower.', story: 'An ad hoc Wi-Fi is friends passing notes directly; infrastructure Wi-Fi is everyone passing notes through the class monitor (AP).', words: [['AP', 'Access point, the Wi-Fi "monitor".'], ['Piconet', 'One small Bluetooth group.'], ['Latency', 'Delay before data arrives.']], how: ['802.11 terms (BSS, AP, ESS).', 'Bluetooth piconet + scatternet sketch.', '5G three goals.', '802.x table.'], exam: 'Diagrams of BSS and piconet are easy marks.', yaad: '1 primary + 7 secondaries.' },
    bhai: { s: 'Wi-Fi building mein, Bluetooth paas ke gadgets, 5G tower se sab.', story: 'Ad hoc = dost seedha chit pass karte hain, infrastructure = monitor (AP) ke through.', words: [['AP', 'Access point.'], ['Piconet', 'Chhota Bluetooth group.'], ['Latency', 'Delay.']], how: ['802.11 terms.', 'Piconet sketch.', '5G goals.', 'Table.'], exam: 'BSS aur piconet ke diagram.', yaad: '1 + 7.' },
    gaali: { s: 'Wi-Fi, Bluetooth, 5G. Phone toh chalata hai, ye bhi padh le bc.', story: 'Bina monitor seedha chit = ad hoc. Monitor ke through = infrastructure.', words: [['AP', 'Monitor.'], ['Piconet', 'Chhota gang.'], ['Latency', 'Teri tarah late.']], how: ['Diagram bana.'], exam: 'Diagram bana, aasan marks.', yaad: '1 + 7.' }
  }
}
];

const cards = [
  [0, 'Five components of data communication?', 'Message, sender, receiver, medium, protocol.'],
  [0, 'Three elements of a protocol?', 'Syntax, semantics, timing.'],
  [0, 'Half-duplex example?', 'Walkie-talkie: both directions, one at a time.'],
  [1, 'Range of LAN / MAN / WAN?', 'LAN ≤ 2 km · MAN 5–50 km · WAN > 50 km.'],
  [1, 'Links in a mesh of n nodes?', 'n(n − 1)/2; each node needs n − 1 ports.'],
  [1, 'Single point of failure in a star?', 'The central hub.'],
  [1, 'Layer of a switch / router / hub?', 'Switch L2 (MAC) · router L3 (IP) · hub L1 (bits).'],
  [1, 'Hub vs switch?', 'Hub broadcasts to all ports; switch sends only to the destination port.'],
  [1, 'Who proposed OSI and when?', 'ISO; work began 1977, published 1984 (ISO 7498).'],
  [1, 'OSI layers bottom to top?', 'Physical, Data link, Network, Transport, Session, Presentation, Application.'],
  [1, 'Which OSI layer encrypts and compresses?', 'Presentation layer.'],
  [1, 'TCP/IP layers?', 'Link, Internet, Transport, Application.'],
  [1, 'Connection-oriented vs connectionless example?', 'Telephone / TCP vs postal mail / UDP.'],
  [1, 'Six service primitives?', 'LISTEN, CONNECT, ACCEPT, RECEIVE, SEND, DISCONNECT.'],
  [1, 'Bit rate vs baud rate?', 'Bit rate = baud rate × bits per signal element.'],
  [1, 'Nyquist formula?', 'Bit rate = 2 × B × log₂L (noiseless).'],
  [1, 'Shannon formula?', 'C = B × log₂(1 + SNR) (noisy channel).'],
  [1, 'Three transmission impairments?', 'Attenuation, distortion, noise.'],
  [1, 'How does light stay in a fibre?', 'Total internal reflection: core has a higher refractive index than cladding.'],
  [1, 'Cable for cable TV?', 'Coaxial cable (RG-59 / RG-6).'],
  [1, 'FDM vs TDM vs WDM?', 'Frequency bands · time slots · light wavelengths in fibre.'],
  [1, 'ASK / FSK / PSK change what?', 'Amplitude / frequency / phase of the carrier.'],
  [1, 'Bluetooth piconet size?', '1 primary + up to 7 active secondaries.'],
  [1, 'Wi-Fi BSS without an AP?', 'Ad hoc network (with an AP: infrastructure).']
];

export default { topics, cards };
