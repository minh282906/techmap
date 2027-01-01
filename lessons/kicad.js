LESSONS["kicad"] = [
    ["Dùng KiCad", "Using KiCad", [
      ["Từ ý tưởng tới mạch", "From idea to board",
        "Mỗi bước kiểm tra xong mới sang bước sau.",
        "Check each step before moving on.",
        [[`1. Schematic   place symbols, draw connections, run ERC
2. Footprints  choose the real package for each part
3. PCB         place parts, route traces, run DRC
4. 3D view     look for parts that collide
5. Gerber      export and send to the factory`, "", "text"]]],
      ["Xuất file bằng dòng lệnh", "Exporting from the command line",
        "Chạy được trong CI, nên file gửi xưởng luôn khớp với bản trong Git.",
        "This runs in CI, so the factory files always match what is in Git.",
        [[`kicad-cli sch erc board.kicad_sch
kicad-cli pcb drc board.kicad_pcb
kicad-cli pcb export gerbers -o gerber/ board.kicad_pcb
kicad-cli pcb export drill -o gerber/ board.kicad_pcb`, "", "sh"]]],
      ["Lỗi người mới hay gặp", "Common beginner mistakes",
        "Kiểm tra lại danh sách này trước khi bấm đặt hàng.",
        "Go through this list before you order.",
        [[`No capacitor (100 nF) next to each chip's power pin
Power traces too thin
Connector mirrored because it was seen from the wrong side
No test points, no mounting holes`, "", "text"]]]
    ]]
];
