// E109 (E-M1 Mark I v4.6) persistent overrides for E143 addresses that bin/port.mjs gets wrong or maps to
// the ROM copy of the 0x47001000 TCM library (0x510c17e0..0x510c27e0 -> disasm 0x2950ffe0..0x29510fe0).
// Kept in a separate file (like overrides-E122.mjs / overrides-E144.mjs) and applied both by bin/port.mjs
// and at runtime in src/fw/model.mjs so port.mjs regeneration cannot drop them.
export const OVERRIDES_E109 = {
  '0x5014b7c7': { to: '0x500fcddb', why: 'DIAL_INIT: the dial module init, fixed id table 0x6df21740 (D), E120\'s form' },
  '0x5004086a': { to: '0x50041d8b', why: 'K_CFLUSH_RETURN: the registry bootstrap calls the cache flush 0x5004e68a returning to 0x50041d8b (X: the K-CFLUSH refusal); `call d32; call d16` then `58..`, as E122\'s 0x50053560 after `call d32; call d32` (D)' },
  '0x5002e6d2': { to: '0x5003494b', why: 'LEVEL_HANDLERS[4]: the kernel\'s level-handler table kcb[88] after its init holds 0x5003494b (X); the map put it one handler late' },
  '0x5002e68f': { to: '0x50034908', why: 'LEVEL_HANDLERS[5]: kcb[88] after init holds 0x50034908 (X); unplaced by the port' },
  '0x5002e64c': { to: '0x500348c5', why: 'LEVEL_HANDLERS[6]: kcb[88] after init holds 0x500348c5 (X); unplaced by the port' },
  '0x50011825': { to: '0x50011a0f', why: 'TASK_START: E122 0x500119bd `call d16` after `f0 f0 fc`; E109 0x50011a0f `call d32` after the same bytes (D); the leg map pairs the byte 2 before (X)' },
  // TCM library (runtime 0x47001000..0x47002000, ROM copy at 0x10c17e0..0x10c27e0, disasm delta -0x27bb1800):
  // port.mjs matches the ROM copy 0x510c17e0..0x510c27e0 instead of the TCM runtime addresses.
  '0x50017a6b': { to: '0x295109e5', why: 'TCM library copy 0x510c21e5 -> runtime 0x47001a05 (D+X)' },
  '0x50017b6a': { to: '0x29510aea', why: 'TCM library copy 0x510c22ea -> runtime 0x47001b0a (D+X)' },
  '0x50017b86': { to: '0x29510b06', why: 'TCM library copy 0x510c2306 -> runtime 0x47001b26 (D+X)' },
  '0x50017bcb': { to: '0x29510b4d', why: 'TCM library copy 0x510c234d -> runtime 0x47001b6d (ISC lock, D)' },
  '0x50017bd8': { to: '0x29510b5a', why: 'TCM library copy 0x510c235a -> runtime 0x47001b7a (ISC unlock, D)' },
  '0x50017bdd': { to: '0x29510b5f', why: 'TCM library copy 0x510c235f -> runtime 0x47001b7f (D+X)' },
  '0x50017c54': { to: '0x29510bde', why: 'TCM library copy 0x510c23de -> runtime 0x47001bfe (D+X)' },
  '0x50017d41': { to: '0x29510cd3', why: 'TCM library copy 0x510c24d3 -> runtime 0x47001cf3 (D+X)' },
  '0x50017d99': { to: '0x29510d2b', why: 'TCM library copy 0x510c252b -> runtime 0x47001d4b (kcb dispatch, D)' },
  '0x50017dae': { to: '0x29510d40', why: 'TCM library copy 0x510c2540 -> runtime 0x47001d60 (kcb dispatch, D)' },
  '0x50017e3b': { to: '0x29510dd1', why: 'TCM library copy 0x510c25d1 -> runtime 0x47001df1 (H-TASKPSW, D)' },
  '0x50017e41': { to: '0x29510dd7', why: 'TCM library copy 0x510c25d7 -> runtime 0x47001df7 (H-TASKPSW, D)' },
  '0x50017e83': { to: '0x29510e23', why: 'TCM library copy 0x510c2623 -> runtime 0x47001e43 (D+X)' },
  '0x50017e85': { to: '0x29510e25', why: 'TCM library copy 0x510c2625 -> runtime 0x47001e45 (D+X)' },
  '0x51a708ea': { to: '0x2950ffe0', why: 'TCM library copy 0x510c17e0 -> runtime 0x47001000 (MEMCPY_HEAD, D)' },
};
