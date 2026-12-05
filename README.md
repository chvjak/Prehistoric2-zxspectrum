# Prehistorik 2 ZX

Play **Level 1** of Prehistorik 2 in a browser on an emulated ZX Spectrum.
[Open the player](https://chvjak.github.io/Prehistoric2-zxspectrum/).

[Download the latest snapshot](https://github.com/chvjak/Prehistoric2-zxspectrum/releases/latest)
(`prehistorik2-level1.sna`) and load it in any ZX Spectrum 128K emulator
(Fuse, ZEsarUX, Spectaculator and the like) with a 128K or +2 machine.

Keys: `O` `P` walk, `Q` jump, `A` down (caves, teleports), `SPACE` club,
`CAPS SHIFT` pause (`SPACE` resumes), `M` music on / off; a Kempston joystick
works too.

The game logic is the Amstrad CPC version's, re-hosted tick for tick in Z80.
Level 1 is one continuous level as on the PC, with tiles and sprites converted
from the PC (DOS VGA) artwork and the CPC's music on the AY. This is a
work-in-progress development preview: the S letter's spawn place is
unfinished, sprites can drop out for a moment when many are on screen, and
some cliff edges show the wrong paper colour.

The browser runs the snapshot on an emulated +3. Emulator sources and
licences are in `emulator/`. The +3 ROMs are copyright Amstrad and
distributed with the emulator.

Prehistorik 2 (c) 1993 Titus. An unofficial fan port, not affiliated with or
endorsed by the rights holders.
