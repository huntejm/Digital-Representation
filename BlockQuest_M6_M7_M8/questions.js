const QUESTIONS=[
  {
    "id": 0,
    "module": "M6",
    "topic": "Slide links",
    "prompt": "A museum kiosk has a map slide. Visitors should select a room and see that room's exhibits. What makes the map interactive?",
    "answers": [
      "Link each room shape to its exhibit slide",
      "Put exhibit names in speaker notes",
      "Change the background color",
      "Add a fade between all slides"
    ],
    "correct": 0,
    "explanation": "An internal slide hyperlink lets a viewer choose a destination by clicking an object."
  },
  {
    "id": 1,
    "module": "M6",
    "topic": "Layouts",
    "prompt": "Your next slide needs a heading above two screenshots. What is the most efficient starting point?",
    "answers": [
      "Insert a new slide with a two-content layout",
      "Shrink the existing title slide",
      "Type both screenshots into notes",
      "Export the deck as a movie"
    ],
    "correct": 0,
    "explanation": "Layouts supply placeholders arranged for particular types of content."
  },
  {
    "id": 2,
    "module": "M6",
    "topic": "Themes",
    "prompt": "A club deck looks like five unrelated presentations. What should the team standardize first?",
    "answers": [
      "Theme fonts and colors, then check individual formatting",
      "The number of words in every title",
      "A different animation for each author",
      "Identical photos on all slides"
    ],
    "correct": 0,
    "explanation": "A shared theme creates visual consistency; manually formatted objects may still need adjustment."
  },
  {
    "id": 3,
    "module": "M6",
    "topic": "Readability",
    "prompt": "White labels disappear against a snowy photograph. What revision will help the audience most?",
    "answers": [
      "Place readable dark text on a light solid panel",
      "Make every label italic and smaller",
      "Add a longer slide transition",
      "Move the photo into the notes"
    ],
    "correct": 0,
    "explanation": "Strong text-background contrast and an adequate font size improve readability."
  },
  {
    "id": 4,
    "module": "M6",
    "topic": "Cropping",
    "prompt": "A photo includes a useful keyboard and an unwanted desk edge. How should you focus attention on the keyboard?",
    "answers": [
      "Crop away the outer desk area",
      "Stretch the photo vertically",
      "Lower the image resolution",
      "Increase transparency"
    ],
    "correct": 0,
    "explanation": "Cropping removes outer areas while preserving the proportions of what remains."
  },
  {
    "id": 5,
    "module": "M6",
    "topic": "Concise text",
    "prompt": "A slide has 140 words describing a field trip. Which revision uses the spirit of the 7 x 7 guideline?",
    "answers": [
      "Keep a few short bullet lines and explain details aloud",
      "Force exactly 49 words onto every slide",
      "Use seven font styles",
      "Keep all text but make it tiny"
    ],
    "correct": 0,
    "explanation": "The guideline encourages about seven or fewer short lines, roughly seven words each; less can be better."
  },
  {
    "id": 6,
    "module": "M6",
    "topic": "Tables",
    "prompt": "A buying guide must show exact battery life, weight, and cost for four laptops. What organizes the comparison best?",
    "answers": [
      "A labeled table with a row for each laptop",
      "A decorative collage without labels",
      "A pie chart of the laptop names",
      "A paragraph listing specifications in random order"
    ],
    "correct": 0,
    "explanation": "Tables align comparable attributes and preserve exact values."
  },
  {
    "id": 7,
    "module": "M6",
    "topic": "Charts",
    "prompt": "A graph makes 81 and 82 sales look dramatically different by hiding its scale. What is the best repair?",
    "answers": [
      "Show clear labels and a transparent, appropriate scale",
      "Remove the remaining numbers",
      "Add a large 3D shadow",
      "Change the title to Amazing Growth"
    ],
    "correct": 0,
    "explanation": "Clear labeling and an honest scale help viewers judge the actual size of a difference."
  },
  {
    "id": 8,
    "module": "M6",
    "topic": "Feedback permissions",
    "prompt": "A classmate needs to suggest improvements to a deck but should not rewrite it. Which access fits?",
    "answers": [
      "Commenter",
      "Viewer",
      "Editor",
      "Owner"
    ],
    "correct": 0,
    "explanation": "Commenters can leave feedback without directly altering slide content."
  },
  {
    "id": 9,
    "module": "M6",
    "topic": "Collaboration",
    "prompt": "Two designers are working on one deck during class. Which workflow avoids unnecessary duplicate versions?",
    "answers": [
      "Give both Editor access and agree on assigned slides",
      "Give both Viewer access",
      "Email screenshots back and forth",
      "Work only on exported PDFs"
    ],
    "correct": 0,
    "explanation": "Shared Editor access supports simultaneous work; coordination prevents conflicting changes."
  },
  {
    "id": 10,
    "module": "M6",
    "topic": "Accessibility",
    "prompt": "A slide uses a meaningful diagram and a narrated demonstration. What additions help more students access both?",
    "answers": [
      "Descriptive alt text for the diagram and captions for speech",
      "Only red and green labels",
      "Background music and spinning text",
      "A smaller diagram with no description"
    ],
    "correct": 0,
    "explanation": "Alt text communicates meaningful visuals to screen-reader users; captions convey spoken content."
  },
  {
    "id": 11,
    "module": "M6",
    "topic": "Effects",
    "prompt": "A presenter reveals each troubleshooting step as it is discussed. Why might this animation be appropriate?",
    "answers": [
      "It directs attention to the current step",
      "Every object must always move",
      "It replaces the need to explain the process",
      "More movement always means better learning"
    ],
    "correct": 0,
    "explanation": "Purposeful effects support understanding; distracting effects should be removed."
  },
  {
    "id": 12,
    "module": "M7",
    "topic": "Switches",
    "prompt": "Four wired library PCs need to exchange files on one local network. What device connects and forwards traffic among them?",
    "answers": [
      "A network switch",
      "A power supply",
      "A graphics card",
      "A DNS record"
    ],
    "correct": 0,
    "explanation": "A switch forwards frames between devices on a local network."
  },
  {
    "id": 13,
    "module": "M7",
    "topic": "Routers",
    "prompt": "A packet must leave the school network and reach a network at a university. What device forwards it between networks?",
    "answers": [
      "A router",
      "A keyboard",
      "A CPU cooler",
      "A local file folder"
    ],
    "correct": 0,
    "explanation": "Routers use addressing and routing information to forward packets between networks."
  },
  {
    "id": 14,
    "module": "M7",
    "topic": "LANs",
    "prompt": "A lab printer and nearby computers share a network in one building. What category describes this local arrangement?",
    "answers": [
      "LAN",
      "WAN spanning several countries",
      "DNS",
      "HTTPS"
    ],
    "correct": 0,
    "explanation": "A local area network serves a limited area, such as a building or classroom."
  },
  {
    "id": 15,
    "module": "M7",
    "topic": "Internet Protocol",
    "prompt": "A technician says an IP address helps direct packets. What does the abbreviation name?",
    "answers": [
      "Internet Protocol",
      "Internal Peripheral",
      "Image Processor",
      "Internet Password"
    ],
    "correct": 0,
    "explanation": "Internet Protocol provides addressing and supports packet delivery across interconnected networks."
  },
  {
    "id": 16,
    "module": "M7",
    "topic": "IPv6",
    "prompt": "A growing Internet needs vastly more device addresses. Why migrate toward IPv6?",
    "answers": [
      "Its address space is much larger than IPv4's",
      "It turns RAM into permanent storage",
      "It eliminates the need for routers",
      "It gives every device unlimited bandwidth"
    ],
    "correct": 0,
    "explanation": "IPv6's larger address space addresses the limited number of possible IPv4 addresses."
  },
  {
    "id": 17,
    "module": "M7",
    "topic": "DNS",
    "prompt": "A browser knows the name of a school website but needs its network address. Which service supplies that lookup?",
    "answers": [
      "DNS",
      "RAM",
      "UDP retransmission",
      "A slide theme"
    ],
    "correct": 0,
    "explanation": "DNS resolves domain names to associated address information."
  },
  {
    "id": 18,
    "module": "M7",
    "topic": "Redundancy",
    "prompt": "A storm cuts one fiber link, yet a town remains online through a second link. What did the network designers provide?",
    "answers": [
      "Redundant paths",
      "Larger monitor resolution",
      "Extra slide layouts",
      "Memory addresses"
    ],
    "correct": 0,
    "explanation": "Alternate paths can keep communication working when one connection fails."
  },
  {
    "id": 19,
    "module": "M7",
    "topic": "Packet routes",
    "prompt": "Two pieces of a download reach you through different cities. Is this necessarily a problem?",
    "answers": [
      "No; packets can take different available routes",
      "Yes; all traffic must use one central router",
      "Yes; each message must stay on one cable",
      "No; packets do not need destinations"
    ],
    "correct": 0,
    "explanation": "Packet-switched networks can deliver pieces of one message along different paths."
  },
  {
    "id": 20,
    "module": "M7",
    "topic": "Sequencing",
    "prompt": "Parts of a message reach a receiver out of order. What information identifies how to put the data back together?",
    "answers": [
      "Sequence information",
      "Monitor brightness",
      "The sender's desktop wallpaper",
      "The price of the cable"
    ],
    "correct": 0,
    "explanation": "Sequence information identifies the original order of pieces in a data stream."
  },
  {
    "id": 21,
    "module": "M7",
    "topic": "TCP",
    "prompt": "An installer download must arrive complete. A portion is lost during transmission. What can TCP do?",
    "answers": [
      "Detect missing data and arrange retransmission",
      "Invent replacement bytes",
      "Skip it without checking",
      "Increase screen resolution"
    ],
    "correct": 0,
    "explanation": "Acknowledgments and retransmission mechanisms help TCP provide reliable delivery."
  },
  {
    "id": 22,
    "module": "M7",
    "topic": "UDP",
    "prompt": "For live game voice chat, old audio arriving late can be less useful than a brief gap. Which protocol often fits this priority?",
    "answers": [
      "UDP",
      "SATA",
      "DNS",
      "HDMI"
    ],
    "correct": 0,
    "explanation": "UDP itself does not wait for acknowledgments or retransmit missing data, supporting timeliness; applications can add controls."
  },
  {
    "id": 23,
    "module": "M7",
    "topic": "Client and server",
    "prompt": "You select a link to a museum page. Which description matches the exchange?",
    "answers": [
      "The browser requests resources and the server responds",
      "The browser creates all museum content locally",
      "The server must directly control your monitor",
      "DNS sends the complete video instead of an address"
    ],
    "correct": 0,
    "explanation": "A browser acts as a client requesting content from a web server."
  },
  {
    "id": 24,
    "module": "M7",
    "topic": "HTTPS",
    "prompt": "A shopping site uses HTTPS. Which conclusion is justified by that alone?",
    "answers": [
      "The browser-server connection encrypts data in transit",
      "Every product claim is true",
      "The seller can never commit fraud",
      "The connection has unlimited speed"
    ],
    "correct": 0,
    "explanation": "HTTPS protects the connection, but does not guarantee honest content or a trustworthy business."
  },
  {
    "id": 25,
    "module": "M7",
    "topic": "Digital divide",
    "prompt": "A student has no affordable broadband where they live and cannot join online tutoring. What larger issue is illustrated?",
    "answers": [
      "The digital divide",
      "Packet reordering",
      "Image cropping",
      "CPU overheating"
    ],
    "correct": 0,
    "explanation": "Unequal access to connectivity and technology limits participation in digital opportunities."
  },
  {
    "id": 26,
    "module": "M7",
    "topic": "DDoS",
    "prompt": "Thousands of infected devices send traffic that overwhelms a game service. What is this attack called?",
    "answers": [
      "Distributed denial-of-service",
      "A single forgotten password",
      "An image compression error",
      "A thermal failure"
    ],
    "correct": 0,
    "explanation": "DDoS uses distributed sources to flood a service and make it unavailable."
  },
  {
    "id": 27,
    "module": "M7",
    "topic": "Guest networks",
    "prompt": "A makerspace wants visitors online while keeping staff records private. What is the best setup?",
    "answers": [
      "An isolated guest network with internal access blocked",
      "One shared administrator password",
      "Disable all access controls",
      "Put staff records in an open guest folder"
    ],
    "correct": 0,
    "explanation": "Network separation and restrictions keep guest users away from internal resources."
  },
  {
    "id": 28,
    "module": "M8",
    "topic": "CPU",
    "prompt": "A simulation repeatedly calculates the positions of objects. Which component executes those program instructions?",
    "answers": [
      "CPU",
      "Monitor",
      "PSU",
      "Keyboard"
    ],
    "correct": 0,
    "explanation": "The CPU executes instructions and processes data used by applications."
  },
  {
    "id": 29,
    "module": "M8",
    "topic": "Cooling",
    "prompt": "A builder attaches a CPU cooler but ignores microscopic gaps between the surfaces. What material improves this contact for heat transfer?",
    "answers": [
      "Thermal paste",
      "Printer ink",
      "Extra RAM",
      "A SATA cable"
    ],
    "correct": 0,
    "explanation": "Thermal paste fills tiny surface gaps and improves transfer of heat to the cooler."
  },
  {
    "id": 30,
    "module": "M8",
    "topic": "SATA connections",
    "prompt": "A 2.5-inch SATA drive has power but does not communicate with the motherboard. What connection is still needed?",
    "answers": [
      "SATA data cable",
      "HDMI cable",
      "Speaker cable",
      "CPU fan cable"
    ],
    "correct": 0,
    "explanation": "A typical 2.5-inch SATA SSD needs SATA power from the PSU and SATA data to the motherboard."
  },
  {
    "id": 31,
    "module": "M8",
    "topic": "PSU",
    "prompt": "Wall electricity cannot be supplied directly to a computer's internal components. Which part provides regulated DC power?",
    "answers": [
      "Power supply unit",
      "RAM module",
      "Network switch",
      "SSD controller"
    ],
    "correct": 0,
    "explanation": "The PSU converts incoming AC electricity into regulated DC supplies."
  },
  {
    "id": 32,
    "module": "M8",
    "topic": "RAM",
    "prompt": "An editor has several large projects actively open. Where is much of the currently used program data held for quick access?",
    "answers": [
      "RAM",
      "A disconnected backup drive",
      "A monitor cable",
      "The power supply"
    ],
    "correct": 0,
    "explanation": "RAM is short-term working memory for active instructions and data."
  },
  {
    "id": 33,
    "module": "M8",
    "topic": "Input",
    "prompt": "A creator records a voice narration and scans a drawing. Which pair supplies input?",
    "answers": [
      "Microphone and scanner",
      "Monitor and speakers",
      "CPU and PSU",
      "Projector and headphones"
    ],
    "correct": 0,
    "explanation": "Microphones and scanners send information into the computer; speakers and displays provide output."
  },
  {
    "id": 34,
    "module": "M8",
    "topic": "Budget and capacity",
    "prompt": "A club needs a separate backup for 620 GB of video and can spend $85. Which option fits both needs?",
    "answers": [
      "A 1 TB external drive costing $78",
      "A 512 GB drive costing $60",
      "A 2 TB drive costing $110",
      "A second folder on the original drive"
    ],
    "correct": 0,
    "explanation": "The 1 TB drive has enough capacity, stays within budget, and is separate from the original drive."
  },
  {
    "id": 35,
    "module": "M8",
    "topic": "Nonvolatile storage",
    "prompt": "A saved slide deck remains on a laptop after its battery runs out. Which property explains this?",
    "answers": [
      "The drive retains saved data without power",
      "RAM keeps all data forever",
      "The screen stores documents",
      "The CPU prints an automatic backup"
    ],
    "correct": 0,
    "explanation": "Nonvolatile storage retains data without electricity, unlike ordinary RAM."
  },
  {
    "id": 36,
    "module": "M8",
    "topic": "SSD and HDD",
    "prompt": "A repair shop describes one drive with flash chips and another with spinning magnetic disks. Which identification is correct?",
    "answers": [
      "Flash is SSD; spinning disks are HDD",
      "Flash is HDD; spinning disks are SSD",
      "Both are RAM",
      "Both require moving read/write arms"
    ],
    "correct": 0,
    "explanation": "SSDs use flash memory with no moving storage parts; HDDs use rotating magnetic platters."
  },
  {
    "id": 37,
    "module": "M8",
    "topic": "Memory addresses",
    "prompt": "A program reads data from memory location 2048. What does 2048 represent here?",
    "answers": [
      "An address identifying a location in memory",
      "The Internet provider's name",
      "A document title",
      "The number of websites open"
    ],
    "correct": 0,
    "explanation": "A memory address identifies where data is read or written, not the value stored there."
  },
  {
    "id": 38,
    "module": "M8",
    "topic": "Virtual memory",
    "prompt": "With RAM under pressure, a computer repeatedly transfers memory pages to and from its drive. What feature is being used?",
    "answers": [
      "Virtual memory with drive-backed paging",
      "Slide navigation",
      "DNS resolution",
      "Guest Wi-Fi"
    ],
    "correct": 0,
    "explanation": "The operating system can use storage for paging; frequent transfers can slow performance compared with RAM."
  },
  {
    "id": 39,
    "module": "M8",
    "topic": "Off-site backup",
    "prompt": "A burst pipe damages a workstation and its nearby backup disk. Which preparation would best protect against this shared disaster?",
    "answers": [
      "A verified backup at another location",
      "Two folders on that workstation",
      "More RAM in that workstation",
      "A second drive beside the first"
    ],
    "correct": 0,
    "explanation": "A separate-location backup avoids a single local disaster destroying all copies; verification checks recoverability."
  }
];
