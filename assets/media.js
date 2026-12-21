/* Add all project media here. Paths are relative to the website root.
   The first image becomes the homepage cover automatically.
   Set coverOnly: true to keep a cover out of the dedicated photo gallery.
   Keep course-restricted material out of this public website. */
const PROJECT_MEDIA = {
  "racing-sim": [
  {
    "src": "media/racing-sim/complete-cockpit.jpg",
    "alt": "Complete racing simulator with monitor, steering wheel, shifter, pedals and seat",
    "caption": "Complete simulator cockpit showing the integrated steering, driver controls, monitor and seating layout."
  },
  {
    "src": "media/racing-sim/cover.jpg",
    "alt": "Custom racing simulator cockpit",
    "caption": "Racing simulator cover.",
    "coverOnly": true
  },
  {
    "src": "media/racing-sim/cockpit.jpg",
    "alt": "Wooden racing simulator cockpit with steering wheel, pedals and automotive seat",
    "caption": "Custom wooden cockpit with mounted steering wheel, pedal assembly and automotive seat."
  },
  {
    "src": "media/racing-sim/steering-integration-test.jpg",
    "alt": "Pro Micro controller on a breadboard beside the potentiometer and steering shaft",
    "caption": "Initial steering integration test using a potentiometer with mechanical end stops. Testing led to the selection of a rotary encoder for continuous rotation, with steering limits intended to be imposed by force feedback."
  },
  {
    "src": "media/racing-sim/belt-drive-detail.jpg",
    "alt": "Timing belt, motor pulley and steering shaft pulley",
    "caption": "Force-feedback belt drive: 24 V, 350 W DC motor and pulley reduction."
  },
  {
    "src": "media/racing-sim/steering-assembly.jpg",
    "alt": "Motor, belt drive, steering shaft and rotary encoder",
    "caption": "Steering assembly with belt-driven torque transmission and a rotary encoder mounted on the steering shaft."
  },
  {
    "src": "media/racing-sim/power-wiring.jpg",
    "alt": "Power supply and wiring routed along wooden cockpit frame",
    "caption": "Power supply and wiring integration along the cockpit frame."
  },
  {
    "src": "media/racing-sim/motor-control-electronics.jpg",
    "alt": "BT-2 motor driver and breadboard-mounted control electronics",
    "caption": "Prototype motor-control electronics, including the BT-2 driver module and breadboard wiring."
  },
  {
    "src": "media/racing-sim/prototype-pedal-overview.jpg",
    "alt": "Original single-pedal prototype viewed from the front and side",
    "caption": "Original pedal prototype with 3D-printed structure, pivot hardware and rotary potentiometer for position sensing."
  },
  {
    "src": "media/racing-sim/prototype-pedal-rear.jpg",
    "alt": "Rear view of the original pedal prototype and base",
    "caption": "Rear view showing the pedal linkage, mounting base and spring mounting points."
  },
  {
    "src": "media/racing-sim/prototype-pedal-side.jpg",
    "alt": "Side view of prototype pedal showing pivot and gear linkage",
    "caption": "Side profile of the original pedal, showing the pivot geometry and geared position-sensing mechanism."
  },
  {
    "src": "media/racing-sim/pedal-assembly.jpg",
    "alt": "Three custom pedals mounted on a wooden base",
    "caption": "Custom three-pedal assembly with 3D-printed components."
  },
  {
    "src": "media/racing-sim/pedal-mechanism.jpg",
    "alt": "Pedal springs, mechanical linkages and rotary potentiometers",
    "caption": "Pedal mechanism detail showing return springs, linkages and position-sensing components."
  },
  {
    "src": "media/racing-sim/switch-panel.jpg",
    "alt": "Six toggle switches mounted in a black enclosure",
    "caption": "Auxiliary six-switch control panel in a 3D-printed enclosure."
  },
  {
    "src": "media/racing-sim/auxiliary-lever.jpg",
    "alt": "Handbrake lever with spring-loaded mechanism",
    "caption": "Handbrake assembly and spring-return mechanism."
  },
  {
    "src": "media/racing-sim/auxiliary-lever-test.jpg",
    "alt": "Hand operating the handbrake lever",
    "caption": "Manual testing of the handbrake mechanism."
  },
  {
    "src": "media/racing-sim/shifter-assembly.jpg",
    "alt": "Gold 3D-printed shifter housing and shift knob",
    "caption": "Custom shifter assembly with 3D-printed housing and mechanical linkage."
  },
  {
    "src": "media/racing-sim/shifter-front.jpg",
    "alt": "Front view of custom shifter with exposed switches and wiring",
    "caption": "Front view of the eight-speed shifter, showing the mechanical assembly and switch wiring."
  },
  {
    "src": "media/racing-sim/shifter-internals.jpg",
    "alt": "Internal microswitches and wiring of the custom eight-speed shifter",
    "caption": "Internal view of the custom eight-speed shifter, showing the microswitches, printed housing and wiring."
  },
  {
    "src": "media/racing-sim/ffb-terrain-demo.mp4",
    "poster": "media/racing-sim/ffb-terrain-demo-poster.jpg",
    "alt": "Force feedback strength demonstration over bumpy terrain",
    "caption": "Force feedback demonstration — steering response over bumpy terrain, showing the strength of the motor-driven steering feedback."
  },
  {
    "src": "media/racing-sim/driving-demo-part1.mp4",
    "poster": "media/racing-sim/driving-demo-part1-poster.jpg",
    "alt": "Racing simulator driving demonstration part one",
    "caption": "Driving demonstration \u2014 Part 1. Synchronized views of the steering and shifting controls, pedals and in-game footage."
  },
  {
    "src": "media/racing-sim/driving-demo-part2.mp4",
    "poster": "media/racing-sim/driving-demo-part2-poster.jpg",
    "alt": "Racing simulator driving demonstration part two",
    "caption": "Driving demonstration \u2014 Part 2. Continuation of the integrated simulator test."
  },
  {
    "src": "media/racing-sim/shifter-testing.mp4",
    "poster": "media/racing-sim/shifter-testing-poster.jpg",
    "alt": "Racing simulator eight-speed shifter test",
    "caption": "Functional testing of the eight-speed shifter for the racing simulator."
  }
],
  "doorway-counter": [
    {
        "src": "media/doorway-counter/installed-prototype.jpg",
        "alt": "Doorway counter installed above a doorway",
        "caption": "Battery-powered prototype mounted above a doorway for functional testing."
    },
    {
        "src": "media/doorway-counter/prototype-components.jpg",
        "alt": "Prototype sensor assembly, power bank and mounting hardware",
        "caption": "Prototype hardware and custom mounting components."
    },
    {
        "src": "media/doorway-counter/controller-assembly.jpg",
        "alt": "Embedded controller assembled on a circuit board",
        "caption": "Embedded controller and custom PCB assembly."
    },
    {
        "src": "media/doorway-counter/pcb-render.jpg",
        "alt": "3D render of the custom controller interface PCB",
        "caption": "3D model of the custom PCB used to integrate the embedded controller and sensor."
    },
    {
        "src": "media/doorway-counter/mount-design.png",
        "alt": "CAD render of custom mounting brackets",
        "caption": "Mechanical CAD models for the prototype mounting hardware."
    },
    {
        "src": "media/doorway-counter/doorway-demo.mp4",
        "poster": "media/doorway-counter/doorway-demo-poster.jpg",
        "alt": "Doorway counter demonstration with live occupancy updates",
        "caption": "Functional demonstration of entry and exit counting, with live Wi-Fi occupancy updates overlaid on the footage."
    }
],
  "levitation": [
  {
    "src": "media/levitation/finished-front.jpg",
    "alt": "Finished levitation machine powered on, with two white LEDs illuminating the suspended bearing.",
    "caption": "Finished levitation machine powered on, with two white LEDs illuminating the suspended bearing."
  },
  {
    "src": "media/levitation/finished-electronics.jpg",
    "alt": "Side view of the finished assembly, showing the perfboard and electromagnet mounted on the printed base.",
    "caption": "Side view of the finished assembly, showing the perfboard and electromagnet mounted on the printed base."
  },
  {
    "src": "media/levitation/finished-rear.jpg",
    "alt": "Rear view of the assembled machine and its wiring.",
    "caption": "Rear view of the assembled machine and its wiring."
  },
  {
    "src": "media/levitation/coil.jpg",
    "alt": "Hand-wound electromagnet using 28 AWG magnet wire around an M10 steel bolt.",
    "caption": "Hand-wound electromagnet using 28 AWG magnet wire around an M10 steel bolt."
  },
  {
    "src": "media/levitation/magnetic-return.jpg",
    "alt": "Metal ruler pieces added around the electromagnet to create a better magnetic return path and increase its strength.",
    "caption": "Metal ruler pieces added around the electromagnet to create a better magnetic return path and increase its strength."
  },
  {
    "src": "media/levitation/pedestals.jpg",
    "alt": "Different-height 3D-printed pedestals used to measure sensor voltage and magnetic force at known gaps.",
    "caption": "Different-height 3D-printed pedestals used to measure sensor voltage and magnetic force at known gaps."
  },
  {
    "src": "media/levitation/calibration-fixture.jpg",
    "alt": "Bearing held at a known height beneath the electromagnet during calibration.",
    "caption": "Bearing held at a known height beneath the electromagnet during calibration."
  },
  {
    "src": "media/levitation/bearing-holder.jpg",
    "alt": "Extra donut-shaped weight used to hold the pedestal down. Without it, the magnet lifted the entire pedestal, making force measurements impossible.",
    "caption": "Extra donut-shaped weight used to hold the pedestal down. Without it, the magnet lifted the entire pedestal, making force measurements impossible."
  },
  {
    "src": "media/levitation/breadboard.jpg",
    "alt": "Early breadboard prototype and test wiring before moving the circuit to perfboard.",
    "caption": "Early breadboard prototype and test wiring before moving the circuit to perfboard."
  },
  {
    "src": "media/levitation/perfboard.jpg",
    "alt": "Perfboard assembly with the analog control circuit and two emitter resistors.",
    "caption": "Perfboard assembly with the analog control circuit and two emitter resistors."
  },
  {
    "src": "media/levitation/sensor-housing.jpg",
    "alt": "Side view of the electromagnet and printed sensor housing.",
    "caption": "Side view of the electromagnet and printed sensor housing."
  },
  {
    "src": "media/levitation/integration.jpg",
    "alt": "Integrating the electromagnet, sensor wiring and analog controller.",
    "caption": "Integrating the electromagnet, sensor wiring and analog controller."
  },
  {
    "src": "media/levitation/base-integration.jpg",
    "alt": "Mounting the electronics on the printed base during assembly.",
    "caption": "Mounting the electronics on the printed base during assembly."
  },
  {
    "src": "media/levitation/lighting-test.jpg",
    "alt": "Testing the white LEDs and viewing the bearing through the sensor housing.",
    "caption": "Testing the white LEDs and viewing the bearing through the sensor housing."
  },
  {
    "src": "media/levitation/cad-parts.png",
    "alt": "CAD layout of the printed base, housings, holders and measurement fixtures.",
    "caption": "CAD layout of the printed base, housings, holders and measurement fixtures."
  },
  {
    "src": "media/levitation/cad-exploded.png",
    "alt": "Another view of the custom 3D-printed components.",
    "caption": "Another view of the custom 3D-printed components."
  },
  {
    "src": "media/levitation/measurements.png",
    "alt": "Recorded magnetic force and sensor voltage measurements used to develop the controller.",
    "caption": "Recorded magnetic force and sensor voltage measurements used to develop the controller."
  },
  {
    "src": "media/levitation/schematic.png",
    "alt": "LTspice schematic documenting the analog sensor, PD controller and current driver.",
    "caption": "LTspice schematic documenting the analog sensor, PD controller and current driver."
  },
  {
    "src": "media/levitation/stable-levitation.mp4",
    "poster": "media/levitation/stable-levitation-poster.jpg",
    "alt": "Stable Levitation",
    "caption": "Stable Levitation \u2014 the bearing remains suspended beneath the electromagnet."
  },
  {
    "src": "media/levitation/early-test.mp4",
    "poster": "media/levitation/early-test-poster.jpg",
    "alt": "Early levitation test showing the bearing fluctuating in height. I later disconnected the multimeter and ran direct supply and ground wires to the components to fix the issue.",
    "caption": "Early levitation test showing the bearing fluctuating in height. I later disconnected the multimeter and ran direct supply and ground wires to the components to fix the issue."
  },
  {
    "src": "media/levitation/final-demo.mp4",
    "poster": "media/levitation/final-demo-poster.jpg",
    "alt": "Final demonstration showing the assembled machine being switched on and the bearing levitating beneath the electromagnet.",
    "caption": "Final demonstration showing the assembled machine being switched on and the bearing levitating beneath the electromagnet."
  }
],
  "s1000rr": [
    {
      "src": "media/s1000rr/cover.jpg",
      "alt": "Completed BMW S1000RR",
      "caption": "Finished motorcycle.",
      "coverOnly": true
    },
    {
      "src": "media/s1000rr/removed-components.jpg",
      "alt": "Removed bodywork and mechanical components",
      "caption": "Body panels, front forks, controls, exhaust and other components laid out during disassembly."
    },
    {
      "src": "media/s1000rr/swingarm.jpg",
      "alt": "Removed rear swingarm and shock",
      "caption": "Rear swingarm, drive chain and shock assembly separated from the chassis."
    },
    {
      "src": "media/s1000rr/bare-frame.jpg",
      "alt": "Bare motorcycle frame",
      "caption": "Main frame separated from the engine and other major assemblies."
    },
    {
      "src": "media/s1000rr/removed-harness.jpg",
      "alt": "Removed wiring harness and components",
      "caption": "Wiring harness and associated components laid out during the teardown."
    },
    {
      "src": "media/s1000rr/bearing-damage-01.jpg",
      "alt": "Connecting rod bearing surface with visible wear",
      "caption": "Close-up of a connecting rod bearing surface during inspection of the seized engine."
    },
    {
      "src": "media/s1000rr/bearing-damage-02.jpg",
      "alt": "Scored bearing surface",
      "caption": "Additional bearing surface showing wear and scoring during internal inspection."
    },
    {
      "src": "media/s1000rr/bearing-damage-03.jpg",
      "alt": "Connecting rod and main bearing surfaces",
      "caption": "Further close-up of the bearing surfaces inside the damaged engine."
    },
    {
      "src": "media/s1000rr/chassis-assembly.jpg",
      "alt": "Frame with front and rear suspension",
      "caption": "Chassis with the front forks and rear swingarm fitted, with the engine bay exposed."
    },
    {
      "src": "media/s1000rr/rear-electrical.jpg",
      "alt": "Under-seat electrical and ABS components",
      "caption": "Under-seat packaging of the battery, electrical connections and ABS hydraulic unit."
    },
    {
      "src": "media/s1000rr/harness-detail.jpg",
      "alt": "Wiring harness routing detail",
      "caption": "Close-up of harness branches, electrical connectors and line routing within the frame."
    },
    {
      "src": "media/s1000rr/engine-bay.jpg",
      "alt": "Engine bay and wiring connections",
      "caption": "Overhead view of the exposed engine bay, throttle bodies and electrical connections."
    },
    {
      "src": "media/s1000rr/frame-wiring.jpg",
      "alt": "Frame and wiring harness connections",
      "caption": "Side view of the frame and wiring connectors during assembly work."
    },
    {
      "src": "media/s1000rr/finished-bike.jpg",
      "alt": "Completed BMW S1000RR",
      "caption": "The reassembled motorcycle following the engine replacement."
    },
    {
      "src": "media/s1000rr/engine-start.mp4",
      "poster": "media/s1000rr/engine-start-poster.jpg",
      "alt": "BMW S1000RR engine running demonstration",
      "caption": "Replacement engine running with the bodywork removed."
    },
    {
      "src": "media/s1000rr/crankshaft-inspection.mp4",
      "poster": "media/s1000rr/crankshaft-inspection-poster.jpg",
      "alt": "BMW S1000RR crankshaft with severe scoring",
      "caption": "Close-up of severe scoring on the crankshaft journals during engine failure analysis."
    }
  ],
  "r6": [
    {
      "src": "media/r6/cover.jpg",
      "alt": "Yamaha R6 from front and rear",
      "caption": "Two views of the Yamaha R6.",
      "coverOnly": true
    },
    {
      "src": "media/r6/diagnostic-display.jpg",
      "alt": "Instrument cluster in diagnostic mode",
      "caption": "Instrument cluster display during the initial fault investigation."
    },
    {
      "src": "media/r6/oil-pan-debris.jpg",
      "alt": "Broken transmission gear teeth in the oil pan",
      "caption": "Broken straight-cut gear teeth recovered from the oil pan, providing physical evidence of internal transmission damage."
    },
    {
      "src": "media/r6/engine-teardown.jpg",
      "alt": "Removed engine on workbench",
      "caption": "Engine removed from the motorcycle and partially disassembled to access internal components."
    },
    {
      "src": "media/r6/split-crankcases.jpg",
      "alt": "Separated crankcases and exposed transmission",
      "caption": "Split crankcases exposing the crankshaft and transmission gearsets for replacement and internal engine work."
    },
    {
      "src": "media/r6/bike-on-trailer.jpg",
      "alt": "Blue Yamaha R6 on a trailer",
      "caption": "Front three-quarter view of the Yamaha R6."
    },
    {
      "src": "media/r6/bike-rear-view.jpg",
      "alt": "Blue Yamaha R6 viewed from the rear",
      "caption": "Rear view of the motorcycle."
    },
    {"src": "media/r6/test-ride.mp4", "poster": "media/r6/test-ride-poster.jpg", "alt": "Yamaha R6 test ride", "caption": "Test ride following the engine rebuild and transmission replacement."}
  ],
  "k100rs": [
    {
      "src": "media/k100rs/cover.jpg",
      "alt": "Converted BMW K100RS café racer",
      "caption": "Completed café racer configuration.",
      "coverOnly": true
    },
    {
      "src": "media/k100rs/original-bike.jpg",
      "alt": "Original BMW K100RS with factory-style fairings and luggage",
      "caption": "The motorcycle as purchased, before the café racer conversion."
    },
    {
      "src": "media/k100rs/bodywork-removal.jpg",
      "alt": "K100RS with original fairings and seat partly removed",
      "caption": "Initial bodywork removal, exposing the original configuration."
    },
    {
      "src": "media/k100rs/stripped-front-end.jpg",
      "alt": "Exposed original front forks, intake and wiring",
      "caption": "Front end and engine area exposed during disassembly."
    },
    {
      "src": "media/k100rs/rear-teardown.jpg",
      "alt": "Exposed rear frame and wiring",
      "caption": "Rear bodywork removed to access the wiring and prepare the new tail layout."
    },
    {
      "src": "media/k100rs/chassis-conversion.jpg",
      "alt": "K100RS during chassis conversion",
      "caption": "Chassis work with the replacement front end and rear assembly in progress."
    },
    {
      "src": "media/k100rs/lighting-wiring.jpg",
      "alt": "Labeled wiring and fuse box",
      "caption": "Lighting circuit wiring and fuse-box connections during the electrical redesign."
    },
    {
      "src": "media/k100rs/battery-fitment.jpg",
      "alt": "Compact battery positioned in the engine area",
      "caption": "Trial fit of the relocated battery within the available space."
    },
    {
      "src": "media/k100rs/battery-mount.jpg",
      "alt": "Tape measure and custom battery mounting component",
      "caption": "Measuring available clearance and checking fitment of the custom mounting arrangement."
    },
    {
      "src": "media/k100rs/reservoir-intake.jpg",
      "alt": "Coolant reservoir and intake packaging under the tank",
      "caption": "Trial fit of the relocated coolant reservoir alongside the modified intake arrangement."
    },
    {
      "src": "media/k100rs/cafe-racer-left.jpg",
      "alt": "Converted yellow BMW K100RS café racer from the left",
      "caption": "Café racer configuration with trimmed tail, replacement seat and revised front end."
    },
    {
      "src": "media/k100rs/cafe-racer-right.jpg",
      "alt": "Converted yellow BMW K100RS café racer from the right",
      "caption": "Converted motorcycle showing the revised front end, compact tail and rerouted exhaust."
    },
    {"src": "media/k100rs/engine-running.mp4", "poster": "media/k100rs/engine-running-poster.jpg", "alt": "BMW K100RS engine running", "caption": "Engine running demonstration of the BMW K100RS."}
  ],
  "zx6r": [
    {"src": "media/zx6r/cover.jpg", "alt": "Completed Kawasaki ZX-6R", "caption": "Finished motorcycle.", "coverOnly": true},
    {"src": "media/zx6r/chassis-teardown.jpg", "alt": "Motorcycle with bodywork removed", "caption": "Chassis access with the bodywork removed and fuel tank raised."},
    {"src": "media/zx6r/engine-rebuild.jpg", "alt": "Engine block during rebuild", "caption": "Hands-on engine rebuild following diagnosis of excessive thrust washer play."},
    {"src": "media/zx6r/transmission-components.jpg", "alt": "Clutch and transmission components", "caption": "Disassembled clutch, transmission and other engine components during teardown."},
    {"src": "media/zx6r/engine-components.jpg", "alt": "Disassembled engine components", "caption": "Engine block, camshafts, intake assembly and other components laid out on the workbench."},
    {"src": "media/zx6r/electrical-access.jpg", "alt": "Exposed wiring and ECU area", "caption": "Access to the motorcycle’s electrical system during fuel injection fault diagnosis."},
    {"src": "media/zx6r/reassembly.jpg", "alt": "Motorcycle during reassembly", "caption": "Reassembly and troubleshooting in the workshop."},
    {"src": "media/zx6r/finished-bike.jpg", "alt": "Completed Kawasaki ZX-6R outdoors", "caption": "The finished motorcycle after the engine rebuild and ECU replacement."},
    {"src": "media/zx6r/engine-running.mp4", "poster": "media/zx6r/engine-running-poster.jpg", "alt": "Kawasaki ZX-6R engine running", "caption": "Engine running after the rebuild and ECU replacement."}
  ],
  "cbr600rr": [
    {src: "media/cbr600rr/cover.jpg", alt: "Honda CBR600RR", caption: "Honda CBR600RR project cover."}
  ],
  "daytona-675": [
    {src: "media/daytona-675/cover.jpg", alt: "Triumph Daytona 675", caption: "Triumph Daytona 675 project cover."}
  ],
  "zx10r": [
    {src: "media/zx10r/cover.jpg", alt: "Kawasaki ZX-10R", caption: "Kawasaki ZX-10R project cover."}
  ],
  "gsxr750": [
    {src: "media/gsxr750/cover.jpg", alt: "Suzuki GSX-R750", caption: "Suzuki GSX-R750 project cover."}
  ]
};
