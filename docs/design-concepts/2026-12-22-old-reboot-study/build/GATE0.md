# Gate 0: option A build (bao-design-review, final verification at 5ad9d44)

- **Bao's ask** ("A: painting each page", Dec 22, relayed by SHIRO main): MET. Home, Today and Journal open on the hour's painting, night Home has its own scene, and Settings stays plain.
- **Slop verdict:** reads made, not template. The crane wall on its rope over the painted town is the one thing nobody else would make. The art is real painted work (Dreamina wide paintings and the October watercolours), not drawn stand-ins.
- **Benchmark:** beside the old Reboot crane wall, the craft holds.

**The one remaining blocker** (the day band's hard lower edge, from mask stops in the wrong order) was fixed in c6e24b0. Pixel check in gap columns between cranes: max 1px brightness step of 2.1-3.9 at 1366, 3.4 at 1920 and 1.9 at 2560.

**Review history:** rounds 1 and 2 FAIL, round 3 had one blocker, then the final verify. Every fix is in commits 35dae5e through c6e24b0. Reports are in this folder and in the session.

**Measurements:** 32 renders with 0 problems (build-metrics.json). Same-data parity holds on all 8 pages (parity.json).
