// CN Unit 2: Data Link Layer & Network Layer (CO3, CO4).
// Sources: Dashrath Nandan's notes, CU LMS PPTs 2.1.1 to 3.1.1 (congestion), Forouzan / Tanenbaum.

const topics = [
{
  id: 'c2-dll', unit: 2, title: 'Data Link Layer: Design Issues & Functions', marks: '2 / 5', mins: 12,
  q: 'Explain the design issues and functions of the data link layer.',
  simple: `<p>The data link layer moves a frame <b>one hop</b>: from this node to the next node, not the whole way.</p>
<ul><li><b>Framing</b>: wrap the network-layer packet into a frame (header + payload + trailer).</li><li><b>Physical addressing</b>: MAC addresses of this hop.</li><li><b>Error control</b>, <b>flow control</b> and <b>access control</b> (who may use a shared link).</li></ul>`,
  learn: [
    { title: 'Hop-to-hop delivery', body: `<p>Unlike the network layer (source to destination), the DLL delivers <b>node to node</b>. Every link along the path has its own DLL exchange.</p>` },
    { title: 'Framing', body: `<p>The packet from the network layer becomes a <b>frame</b>: header (addresses, control), payload, trailer (error-check bits). Methods: character count, byte stuffing with flag bytes, bit stuffing (HDLC 01111110).</p>` },
    { title: 'Error, flow, access control', body: `<p><b>Error control</b>: detect/correct corrupted frames (noise, attenuation), retransmit lost ones. <b>Flow control</b>: needed when the receiver is slower than the sender. <b>Access control</b>: when many devices share a link there is a risk of collision; MAC protocols decide who sends.</p>` },
    { title: 'Services to the network layer', body: `<p>Unacknowledged connectionless (Ethernet), acknowledged connectionless (Wi-Fi), acknowledged connection-oriented (reliable links). Sub-layers: <b>LLC</b> (logical link control) and <b>MAC</b> (media access control).</p>` }
  ],
  short: `<p>The <b>data link layer</b> provides node-to-node (hop-to-hop) delivery of <b>frames</b>. Its functions are framing, physical (MAC) addressing, error control, flow control and access control.</p>`,
  answer: `<h3>Introduction</h3><p>The data link layer is layer 2 of OSI. Its primary function is to transfer data from one hop to the next hop, not from source to destination.</p>
<h3>Functions / design issues</h3><ol><li><b>Hop-to-hop (node-to-node) communication</b>.</li><li><b>Framing</b>: the packet received from the network layer is put into a frame: header, payload field, trailer.</li><li><b>Physical addressing</b>: adds the MAC addresses of sender and receiver of this hop.</li><li><b>Error control</b>: data can get corrupted by noise and attenuation; errors are detected (and corrected or retransmitted). Uses the trailer (CRC).</li><li><b>Flow control</b>: if the receiver's speed is lower than the sender's, the sender must be slowed down (stop-and-wait, sliding window).</li><li><b>Access control</b>: when multiple devices share the same link there is a risk of collision; the MAC sub-layer decides who sends (ALOHA, CSMA).</li></ol>
<h3>Services provided to the network layer</h3><ul><li>Unacknowledged connectionless service</li><li>Acknowledged connectionless service</li><li>Acknowledged connection-oriented service</li></ul>
<h3>Sub-layers</h3><p><b>LLC</b> (flow and error control, multiplexing) and <b>MAC</b> (framing, addressing, medium access).</p>`,
  dg: [
    { h: 'Packet becomes a frame' },
    { flow: [{ t: 'Packet', s: 'from network layer', tone: 'u2' }, { t: 'Header | Payload | Trailer', s: 'frame', tone: 'a' }, { t: 'Next hop', tone: 'ok' }], labels: ['framing', 'hop-to-hop'] },
    { grid: [{ t: 'Framing', tone: 'u1' }, { t: 'Addressing', tone: 'u1' }, { t: 'Error control', tone: 'u2' }, { t: 'Flow control', tone: 'u2' }, { t: 'Access control', tone: 'u3' }] }
  ],
  quiz: [
    { q: 'Data link layer delivery is', o: ['Process-to-process', 'Source-to-destination', 'Hop-to-hop', 'End-to-end'], a: 2, why: 'DLL moves frames from one node to the next.' },
    { q: 'The error-check bits are in the frame\'s', o: ['Header', 'Payload', 'Trailer', 'Flag'], a: 2, why: 'CRC/checksum sits in the trailer.' },
    { q: 'Needed when the receiver is slower than the sender', o: ['Error control', 'Flow control', 'Access control', 'Framing'], a: 1, why: 'Flow control throttles the sender.' }
  ],
  rev: ['DLL = <b>hop-to-hop</b> delivery of frames', 'Functions: <b>framing, addressing (MAC), error control, flow control, access control</b>', 'Frame = header + payload + trailer', 'Sub-layers: LLC + MAC'],
  trick: 'DLL jobs: <b>"FAEFA"</b>: Framing, Addressing, Error, Flow, Access.',
  easy: {
    en: { s: 'The data link layer is the delivery van for one road segment.', story: 'A parcel from Delhi to Mumbai changes vans at each city. Each van (data link) only cares about getting it to the next city safely.', words: [['Frame', 'DLL data unit.'], ['MAC', 'Hardware address.'], ['Trailer', 'End part with error-check bits.']], how: ['Define hop-to-hop.', 'List 5 functions with one line each.', 'Draw the frame.'], exam: 'Numbered list of functions + frame diagram.', yaad: 'FAEFA.' },
    bhai: { s: 'DLL = ek sadak ke tukde ki delivery van.', story: 'Delhi se Mumbai parcel, har shehar pe van badalti hai. Har van sirf agle shehar tak.', words: [['Frame', 'DLL ka data.'], ['MAC', 'Hardware address.'], ['Trailer', 'Error-check bits.']], how: ['Hop-to-hop.', '5 functions.', 'Frame diagram.'], exam: 'List + diagram.', yaad: 'FAEFA.' },
    gaali: { s: 'Ek hop ki delivery. Aage ki tension nahi bc.', story: 'Van agle shehar tak, bas.', words: [['Frame', 'Packet ka dabba.'], ['MAC', 'Address.'], ['Trailer', 'Piche ka hissa.']], how: ['5 kaam likh.'], exam: 'List bana gadhe.', yaad: 'FAEFA.' }
  }
},
{
  id: 'c2-error', unit: 2, title: 'Error Detection & Correction: Parity, Checksum, Hamming', marks: '5', mins: 18,
  q: 'What are single-bit and burst errors? Explain error detection methods (parity, VRC, LRC, checksum, CRC) and error correction using the Hamming code. Define Hamming distance.',
  simple: `<p>Bits can flip on the way. We add <b>redundant bits</b> so the receiver can notice (detection) or even fix (correction) the error.</p>
<ul><li><b>Single-bit error</b>: one bit changed. <b>Burst error</b>: two or more bits in a row.</li><li>Detection: parity (VRC), 2-D parity (LRC), checksum, CRC.</li><li>Correction: <b>Hamming code</b> adds r parity bits where 2<sup>r</sup> ≥ m + r + 1.</li></ul>`,
  learn: [
    { title: 'Parity (VRC) and LRC', body: `<p><b>VRC</b>: one parity bit per data unit makes the count of 1s even (or odd). Detects all single-bit errors, misses even numbers of flips. <b>LRC</b>: a block of rows; parity computed per column too (2-D), catches more bursts.</p>` },
    { title: 'Checksum', body: `<p>Split data into k-bit words, add them with 1's-complement arithmetic (wrap carries), complement the sum: that is the checksum. The receiver adds everything; all 1s → result complements to 0 → accept.</p>` },
    { title: 'Hamming distance', body: `<p>The number of positions where two equal-length words differ = number of 1s in their XOR. Example: 00000 ⊕ 10101 = 10101 → distance 3. To detect d errors need d<sub>min</sub> ≥ d + 1; to correct t errors need d<sub>min</sub> ≥ 2t + 1.</p>` },
    { title: 'Hamming code', body: `<p>For m data bits choose r with <b>2<sup>r</sup> ≥ m + r + 1</b>. Parity bits go at positions 1, 2, 4, 8… Each checks the positions whose binary index has that bit set. The receiver recomputes; the failed checks spell out the position of the wrong bit.</p>` }
  ],
  short: `<p>Errors are <b>single-bit</b> or <b>burst</b>. Detection adds redundancy: parity (VRC), LRC, checksum, CRC. <b>Hamming code</b> corrects single-bit errors using r parity bits with 2<sup>r</sup> ≥ m + r + 1. <b>Hamming distance</b> = number of differing bits between two words (count of 1s in the XOR).</p>`,
  answer: `<h3>Types of error</h3><ul><li><b>Single-bit error</b>: only one bit of the data unit is changed.</li><li><b>Burst error</b>: two or more bits are changed, in a continuous form.</li></ul>
<h3>Error detection (redundancy)</h3><p>Adding extra bits to detect errors at the destination.</p>
<ol><li><b>Parity check / VRC</b> (vertical redundancy check): a parity bit makes the number of 1s even (even parity) or odd. Detects single-bit errors.</li><li><b>LRC</b> (longitudinal redundancy check): data in rows; a parity row is computed for every column.</li><li><b>Checksum</b>: sender adds segments using 1's-complement arithmetic and sends the complement of the sum; receiver adds all including the checksum: if the complement is 0, accept.</li><li><b>CRC</b> (cyclic redundancy check): binary division by a generator polynomial; the remainder is appended (see CRC topic).</li></ol>
<h3>Error correction</h3><p>Either the receiver asks the sender to resend (retransmission), or uses an <b>error-correcting code</b> that corrects automatically.</p>
<p><b>Hamming code</b>: detects and corrects single-bit errors.<br>Number of redundant bits r: <b>2<sup>r</sup> ≥ m + r + 1</b>.<br>Process: ① decide r, ② insert parity bits at positions 1, 2, 4, 8, …, ③ send data, ④ receiver recalculates the parity bits, ⑤ the result (read as binary) gives the error position; flip it and accept.<br>Example: m = 4 → r = 3 (2³ = 8 ≥ 4 + 3 + 1) → a 7-bit code.</p>
<h3>Hamming distance</h3><p>The number of differing bits between two words of the same size. Calculate: XOR the two words and count the 1s. 00000 ⊕ 10101 = 10101 → <b>distance = 3</b>.</p>`,
  dg: [
    { tree: { t: 'Error detection', tone: 'a', kids: [{ t: 'Parity / VRC', s: 'one bit', tone: 'u1' }, { t: 'LRC', s: '2-D parity', tone: 'u1' }, { t: 'Checksum', s: '1\'s complement', tone: 'u2' }, { t: 'CRC', s: 'binary division', tone: 'u3' }] } },
    { h: 'Hamming distance: XOR and count 1s' },
    { cells: ['0', '0', '0', '0', '0'], cap: 'word 1' },
    { cells: ['1', '0', '1', '0', '1'], cap: 'word 2' },
    { cells: ['1', '0', '1', '0', '1'], cap: 'XOR → three 1s → distance 3', hl: true }
  ],
  quiz: [
    { q: 'Redundant bits for 7 data bits (Hamming)?', o: ['3', '4', '5', '7'], a: 1, why: '2⁴ = 16 ≥ 7 + 4 + 1 = 12; 2³ = 8 < 11.' },
    { q: 'Hamming distance between 10101 and 11110', o: ['1', '2', '3', '4'], a: 2, why: 'XOR = 01011 → three 1s.' },
    { q: 'Simple parity fails when', o: ['1 bit flips', '3 bits flip', '2 bits flip', 'Never'], a: 2, why: 'An even number of flips keeps the parity the same.' }
  ],
  rev: ['Single-bit vs <b>burst</b> (≥ 2 bits) error', 'Detection: parity/VRC, LRC, checksum, CRC (all add redundancy)', 'Hamming: <b>2<sup>r</sup> ≥ m + r + 1</b>; parity at positions 1, 2, 4, 8', 'Hamming distance = 1s in XOR; detect d: d<sub>min</sub> ≥ d + 1, correct t: ≥ 2t + 1', 'CRC efficiency = m/(m + r)'],
  trick: 'Hamming parity bits sit at <b>powers of 2</b>: 1, 2, 4, 8 (positions where the bits "power up").',
  easy: {
    en: { s: 'Add a few extra bits so you can tell if the message got scrambled, or even fix it.', story: 'Writing your phone number twice on a form lets the reader spot a typo (detection). Hamming code is like a Sudoku: the checks tell exactly which cell is wrong (correction).', words: [['Redundancy', 'Extra bits added for checking.'], ['Burst error', 'Several adjacent bits wrong.'], ['Hamming distance', 'How many bits differ.']], how: ['Define error types.', 'Tree of detection methods.', 'Hamming formula + example.', 'Distance via XOR.'], exam: 'Tree diagram + one line per method + Hamming formula with a worked r + one distance example.', yaad: 'Parity bits at 1, 2, 4, 8.' },
    bhai: { s: 'Kuch extra bits jodo taaki pata chale message bigda ya nahi, ya theek bhi ho jaye.', story: 'Form pe number do baar likho, galti pakdi jayegi (detection). Hamming = Sudoku, batata hai kaunsa box galat (correction).', words: [['Redundancy', 'Extra check bits.'], ['Burst', 'Kai bits saath mein galat.'], ['Hamming distance', 'Kitne bits alag.']], how: ['Error types.', 'Methods tree.', 'Hamming formula.', 'XOR se distance.'], exam: 'Tree + formula + example.', yaad: '1, 2, 4, 8.' },
    gaali: { s: 'Extra bits jod, galti pakad. Teri galti koi nahi pakadta bc.', story: 'Number do baar likh. Hamming Sudoku jaisa hai.', words: [['Redundancy', 'Extra bits.'], ['Burst', 'Bahut saare galat.'], ['Distance', 'Kitne alag.']], how: ['Formula ratt.', 'XOR kar.'], exam: 'Formula galat likha toh gaya, gadhe.', yaad: '2ʳ ≥ m + r + 1.' }
  }
},
{
  id: 'c2-crc', unit: 2, title: 'CRC: Cyclic Redundancy Check (numerical)', marks: '5', mins: 15, pyq: 'Q8 · 5M', imp: true,
  q: 'Explain Cyclic Redundancy Check. Suppose we want to transmit the message 11001001 and protect it from errors using the CRC polynomial x³ + 1. Use polynomial long division to deduce the message that should be transmitted. <i>(PYQ 2025-26 · Q8 · 5M)</i>',
  simple: `<p>CRC is error detection by <b>binary (mod-2) division</b>.</p>
<ol><li>Write the generator polynomial as bits: x³ + 1 = <b>1001</b> (degree 3).</li><li>Append <b>3 zeros</b> to the message (as many as the degree).</li><li>Divide using XOR (no borrows).</li><li>The 3-bit <b>remainder</b> replaces the zeros. That is the transmitted codeword.</li><li>Receiver divides again: remainder 0 → no error.</li></ol>`,
  learn: [
    { title: 'Generator to bits', body: `<p>Write a 1 for every power present: x³ + 1 = 1·x³ + 0·x² + 0·x¹ + 1·x⁰ → <b>1001</b>. Degree r = 3 → append 3 zeros.</p>` },
    { title: 'Dividend', body: `<p>Message 11001001 + 000 → <b>11001001000</b>.</p>` },
    { title: 'Mod-2 division', body: `<p>1100⊕1001 = 0101 → 1011⊕1001 = 0010 → 1000⊕1001 = 0001 → 1100⊕1001 = 0101 → 1010⊕1001 = 0011. Quotient 11010011, <b>remainder 011</b>.</p>` },
    { title: 'Codeword', body: `<p>Replace the 3 zeros with 011: transmitted = <b>11001001 011</b> = 11001001011. Check: dividing 11001001011 by 1001 leaves remainder 000.</p>` }
  ],
  short: `<p><b>CRC</b> appends r zero bits (r = degree of the generator) to the message, divides by the generator using mod-2 (XOR) division and replaces the zeros with the remainder. The receiver divides the codeword by the same generator; a zero remainder means no error.</p>`,
  answer: `<h3>Cyclic Redundancy Check</h3><p>CRC is an error-detection technique in which the sender divides the data by a <b>generator polynomial</b> using modulo-2 division and appends the remainder (the CRC bits) to the data. The receiver divides the received codeword by the same generator; if the remainder is zero the data is accepted, otherwise it is rejected.</p>
<h3>Steps</h3><ol><li>Find the degree r of the generator; append r zeros to the message.</li><li>Divide by the generator using XOR (mod-2) subtraction.</li><li>The remainder (r bits) is the CRC.</li><li>Transmitted codeword = message + CRC.</li></ol>
<h3>Numerical (PYQ Q8)</h3><p>Message M = 11001001. Generator G(x) = x³ + 1 → <b>1001</b>; degree r = 3.<br>Dividend = 11001001 <b>000</b>.</p>
<table class="tbl"><tr><th>Step</th><th>Bits under the divisor</th><th>XOR 1001</th><th>Result</th><th>Quotient bit</th></tr>
<tr><td>1</td><td>1100</td><td>1001</td><td>0101</td><td>1</td></tr>
<tr><td>2</td><td>1011 (101 + next bit 1)</td><td>1001</td><td>0010</td><td>1</td></tr>
<tr><td>3</td><td>0100 (leading 0)</td><td>0000</td><td>0100</td><td>0</td></tr>
<tr><td>4</td><td>1000</td><td>1001</td><td>0001</td><td>1</td></tr>
<tr><td>5–6</td><td>0011, 0110 (leading 0s)</td><td>0000</td><td>shift</td><td>0, 0</td></tr>
<tr><td>7</td><td>1100</td><td>1001</td><td>0101</td><td>1</td></tr>
<tr><td>8</td><td>1010</td><td>1001</td><td>0011</td><td>1</td></tr></table>
<p>Quotient = 11010011.</p>
<p>Carried out bit by bit: 1100⊕1001 = 0101 → 1011⊕1001 = 0010 → 1000⊕1001 = 0001 → 1100⊕1001 = 0101 → 1010⊕1001 = 0011.<br><b>Remainder = 011</b>.</p>
<p><b>Transmitted message = 11001001 011 = 11001001011</b>.</p>
<h3>Verification at the receiver</h3><p>11001001011 ÷ 1001 gives remainder 000 → no error detected.</p>
<p>(Assignment example: data 1101, generator 1011 → remainder 001 → codeword 1101001.)</p>`,
  dg: [
    { h: 'CRC in four steps' },
    { flow: [{ t: '11001001', s: 'message', tone: 'u1' }, { t: '11001001000', s: '+ 3 zeros', tone: 'dim' }, { t: '÷ 1001', s: 'XOR division', tone: 'a' }, { t: 'remainder 011', tone: 'warn' }, { t: '11001001011', s: 'send this', tone: 'ok' }] },
    { h: 'The XOR steps' },
    { cells: ['1100⊕1001=0101', '1011⊕1001=0010', '1000⊕1001=0001', '1100⊕1001=0101', '1010⊕1001=0011'], cap: 'remainder = last 3 bits = 011' }
  ],
  quiz: [
    { q: 'x⁴ + x + 1 as bits', o: ['10011', '11001', '1011', '10101'], a: 0, why: 'Powers 4, 1, 0 present → 1 0 0 1 1.' },
    { q: 'With generator 1001, how many zeros are appended?', o: ['1', '2', '3', '4'], a: 2, why: 'Degree 3 → append 3 zeros.' },
    { q: 'Receiver accepts the frame when the remainder is', o: ['All 1s', 'Zero', 'Equal to the generator', 'Odd'], a: 1, why: 'Zero remainder = no detectable error.' }
  ],
  rev: ['Generator x³ + 1 → <b>1001</b>; append <b>degree</b> zeros', 'Mod-2 division = XOR, no borrow', 'PYQ: 11001001 ÷ 1001 → remainder <b>011</b> → send <b>11001001011</b>', 'Receiver: remainder 0 → accept', 'Assignment: 1101 ÷ 1011 → remainder 001 → 1101001'],
  trick: 'CRC = <b>"Zeros In, Remainder Out"</b>: append zeros, divide, swap zeros for the remainder.',
  easy: {
    en: { s: 'Divide the message by a fixed number; send the leftover with it; the receiver checks the division comes out even.', story: 'Like a cheque with a check digit: the bank recomputes it, and if it doesn\'t match something was mistyped.', words: [['Generator', 'The fixed divisor polynomial.'], ['Mod-2', 'Arithmetic where subtraction is XOR.'], ['Codeword', 'Message + CRC bits.']], how: ['Polynomial → bits.', 'Append degree zeros.', 'XOR division step by step.', 'Append remainder; verify.'], exam: 'Show every XOR line of the long division. Box the remainder and the final codeword.', yaad: 'Zeros In, Remainder Out. 11001001 → 11001001011.' },
    bhai: { s: 'Message ko fixed number se divide karo, bacha hua saath bhejo, receiver check kare ki poora divide hua.', story: 'Cheque ka check digit jaisa: bank phir se calculate karta hai.', words: [['Generator', 'Fixed divisor.'], ['Mod-2', 'Subtract = XOR.'], ['Codeword', 'Message + CRC.']], how: ['Polynomial → bits.', 'Zeros jodo.', 'XOR division.', 'Remainder jodo.'], exam: 'Har XOR line dikhao, remainder box karo.', yaad: '11001001 → 11001001011.' },
    gaali: { s: 'Divide kar, bacha hua chipka, bhej de bc.', story: 'Cheque ka check digit, samjha?', words: [['Generator', 'Divisor.'], ['Mod-2', 'XOR.'], ['Codeword', 'Final bits.']], how: ['Zeros laga.', 'XOR kar.', 'Remainder chipka.'], exam: 'Last year aaya tha. Steps dikha warna 0, chutiye.', yaad: 'Remainder 011.' }
  }
},
{
  id: 'c2-sliding', unit: 2, title: 'Flow Control & Sliding Window Protocols', marks: '10', mins: 25, pyq: 'Q11 · 10M', imp: true,
  q: 'Explain the sliding window protocol for the data link layer in detail. Compare its various types (Stop-and-Wait ARQ, Go-Back-N ARQ, Selective Repeat ARQ). <i>(PYQ 2025-26 · Q11 · 10M)</i>',
  simple: `<p><b>Flow control</b> tells the sender how much data it can send before waiting for an acknowledgement (ACK).</p>
<ul><li>Noiseless channel: <b>Simplest</b> protocol, <b>Stop-and-Wait</b>.</li><li>Noisy channel (with retransmission, ARQ): <b>Stop-and-Wait ARQ</b>, <b>Go-Back-N ARQ</b>, <b>Selective Repeat ARQ</b>.</li></ul>
<p>A <b>sliding window</b> is the range of sequence numbers the sender may send without waiting. As ACKs arrive, the window slides forward.</p>`,
  learn: [
    { title: 'Stop-and-Wait (ARQ)', body: `<p>Send one frame, wait for its ACK, then send the next. Frames numbered 0/1 (1-bit). On a timeout (lost frame or ACK) resend. Window size 1. Simple but wasteful on long links.</p>` },
    { title: 'Go-Back-N ARQ', body: `<p>Send up to <b>2<sup>m</sup> − 1</b> frames without waiting (m = bits in the sequence number). Receiver window = 1: it accepts only in order and discards out-of-order frames. If frame k is lost, the sender <b>resends k and everything after it</b>. Cumulative ACKs.</p>` },
    { title: 'Selective Repeat ARQ', body: `<p>Sender and receiver windows both <b>2<sup>m−1</sup></b>. The receiver buffers out-of-order frames and sends a <b>NAK</b> for the missing one; only that frame (or one whose timer expired) is resent.</p>` },
    { title: 'Efficiency', body: `<p>With a = propagation time / transmission time, Stop-and-Wait efficiency η = 1/(1 + 2a). Sliding windows of size W get up to W/(1 + 2a), so more frames in flight = better use of a long, fast link.</p>` }
  ],
  short: `<p>A <b>sliding window</b> lets the sender transmit several frames (up to the window size) before needing an ACK. <b>Go-Back-N</b> (sender window 2<sup>m</sup> − 1, receiver 1) retransmits the lost frame and all after it; <b>Selective Repeat</b> (both windows 2<sup>m−1</sup>) retransmits only the lost frame.</p>`,
  answer: `<h3>Flow control</h3><p>A set of procedures that tells the sender how much data it can transmit before it must wait for an acknowledgement from the receiver.</p>
<p>Noiseless channel: Simplest protocol (no flow or error control; sender sends, receiver receives without ACK), Stop-and-Wait protocol. Noisy channel: Stop-and-Wait ARQ, Go-Back-N ARQ, Selective Repeat ARQ.</p>
<h3>Stop-and-Wait ARQ</h3><p>The sender sends one frame and waits for its ACK before sending the next. It adds error control: frames carry sequence numbers 0 and 1; a timer is started; if the frame or ACK is lost, the frame is retransmitted when the timer expires. Window size = 1.</p>
<h3>Sliding window concept</h3><p>Frames are numbered modulo 2<sup>m</sup> (m-bit sequence number field). The sender keeps a window of frames that may be sent without an ACK; when an ACK arrives the window slides right. The receiver keeps a window of frames it is ready to accept.</p>
<h3>Go-Back-N ARQ</h3><ul><li>Sender can send multiple frames without receiving the ACK of the previous one.</li><li>Sender window size = <b>2<sup>m</sup> − 1</b> (m = 3 → 7); receiver window = <b>1</b>.</li><li>Receiver accepts frames only in order; out-of-order frames are discarded.</li><li>If a frame is lost or its timer expires, the sender goes back and resends that frame <b>and all frames after it</b>.</li><li>Example: frames 0, 1, 2, 3 sent; frame 2 lost → receiver discards 3 → sender resends 2 and 3.</li></ul>
<h3>Selective Repeat ARQ</h3><ul><li>Retransmits only those frames for which a <b>NAK</b> (negative ACK) is received or whose timer expired.</li><li>Sender and receiver window size = <b>2<sup>m−1</sup></b> (m = 3 → 4).</li><li>Receiver buffers out-of-order frames and delivers them in order once the gap is filled.</li><li>Example: frame 2 lost, frame 3 received and stored → NAK 2 → only frame 2 is resent.</li></ul>
<h3>Comparison</h3><table class="tbl"><tr><th>Feature</th><th>Stop-and-Wait</th><th>Go-Back-N</th><th>Selective Repeat</th></tr><tr><td>Sender window</td><td>1</td><td>2<sup>m</sup> − 1</td><td>2<sup>m−1</sup></td></tr><tr><td>Receiver window</td><td>1</td><td>1</td><td>2<sup>m−1</sup></td></tr><tr><td>Retransmission</td><td>The one frame</td><td>Error frame and all following frames</td><td>Only the lost/error frame</td></tr><tr><td>Out-of-order frames</td><td>N/A</td><td>Discarded</td><td>Stored (buffered)</td></tr><tr><td>Complexity</td><td>Simplest</td><td>Simple</td><td>More complex</td></tr><tr><td>Efficiency</td><td>Lowest: 1/(1 + 2a)</td><td>Lower (wastes bandwidth)</td><td>Highest</td></tr><tr><td>Buffer required</td><td>Least</td><td>Less</td><td>More</td></tr></table>
<p><b>Conclusion:</b> Selective Repeat uses bandwidth best but needs more buffer and logic; Go-Back-N is simpler; Stop-and-Wait suits short, slow links.</p>`,
  dg: [
    { h: 'Go-Back-N sender window (m = 3)' },
    { cells: ['0', '1', '2', '3', '4', '5', '6', '7', '0', '1'], cap: 'window of 7 = 2³ − 1 frames may be outstanding', idx: false },
    { h: 'Frame 2 lost' },
    { grid: [
      { t: 'Go-Back-N', tone: 'warn', col: true, kids: ['0 ✓ 1 ✓', '2 ✗ lost', '3 discarded', 'resend 2, 3'] },
      { t: 'Selective Repeat', tone: 'ok', col: true, kids: ['0 ✓ 1 ✓', '2 ✗ lost', '3 buffered + NAK 2', 'resend only 2'] }
    ] }
  ],
  quiz: [
    { q: 'Go-Back-N sender window with a 3-bit sequence number', o: ['3', '4', '7', '8'], a: 2, why: '2³ − 1 = 7.' },
    { q: 'Selective Repeat window with m = 4', o: ['4', '8', '15', '16'], a: 1, why: '2^(m−1) = 2³ = 8.' },
    { q: 'Which protocol discards out-of-order frames?', o: ['Selective Repeat', 'Go-Back-N', 'Both', 'Neither'], a: 1, why: 'GBN receiver window is 1; it accepts only the expected frame.' }
  ],
  rev: ['Flow control = how much to send before waiting for ACK', 'Stop-and-Wait ARQ: window 1, seq 0/1, timer; η = 1/(1 + 2a)', '<b>GBN</b>: sender 2<sup>m</sup> − 1, receiver 1; resend lost + all after; discards out-of-order', '<b>SR</b>: both 2<sup>m−1</sup>; NAK; resend only lost; buffers', 'SR = most efficient, most complex'],
  trick: '<b>G</b>o-<b>B</b>ack-N = "<b>G</b>o <b>B</b>ack and redo everything." <b>S</b>elective = "<b>S</b>niper: resend only the missed one."',
  easy: {
    en: { s: 'Send several frames before waiting; if one is lost, either redo from there (GBN) or redo just that one (SR).', story: 'A teacher dictating notes: Stop-and-Wait is waiting for a nod after every sentence. Go-Back-N is "you missed line 5? I\'ll repeat 5, 6, 7, 8". Selective Repeat is "you missed line 5? Here\'s just line 5".', words: [['ACK / NAK', 'Positive / negative acknowledgement.'], ['Window', 'Frames allowed in flight.'], ['ARQ', 'Automatic Repeat reQuest.']], how: ['Define flow control and list protocols.', 'Explain the sliding window idea.', 'Explain GBN and SR with a timeline sketch.', 'Comparison table.'], exam: '10 marks: intro, classification, each protocol with window size + timeline diagram, then the comparison table.', yaad: 'GBN 2ᵐ − 1 / 1 · SR 2ᵐ⁻¹ / 2ᵐ⁻¹.' },
    bhai: { s: 'Kai frames bhejo bina ruke; ek gaya toh ya wahan se sab dubara (GBN) ya sirf wahi (SR).', story: 'Teacher notes likhwa rahi: Stop-and-Wait = har line ke baad sir hilao. GBN = line 5 miss? 5, 6, 7, 8 dubara. SR = sirf 5.', words: [['ACK/NAK', 'Haan / naa ka reply.'], ['Window', 'Kitne frames raaste mein.'], ['ARQ', 'Automatic Repeat reQuest.']], how: ['Flow control + list.', 'Sliding window idea.', 'GBN, SR timeline.', 'Table.'], exam: '10 marks: har protocol + diagram + table.', yaad: 'GBN 2ᵐ−1, SR 2ᵐ⁻¹.' },
    gaali: { s: 'Frame gaya toh ya sab dubara ya sirf woh. Bas itna bc.', story: 'Teacher dictation: GBN = phir se sab, SR = sirf jo chhoota.', words: [['ACK', 'Mil gaya.'], ['NAK', 'Nahi mila.'], ['Window', 'Raaste ke frames.']], how: ['Window size ratt.', 'Diagram bana.', 'Table bana.'], exam: '10 marks ka pakka sawaal hai, chhoda toh fail gadhe.', yaad: 'Go Back vs Sniper.' }
  }
},
{
  id: 'c2-hdlc', unit: 2, title: 'DLL Protocols: HDLC & PPP', marks: '5', mins: 12,
  q: 'Explain HDLC (station types, configurations, transfer modes) and PPP (frame format, features, phases).',
  simple: `<ul><li><b>HDLC</b> (High-level Data Link Control): an ISO, bit-oriented protocol for point-to-point and multipoint links; reliable, full duplex, flow control.</li><li><b>PPP</b> (Point-to-Point Protocol): carries network-layer packets over a direct link (dial-up, ADSL). Byte-oriented, detects errors but does not correct them, no flow control.</li></ul>`,
  learn: [
    { title: 'HDLC stations and modes', body: `<p>Stations: <b>primary</b> (sends commands), <b>secondary</b> (responds), <b>combined</b> (both). Configurations: unbalanced and balanced. Modes: <b>NRM</b> (normal response), <b>ARM</b> (asynchronous response), <b>ABM</b> (asynchronous balanced). Frame types: I (information), S (supervisory), U (unnumbered). Flag 01111110.</p>` },
    { title: 'PPP features', body: `<p>Packet framing (encapsulates a datagram), multi-protocol (carries any network-layer protocol), bit transparency, error detection (no correction), authentication (PAP, CHAP), link configuration (LCP), network config (NCP). Not provided: error correction, flow control, sequencing.</p>` },
    { title: 'PPP frame and phases', body: `<p>Frame: Flag 01111110 | Address 11111111 | Control 00000011 | Protocol (1–2 bytes) | Information | FCS (2–4 bytes) | Flag. Phases: Dead → Establish (LCP) → Authenticate → Network (NCP) → Open → Terminate → Dead.</p>` }
  ],
  short: `<p><b>HDLC</b> is a bit-oriented ISO protocol for point-to-point and multipoint links with primary, secondary and combined stations and three modes (NRM, ARM, ABM). <b>PPP</b> is a byte-oriented point-to-point protocol used for dial-up/ADSL; it supports framing, multiple network protocols, error detection and authentication, but no error correction or flow control.</p>`,
  answer: `<h3>HDLC: High-level Data Link Control</h3><p>Defined by ISO for use on both point-to-point and multipoint data links. Bit-oriented; supports full-duplex communication; reliable, with flow control.</p>
<p><b>Station types:</b> (i) Primary: responsible for controlling the operation, sends commands; (ii) Secondary: operates under the primary, sends responses; (iii) Combined: acts as both.</p>
<p><b>Configurations:</b> Unbalanced (one primary, many secondaries) and Balanced (two combined stations).</p>
<p><b>Modes of data transfer:</b> Normal Response Mode (NRM), Asynchronous Response Mode (ARM), Asynchronous Balanced Mode (ABM). Non-operational: normal/asynchronous disconnected mode, initialization mode.</p>
<p><b>Frame types:</b> I-frames (user data), S-frames (ACK/flow control), U-frames (link management). Each frame starts and ends with the flag 01111110 (bit stuffing).</p>
<h3>PPP: Point-to-Point Protocol</h3><p>A DLL protocol used to encapsulate higher network-layer protocols over synchronous and asynchronous lines. One sender, one receiver, one link. Used in dial-up, ADSL, backbones.</p>
<p><b>Features:</b> packet framing, multi-protocol, bit transparency, error detection (no correction), authentication (PAP/CHAP), management features. <b>Not provided:</b> error correction, flow control.</p>
<p><b>Frame format:</b></p><table class="tbl"><tr><th>Flag</th><th>Address</th><th>Control</th><th>Protocol</th><th>Information</th><th>FCS</th><th>Flag</th></tr><tr><td>01111110</td><td>11111111</td><td>00000011</td><td>1–2 B</td><td>variable</td><td>2–4 B</td><td>01111110</td></tr></table>
<p><b>Transition phases:</b> Dead → Link establishment → Authenticate → Network-layer configuration → Open (data) → Terminate → Dead.</p>
<h3>HDLC vs PPP</h3><table class="tbl"><tr><th>HDLC</th><th>PPP</th></tr><tr><td>Bit-oriented</td><td>Byte-oriented</td></tr><tr><td>Point-to-point and multipoint</td><td>Point-to-point only</td></tr><tr><td>Flow and error control</td><td>Error detection only</td></tr><tr><td>No authentication</td><td>Authentication (PAP/CHAP)</td></tr></table>`,
  dg: [
    { h: 'PPP phases' },
    { flow: [{ t: 'Dead', tone: 'dim' }, { t: 'Establish', s: 'LCP', tone: 'u1' }, { t: 'Authenticate', s: 'PAP/CHAP', tone: 'u2' }, { t: 'Network', s: 'NCP', tone: 'u3' }, { t: 'Open', s: 'data', tone: 'ok' }, { t: 'Terminate', tone: 'warn' }] },
    { h: 'HDLC configurations' },
    { grid: [{ t: 'Unbalanced', s: 'primary → secondaries', tone: 'u1', kids: ['Secondary', 'Secondary'] }, { t: 'Balanced', s: 'combined ⇄ combined', tone: 'u2' }] }
  ],
  quiz: [
    { q: 'PPP does NOT provide', o: ['Authentication', 'Error detection', 'Flow control', 'Framing'], a: 2, why: 'PPP has no flow control or error correction.' },
    { q: 'HDLC flag pattern', o: ['11111111', '01111110', '00000011', '10101010'], a: 1, why: 'Flag 01111110 marks frame boundaries.' },
    { q: 'HDLC mode where both stations are combined', o: ['NRM', 'ARM', 'ABM', 'DM'], a: 2, why: 'Asynchronous Balanced Mode.' }
  ],
  rev: ['HDLC: ISO, bit-oriented, point-to-point + multipoint, full duplex', 'Stations: primary, secondary, combined · Modes: <b>NRM, ARM, ABM</b>', 'Frames: I, S, U; flag 01111110', 'PPP: byte-oriented, multi-protocol, error <b>detection</b> only, authentication, no flow control', 'PPP phases: Dead → Establish → Authenticate → Network → Open → Terminate'],
  trick: 'PPP phases: <b>"Don\'t Eat And Nap On Time"</b>: Dead, Establish, Authenticate, Network, Open, Terminate.',
  easy: {
    en: { s: 'HDLC is the strict, reliable link protocol; PPP is the simple one your old dial-up modem used.', story: 'HDLC is a classroom with a teacher (primary) asking and students (secondaries) answering. PPP is a direct phone line between two friends that first checks who is calling (authentication).', words: [['Bit-oriented', 'Frames treated as bit streams.'], ['LCP', 'Link Control Protocol.'], ['NCP', 'Network Control Protocol.']], how: ['HDLC stations, configs, modes.', 'PPP features and non-features.', 'PPP frame + phase diagram.'], exam: 'Two headings + PPP frame table + phase diagram + small comparison.', yaad: 'Don\'t Eat And Nap On Time.' },
    bhai: { s: 'HDLC = strict reliable protocol, PPP = purane dial-up ka simple protocol.', story: 'HDLC = class mein teacher puchhti, students jawab dete. PPP = do dosto ki seedhi line, pehle check kaun hai.', words: [['Bit-oriented', 'Bits ki stream.'], ['LCP', 'Link Control.'], ['NCP', 'Network Control.']], how: ['HDLC stations, modes.', 'PPP features.', 'Frame + phases.'], exam: 'Do headings + table + diagram.', yaad: 'Don\'t Eat And Nap On Time.' },
    gaali: { s: 'HDLC strict, PPP simple. Dono padh bc.', story: 'Teacher-student vs do dost ki line.', words: [['LCP', 'Link wala.'], ['NCP', 'Network wala.'], ['Flag', '01111110.']], how: ['Modes ratt.', 'Frame bana.'], exam: 'Frame table bana de gadhe.', yaad: 'DEANOT.' }
  }
},
{
  id: 'c2-mac', unit: 2, title: 'Multiple Access: ALOHA, CSMA, CSMA/CD, CSMA/CA', marks: '5 / 10', mins: 22, imp: true,
  q: 'Classify multiple-access protocols. Explain pure and slotted ALOHA with throughput, the CSMA persistence methods, CSMA/CD and CSMA/CA. Also explain controlled access (reservation, polling, token passing).',
  simple: `<p>When many stations share one channel, <b>who talks when?</b></p>
<ul><li><b>Random access</b>: anyone may send; handle collisions (ALOHA, CSMA, CSMA/CD, CSMA/CA).</li><li><b>Controlled access</b>: take permission first (reservation, polling, token passing).</li><li><b>Channelization</b>: split the channel (FDMA, TDMA, CDMA).</li></ul>`,
  learn: [
    { title: 'ALOHA', body: `<p><b>Pure ALOHA</b>: send whenever ready; vulnerable time = 2 × T<sub>fr</sub>; throughput S = G e<sup>−2G</sup>, max <b>18.4%</b> at G = 1/2. <b>Slotted ALOHA</b>: send only at slot starts; vulnerable time = T<sub>fr</sub>; S = G e<sup>−G</sup>, max <b>36.8%</b> at G = 1.</p>` },
    { title: 'CSMA', body: `<p>Listen before talk (sense the carrier). <b>1-persistent</b>: if idle send at once (high collision chance). <b>Non-persistent</b>: if busy wait a random time then sense again (fewer collisions). <b>p-persistent</b>: if idle send with probability p, else wait a slot (mix of both).</p>` },
    { title: 'CSMA/CD', body: `<p>Used in <b>Ethernet</b>. Send and keep listening; if a collision is detected, stop, send a jam signal, back off and retry. To detect a collision while still sending: <b>T<sub>t</sub> ≥ 2 × T<sub>p</sub></b> → minimum frame length <b>L ≥ 2 × T<sub>p</sub> × B</b>. Efficiency η = 1/(1 + 6.44a).</p>` },
    { title: 'CSMA/CA and controlled access', body: `<p><b>CSMA/CA</b> (Wi-Fi): collisions can't be detected in air, so avoid them: <b>IFS</b> (interframe space), <b>contention window</b> (random back-off), <b>RTS/CTS</b> and ACKs. Controlled access: <b>reservation</b> (book a slot), <b>polling</b> (primary asks each station), <b>token passing</b> (only the token holder sends).</p>` }
  ],
  short: `<p><b>Pure ALOHA</b> (S = G e<sup>−2G</sup>, max 18.4%) and <b>slotted ALOHA</b> (S = G e<sup>−G</sup>, max 36.8%) send without sensing. <b>CSMA</b> senses the carrier first (1-, non-, p-persistent). <b>CSMA/CD</b> detects collisions (Ethernet, L ≥ 2·T<sub>p</sub>·B); <b>CSMA/CA</b> avoids them with IFS, contention window and RTS/CTS (Wi-Fi).</p>`,
  answer: `<h3>Multiple-access protocols</h3><p>Channel allocation divides a shared channel among users. Classification:</p><ul><li><b>Random access</b>: ALOHA, CSMA, CSMA/CD, CSMA/CA (no station is superior; none controls another).</li><li><b>Controlled access</b>: reservation, polling, token passing.</li><li><b>Channelization</b>: FDMA, TDMA, CDMA.</li></ul>
<h3>ALOHA</h3><p><b>Pure ALOHA</b>: a station sends a frame whenever it has one; if no ACK arrives it waits a random back-off time and resends. Vulnerable time = <b>2 × T<sub>fr</sub></b>. Throughput <b>S = G × e<sup>−2G</sup></b>; S<sub>max</sub> = <b>0.184</b> at G = 1/2.</p>
<p><b>Slotted ALOHA</b>: time is divided into slots of T<sub>fr</sub>; a station may send only at the start of a slot. Vulnerable time = <b>T<sub>fr</sub></b>. <b>S = G × e<sup>−G</sup></b>; S<sub>max</sub> = <b>0.368</b> at G = 1. (G = average number of frames generated per frame time.)</p>
<h3>CSMA (Carrier Sense Multiple Access)</h3><p>Before transmitting, a station senses the shared medium; if busy it holds its data. Collisions can still occur due to propagation delay. Persistence methods:</p><ul><li><b>1-persistent</b>: if idle, send immediately; if busy, keep sensing. High chance of collision.</li><li><b>Non-persistent</b>: if busy, wait a random time, then sense again. Less collision, more delay.</li><li><b>p-persistent</b> (slotted): if idle, send with probability p; with 1 − p wait for the next slot. Mixture of the two.</li></ul>
<h3>CSMA/CD (Collision Detection)</h3><p>Used in Ethernet (wired LANs); no ACK system. Steps: ① check the sender is ready, ② sense until the medium is idle, ③ transmit and check for collision, ④ if no collision during propagation, the frame is complete; if a collision occurs, send a jam signal, back off (binary exponential) and retry.</p><p>Condition: transmission time ≥ 2 × propagation delay → <b>L/B ≥ 2 × T<sub>p</sub> → L ≥ 2 × T<sub>p</sub> × B</b>, T<sub>p</sub> = distance / velocity. Efficiency η = 1/(1 + 6.44a), a = T<sub>p</sub>/T<sub>t</sub>.</p>
<h3>CSMA/CA (Collision Avoidance)</h3><p>Used in wireless LANs (Wi-Fi) where collisions cannot be detected. Three strategies: <b>interframe space (IFS/DIFS)</b>, <b>contention window</b> (random slots, R between 0 and 2<sup>K</sup> − 1), <b>acknowledgement</b>. With RTS (Ready To Send) / CTS (Clear To Send) handshake; if no ACK, K = K + 1 and back off; abort after K<sub>max</sub>.</p>
<h3>Controlled access</h3><ol><li><b>Reservation</b>: each node books a slot in a reservation frame and sends in its slot.</li><li><b>Polling</b>: the primary station acts as controller and calls (polls) secondaries one by one; select/poll with ACKs.</li><li><b>Token passing</b>: a token circulates around a logical ring; only the station holding the token may send.</li></ol>`,
  dg: [
    { tree: { t: 'Multiple access', tone: 'a', kids: [{ t: 'Random', tone: 'u1', kids: ['ALOHA', 'CSMA', 'CSMA/CD', 'CSMA/CA'] }, { t: 'Controlled', tone: 'u2', kids: ['Reservation', 'Polling', 'Token passing'] }, { t: 'Channelization', tone: 'u3', kids: ['FDMA', 'TDMA', 'CDMA'] }] } },
    { h: 'ALOHA throughput' },
    { grid: [{ t: 'Pure', s: 'S = G e^(−2G) · max 18.4% at G = ½', tone: 'warn' }, { t: 'Slotted', s: 'S = G e^(−G) · max 36.8% at G = 1', tone: 'ok' }] },
    { h: 'CSMA/CD rule' },
    { flow: [{ t: 'Tt ≥ 2·Tp', tone: 'u2' }, { t: 'L ≥ 2 · Tp · B', s: 'minimum frame size', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'Maximum throughput of slotted ALOHA', o: ['18.4%', '36.8%', '50%', '100%'], a: 1, why: 'S = G e^(−G) peaks at 1/e ≈ 0.368 when G = 1.' },
    { q: 'Wi-Fi uses', o: ['CSMA/CD', 'CSMA/CA', 'Pure ALOHA', 'Polling'], a: 1, why: 'Collisions can\'t be detected over the air, so they are avoided.' },
    { q: 'Ethernet 10 Mbps, Tp = 25.6 µs. Minimum frame size?', o: ['256 bits', '512 bits', '64 bits', '1024 bits'], a: 1, why: 'L = 2 × 25.6 µs × 10⁷ = 512 bits (64 bytes).' }
  ],
  rev: ['Random (ALOHA, CSMA, CD, CA) · Controlled (reservation, polling, token) · Channelization (FDMA, TDMA, CDMA)', 'Pure ALOHA: vulnerable 2T<sub>fr</sub>, S = Ge<sup>−2G</sup>, max <b>18.4%</b>', 'Slotted: vulnerable T<sub>fr</sub>, S = Ge<sup>−G</sup>, max <b>36.8%</b>', 'CSMA: 1-persistent, non-persistent, p-persistent', 'CSMA/CD (Ethernet): <b>L ≥ 2·T<sub>p</sub>·B</b>; η = 1/(1 + 6.44a)', 'CSMA/CA (Wi-Fi): IFS, contention window, ACK, RTS/CTS'],
  trick: 'Slotted ALOHA is <b>twice</b> as good: 18.4 → 36.8, vulnerable time 2T → T. <b>CD</b> = <b>D</b>etect (wired), <b>CA</b> = <b>A</b>void (air).',
  easy: {
    en: { s: 'Rules for a shared channel: shout and hope (ALOHA), listen first (CSMA), stop if you hear a clash (CD), or avoid clashes politely (CA).', story: 'A classroom with no teacher: in pure ALOHA everyone talks whenever they want; slotted ALOHA allows talking only when the bell rings; CSMA is "check nobody is talking first"; token passing is "only whoever holds the talking stick speaks".', words: [['Collision', 'Two frames overlapping on the channel.'], ['Back-off', 'Random wait before retrying.'], ['RTS/CTS', 'Ask-permission handshake in Wi-Fi.']], how: ['Classification tree.', 'ALOHA formulas + max values.', 'Three persistence methods.', 'CD steps + frame-size formula; CA strategies.'], exam: 'Tree diagram, formulas boxed, and a tiny flowchart for CSMA/CD or CSMA/CA.', yaad: '18.4% vs 36.8%; L ≥ 2·Tp·B.' },
    bhai: { s: 'Shared channel ke rules: chilla ke umeed (ALOHA), pehle suno (CSMA), takkar suni toh ruko (CD), takkar se bacho (CA).', story: 'Bina teacher class: ALOHA = jab mann bolo, slotted = ghanti pe bolo, CSMA = pehle check koi bol toh nahi raha, token = jiske paas dandi wahi bole.', words: [['Collision', 'Do frames ki takkar.'], ['Back-off', 'Random wait.'], ['RTS/CTS', 'Wi-Fi ki permission.']], how: ['Tree.', 'ALOHA formulas.', 'Persistence.', 'CD/CA.'], exam: 'Tree + formulas + flowchart.', yaad: '18.4 vs 36.8.' },
    gaali: { s: 'Sab ek saath bolenge toh takkar hogi bc. Isliye rules.', story: 'Bina teacher class jaisa machli bazaar. ALOHA = sab chillao, token = dandi wala bole.', words: [['Collision', 'Takkar.'], ['Back-off', 'Ruk ja thoda.'], ['RTS/CTS', 'Permission le pehle.']], how: ['Formula ratt.', 'Tree bana.'], exam: 'Numerical aaya toh L = 2·Tp·B laga, gadhe.', yaad: 'CD detect, CA avoid.' }
  }
},
{
  id: 'c2-netlayer', unit: 2, title: 'Network Layer: Design Issues, Datagram vs Virtual Circuit', marks: '5', mins: 12,
  q: 'Explain the design issues of the network layer: store-and-forward packet switching, services to the transport layer, implementation of connectionless and connection-oriented service. Compare datagram and virtual-circuit subnets.',
  simple: `<p>The network layer gets a packet from <b>source to destination</b> across many routers.</p>
<ul><li><b>Store-and-forward</b>: each router receives the whole packet, checks it, then forwards it.</li><li>Service to transport: <b>connectionless</b> (datagrams, each routed on its own, like IP) or <b>connection-oriented</b> (a virtual circuit set up first).</li><li>Main jobs: <b>routing, logical addressing, internetworking, fragmentation</b>.</li></ul>`,
  learn: [
    { title: 'Functions', body: `<p>Third layer of OSI. Translates logical (IP) addresses, determines routes from source to destination. Functions: routing, logical addressing, internetworking, fragmentation; plus delivery and forwarding.</p>` },
    { title: 'Store-and-forward switching', body: `<p>A host sends a packet to the nearest router (over a LAN or point-to-point link). The router stores it until it has fully arrived and its checksum is verified, then forwards it to the next router, until the destination host.</p>` },
    { title: 'Datagram vs virtual circuit', body: `<p><b>Datagram</b>: no setup; each packet carries the full destination address and is routed independently (may take different paths). <b>Virtual circuit</b>: a path is set up first; each packet carries a short VC number and all follow the same route.</p>` },
    { title: 'Delivery and forwarding', body: `<p><b>Direct delivery</b>: source and destination on the same network. <b>Indirect delivery</b>: through routers. <b>Forwarding</b> = placing the packet on its route using the routing table.</p>` }
  ],
  short: `<p>The <b>network layer</b> delivers packets from source to destination using logical (IP) addresses and routing, with store-and-forward packet switching. A <b>datagram subnet</b> routes each packet independently with the full address; a <b>virtual-circuit subnet</b> sets up a path first and every packet follows it using a VC number.</p>`,
  answer: `<h3>Network layer</h3><p>The third layer of OSI. It translates logical addresses into physical addresses and determines the route from source to destination.</p><p>Main functions: <b>routing, logical addressing, internetworking, fragmentation</b>.</p>
<h3>Design issues</h3><p><b>1. Store-and-forward packet switching</b>: a host transmits a packet to the nearest router; the packet is stored there until it has fully arrived and been verified, then forwarded to the next router along the path until it reaches the destination host.</p>
<p><b>2. Services provided to the transport layer</b>: should be independent of router technology, the transport layer should be shielded from the number/topology of routers, and addresses should be uniform. Two kinds:<br>• <b>Connectionless</b>: packets (datagrams) are routed into the subnet individually.<br>• <b>Connection-oriented</b>: the subnet offers reliable service and all packets are transmitted over a single route.</p>
<p><b>3. Implementation of connectionless service</b>: each router has a table of outgoing lines per destination; each datagram is routed independently and may take a different path.</p>
<p><b>4. Implementation of connection-oriented service</b>: a virtual circuit is set up first; routers store VC entries; each packet carries the VC identifier and follows the same path.</p>
<h3>Datagram vs virtual-circuit subnet</h3><table class="tbl"><tr><th>Issue</th><th>Datagram subnet</th><th>Virtual-circuit subnet</th></tr><tr><td>Circuit setup</td><td>Not needed</td><td>Required</td></tr><tr><td>Addressing</td><td>Each packet contains full source and destination address</td><td>Each packet contains a short VC number</td></tr><tr><td>Routing</td><td>Each packet routed independently</td><td>All packets follow the same route</td></tr><tr><td>Router failure</td><td>Only lost packets affected</td><td>All VCs through it terminated</td></tr><tr><td>Quality of service</td><td>Difficult</td><td>Easy</td></tr><tr><td>Congestion control</td><td>Difficult</td><td>Easy</td></tr></table>`,
  dg: [
    { h: 'Store and forward' },
    { flow: [{ t: 'Host H1', tone: 'u1' }, { t: 'Router A', s: 'store, check', tone: 'a' }, { t: 'Router C', s: 'store, check', tone: 'a' }, { t: 'Router E', tone: 'a' }, { t: 'Host H2', tone: 'u2' }] },
    { grid: [{ t: 'Datagram', s: 'no setup · own path each', tone: 'u2' }, { t: 'Virtual circuit', s: 'setup · same path all', tone: 'u3' }] }
  ],
  quiz: [
    { q: 'In a datagram subnet each packet carries', o: ['A VC number', 'The full destination address', 'No address', 'Only a port'], a: 1, why: 'Datagrams are independent, so each needs the full address.' },
    { q: 'QoS is easier in', o: ['Datagram subnets', 'Virtual-circuit subnets', 'Both equally', 'Neither'], a: 1, why: 'Resources can be reserved along the fixed VC path.' },
    { q: 'IP is an example of', o: ['Virtual circuit', 'Datagram service', 'Circuit switching', 'Polling'], a: 1, why: 'IP is connectionless datagram delivery.' }
  ],
  rev: ['Network layer: source-to-destination; routing, logical addressing, internetworking, fragmentation', 'Store-and-forward: router stores the full packet, verifies, forwards', 'Connectionless = datagram (full address, independent routes)', 'Connection-oriented = virtual circuit (setup, VC number, same route; easy QoS)', 'Direct vs indirect delivery; forwarding uses the routing table'],
  trick: 'Datagram = <b>D</b>ifferent paths, <b>D</b>ifficult QoS. Virtual circuit = <b>V</b>ery same path, <b>V</b>ery easy QoS.',
  easy: {
    en: { s: 'The network layer is the GPS of the network: it gets packets across the whole map.', story: 'Datagram is like sending friends to a party separately, each choosing their own route. Virtual circuit is booking one bus route first, and everyone rides the same bus.', words: [['Router', 'Device that forwards packets between networks.'], ['VC', 'Virtual circuit: a pre-set path.'], ['Fragmentation', 'Splitting a packet to fit a smaller network.']], how: ['Functions list.', '4 design issues with a sketch.', 'Datagram vs VC table.'], exam: 'The comparison table is the core; add the store-and-forward diagram.', yaad: 'D = different, V = very same.' },
    bhai: { s: 'Network layer = GPS, poore map pe packet le jaata hai.', story: 'Datagram = dost alag alag raaste se party. VC = pehle bus book, sab ek hi bus.', words: [['Router', 'Packet aage bhejne wala.'], ['VC', 'Pehle se fix raasta.'], ['Fragmentation', 'Packet todna.']], how: ['Functions.', 'Design issues.', 'Table.'], exam: 'Table + diagram.', yaad: 'D vs V.' },
    gaali: { s: 'GPS hai network ka. Tera GPS toh kab ka kharab hai bc.', story: 'Alag alag party pahucho ya ek bus. Bas.', words: [['Router', 'Forward karne wala.'], ['VC', 'Fix raasta.'], ['Fragment', 'Tukde.']], how: ['Table bana.'], exam: 'Table bana gadhe.', yaad: 'D vs V.' }
  }
},
{
  id: 'c2-ipaddr', unit: 2, title: 'IPv4 Classful Addressing', marks: '2 / 5', mins: 15,
  q: 'Explain IPv4 classful addressing. Give the address classes, their ranges, default masks and number of networks/hosts. Find the class of a given address.',
  simple: `<p>An IPv4 address is <b>32 bits</b>, written as 4 decimal numbers: <b>192.168.1.10</b>. It has a <b>network</b> part and a <b>host</b> part.</p>
<p>In classful addressing the <b>first byte</b> tells the class:</p>
<ul><li>A: 0–127 (/8) · B: 128–191 (/16) · C: 192–223 (/24) · D: 224–239 (multicast) · E: 240–255 (reserved)</li></ul>`,
  learn: [
    { title: 'Notation', body: `<p>32 bits = 4 octets. Dotted decimal: each byte 0–255. Total space 2³² ≈ 4.3 billion addresses.</p>` },
    { title: 'Classes', body: `<p>A starts with bit 0 (net 8 bits), B with 10 (net 16), C with 110 (net 24), D 1110 (multicast), E 1111 (reserved). Default masks: A 255.0.0.0, B 255.255.0.0, C 255.255.255.0.</p>` },
    { title: 'Networks and hosts', body: `<p>A: 2⁷ = 128 networks × 2²⁴ − 2 hosts. B: 2¹⁴ = 16,384 networks × 2¹⁶ − 2 = 65,534 hosts. C: 2²¹ ≈ 2 million networks × 2⁸ − 2 = 254 hosts. Minus 2: the network address and the broadcast address.</p>` },
    { title: 'Problem with classful', body: `<p>Wasteful: a company needing 300 hosts must take a class B (65,534) because C gives only 254. This led to <b>classless (CIDR)</b> addressing and subnetting.</p>` }
  ],
  short: `<p>An IPv4 address is 32 bits (4 octets). In classful addressing the first octet decides the class: <b>A</b> 0–127 (mask 255.0.0.0), <b>B</b> 128–191 (255.255.0.0), <b>C</b> 192–223 (255.255.255.0), <b>D</b> 224–239 (multicast), <b>E</b> 240–255 (reserved).</p>`,
  answer: `<h3>IPv4 address</h3><p>Logical addresses added by the network layer are called IP addresses. IPv4 (ARPANET, 1983) uses <b>32 bits</b> written as four 8-bit integers (dotted decimal), e.g. 192.0.2.126. It has no error or flow control.</p>
<h3>Classes</h3><table class="tbl"><tr><th>Class</th><th>First bits</th><th>First-octet range</th><th>Net / host bits</th><th>Default mask</th><th>Networks</th><th>Hosts per network</th></tr><tr><td>A</td><td>0</td><td>0–127</td><td>8 / 24</td><td>255.0.0.0</td><td>2⁷ = 128</td><td>2²⁴ − 2</td></tr><tr><td>B</td><td>10</td><td>128–191</td><td>16 / 16</td><td>255.255.0.0</td><td>2¹⁴ = 16,384</td><td>65,534</td></tr><tr><td>C</td><td>110</td><td>192–223</td><td>24 / 8</td><td>255.255.255.0</td><td>2²¹</td><td>254</td></tr><tr><td>D</td><td>1110</td><td>224–239</td><td colspan="4">Multicast</td></tr><tr><td>E</td><td>1111</td><td>240–255</td><td colspan="4">Reserved (experimental)</td></tr></table>
<h3>Special addresses</h3><ul><li>Network address: host bits all 0 (e.g. 192.168.1.0).</li><li>Broadcast address: host bits all 1 (192.168.1.255).</li><li>127.x.x.x loopback; private ranges 10/8, 172.16/12, 192.168/16.</li></ul>
<h3>Example</h3><p>Find the class and network address of 172.16.45.10: first octet 172 → <b>class B</b>; mask 255.255.0.0 → network <b>172.16.0.0</b>, broadcast 172.16.255.255.</p>
<h3>Drawback</h3><p>Address wastage and inflexibility (block sizes of only 2²⁴, 2¹⁶, 2⁸) → classless addressing (CIDR) and subnetting.</p>`,
  dg: [
    { h: 'First octet decides the class' },
    { flow: [{ t: 'A', s: '0–127 · /8', tone: 'u1' }, { t: 'B', s: '128–191 · /16', tone: 'u2' }, { t: 'C', s: '192–223 · /24', tone: 'u3' }, { t: 'D', s: '224–239 · multicast', tone: 'a' }, { t: 'E', s: '240–255 · reserved', tone: 'dim' }] },
    { h: '192.168.1.10 (class C)' },
    { cells: ['192', '168', '1', '10'], cap: 'network = 192.168.1 · host = 10' }
  ],
  quiz: [
    { q: 'Class of 150.20.1.1', o: ['A', 'B', 'C', 'D'], a: 1, why: '150 is in 128–191 → class B.' },
    { q: 'Hosts per class C network', o: ['256', '254', '255', '65534'], a: 1, why: '2⁸ − 2 = 254 (minus network and broadcast).' },
    { q: 'Class D addresses are used for', o: ['Unicast', 'Broadcast', 'Multicast', 'Loopback'], a: 2, why: '224–239 = multicast.' }
  ],
  rev: ['IPv4 = 32 bits, dotted decimal', 'A 0–127 /8 · B 128–191 /16 · C 192–223 /24 · D 224–239 multicast · E 240–255 reserved', 'Hosts = 2<sup>host bits</sup> − 2 (network + broadcast)', 'Default masks: 255.0.0.0 · 255.255.0.0 · 255.255.255.0', 'Classful wastes addresses → CIDR'],
  trick: 'Class boundaries: <b>127, 191, 223, 239</b> → "<b>1 2 7, 1 9 1, 2 2 3, 2 3 9</b>": just learn the four last values.',
  easy: {
    en: { s: 'An IP address is a street address of 4 numbers; the first number tells you the size of the neighbourhood (class).', story: 'Class A is a huge city with a few areas and millions of houses each, class C is a small colony with 254 houses. Classful is like being forced to rent a whole city when you need 300 houses.', words: [['Octet', '8 bits, one of the four numbers.'], ['Mask', 'Marks which bits are the network.'], ['Broadcast', 'Address reaching all hosts.']], how: ['Write 32-bit, dotted decimal.', 'Class table.', 'Find class and network of an example.', 'State the drawback.'], exam: 'The class table with ranges and masks is the answer; finish with one example.', yaad: '127 · 191 · 223 · 239.' },
    bhai: { s: 'IP address = 4 number ka ghar ka pata; pehla number colony ka size batata hai.', story: 'Class A = bada shehar, class C = chhoti colony 254 ghar. Classful = 300 ghar chahiye toh poora shehar lena pade.', words: [['Octet', '8 bits.'], ['Mask', 'Network bits batata.'], ['Broadcast', 'Sabko bhejne wala address.']], how: ['32 bit.', 'Class table.', 'Example.', 'Drawback.'], exam: 'Table + example.', yaad: '127 · 191 · 223 · 239.' },
    gaali: { s: 'Pehla number dekh, class bata de. Itna bhi nahi hota bc?', story: 'Shehar vs colony. Classful mein poora shehar lena padta tha, bekaar.', words: [['Octet', '8 bits.'], ['Mask', 'Network wala hissa.'], ['Broadcast', 'Sabko spam.']], how: ['Table ratt.'], exam: 'Table bana, example de, gadhe.', yaad: '127, 191, 223, 239.' }
  }
},
{
  id: 'c2-subnet', unit: 2, title: 'Classless Addressing, Subnetting & Supernetting', marks: '2 / 5', mins: 20, pyq: 'Q2 · 2M', imp: true,
  q: 'Identify the netmask of the gateway interface in a subnetwork where a maximum of 25 hosts exist and the IP address of one of the hosts is 192.168.1.1. Explain CIDR, subnetting and supernetting. <i>(PYQ 2025-26 · Q2 · 2M)</i>',
  simple: `<p><b>Classless (CIDR)</b> writes an address with its prefix length: <b>192.168.1.0/27</b> means the first 27 bits are the network.</p>
<p><b>Subnetting</b> = borrowing host bits to split one network into smaller ones. <b>Supernetting</b> = joining several small networks into one bigger block.</p>
<p>PYQ trick: 25 hosts need <b>5 host bits</b> (2⁵ − 2 = 30 ≥ 25) → prefix 32 − 5 = <b>/27</b> → mask <b>255.255.255.224</b>.</p>`,
  learn: [
    { title: 'CIDR notation', body: `<p>a.b.c.d<b>/n</b>: n network (prefix) bits, 32 − n host bits. Block size = 2<sup>32−n</sup>. First address = network address, last = broadcast.</p>` },
    { title: 'Mask from host count', body: `<p>Find the smallest h with <b>2<sup>h</sup> − 2 ≥ hosts</b>. Prefix = 32 − h. Mask = n ones then zeros. /27 = 11111111.11111111.11111111.11100000 = 255.255.255.<b>224</b>.</p>` },
    { title: 'Subnetting', body: `<p>Borrow s host bits → 2<sup>s</sup> subnets. Example: 192.168.1.0/24 into 8 subnets → borrow 3 bits → /27, each with 32 addresses (30 hosts): .0, .32, .64, .96, .128, .160, .192, .224.</p>` },
    { title: 'Supernetting', body: `<p>Combine contiguous blocks into one with a shorter prefix (route aggregation). 4 class C networks 200.1.0.0–200.1.3.0 (/24 each) → <b>200.1.0.0/22</b>. Rules: contiguous, equal size, power of 2, first address divisible by the total size.</p>` }
  ],
  short: `<p>For 25 hosts: 2<sup>h</sup> − 2 ≥ 25 → h = 5 host bits → prefix 32 − 5 = <b>/27</b>. Netmask = <b>255.255.255.224</b>. The host 192.168.1.1 lies in subnet <b>192.168.1.0/27</b> (hosts .1–.30, broadcast .31).</p>`,
  answer: `<h3>Classless addressing (CIDR)</h3><p>Classless Inter-Domain Routing removes fixed class boundaries. An address is written as <b>a.b.c.d/n</b>, where n = number of network (prefix) bits. Block size = 2<sup>32−n</sup>. This avoids the wastage of classful addressing.</p>
<h3>PYQ Q2: netmask for 25 hosts</h3><p>Hosts needed = 25. Find host bits h such that 2<sup>h</sup> − 2 ≥ 25:<br>h = 4 → 14 (too small); <b>h = 5 → 30 ≥ 25</b> ✓.<br>Network bits = 32 − 5 = <b>27</b>.<br>Mask = 11111111.11111111.11111111.111<b>00000</b> = <b>255.255.255.224 (/27)</b>.<br>Host 192.168.1.1 → subnet 192.168.1.0/27: usable hosts 192.168.1.1–192.168.1.30, broadcast 192.168.1.31. The gateway interface (192.168.1.1) uses mask <b>255.255.255.224</b>.</p>
<h3>Subnetting</h3><p>Dividing a large network into smaller sub-networks by borrowing bits from the host part. Benefits: less broadcast traffic, better security and management, efficient address use.</p><p>Example: 192.168.1.0/24 into 4 subnets → borrow 2 bits → /26 (mask 255.255.255.192), 64 addresses each: 192.168.1.0, .64, .128, .192 (62 hosts each).</p>
<h3>Supernetting</h3><p>Combining several contiguous networks into one larger network with a smaller prefix (route summarization). Example: 200.1.0.0/24, 200.1.1.0/24, 200.1.2.0/24, 200.1.3.0/24 → <b>200.1.0.0/22</b>.<br>Rules: blocks must be contiguous, of the same size, their number a power of 2, and the first address divisible by the total size.</p>
<table class="tbl"><tr><th>Subnetting</th><th>Supernetting</th></tr><tr><td>Divides a network</td><td>Combines networks</td></tr><tr><td>Borrows host bits → longer prefix</td><td>Borrows network bits → shorter prefix</td></tr><tr><td>Reduces broadcast domain</td><td>Reduces routing-table size</td></tr></table>`,
  dg: [
    { h: 'PYQ: 25 hosts → mask' },
    { flow: [{ t: '25 hosts', tone: 'u1' }, { t: '2⁵ − 2 = 30 ≥ 25', s: 'h = 5', tone: 'a' }, { t: '/27', s: '32 − 5', tone: 'u2' }, { t: '255.255.255.224', tone: 'ok' }] },
    { cells: ['11111111', '11111111', '11111111', '11100000'], cap: '/27 mask in binary · last octet 128+64+32 = 224' },
    { h: '/24 split into four /26' },
    { cells: ['.0', '.64', '.128', '.192'], cap: '64 addresses each, 62 hosts' }
  ],
  quiz: [
    { q: 'Mask for a subnet of up to 60 hosts', o: ['255.255.255.192', '255.255.255.224', '255.255.255.128', '255.255.255.240'], a: 0, why: '2⁶ − 2 = 62 ≥ 60 → /26 → .192.' },
    { q: 'Usable hosts in a /28', o: ['16', '14', '30', '62'], a: 1, why: '2⁴ − 2 = 14.' },
    { q: 'Four contiguous /24 blocks combine into', o: ['/20', '/22', '/23', '/26'], a: 1, why: '4 = 2² → prefix shrinks by 2: /22.' }
  ],
  rev: ['CIDR a.b.c.d/n; block size 2<sup>32−n</sup>', 'Host bits: smallest h with 2<sup>h</sup> − 2 ≥ hosts; prefix = 32 − h', '<b>PYQ</b>: 25 hosts → h = 5 → /27 → <b>255.255.255.224</b>; 192.168.1.0/27, hosts .1–.30', 'Masks: /25 .128 · /26 .192 · /27 .224 · /28 .240 · /29 .248 · /30 .252', 'Subnetting divides (longer prefix); supernetting combines (shorter prefix)'],
  trick: 'Last-octet masks climb by halves: <b>128, 192, 224, 240, 248, 252</b> → "add the next half: +64, +32, +16, +8, +4".',
  easy: {
    en: { s: 'Count how many host bits you need, and the rest of the 32 bits is the network part.', story: 'A hostel floor of 25 students needs 25 rooms; rooms come in blocks of 2, 4, 8, 16, 32, so you book 32 rooms (2 reserved for the warden and the notice board = network and broadcast).', words: [['Prefix', 'Number of network bits (/n).'], ['Subnet', 'A smaller network inside one.'], ['Supernet', 'Several networks joined into one.']], how: ['2ʰ − 2 ≥ hosts → h.', 'Prefix = 32 − h.', 'Write the mask in binary then decimal.', 'State the subnet range.'], exam: 'Show the inequality, the binary mask and the decimal mask. For 5 marks add subnetting and supernetting examples.', yaad: '25 hosts → /27 → .224.' },
    bhai: { s: 'Kitne host bits chahiye gino, baaki 32 mein se network.', story: '25 students ke liye 32 room book (2 warden aur notice board ke liye: network aur broadcast).', words: [['Prefix', 'Network bits.'], ['Subnet', 'Chhota network.'], ['Supernet', 'Network jodna.']], how: ['2ʰ − 2 ≥ hosts.', '32 − h.', 'Binary mask.', 'Range.'], exam: 'Inequality, binary, decimal.', yaad: '25 → /27 → .224.' },
    gaali: { s: 'Host gin, bits nikal, mask bana. Last year 2 marks free the bc.', story: '25 bande, 32 room, 2 room warden ke.', words: [['Prefix', '/n.'], ['Subnet', 'Chhota.'], ['Supernet', 'Bada.']], how: ['Formula laga.', 'Binary likh.'], exam: '255.255.255.224 likh de gadhe.', yaad: '128, 192, 224, 240.' }
  }
},
{
  id: 'c2-routing', unit: 2, title: 'Routing: Shortest Path, Flooding, Distance Vector, Link State', marks: '5 / 10', mins: 25, pyq: 'Q7 · 5M', imp: true,
  q: 'Examine the working of the Shortest Path Routing algorithm with an example. Explain the optimality principle, flooding, distance vector routing and link state routing. <i>(PYQ 2025-26 · Q7 · 5M)</i>',
  simple: `<p><b>Routing</b> = finding the best path for a packet. Routers build <b>routing tables</b>.</p>
<ul><li><b>Shortest path (Dijkstra)</b>: grow a tree from the source, always adding the closest unvisited node.</li><li><b>Flooding</b>: send every packet out on every line (except where it came from).</li><li><b>Distance vector</b> (RIP): each router shares its table with neighbours: D<sub>x</sub>(y) = min<sub>v</sub>{c(x,v) + D<sub>v</sub>(y)}.</li><li><b>Link state</b> (OSPF): every router learns the whole map, then runs Dijkstra.</li></ul>`,
  learn: [
    { title: 'Optimality principle', body: `<p>If router J is on the optimal path from I to K, then the optimal path from J to K lies on the same route. So all optimal routes to a destination form a <b>sink tree</b>.</p>` },
    { title: 'Dijkstra step by step', body: `<p>Mark the source 0, others ∞. Repeat: pick the unvisited node with the smallest tentative distance, make it permanent, and relax its neighbours (dist = min(old, dist(u) + cost)). Stop when all are permanent. Record the previous hop to build the routing table.</p>` },
    { title: 'Flooding', body: `<p>Every incoming packet is sent on every outgoing line except the arrival line. Always finds the shortest path, very robust (military), but creates huge duplicates. Controlled with hop counters, sequence numbers, or <b>selective flooding</b>.</p>` },
    { title: 'Distance vector vs link state', body: `<p><b>DV</b> (Bellman-Ford, RIP): share the whole table with neighbours only; simple; slow convergence, <b>count-to-infinity</b> problem. <b>LS</b> (OSPF): share link costs (LSPs) with everyone by flooding; each node knows the entire graph and runs Dijkstra; fast convergence, more memory/CPU.</p>` }
  ],
  short: `<p><b>Shortest path routing</b> (Dijkstra) builds the least-cost tree from a source by repeatedly making the closest tentative node permanent and updating its neighbours. Example from R1: R3 = 3, R2 = 5 (via R3), R4 = 12, R5 = 12, R6 = 16 (via R5).</p>`,
  answer: `<h3>Routing</h3><p>Routing is the process by which routers find the optimal path to deliver a packet from one network to another. Routing protocols: <b>intradomain</b> (distance vector: RIP; link state: OSPF) and <b>interdomain</b> (path vector: BGP).</p>
<h3>Optimality principle</h3><p>If router J is on the optimal path from I to K, then the optimal path from J to K also falls along the same route. The set of optimal routes to one destination forms a <b>sink tree</b>.</p>
<h3>Shortest path routing (Dijkstra)</h3><ol><li>Set distance(source) = 0, all others = ∞; all nodes tentative.</li><li>Pick the tentative node with the smallest distance and make it <b>permanent</b>.</li><li>For each neighbour v of that node u: distance(v) = min(distance(v), distance(u) + cost(u, v)); note the predecessor.</li><li>Repeat until all nodes are permanent.</li></ol>
<p><b>Example</b> (edges: R1–R2 = 6, R1–R3 = 3, R2–R3 = 2, R2–R4 = 7, R3–R5 = 9, R4–R5 = 1, R4–R6 = 8, R5–R6 = 4), source R1:</p>
<table class="tbl"><tr><th>Step / permanent set</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th><th>R6</th></tr><tr><td>{R1}</td><td>6</td><td><b>3</b></td><td>∞</td><td>∞</td><td>∞</td></tr><tr><td>{R1, R3}</td><td><b>5</b></td><td>3</td><td>∞</td><td>12</td><td>∞</td></tr><tr><td>{R1, R3, R2}</td><td>5</td><td>3</td><td><b>12</b></td><td>12</td><td>∞</td></tr><tr><td>{…, R4}</td><td>5</td><td>3</td><td>12</td><td><b>12</b></td><td>20</td></tr><tr><td>{…, R5}</td><td>5</td><td>3</td><td>12</td><td>12</td><td><b>16</b></td></tr></table>
<p><b>Routing table of R1:</b> R2 = 5 via R3 · R3 = 3 direct · R4 = 12 via R3, R2 · R5 = 12 via R3 · R6 = 16 via R3, R5.</p>
<h3>Flooding</h3><p>Every incoming packet is sent out on every outgoing line except the one it arrived on. Robust and always finds the shortest path but generates vast duplicates; limited by hop count, sequence numbers or selective flooding.</p>
<h3>Distance vector routing</h3><p>Each router keeps a table (vector) of best known distance to every destination and the line to use, and periodically exchanges it with its <b>neighbours</b>. Bellman-Ford: <b>D<sub>x</sub>(y) = min<sub>v</sub>{c(x, v) + D<sub>v</sub>(y)}</b>. Example: x–y = 1, y–z = 2, x–z = 3 → final table x: (0, 1, 3), y: (1, 0, 2), z: (3, 2, 0). Problem: <b>count-to-infinity</b>. Used in RIP.</p>
<h3>Link state routing</h3><p>Each router: discovers neighbours, measures link costs, builds a link-state packet, <b>floods</b> it to all routers, and computes shortest paths with Dijkstra. Each node knows the entire graph; avoids count-to-infinity. Used in OSPF.</p>
<table class="tbl"><tr><th>Distance vector</th><th>Link state</th></tr><tr><td>Shares whole table with neighbours</td><td>Shares neighbour costs with all routers</td></tr><tr><td>Bellman-Ford</td><td>Dijkstra</td></tr><tr><td>Slow convergence, count-to-infinity</td><td>Fast convergence</td></tr><tr><td>RIP</td><td>OSPF</td></tr></table>`,
  dg: [
    { h: 'Example network (costs)' },
    { flow: [{ t: 'R1', tone: 'a' }, { t: 'R3', s: '3', tone: 'u1' }, { t: 'R2', s: '3 + 2 = 5', tone: 'u1' }, { t: 'R4', s: '5 + 7 = 12', tone: 'u2' }], labels: ['3', '2', '7'] },
    { flow: [{ t: 'R3', tone: 'u1' }, { t: 'R5', s: '3 + 9 = 12', tone: 'u2' }, { t: 'R6', s: '12 + 4 = 16', tone: 'ok' }], labels: ['9', '4'] },
    { h: 'Routing protocols' },
    { tree: { t: 'Routing', tone: 'a', kids: [{ t: 'Intradomain', tone: 'u1', kids: [{ t: 'Distance vector', s: 'RIP' }, { t: 'Link state', s: 'OSPF' }] }, { t: 'Interdomain', tone: 'u2', kids: [{ t: 'Path vector', s: 'BGP' }] }] } }
  ],
  quiz: [
    { q: 'Link state routing uses which algorithm?', o: ['Bellman-Ford', 'Dijkstra', 'Flooding only', 'Prim'], a: 1, why: 'Each router runs Dijkstra on the full map.' },
    { q: 'Count-to-infinity is a problem of', o: ['Link state', 'Distance vector', 'Flooding', 'Static routing'], a: 1, why: 'Bad news spreads slowly in DV.' },
    { q: 'RIP is a', o: ['Link state protocol', 'Distance vector protocol', 'Path vector protocol', 'Flooding protocol'], a: 1, why: 'RIP uses hop-count distance vectors.' }
  ],
  rev: ['Optimality principle → sink tree', '<b>Dijkstra</b>: smallest tentative → permanent → relax neighbours', 'Example from R1: R3 3, R2 5, R4 12, R5 12, R6 16', 'Flooding: send on all lines but the arrival one; robust, duplicates', 'DV (RIP): D<sub>x</sub>(y) = min{c(x,v) + D<sub>v</sub>(y)}; count-to-infinity', 'LS (OSPF): flood LSPs, Dijkstra, fast convergence · BGP = path vector (interdomain)'],
  trick: '<b>D</b>V tells <b>neighbours</b> about <b>everyone</b>; <b>L</b>S tells <b>everyone</b> about <b>neighbours</b>.',
  easy: {
    en: { s: 'Routing is choosing the cheapest road; Dijkstra grows the cheapest roads outward from you, one town at a time.', story: 'Planning trips from your city: first fix the nearest town for sure, then from there update how far the others are, again fix the next nearest, until every town is fixed.', words: [['Routing table', 'List: destination → cost → next hop.'], ['Permanent', 'Distance confirmed as the minimum.'], ['Convergence', 'All routers agree on routes.']], how: ['State the algorithm in 4 steps.', 'Draw the graph with costs.', 'Fill the step table.', 'Write the final routing table.'], exam: 'PYQ wants "working with example": algorithm steps, graph, step table, routing table. Then DV vs LS table if 10 marks.', yaad: 'DV: neighbours about everyone; LS: everyone about neighbours.' },
    bhai: { s: 'Routing = sabse sasta raasta; Dijkstra paas se door ek-ek shehar fix karta hai.', story: 'Apne shehar se trip: pehle sabse paas wala pakka, phir wahan se baaki update, phir agla sabse paas.', words: [['Routing table', 'Destination → cost → next hop.'], ['Permanent', 'Pakka minimum.'], ['Convergence', 'Sab routers agree.']], how: ['4 steps.', 'Graph.', 'Step table.', 'Routing table.'], exam: 'Steps + graph + table.', yaad: 'DV vs LS.' },
    gaali: { s: 'Sasta raasta dhoondh. Tu toh hamesha mehenga dhoondhta hai bc.', story: 'Paas wala pakka, phir update, phir agla. Simple.', words: [['Table', 'Raaston ki list.'], ['Permanent', 'Pakka.'], ['Convergence', 'Sab maan gaye.']], how: ['Table bhar.'], exam: 'Last year 5 marks. Table bhar ke dikha, gadhe.', yaad: 'R6 = 16.' }
  }
},
{
  id: 'c2-congestion', unit: 2, title: 'Congestion Control: Leaky Bucket, Token Bucket & QoS', marks: '5 / 10', mins: 20, imp: true,
  q: 'What is congestion? Explain open-loop and closed-loop congestion control. Explain the leaky bucket and token bucket algorithms and compare them. Briefly explain QoS and techniques to improve it.',
  simple: `<p><b>Congestion</b>: too much traffic in the network, so delay rises and throughput collapses.</p>
<ul><li><b>Open loop</b> = prevent it (retransmission, window, ACK, discarding, admission policies).</li><li><b>Closed loop</b> = cure it (back pressure, choke packet, implicit and explicit signalling).</li><li><b>Leaky bucket</b>: packets leave at a <b>constant rate</b>; overflow is dropped.</li><li><b>Token bucket</b>: tokens collect; a packet needs a token, so <b>bursts</b> are allowed up to the saved tokens.</li></ul>`,
  learn: [
    { title: 'Congestion', body: `<p>A state in the network layer when message traffic is so heavy that it slows response time. As load rises past capacity, delay increases, retransmissions increase, and throughput collapses (congestion collapse).</p>` },
    { title: 'Open loop (prevention)', body: `<p><b>Retransmission policy</b>, <b>window policy</b> (Selective Repeat over GBN), <b>acknowledgement policy</b> (fewer ACKs), <b>discarding policy</b> (drop less important packets), <b>admission policy</b> (check resources before admitting a flow).</p>` },
    { title: 'Closed loop (removal)', body: `<p><b>Back pressure</b>: a congested node stops receiving from upstream, propagating back. <b>Choke packet</b>: the node sends a packet to the source to slow down. <b>Implicit signalling</b>: source infers from missing ACKs. <b>Explicit signalling</b>: a forward or backward signal bit in packets.</p>` },
    { title: 'Leaky and token bucket', body: `<p><b>Leaky bucket</b>: a FIFO queue drained at a fixed rate; bursty input → smooth output; overflow discarded. <b>Token bucket</b>: one token added every Δt; sending n bytes removes n tokens (counter); idle hosts save tokens and can later burst faster.</p>` }
  ],
  short: `<p><b>Leaky bucket</b> shapes bursty traffic into a fixed-rate output; when the bucket is full, packets are discarded. <b>Token bucket</b> adds tokens at a fixed rate; a packet can be sent only when enough tokens exist, so saved tokens allow bursts; when full, tokens (not packets) are discarded.</p>`,
  answer: `<h3>Congestion</h3><p>A state occurring in the network layer when the message traffic is so heavy that it slows down network response time. Effects: as delay increases, performance decreases; as delay increases, retransmissions occur, making the situation worse. <b>Congestion control</b> refers to mechanisms that keep the load below capacity.</p>
<h3>Open-loop congestion control (prevention)</h3><ol><li><b>Retransmission policy</b>: retransmission timers designed so they do not add congestion.</li><li><b>Window policy</b>: Selective Repeat window should be adopted, sending only the specific lost packet.</li><li><b>Acknowledgement policy</b>: the receiver should send an ACK only if it has a packet to send or a timer expires.</li><li><b>Discarding policy</b>: routers discard corrupted/less sensitive packets.</li><li><b>Admission policy</b>: switches check the resource requirement of a flow before admitting it.</li></ol>
<h3>Closed-loop congestion control (after it happens)</h3><ol><li><b>Back pressure</b>: a congested node stops receiving packets from its upstream node, propagating in the opposite direction of data flow.</li><li><b>Choke packet</b>: a packet sent by a congested node directly to the source to inform it.</li><li><b>Implicit signalling</b>: no communication; the source guesses congestion (e.g. no ACK).</li><li><b>Explicit signalling</b>: the node sends a signal: forward (towards destination) or backward (towards source).</li></ol>
<h3>Leaky bucket algorithm</h3><p>Controls the rate in a network. Implemented as a single-server queue with constant service time; if the bucket overflows, packets are discarded. Bursty data (e.g. 12 Mbps for 2 s) leaves as fixed-rate data (3 Mbps).</p><p>Steps: ① initialize counter n at each clock tick; ② if n > packet size, send the packet and decrement n by packet size; ③ repeat until n < packet size; ④ reset and go to 1.</p>
<h3>Token bucket algorithm</h3><p>The bucket holds <b>tokens</b> generated at a fixed rate. A counter is initialized to 0; each token added increments it; each unit of data sent decrements it; when it is 0 the host cannot send. Allows bursts up to the saved tokens.</p>
<h3>Comparison</h3><table class="tbl"><tr><th>Token bucket</th><th>Leaky bucket</th></tr><tr><td>When full, tokens are discarded, not packets</td><td>When full, packets/data are discarded</td></tr><tr><td>Packets sent only when enough tokens</td><td>Packets sent continuously at a constant rate</td></tr><tr><td>Saves tokens (idle credit)</td><td>Does not save anything</td></tr><tr><td>Allows large bursts to be sent faster</td><td>Sends at the average rate</td></tr></table>
<h3>Flow control vs congestion control</h3><p>Flow control regulates transmission between two nodes (link/transport layer; stop-and-wait, sliding window). Congestion control prevents the network from being overloaded (network and transport layers).</p>
<h3>Quality of Service (QoS)</h3><p>Flow characteristics: reliability, delay, jitter, bandwidth. Techniques: <b>scheduling</b> (FIFO, priority queuing, weighted fair queuing), <b>traffic shaping</b> (leaky and token bucket), <b>resource reservation</b>, <b>admission control</b>.</p>`,
  dg: [
    { tree: { t: 'Congestion control', tone: 'a', kids: [{ t: 'Open loop (prevent)', tone: 'u1', kids: ['Retransmission', 'Window', 'Acknowledgement', 'Discarding', 'Admission'] }, { t: 'Closed loop (remove)', tone: 'u2', kids: ['Back pressure', 'Choke packet', 'Implicit signalling', 'Explicit signalling'] }] } },
    { h: 'Bucket shaping' },
    { grid: [{ t: 'Leaky bucket', s: 'bursty in → constant out · overflow drops packets', tone: 'u3' }, { t: 'Token bucket', s: 'tokens at rate r · saved tokens allow bursts', tone: 'ok' }] }
  ],
  quiz: [
    { q: 'Which algorithm allows bursts?', o: ['Leaky bucket', 'Token bucket', 'Both', 'Neither'], a: 1, why: 'Saved tokens let a host send a burst.' },
    { q: 'A choke packet is sent to', o: ['The destination', 'The source', 'All routers', 'The upstream neighbour only'], a: 1, why: 'It tells the source to slow down.' },
    { q: 'Admission policy is a', o: ['Closed-loop method', 'Open-loop method', 'Routing algorithm', 'Scheduling method'], a: 1, why: 'It prevents congestion before admitting a flow.' }
  ],
  rev: ['Congestion: load > capacity → delay ↑, throughput collapses', 'Open loop (prevent): retransmission, window, ACK, discarding, admission', 'Closed loop (remove): back pressure, choke packet, implicit, explicit (forward/backward)', '<b>Leaky</b>: constant output, drops packets when full', '<b>Token</b>: tokens at fixed rate, allows bursts, drops tokens when full', 'QoS: reliability, delay, jitter, bandwidth; scheduling, shaping, reservation, admission'],
  trick: 'Open-loop policies: <b>"Really Wise Admins Don\'t Abuse"</b>: Retransmission, Window, ACK, Discarding, Admission.',
  easy: {
    en: { s: 'Too many cars → traffic jam. Prevent it (open loop) or clear it (closed loop); smooth the flow with buckets.', story: 'A leaky bucket is a bucket with a hole: pour water in fast or slow, it drips out at the same rate, and spills over if too full. A token bucket is a metro card: you top up a fixed amount daily; if you didn\'t travel for days, you can take several rides at once.', words: [['Choke packet', '"Slow down!" message to the source.'], ['Back pressure', 'Jam spreading backwards node by node.'], ['Jitter', 'Variation in packet delay.']], how: ['Define congestion + graph idea.', 'Open vs closed loop lists.', 'Leaky bucket steps + diagram.', 'Token bucket + comparison table.'], exam: 'Tree diagram, both algorithms with a bucket sketch, and the comparison table.', yaad: 'Leaky = constant, Token = bursts.' },
    bhai: { s: 'Zyada gaadi = jam. Roko (open) ya saaf karo (closed); bucket se flow smooth.', story: 'Leaky bucket = chhed wali balti, paani same speed se tapakta. Token bucket = metro card, roz top-up, kai din nahi ghoome toh ek saath kai ride.', words: [['Choke packet', 'Source ko "dheere".'], ['Back pressure', 'Jam peeche failta.'], ['Jitter', 'Delay ka upar-neeche.']], how: ['Define.', 'Open vs closed.', 'Leaky steps.', 'Token + table.'], exam: 'Tree + bucket sketch + table.', yaad: 'Leaky = constant, Token = burst.' },
    gaali: { s: 'Jam lag gaya bc. Roko ya hatao.', story: 'Chhed wali balti aur metro card. Itna simple hai, gadhe.', words: [['Choke', 'Dheere chal.'], ['Back pressure', 'Peeche jam.'], ['Jitter', 'Delay ka nakhra.']], how: ['Table bana.', 'Balti draw kar.'], exam: 'Comparison table pakka aata hai.', yaad: 'Leaky constant, token burst.' }
  }
}
];

const cards = [
  [2, 'DLL delivery type?', 'Hop-to-hop (node-to-node), unit = frame.'],
  [2, 'Five DLL functions?', 'Framing, addressing, error control, flow control, access control.'],
  [2, 'Single-bit vs burst error?', 'One bit changed vs two or more bits changed.'],
  [2, 'Hamming redundant bits formula?', '2ʳ ≥ m + r + 1.'],
  [2, 'Hamming distance of 00000 and 10101?', 'XOR = 10101 → 3.'],
  [2, 'x³ + 1 as bits?', '1001 (append 3 zeros).'],
  [2, 'CRC of 11001001 with x³ + 1?', 'Remainder 011 → send 11001001011.'],
  [2, 'GBN window sizes?', 'Sender 2ᵐ − 1, receiver 1.'],
  [2, 'Selective Repeat window sizes?', 'Both 2ᵐ⁻¹.'],
  [2, 'GBN vs SR retransmission?', 'GBN: lost + all after it. SR: only the lost one (NAK).'],
  [2, 'Stop-and-Wait efficiency?', 'η = 1/(1 + 2a), a = Tp/Tt.'],
  [2, 'HDLC modes?', 'NRM, ARM, ABM.'],
  [2, 'What PPP lacks?', 'Error correction and flow control (detection only).'],
  [2, 'Pure vs slotted ALOHA max throughput?', '18.4% (G = ½) vs 36.8% (G = 1).'],
  [2, 'CSMA/CD minimum frame?', 'L ≥ 2 × Tp × B.'],
  [2, 'CSMA/CA used where and how?', 'Wi-Fi: IFS, contention window, ACK, RTS/CTS.'],
  [2, 'Three CSMA persistence methods?', '1-persistent, non-persistent, p-persistent.'],
  [2, 'Datagram vs virtual circuit addressing?', 'Full address per packet vs short VC number.'],
  [2, 'Class ranges A/B/C/D/E?', '0–127, 128–191, 192–223, 224–239, 240–255.'],
  [2, 'Mask for 25 hosts?', '2⁵ − 2 = 30 → /27 → 255.255.255.224.'],
  [2, 'Hosts in a /26?', '2⁶ − 2 = 62.'],
  [2, 'Four /24 blocks supernetted?', 'One /22.'],
  [2, 'Dijkstra core step?', 'Make the smallest tentative node permanent, relax its neighbours.'],
  [2, 'DV vs LS protocols?', 'DV: RIP (Bellman-Ford). LS: OSPF (Dijkstra).'],
  [2, 'Leaky vs token bucket?', 'Leaky: constant rate, drops packets. Token: allows bursts, drops tokens.'],
  [2, 'Open-loop congestion policies?', 'Retransmission, window, acknowledgement, discarding, admission.'],
  [2, 'Closed-loop congestion methods?', 'Back pressure, choke packet, implicit and explicit signalling.']
];

export default { topics, cards };
