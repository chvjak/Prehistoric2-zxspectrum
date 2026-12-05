// Load a 48K or 128K .sna into a Plus3 (Klive +3 core): RAM banks, paging, CPU registers.
export function loadSna(m, d) {
  const w = o => d[o] | (d[o + 1] << 8);
  const x = m.x;
  const is128 = d.length > 49179;
  const port7ffd = is128 ? d[49181] : 0x30;           // 48K: bank 0, ROM 48, paging locked
  // ROM: the 48 BASIC ROM (+3 ROM 3) when 7FFD bit 4 is set, else the 128 editor (ROM 0)
  m.out(0x1ffd, (port7ffd & 0x10) ? 0x04 : 0x00);
  m.out(0x7ffd, port7ffd & 0x1f);                      // (lock bit later, after all banks are written)
  const paged = port7ffd & 7;
  m.bank(5).set(d.subarray(27, 27 + 0x4000));
  m.bank(2).set(d.subarray(27 + 0x4000, 27 + 0x8000));
  m.bank(paged).set(d.subarray(27 + 0x8000, 27 + 0xc000));
  let pc, sp = w(23);
  if (is128) {
    pc = w(49179);
    let o = 49183;
    for (const b of [0, 1, 3, 4, 6, 7]) {
      if (b === paged || b === 2 || b === 5) continue;
      m.bank(b).set(d.subarray(o, o + 0x4000)); o += 0x4000;
    }
  } else {                                             // 48K: PC on the stack
    const peek = a => m.peek(a);
    pc = peek(sp) | (peek(sp + 1) << 8); sp = (sp + 2) & 0xffff;
  }
  x.spp3eSetCpuIr((d[0] << 8) | d[20]);
  x.spp3eSetCpuHlAlt(w(1)); x.spp3eSetCpuDeAlt(w(3)); x.spp3eSetCpuBcAlt(w(5)); x.spp3eSetCpuAfAlt(w(7));
  x.spp3eSetCpuHl(w(9)); x.spp3eSetCpuDe(w(11)); x.spp3eSetCpuBc(w(13));
  x.spp3eSetCpuIy(w(15)); x.spp3eSetCpuIx(w(17));
  const iff = (d[19] & 4) ? 1 : 0;
  x.spp3eSetCpuIff1(iff); x.spp3eSetCpuIff2(iff);
  x.spp3eSetCpuAf(w(21));
  x.spp3eSetCpuSp(sp);
  x.spp3eSetCpuInterruptMode(d[25] & 3);
  m.out(0xfe, d[26] & 7);
  if (port7ffd & 0x20) m.out(0x7ffd, port7ffd);        // the paging lock, if the snapshot had it
  x.spp3eSetCpuPc(pc);
}
