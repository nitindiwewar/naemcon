-- NAEMCON Master Catalog Replacement Seed (149 unique SKUs from 150-row PDF)
begin;
delete from public.datasheet_notes;
delete from public.ai_knowledge;
delete from public.products;
delete from public.manufacturers;

insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('analog-devices', 'Analog Devices (AD)', 'AD', '', 'USA', '', 'Audio DSPs, Converters & Energy Metering ICs', '', '', 'High-performance SigmaDSP audio processors, precision converters, and energy metering ICs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('nxp', 'NXP', 'NXP', '/images/manufacturers/nxp.svg', 'Netherlands · 2006', '', 'ARM7/HC08 MCUs & Logic ICs', '', '', '32-bit ARM7 and 8-bit HC08 microcontrollers, LCD drivers, and Schmitt trigger logic ICs.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('toshiba', 'Toshiba', 'Toshiba', '/images/manufacturers/toshiba.svg', 'Japan · 1875', '', 'Audio ICs, Optocouplers & Specialty ICs', '', '', 'Digital audio decoders, quad phototransistor optocouplers, and industrial semiconductor ICs.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('texas-instruments', 'Texas Instruments', 'TI', '/images/manufacturers/texas-instruments.svg', 'USA · 1930', '', 'DSPs, Cortex-M3 MCUs, Logic & Analog Mux', '', '', 'Digital audio DSPs, Stellaris Cortex-M3 MCUs, PAL devices, analog multiplexers, and CMOS logic.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('xilinx', 'Xilinx', 'Xilinx', '', 'USA', '', 'CPLDs, Spartan-II FPGAs & Config PROMs', '', '', 'In-system programmable CPLDs, Spartan-II FPGAs, and serial configuration PROM devices.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('isabellenhutte', 'Isabellenhutte', 'Isabellenhutte', '', 'Germany', '', 'Precision Current Sense Shunt Resistors', '', '', 'Low-ohmic, low-TCR precision power shunt resistors for motor drives and BMS current sensing.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('fujitsu', 'Fujitsu', 'Fujitsu', '/images/manufacturers/fujitsu.svg', 'Japan · 1935', '', 'F2MC-8L MCUs & Specialty OEM ICs', '', '', '8-bit microcontrollers and specialty/OEM semiconductor modules for industrial maintenance.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('umc', 'UMC', 'UMC', '', 'Taiwan', '', 'High-Speed Asynchronous SRAM', '', '', 'Fast 5V CMOS asynchronous static RAM memory ICs for cache and microprocessor buffers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('winbond', 'Winbond', 'Winbond', '/images/manufacturers/winbond.svg', 'Taiwan · 1987', '', 'Asynchronous CMOS SRAM Memory', '', '', 'Single-5V high-speed 15 ns asynchronous SRAM devices for networking and industrial boards.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('fairchild-semiconductor', 'Fairchild Semiconductor', 'Fairchild', '/images/manufacturers/fairchild-semiconductor.svg', 'USA · 1957', '', 'Triac Driver Optocouplers', '', '', 'Zero-crossing optoisolator triac drivers for safe AC load switching and isolation.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('stmicroelectronics', 'STMicroelectronics (STM)', 'STM', '', 'Switzerland', '', 'Op-Amps, SPI EEPROM, Timers & ARM7 MCUs', '', '', 'JFET op-amps, serial SPI EEPROMs, programmable timer modules, and ARM7TDMI microcontrollers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('motorola', 'Motorola (MOT)', 'Motorola', '', 'USA', '', '68k CPUs, Timers, PWM & Diode Arrays', '', '', 'Classic 68k microprocessors, timer/DMA/data-link peripherals, PWM controllers, and diode arrays.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('avago-technologies', 'Avago Technologies', 'Avago', '/images/manufacturers/avago-technologies.svg', 'USA / SG · 1961', '', 'High-Linearity Analog Optocouplers', '', '', 'Isolated analog optocouplers engineered for precision DC/AC sensing and 4–20 mA loops.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('dallas-semiconductor', 'Dallas Semiconductor', 'Dallas', '/images/manufacturers/dallas-semiconductor.svg', 'USA · 1984', '', 'Real-Time Clock Modules & SmartWatch Sockets', '', '', 'Self-contained RTC modules with integrated crystals/batteries and SmartWatch ROM sockets.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('pmi', 'PMI (Precision Monolithics)', 'PMI', '', 'USA', '', 'Instrumentation Amplifiers', '', '', 'Low-noise precision instrumentation amplifiers for strain gauges, thermocouples, and sensors.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('rca', 'RCA', 'RCA', '', 'USA', '', 'CMOS SRAM & Parallel I/O Ports', '', '', 'Low-power CMOS static RAM and 8-bit programmable I/O port ICs for legacy microprocessor buses.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('maxim', 'Maxim Integrated', 'Maxim', '', 'USA', '', 'RS-232 Transceivers, UARTs & 12-Bit ADCs', '', '', 'Low-power serial interface transceivers, SPI UARTs, and precision 12-bit serial ADCs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('philips', 'Philips Semiconductors', 'Philips', '', 'Netherlands', '', '8051/XA/ARM7 MCUs, Logic & Compandors', '', '', '8051, 51MX, 16-bit XA, and ARM7 microcontrollers, shift registers, and audio compandors.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('sharp', 'Sharp', 'Sharp', '', 'Japan', '', 'Quad Phototransistor Optocouplers', '', '', 'High-density 4-channel DIP optocouplers for compact galvanic signal isolation.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('national-semiconductor', 'National Semiconductor (NSC)', 'NSC', '', 'USA', '', 'EPROM Memory & High-Speed Retimers', '', '', '128 Kbit CMOS/UV EPROMs and multi-rate data retimer/clock-recovery ICs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('freescale', 'Freescale', 'Freescale', '', 'USA', '', 'Automotive MCUs & LDMOS RF Amplifiers', '', '', 'Power Architecture and HC08 microcontrollers plus cellular base-station RF power amplifiers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('linear-technology', 'Linear Technology (LT)', 'LT', '', 'USA', '', 'Ultra-Low-Offset Precision Op-Amps', '', '', 'Low-bias, ultra-low-offset operational amplifiers for bridge sensors and instrumentation.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('burr-brown', 'Burr-Brown (BB)', 'BB', '', 'USA', '', '12-Bit DACs & 24-Bit ADC SoCs', '', '', 'Precision microprocessor-compatible 12-bit DACs and 24-bit Delta-Sigma ADC microcontrollers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('rockwell', 'Rockwell', 'Rockwell', '/images/manufacturers/rockwell.svg', 'USA · 1903', '', '8-Bit CMOS Microprocessors', '', '', 'Enhanced 6502-compatible CMOS 8-bit microprocessors for industrial and vintage systems.', '{}'::text[], true);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('hitachi', 'Hitachi', 'Hitachi', '', 'Japan', '', 'CMOS Peripheral Interface Adapters', '', '', 'CMOS parallel I/O peripheral interface adapters compatible with 6300/6800 bus architectures.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('intel', 'Intel', 'Intel', '', 'USA', '', 'MCS-48 MCUs & Math Coprocessors', '', '', 'Legacy 8-bit MCS-48 microcontrollers and 80287XL floating-point math coprocessors.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('nec', 'NEC', 'NEC', '', 'Japan', '', 'PPI Interface & uPD7800 MCUs', '', '', 'CMOS programmable peripheral interfaces and 8-bit single-chip microcomputers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('cypress', 'Cypress Semiconductor', 'Cypress', '', 'USA', '', 'High-Speed CMOS SRAM', '', '', 'Fast 15 ns CMOS static RAM with automatic power-down for compact embedded designs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('spansion', 'Spansion', 'Spansion', '', 'USA', '', 'MirrorBit NOR Flash Memory', '', '', 'Burst-mode automotive and industrial MirrorBit NOR Flash memory devices.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('lantiq', 'Lantiq', 'Lantiq', '', 'Germany', '', 'Telecom Line & VoIP ICs', '', '', 'Subscriber line interface and voice-processing ICs for PBX and VoIP line cards.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('infineon', 'Infineon', 'Infineon', '', 'Germany', '', 'Telecom SLIC/Codec & 8051 MCUs', '', '', 'Industrial telecom interface ICs, SLIC/codecs, and 8051-core CMOS microcontrollers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('on-semiconductor', 'ON Semiconductor', 'ON', '', 'USA', '', 'Rectifiers, Linear Regs, Op-Amps & HCS12 MCUs', '', '', 'Ultrafast rectifiers, 78L/79L regulators, single-supply op-amps, and 16-bit HCS12 MCUs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('nais', 'NAIS (Panasonic)', 'NAIS', '', 'Japan', '', 'Miniature DPDT Signal Relays', '', '', 'Sealed 12V DC DPDT miniature signal relays with gold-clad contacts for telecom switching.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('microchip', 'Microchip', 'Microchip', '', 'USA', '', 'PIC16/PIC18/PIC24 MCUs & Rail-to-Rail Op-Amps', '', '', '8-bit and 16-bit PIC microcontrollers, baseline OTP MCUs, and low-power op-amps.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('honeywell', 'Honeywell', 'Honeywell', '', 'USA', '', 'DCS / Industrial Control OEM Parts', '', '', 'Genuine industrial process control replacement parts for TDC/Experion DCS hardware.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('shindengen', 'Shindengen', 'Shindengen', '', 'Japan', '', 'Industrial Power Semiconductors', '', '', 'High-reliability power semiconductor devices for conversion, rectification, and inverters.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('renesas', 'Renesas', 'Renesas', '', 'Japan', '', 'Gate Drive Optos, RL78 & R8C MCUs', '', '', 'High-speed IGBT/MOSFET gate drive optocouplers and low-power 8/16-bit microcontrollers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('international-rectifier', 'International Rectifier (IR)', 'IR', '', 'USA', '', 'HEXFET MOSFETs & Gate Drivers', '', '', 'Low-RDS(on) power MOSFETs and high-voltage half-bridge MOSFET/IGBT gate drivers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('vishay', 'Vishay', 'Vishay', '', 'USA', '', 'Automotive TVS Protection Diodes', '', '', 'AEC-Q101 high-energy unidirectional TVS surge protection diodes for 24V vehicles.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('plessey', 'Plessey', 'Plessey', '', 'UK', '', 'RF Frequency Dividers & Prescalers', '', '', 'High-frequency ECL dual-modulus and programmable prescaler ICs for PLL synthesizers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('xicor', 'Xicor', 'Xicor', '', 'USA', '', 'Digital Potentiometers (XDCP)', '', '', 'Non-volatile I2C digitally controlled potentiometers for automated circuit calibration.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('altera', 'Altera', 'Altera', '', 'USA', '', 'Cyclone, Stratix, ACEX FPGAs & MAX CPLDs', '', '', 'MAX CPLDs plus ACEX, Cyclone, Cyclone II, and Stratix FPGAs across QFP and FBGA packages.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('lattice', 'Lattice Semiconductor', 'Lattice', '', 'USA', '', 'ispMACH 4000V & MachXO PLDs', '', '', 'Low-power 3.3V ispMACH CPLDs and non-volatile instant-on MachXO crossover PLDs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('epcos', 'EPCOS (TDK)', 'EPCOS', '', 'Germany', '', 'SMD Wirewound Power Inductors', '', '', 'SIMID surface-mount ferrite inductors for RF chokes, LC filtering, and DC-DC decoupling.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('matsushita', 'Matsushita (Panasonic)', 'Matsushita', '', 'Japan', '', 'PhotoMOS Solid-State Relays', '', '', 'High-isolation 400V AC/DC PhotoMOS solid-state relays for silent bounce-free switching.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('american-relay-inc', 'American Relay Inc', 'American Relay', '', 'USA', '', 'Industrial Electromechanical Relays', '', '', 'Electromechanical relays for reliable load switching and industrial automation panels.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('epson', 'Epson', 'Epson', '', 'Japan', '', 'Custom ASICs & LCD Controllers', '', '', 'Gate-array control ASICs and dot-matrix graphic LCD controllers for industrial hardware.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('ramtron', 'Ramtron', 'Ramtron', '', 'USA', '', 'F-RAM Processor Companion ICs', '', '', 'Non-volatile Ferroelectric RAM (F-RAM) combined with RTC, supervisor, and watchdog timer.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('nuvoton', 'Nuvoton', 'Nuvoton', '', 'Taiwan', '', 'Cortex-M0 & 8051 Flash MCUs', '', '', 'Industrial 32-bit ARM Cortex-M0 and 8-bit 8051 Flash microcontrollers with CAN/ADC.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('moschip', 'MosChip (MOSCHP)', 'MosChip', '', 'India', '', 'USB to IEEE 1284 Bridge ICs', '', '', 'Single-chip USB 2.0 to bidirectional parallel port bridge controllers.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('silicon-labs', 'Silicon Labs', 'Silicon Labs', '', 'USA', '', 'Mixed-Signal 8051 MCUs', '', '', '25 MIPS mixed-signal 8051 MCUs integrating fast ADCs and dual 12-bit DACs.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('atmel', 'Atmel', 'Atmel', '', 'USA', '', 'ARM9 MPUs & Serial SPI Flash', '', '', '180 MHz ARM920T embedded microprocessors and 2.7V serial SPI Flash memories.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('intersil', 'Intersil', 'Intersil', '', 'USA', '', 'Multi-Output PWM Controllers', '', '', 'Synchronous buck PWM controllers with integrated linear regulator control.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('sst', 'SST (Silicon Storage Technology)', 'SST', '', 'USA', '', 'Parallel SuperFlash NOR Memory', '', '', 'Fast 70 ns Multi-Purpose parallel NOR Flash memory with Split-Gate SuperFlash cells.', '{}'::text[], false);
insert into public.manufacturers (id, name, short_name, logo_src, region, founded, focus, process_focus, certifications, description, tags, show_in_line_card) values ('unitrode', 'Unitrode', 'Unitrode', '', 'USA', '', 'Current-Mode PWM Controllers', '', '', 'High-speed BiCMOS current-mode PWM controllers for off-line forward and flyback converters.', '{}'::text[], false);

insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('adau1701jstz', 'ADAU1701JSTZ', 'ADAU1701JSTZ Audio DSP Processors', 'analog-devices', 'Integrated Circuits', 'Audio DSP Processors', 'Commercial', 'LQFP-48', 'SMD', true, 1, '#001', 'Sample Available', null, 'Quote via RFQ', 'Complete single-chip SigmaDSP 28-/56-bit audio processor featuring integrated 24-bit ADCs and DACs. Ideal for active speaker crossovers, automotive sound systems, and digital room equalization.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['adau1701jstz', 'ad', 'analog devices (ad)', 'integrated circuits', 'audio dsp processors', 'lqfp-48', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V"},{"label":"Current","value":"~47 mA (Typ)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#001","Manufacturer":"Analog Devices (AD)","Category":"Integrated Circuits","Subcategory":"Audio DSP Processors","Package":"LQFP-48","Mount Type":"SMD","Voltage":"3.3 V","Current":"~47 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ad1954ystz', 'AD1954YSTZ', 'AD1954YSTZ Audio DAC / DSP', 'analog-devices', 'Integrated Circuits', 'Audio DAC / DSP', 'Commercial', 'LQFP-48', 'SMD', false, 2, '#002', 'Sample Available', null, 'Quote via RFQ', 'High-performance 3-channel audio digital-to-analog converter with embedded DSP core. Supports dynamic bass boost, multi-band EQ, and digital volume control for home theater receivers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['ad1954ystz', 'ad', 'analog devices (ad)', 'integrated circuits', 'audio dac / dsp', 'lqfp-48', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V / 5.0 V"},{"label":"Current","value":"~65 mA (Typ)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#002","Manufacturer":"Analog Devices (AD)","Category":"Integrated Circuits","Subcategory":"Audio DAC / DSP","Package":"LQFP-48","Mount Type":"SMD","Voltage":"3.3 V / 5.0 V","Current":"~65 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2365fbd100', 'LPC2365FBD100', 'LPC2365FBD100 32-Bit ARM7 MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Industrial', 'LQFP-100', 'SMD', true, 3, '#003', 'Sample Available', null, 'Quote via RFQ', '32-bit ARM7TDMI-S microcontroller operating up to 72 MHz with 256 KB Flash, Ethernet MAC, USB 2.0 full-speed, and dual CAN channels for industrial networking gateways.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2365fbd100', 'nxp', 'microcontrollers', '32-bit arm7 mcus', 'lqfp-100', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~45 mA (Run)"},{"label":"Package","value":"LQFP-100"}]'::jsonb, '{"Catalog Ref":"#003","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"LQFP-100","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~45 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tc94a23fg-503', 'TC94A23FG-503', 'TC94A23FG-503 Digital Audio IC', 'toshiba', 'Integrated Circuits', 'Digital Audio ICs', 'Commercial', 'QFP', 'SMD', false, 4, '#004', 'Sample Available', null, 'Quote via RFQ', 'Single-chip digital audio processor IC engineered for compressed audio decoding (MP3/WMA) and CD playback control in consumer and automotive audio head units.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['tc94a23fg-503', 'toshiba', 'integrated circuits', 'digital audio ics', 'qfp', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V (Core/IO)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"QFP"}]'::jsonb, '{"Catalog Ref":"#004","Manufacturer":"Toshiba","Category":"Integrated Circuits","Subcategory":"Digital Audio ICs","Package":"QFP","Mount Type":"SMD","Voltage":"3.3 V (Core/IO)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tms57002dpha', 'TMS57002DPHA', 'TMS57002DPHA Audio DSP Processors', 'texas-instruments', 'Integrated Circuits', 'Audio DSP Processors', 'Commercial', 'QFP-80', 'SMD', false, 5, '#005', 'Sample Available', null, 'Quote via RFQ', 'Dedicated Digital Audio Signal Processor (DASP) optimized for real-time reverb, parametric filtering, and multi-channel mixing in professional studio and broadcast equipment.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['tms57002dpha', 'texas', 'texas instruments', 'integrated circuits', 'audio dsp processors', 'qfp-80', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V"},{"label":"Current","value":"~120 mA (Typ)"},{"label":"Package","value":"QFP-80"}]'::jsonb, '{"Catalog Ref":"#005","Manufacturer":"Texas Instruments","Category":"Integrated Circuits","Subcategory":"Audio DSP Processors","Package":"QFP-80","Mount Type":"SMD","Voltage":"5.0 V","Current":"~120 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2114fbd64', 'LPC2114FBD64', 'LPC2114FBD64 32-Bit ARM7 MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Commercial', 'LQFP-64', 'SMD', false, 6, '#006', 'Sample Available', null, 'Quote via RFQ', '16/32-bit ARM7TDMI-S microcontroller featuring 128 KB high-speed embedded Flash, 16 KB SRAM, 10-bit ADC, and dual UARTs in a compact 64-pin LQFP footprint.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2114fbd64', 'nxp', 'microcontrollers', '32-bit arm7 mcus', 'lqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V / 3.3 V"},{"label":"Current","value":"~35 mA (Run)"},{"label":"Package","value":"LQFP-64"}]'::jsonb, '{"Catalog Ref":"#006","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"LQFP-64","Mount Type":"SMD","Voltage":"1.8 V / 3.3 V","Current":"~35 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc9572xl-10tqg100c', 'XC9572XL-10TQG100C', 'XC9572XL-10TQG100C CPLDs', 'xilinx', 'Programmable Logic', 'CPLDs (3.3V)', 'Commercial', 'TQFP-100', 'SMD', false, 7, '#007', 'Sample Available', null, 'Quote via RFQ', '3.3V high-performance in-system programmable CPLD with 72 macrocells, 1,600 usable gates, and 10 ns pin-to-pin delay for fast address decoding and glue logic.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['xc9572xl-10tqg100c', 'xilinx', 'programmable logic', 'cplds (3.3v)', 'tqfp-100', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~30 mA (Typ)"},{"label":"Package","value":"TQFP-100"}]'::jsonb, '{"Catalog Ref":"#007","Manufacturer":"Xilinx","Category":"Programmable Logic","Subcategory":"CPLDs (3.3V)","Package":"TQFP-100","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~30 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc2s30-5vqg100c', 'XC2S30-5VQG100C', 'XC2S30-5VQG100C Spartan-II FPGA', 'xilinx', 'Programmable Logic', 'Spartan-II FPGAs', 'Commercial', 'VQFP-100', 'SMD', true, 8, '#008', 'Sample Available', null, 'Quote via RFQ', 'Spartan-II series FPGA delivering 30,000 system gates, 972 logic cells, and 24 Kbits of block RAM in a 100-pin VQFP package for custom digital signal and bus interfaces.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['xc2s30-5vqg100c', 'xilinx', 'programmable logic', 'spartan-ii fpgas', 'vqfp-100', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V (Core)"},{"label":"Current","value":"~50 mA (Quiesc.)"},{"label":"Package","value":"VQFP-100"}]'::jsonb, '{"Catalog Ref":"#008","Manufacturer":"Xilinx","Category":"Programmable Logic","Subcategory":"Spartan-II FPGAs","Package":"VQFP-100","Mount Type":"SMD","Voltage":"2.5 V (Core)","Current":"~50 mA (Quiesc.)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pbh-r022-5-0', 'PBH-R022-5.0%', 'PBH-R022-5.0% Current Sense Resistors', 'isabellenhutte', 'Passive Components', 'Current Sense Resistors', 'Commercial', 'SMD Shunt', 'SMD', false, 9, '#009', 'Sample Available', null, 'Quote via RFQ', 'Low-ohmic precision power shunt resistor (22 mΩ, ±5% tolerance) with low TCR alloy element for accurate current monitoring in motor drives and battery management systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['pbh-r022-5.0%', 'isabellenhutte', 'passive components', 'current sense resistors', 'smd shunt', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Resistance","value":"0.022 Ω (5%)"},{"label":"Current","value":"High Current (10W)"},{"label":"Package","value":"SMD Shunt"}]'::jsonb, '{"Catalog Ref":"#009","Manufacturer":"Isabellenhutte","Category":"Passive Components","Subcategory":"Current Sense Resistors","Package":"SMD Shunt","Mount Type":"SMD","Resistance":"0.022 Ω (5%)","Current":"High Current (10W)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ft5761m', 'FT5761M', 'FT5761M Specialty / Legacy IC', 'fujitsu', 'Integrated Circuits', 'Specialty / Legacy ICs', 'Industrial', 'IC Module', 'Module', false, 10, '#010', 'Sample Available', null, 'Quote via RFQ', 'Genuine Fujitsu semiconductor integrated circuit designed for industrial equipment maintenance, OEM board replacement, and legacy hardware servicing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['ft5761m', 'fujitsu', 'integrated circuits', 'specialty / legacy ics', 'ic module', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"IC Module"}]'::jsonb, '{"Catalog Ref":"#010","Manufacturer":"Fujitsu","Category":"Integrated Circuits","Subcategory":"Specialty / Legacy ICs","Package":"IC Module","Mount Type":"Module","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('t68x7210', 'T68X7210', 'T68X7210 Specialty / Legacy IC', 'toshiba', 'Integrated Circuits', 'Specialty / Legacy ICs', 'Industrial', 'IC Module', 'Module', false, 11, '#011', 'Sample Available', null, 'Quote via RFQ', 'Toshiba application-specific integrated circuit built for embedded control, display/logic interfacing, and spare-parts repair of industrial systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['t68x7210', 'toshiba', 'integrated circuits', 'specialty / legacy ics', 'ic module', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"IC Module"}]'::jsonb, '{"Catalog Ref":"#011","Manufacturer":"Toshiba","Category":"Integrated Circuits","Subcategory":"Specialty / Legacy ICs","Package":"IC Module","Mount Type":"Module","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('um61512ak-15', 'UM61512AK-15', 'UM61512AK-15 Asynchronous SRAM', 'umc', 'Memory ICs', 'Asynchronous SRAM', 'Commercial', 'DIP/SOJ-32', 'Through-Hole', false, 12, '#012', 'Sample Available', null, 'Quote via RFQ', 'High-speed 64K × 8 (512 Kbit) CMOS static RAM with 15 ns access time, TTL-compatible I/O, and low standby current for cache and microprocessor buffers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['um61512ak-15', 'umc', 'memory ics', 'asynchronous sram', 'dip/soj-32', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~95 mA (Active)"},{"label":"Package","value":"DIP/SOJ-32"}]'::jsonb, '{"Catalog Ref":"#012","Manufacturer":"UMC","Category":"Memory ICs","Subcategory":"Asynchronous SRAM","Package":"DIP/SOJ-32","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"~95 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('w24257ak-15', 'W24257AK-15', 'W24257AK-15 Asynchronous SRAM', 'winbond', 'Memory ICs', 'Asynchronous SRAM', 'Industrial', 'DIP/SOJ-28', 'Through-Hole', false, 13, '#013', 'Sample Available', null, 'Quote via RFQ', '32K × 8 (256 Kbit) high-speed CMOS SRAM featuring 15 ns fast access speed, single 5V operation, and fully static architecture for networking and industrial boards.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['w24257ak-15', 'windbond', 'winbond', 'memory ics', 'asynchronous sram', 'dip/soj-28', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~80 mA (Active)"},{"label":"Package","value":"DIP/SOJ-28"}]'::jsonb, '{"Catalog Ref":"#013","Manufacturer":"Winbond","Category":"Memory ICs","Subcategory":"Asynchronous SRAM","Package":"DIP/SOJ-28","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"~80 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('w24129ak-15', 'W24129AK-15', 'W24129AK-15 Asynchronous SRAM', 'winbond', 'Memory ICs', 'Asynchronous SRAM', 'Commercial', 'DIP/SOJ-28', 'Through-Hole', false, 14, '#014', 'Sample Available', null, 'Quote via RFQ', '16K × 8 (128 Kbit) high-speed CMOS static RAM offering 15 ns access time, equal cycle/access times, and reliable non-clocked operation for DSP and MCU systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['w24129ak-15', 'windbond', 'winbond', 'memory ics', 'asynchronous sram', 'dip/soj-28', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~70 mA (Active)"},{"label":"Package","value":"DIP/SOJ-28"}]'::jsonb, '{"Catalog Ref":"#014","Manufacturer":"Winbond","Category":"Memory ICs","Subcategory":"Asynchronous SRAM","Package":"DIP/SOJ-28","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"~70 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('moc3041', 'MOC3041', 'MOC3041 Triac Optocouplers', 'fairchild-semiconductor', 'Optoelectronics', 'Triac Optocouplers', 'Commercial', 'DIP-6', 'Through-Hole', false, 15, '#015', 'Sample Available', null, 'Quote via RFQ', 'Zero-crossing optoisolator triac driver with 7.5 kV peak isolation rating. Safely interfaces low-voltage logic circuits to 115V/240V AC loads, solenoids, and heaters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['moc3041', 'fsc', 'fairchild semiconductor', 'optoelectronics', 'triac optocouplers', 'dip-6', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"400 V (Off-State)"},{"label":"Current","value":"15 mA (IFT Trig)"},{"label":"Package","value":"DIP-6"}]'::jsonb, '{"Catalog Ref":"#015","Manufacturer":"Fairchild Semiconductor","Category":"Optoelectronics","Subcategory":"Triac Optocouplers","Package":"DIP-6","Mount Type":"Through-Hole","Voltage":"400 V (Off-State)","Current":"15 mA (IFT Trig)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tl082acn', 'TL082ACN', 'TL082ACN JFET Op-Amps', 'stmicroelectronics', 'Analog ICs', 'JFET Op-Amps', 'Commercial', 'DIP-8', 'Through-Hole', false, 16, '#016', 'Sample Available', null, 'Quote via RFQ', 'Dual high-speed JFET-input operational amplifier featuring 13 V/µs slew rate, 3 MHz bandwidth, and ultra-low input bias current for audio preamps and active filters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['tl082acn', 'stm', 'stmicroelectronics (stm)', 'analog ics', 'jfet op-amps', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"±3.5 V to ±18 V"},{"label":"Current","value":"1.4 mA/ch (Supply)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#016","Manufacturer":"STMicroelectronics (STM)","Category":"Analog ICs","Subcategory":"JFET Op-Amps","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"±3.5 V to ±18 V","Current":"1.4 mA/ch (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mad1103p', 'MAD1103P', 'MAD1103P Monolithic Diode Arrays', 'motorola', 'Discrete Semis', 'Monolithic Diode Arrays', 'Commercial', 'DIP-14', 'Through-Hole', false, 17, '#017', 'Sample Available', null, 'Quote via RFQ', 'Monolithic high-speed switching diode array in a 14-pin DIP package, providing matched forward voltage drops for bus clamping, core memory, and logic steering.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mad1103p', 'mot', 'motorola (mot)', 'discrete semis', 'monolithic diode arrays', 'dip-14', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"75 V (VRRM)"},{"label":"Current","value":"200 mA (IF)"},{"label":"Package","value":"DIP-14"}]'::jsonb, '{"Catalog Ref":"#017","Manufacturer":"Motorola (MOT)","Category":"Discrete Semis","Subcategory":"Monolithic Diode Arrays","Package":"DIP-14","Mount Type":"Through-Hole","Voltage":"75 V (VRRM)","Current":"200 mA (IF)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('hcnr201', 'HCNR201', 'HCNR201 Analog Optocouplers', 'avago-technologies', 'Optoelectronics', 'Analog Optocouplers', 'Industrial', 'DIP-8', 'Through-Hole', false, 18, '#018', 'Sample Available', null, 'Quote via RFQ', 'High-linearity analog optocoupler with dual matched photodiodes achieving 0.01% nonlinearity. Engineered for isolated DC/AC voltage sensing and industrial 4–20 mA loops.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['hcnr201', 'avago', 'avago technologies', 'optoelectronics', 'analog optocouplers', 'dip-8', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1414 Vpeak (Viso)"},{"label":"Current","value":"20 mA (IF Max)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#018","Manufacturer":"Avago Technologies","Category":"Optoelectronics","Subcategory":"Analog Optocouplers","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"1414 Vpeak (Viso)","Current":"20 mA (IF Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ds12887a', 'DS12887A+', 'DS12887A+ Real-Time Clock Modules', 'dallas-semiconductor', 'Clock & Timing', 'Real-Time Clock Modules', 'Industrial', 'EDIP-24', 'Through-Hole', false, 19, '#019', 'Sample Available', null, 'Quote via RFQ', 'Self-contained Real-Time Clock (RTC) module with built-in 32.768 kHz crystal, lithium energy source, and 114 bytes of NV SRAM for industrial PCs and instrumentation.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['ds12887a+', 'dallas', 'dallas semiconductor', 'clock & timing', 'real-time clock modules', 'edip-24', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~15 mA (Active)"},{"label":"Package","value":"EDIP-24"}]'::jsonb, '{"Catalog Ref":"#019","Manufacturer":"Dallas Semiconductor","Category":"Clock & Timing","Subcategory":"Real-Time Clock Modules","Package":"EDIP-24","Mount Type":"Through-Hole","Voltage":"4.5 V–5.5 V","Current":"~15 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('amp01bifx', 'AMP01BIFX', 'AMP01BIFX Instrumentation Amps', 'pmi', 'Analog ICs', 'Instrumentation Amps', 'Commercial', 'DIP-18', 'Through-Hole', false, 20, '#020', 'Sample Available', null, 'Quote via RFQ', 'Low-noise precision instrumentation amplifier with programmable gain (0.1 to 10,000) and high capacitive load drive for strain gauges, thermocouples, and medical sensors.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['amp01bifx', 'pmi', 'pmi (precision monolithics)', 'analog ics', 'instrumentation amps', 'dip-18', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"±4.5 V to ±18 V"},{"label":"Current","value":"50 mA (Out Drive)"},{"label":"Package","value":"DIP-18"}]'::jsonb, '{"Catalog Ref":"#020","Manufacturer":"PMI (Precision Monolithics)","Category":"Analog ICs","Subcategory":"Instrumentation Amps","Package":"DIP-18","Mount Type":"Through-Hole","Voltage":"±4.5 V to ±18 V","Current":"50 mA (Out Drive)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('cdm6116aez', 'CDM6116AEZ', 'CDM6116AEZ CMOS Static RAM', 'rca', 'Memory ICs', 'CMOS Static RAM', 'Industrial', 'DIP-24', 'Through-Hole', false, 21, '#021', 'Sample Available', null, 'Quote via RFQ', '2,048-word × 8-bit (16 Kbit) low-power CMOS static RAM with battery-backup data retention capability for legacy microprocessor systems and industrial controllers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['cdm6116aez', 'rca', 'memory ics', 'cmos static ram', 'dip-24', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~35 mA (Active)"},{"label":"Package","value":"DIP-24"}]'::jsonb, '{"Catalog Ref":"#021","Manufacturer":"RCA","Category":"Memory ICs","Subcategory":"CMOS Static RAM","Package":"DIP-24","Mount Type":"Through-Hole","Voltage":"4.5 V–5.5 V","Current":"~35 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('cdp1852cdz', 'CDP1852CDZ', 'CDP1852CDZ Parallel I/O Ports', 'rca', 'Interface ICs', 'Parallel I/O Ports', 'Commercial', 'DIP-24', 'Through-Hole', false, 22, '#022', 'Sample Available', null, 'Quote via RFQ', 'CMOS 8-bit mode-programmable input/output port IC with service-request handshake logic, designed for CDP1802/1800 series microprocessors and parallel bus expansion.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['cdp1852cdz', 'rca', 'interface ics', 'parallel i/o ports', 'dip-24', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.0 V–10.5 V"},{"label":"Current","value":"Low CMOS Quiesc."},{"label":"Package","value":"DIP-24"}]'::jsonb, '{"Catalog Ref":"#022","Manufacturer":"RCA","Category":"Interface ICs","Subcategory":"Parallel I/O Ports","Package":"DIP-24","Mount Type":"Through-Hole","Voltage":"4.0 V–10.5 V","Current":"Low CMOS Quiesc."}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('max3241eai', 'MAX3241EAI+', 'MAX3241EAI+ RS-232 Transceivers', 'maxim', 'Interface ICs', 'RS-232 Transceivers', 'Commercial', 'SSOP-28', 'SMD', true, 23, '#023', 'Sample Available', null, 'Quote via RFQ', '3V–5.5V multichannel RS-232 transceiver (3 drivers / 5 receivers) with ±15 kV ESD protection and AutoShutdown Plus power saving for serial ports and POS terminals.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['max3241eai+', 'maxim', 'maxim integrated', 'interface ics', 'rs-232 transceivers', 'ssop-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–5.5 V"},{"label":"Current","value":"0.3 mA (Supply)"},{"label":"Package","value":"SSOP-28"}]'::jsonb, '{"Catalog Ref":"#023","Manufacturer":"Maxim Integrated","Category":"Interface ICs","Subcategory":"RS-232 Transceivers","Package":"SSOP-28","Mount Type":"SMD","Voltage":"3.0 V–5.5 V","Current":"0.3 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ne571n', 'NE571N', 'NE571N Audio Compandors', 'philips', 'Analog ICs', 'Audio Compandors', 'Commercial', 'DIP-16', 'Through-Hole', false, 24, '#024', 'Sample Available', null, 'Quote via RFQ', 'Dual gain-control compandor IC containing two independent full-wave rectifiers, variable gain cells, and op-amps for dynamic range compression and noise reduction.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['ne571n', 'philips', 'philips semiconductors', 'analog ics', 'audio compandors', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"6.0 V–24 V"},{"label":"Current","value":"~3.5 mA (Supply)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#024","Manufacturer":"Philips Semiconductors","Category":"Analog ICs","Subcategory":"Audio Compandors","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"6.0 V–24 V","Current":"~3.5 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tlp621-4', 'TLP621-4', 'TLP621-4 Quad Phototransistor', 'toshiba', 'Optoelectronics', 'Quad Phototransistor', 'Commercial', 'DIP-16', 'Through-Hole', false, 25, '#025', 'Sample Available', null, 'Quote via RFQ', 'Quad-channel phototransistor optocoupler in a 16-pin DIP providing 5,000 Vrms isolation between high-density PLC digital I/O channels and controller logic.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['tlp621-4', 'toshiba', 'optoelectronics', 'quad phototransistor', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"55 V (VCEO) / 5kV"},{"label":"Current","value":"50 mA (IC Max)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#025","Manufacturer":"Toshiba","Category":"Optoelectronics","Subcategory":"Quad Phototransistor","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"55 V (VCEO) / 5kV","Current":"50 mA (IC Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pc817-4', 'PC817-4', 'PC817-4 Quad Phototransistor', 'sharp', 'Optoelectronics', 'Quad Phototransistor', 'Commercial', 'DIP-16', 'Through-Hole', false, 26, '#026', 'Sample Available', null, 'Quote via RFQ', 'High-density 4-channel DIP optocoupler integrating four GaAs infrared LEDs and phototransistors for compact galvanic signal isolation in power supplies and controllers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['pc817-4', 'sharp', 'optoelectronics', 'quad phototransistor', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"35 V (VCEO) / 5kV"},{"label":"Current","value":"50 mA (IC Max)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#026","Manufacturer":"Sharp","Category":"Optoelectronics","Subcategory":"Quad Phototransistor","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"35 V (VCEO) / 5kV","Current":"50 mA (IC Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('nm27c128q-150', 'NM27C128Q-150', 'NM27C128Q-150 UV EPROM', 'national-semiconductor', 'Memory ICs', 'UV EPROM (128K)', 'Commercial', 'CDIP-28', 'Through-Hole', false, 27, '#027', 'Sample Available', null, 'Quote via RFQ', '128 Kbit (16K × 8) UV-erasable CMOS EPROM with 150 ns read access time and quartz window, designed for non-volatile firmware storage in embedded boards.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['nm27c128q-150', 'nsc', 'national semiconductor (nsc)', 'memory ics', 'uv eprom (128k)', 'cdip-28', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V (Read)"},{"label":"Current","value":"~30 mA (Active)"},{"label":"Package","value":"CDIP-28"}]'::jsonb, '{"Catalog Ref":"#027","Manufacturer":"National Semiconductor (NSC)","Category":"Memory ICs","Subcategory":"UV EPROM (128K)","Package":"CDIP-28","Mount Type":"Through-Hole","Voltage":"5.0 V (Read)","Current":"~30 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('nm27c128-150-dc12-5v', 'NM27C128-150-DC12.5V', 'NM27C128-150-DC12.5V EPROM', 'national-semiconductor', 'Memory ICs', 'EPROM (128K)', 'Industrial', 'DIP-28', 'Through-Hole', false, 28, '#028', 'Sample Available', null, 'Quote via RFQ', '128 Kbit (16K × 8) CMOS EPROM featuring 150 ns access speed and 12.5V VPP programming voltage support for legacy industrial machinery and arcade/retro repair.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['nm27c128-150-dc12.5v', 'nsc', 'national semiconductor (nsc)', 'memory ics', 'eprom (128k)', 'dip-28', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V / 12.5 V VPP"},{"label":"Current","value":"~30 mA (Read)"},{"label":"Package","value":"DIP-28"}]'::jsonb, '{"Catalog Ref":"#028","Manufacturer":"National Semiconductor (NSC)","Category":"Memory ICs","Subcategory":"EPROM (128K)","Package":"DIP-28","Mount Type":"Through-Hole","Voltage":"5.0 V / 12.5 V VPP","Current":"~30 mA (Read)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mcr908jl3ecdwe', 'MCR908JL3ECDWE', 'MCR908JL3ECDWE 8-Bit HC08 MCU', 'freescale', 'Microcontrollers', '8-Bit HC08 MCUs', 'Commercial', 'SOIC-28', 'SMD', false, 29, '#029', 'Sample Available', null, 'Quote via RFQ', '8-bit M68HC08 microcontroller with 4 KB Flash memory, 128 bytes RAM, 12-channel 8-bit ADC, and timers in a 28-pin SOIC package for appliance and sensor control.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mcr908jl3ecdwe', 'freescale', 'microcontrollers', '8-bit hc08 mcus', 'soic-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~15 mA (Run)"},{"label":"Package","value":"SOIC-28"}]'::jsonb, '{"Catalog Ref":"#029","Manufacturer":"Freescale","Category":"Microcontrollers","Subcategory":"8-Bit HC08 MCUs","Package":"SOIC-28","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~15 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc9572-15pcg84c', 'XC9572-15PCG84C', 'XC9572-15PCG84C CPLDs', 'xilinx', 'Programmable Logic', 'CPLDs (5.0V)', 'Commercial', 'PLCC-84', 'SMD', false, 30, '#030', 'Sample Available', null, 'Quote via RFQ', '5V in-system programmable CPLD featuring 72 macrocells, 15 ns pin-to-pin delay, and 69 user I/O pins in a socketable PLCC-84 commercial-temperature package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['xc9572-15pcg84c', 'xilinx', 'programmable logic', 'cplds (5.0v)', 'plcc-84', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.75 V–5.25 V"},{"label":"Current","value":"~65 mA (Typ)"},{"label":"Package","value":"PLCC-84"}]'::jsonb, '{"Catalog Ref":"#030","Manufacturer":"Xilinx","Category":"Programmable Logic","Subcategory":"CPLDs (5.0V)","Package":"PLCC-84","Mount Type":"SMD","Voltage":"4.75 V–5.25 V","Current":"~65 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc9572-15pcg84i', 'XC9572-15PCG84I', 'XC9572-15PCG84I CPLDs', 'xilinx', 'Programmable Logic', 'CPLDs (5.0V Ind.)', 'Industrial', 'PLCC-84', 'SMD', false, 31, '#031', 'Sample Available', null, 'Quote via RFQ', 'Industrial-grade (-40°C to +85°C) 5V in-system programmable CPLD with 72 macrocells and 15 ns propagation speed in an 84-pin PLCC package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['xc9572-15pcg84i', 'xilinx', 'programmable logic', 'cplds (5.0v ind.)', 'plcc-84', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~65 mA (Typ)"},{"label":"Package","value":"PLCC-84"}]'::jsonb, '{"Catalog Ref":"#031","Manufacturer":"Xilinx","Category":"Programmable Logic","Subcategory":"CPLDs (5.0V Ind.)","Package":"PLCC-84","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"~65 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ef68b40p', 'EF68B40P', 'EF68B40P Programmable Timers', 'stmicroelectronics', 'Clock & Timing', 'Programmable Timers', 'Commercial', 'DIP-28', 'Through-Hole', false, 32, '#032', 'Sample Available', null, 'Quote via RFQ', '2 MHz Programmable Timer Module (PTM) containing three independent 16-bit binary counters with gated clocks for frequency generation and pulse-width measurement.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['ef68b40p', 'stm', 'stmicroelectronics (stm)', 'clock & timing', 'programmable timers', 'dip-28', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~100 mA (Max)"},{"label":"Package","value":"DIP-28"}]'::jsonb, '{"Catalog Ref":"#032","Manufacturer":"STMicroelectronics (STM)","Category":"Clock & Timing","Subcategory":"Programmable Timers","Package":"DIP-28","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc68b40p', 'MC68B40P', 'MC68B40P Programmable Timers', 'motorola', 'Clock & Timing', 'Programmable Timers', 'Industrial', 'DIP-28', 'Through-Hole', false, 33, 'Ref #033/#107', 'Sample Available', null, 'Quote via RFQ', 'Motorola 2 MHz triple 16-bit programmable timer module (PTM) compatible with M6800 bus architectures for industrial event counting, PWM generation, frequency synthesis, and interval timing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['mc68b40p', 'mot', 'motorola (mot)', 'clock & timing', 'programmable timers', 'dip-28', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~100 mA (Max)"},{"label":"Package","value":"DIP-28"}]'::jsonb, '{"Catalog Ref":"#033","Manufacturer":"Motorola (MOT)","Category":"Clock & Timing","Subcategory":"Programmable Timers","Package":"DIP-28","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc68hc40cp', 'MC68HC40CP', 'MC68HC40CP CMOS Timers', 'motorola', 'Clock & Timing', 'CMOS Timers', 'Commercial', 'DIP-28', 'Through-Hole', false, 34, '#034', 'Sample Available', null, 'Quote via RFQ', 'Low-power HCMOS version of the 6840 programmable timer module offering three 16-bit counters, wide supply voltage range, and drop-in bus compatibility.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['mc68hc40cp', 'mot', 'motorola (mot)', 'clock & timing', 'cmos timers', 'dip-28', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–6.0 V"},{"label":"Current","value":"~10 mA (Max)"},{"label":"Package","value":"DIP-28"}]'::jsonb, '{"Catalog Ref":"#034","Manufacturer":"Motorola (MOT)","Category":"Clock & Timing","Subcategory":"CMOS Timers","Package":"DIP-28","Mount Type":"Through-Hole","Voltage":"3.0 V–6.0 V","Current":"~10 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc34060ap', 'MC34060AP', 'MC34060AP PWM Controllers', 'motorola', 'Power Management', 'PWM Controllers', 'Commercial', 'DIP-14', 'Through-Hole', false, 35, '#035', 'Sample Available', null, 'Quote via RFQ', 'Switchmode pulse-width modulation (PWM) control circuit with on-chip 5V reference, error amplifiers, and adjustable dead-time control for DC-DC converters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mc34060ap', 'mot', 'motorola (mot)', 'power management', 'pwm controllers', 'dip-14', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"7.0 V–40 V"},{"label":"Current","value":"200 mA (Out Sink)"},{"label":"Package","value":"DIP-14"}]'::jsonb, '{"Catalog Ref":"#035","Manufacturer":"Motorola (MOT)","Category":"Power Management","Subcategory":"PWM Controllers","Package":"DIP-14","Mount Type":"Through-Hole","Voltage":"7.0 V–40 V","Current":"200 mA (Out Sink)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lt1008cn8', 'LT1008CN8', 'LT1008CN8 Precision Op-Amps', 'linear-technology', 'Analog ICs', 'Precision Op-Amps', 'Commercial', 'DIP-8', 'Through-Hole', false, 36, '#036', 'Sample Available', null, 'Quote via RFQ', 'Universal precision operational amplifier featuring 30 pA input bias current, 120 µV max offset voltage, and low power draw for photodiode and pH sensor amplifiers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['lt1008cn8', 'lt', 'linear technology (lt)', 'analog ics', 'precision op-amps', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"±2.0 V to ±20 V"},{"label":"Current","value":"0.38 mA (Supply)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#036","Manufacturer":"Linear Technology (LT)","Category":"Analog ICs","Subcategory":"Precision Op-Amps","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"±2.0 V to ±20 V","Current":"0.38 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lt1001cn8', 'LT1001CN8', 'LT1001CN8 Precision Op-Amps', 'linear-technology', 'Analog ICs', 'Precision Op-Amps', 'Commercial', 'DIP-8', 'Through-Hole', false, 37, '#037', 'Sample Available', null, 'Quote via RFQ', 'Ultra-low offset voltage (60 µV max) and low-drift precision operational amplifier engineered for bridge transducers, precision integrators, and laboratory test gear.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['lt1001cn8', 'lt', 'linear technology (lt)', 'analog ics', 'precision op-amps', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"±3.0 V to ±20 V"},{"label":"Current","value":"1.5 mA (Supply)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#037","Manufacturer":"Linear Technology (LT)","Category":"Analog ICs","Subcategory":"Precision Op-Amps","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"±3.0 V to ±20 V","Current":"1.5 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('dac811bh', 'DAC811BH', 'DAC811BH 12-Bit DACs', 'burr-brown', 'Data Converters', '12-Bit DACs', 'Commercial', 'CDIP-28', 'Through-Hole', false, 38, '#038', 'Sample Available', null, 'Quote via RFQ', 'Complete 12-bit microprocessor-compatible digital-to-analog converter with double-buffered latches, buried Zener reference, and fast-settling output op-amp.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['dac811bh', 'bb', 'burr-brown (bb)', 'data converters', '12-bit dacs', 'cdip-28', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"±12 V to ±15 V"},{"label":"Current","value":"±5 mA (Out Drive)"},{"label":"Package","value":"CDIP-28"}]'::jsonb, '{"Catalog Ref":"#038","Manufacturer":"Burr-Brown (BB)","Category":"Data Converters","Subcategory":"12-Bit DACs","Package":"CDIP-28","Mount Type":"Through-Hole","Voltage":"±12 V to ±15 V","Current":"±5 mA (Out Drive)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tibpal20l8-25cnt', 'TIBPAL20L8-25CNT', 'TIBPAL20L8-25CNT PAL Devices', 'texas-instruments', 'Programmable Logic', 'PAL Devices', 'Commercial', 'DIP-24', 'Through-Hole', false, 39, '#039', 'Sample Available', null, 'Quote via RFQ', 'High-speed 20-input, 8-output Programmable Array Logic (PAL) device with 25 ns propagation delay for replacing discrete TTL logic gates in legacy systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['tibpal20l8-25cnt', 'texas', 'texas instruments', 'programmable logic', 'pal devices', 'dip-24', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.75 V–5.25 V"},{"label":"Current","value":"180 mA (ICC Max)"},{"label":"Package","value":"DIP-24"}]'::jsonb, '{"Catalog Ref":"#039","Manufacturer":"Texas Instruments","Category":"Programmable Logic","Subcategory":"PAL Devices","Package":"DIP-24","Mount Type":"Through-Hole","Voltage":"4.75 V–5.25 V","Current":"180 mA (ICC Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc17s30lpc', 'XC17S30LPC', 'XC17S30LPC FPGA Config PROMs', 'xilinx', 'Memory ICs', 'FPGA Config PROMs', 'Commercial', 'DIP-8', 'Through-Hole', false, 40, '#040', 'Sample Available', null, 'Quote via RFQ', '3.3V low-power serial configuration PROM engineered to automatically load configuration bitstreams into Xilinx Spartan-XL and Spartan-II FPGAs on power-up.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['xc17s30lpc', 'xilinx', 'memory ics', 'fpga config proms', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~10 mA (Active)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#040","Manufacturer":"Xilinx","Category":"Memory ICs","Subcategory":"FPGA Config PROMs","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"3.0 V–3.6 V","Current":"~10 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('xc17s30pc', 'XC17S30PC', 'XC17S30PC FPGA Config PROMs', 'xilinx', 'Memory ICs', 'FPGA Config PROMs', 'Commercial', 'DIP-8', 'Through-Hole', false, 41, '#041', 'Sample Available', null, 'Quote via RFQ', '5V one-time programmable (OTP) serial configuration PROM providing simple, reliable non-volatile bitstream storage for Spartan series FPGAs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['xc17s30pc', 'xilinx', 'memory ics', 'fpga config proms', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.75 V–5.25 V"},{"label":"Current","value":"~10 mA (Active)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#041","Manufacturer":"Xilinx","Category":"Memory ICs","Subcategory":"FPGA Config PROMs","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"4.75 V–5.25 V","Current":"~10 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('p87c766bdr', 'P87C766BDR', 'P87C766BDR 8-Bit 8051 MCU', 'philips', 'Microcontrollers', '8-Bit 8051 MCUs', 'Commercial', 'SOIC-24', 'SMD', false, 42, '#042', 'Sample Available', null, 'Quote via RFQ', '80C51-architecture 8-bit microcontroller with 2 KB OTP EPROM, I²C serial interface, PWM outputs, and analog comparators in a 24-pin SOIC package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['p87c766bdr', 'philips', 'philips semiconductors', 'microcontrollers', '8-bit 8051 mcus', 'soic-24', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~20 mA (Active)"},{"label":"Package","value":"SOIC-24"}]'::jsonb, '{"Catalog Ref":"#042","Manufacturer":"Philips Semiconductors","Category":"Microcontrollers","Subcategory":"8-Bit 8051 MCUs","Package":"SOIC-24","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"~20 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('r65c02p2', 'R65C02P2', 'R65C02P2 8-Bit CPU', 'rockwell', 'Microprocessors', '8-Bit CPUs', 'Industrial', 'DIP-40', 'Through-Hole', false, 43, '#043', 'Sample Available', null, 'Quote via RFQ', 'Enhanced 2 MHz CMOS 8-bit microprocessor featuring expanded instruction set, low power consumption, and full compatibility with 6502-based industrial and vintage systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['r65c02p2', 'rockwell', 'microprocessors', '8-bit cpus', 'dip-40', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~8 mA (2 MHz)"},{"label":"Package","value":"DIP-40"}]'::jsonb, '{"Catalog Ref":"#043","Manufacturer":"Rockwell","Category":"Microprocessors","Subcategory":"8-Bit CPUs","Package":"DIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~8 mA (2 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('hd6321p', 'HD6321P', 'HD6321P Peripheral Adapters', 'hitachi', 'Interface ICs', 'Peripheral Adapters', 'Commercial', 'DIP-40', 'Through-Hole', false, 44, '#044', 'Sample Available', null, 'Quote via RFQ', 'CMOS Peripheral Interface Adapter (PIA) offering two 8-bit bidirectional parallel I/O ports and four interrupt/handshake control lines for 6300/6800 bus systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['hd6321p', 'hitachi', 'interface ics', 'peripheral adapters', 'dip-40', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~10 mA (Max)"},{"label":"Package","value":"DIP-40"}]'::jsonb, '{"Catalog Ref":"#044","Manufacturer":"Hitachi","Category":"Interface ICs","Subcategory":"Peripheral Adapters","Package":"DIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~10 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('p8049ah', 'P8049AH', 'P8049AH 8-Bit MCS-48 MCU', 'intel', 'Microcontrollers', '8-Bit MCS-48 MCUs', 'Commercial', 'DIP-40', 'Through-Hole', false, 45, '#045', 'Sample Available', null, 'Quote via RFQ', 'Classic HMOS-II 8-bit single-chip microcontroller (MCS-48 family) integrating 2 KB mask ROM, 128 bytes RAM, 27 I/O lines, and an 8-bit timer/event counter.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['p8049ah', 'intel', 'microcontrollers', '8-bit mcs-48 mcus', 'dip-40', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~65 mA (Active)"},{"label":"Package","value":"DIP-40"}]'::jsonb, '{"Catalog Ref":"#045","Manufacturer":"Intel","Category":"Microcontrollers","Subcategory":"8-Bit MCS-48 MCUs","Package":"DIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"~65 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('d82c55ac-2', 'D82C55AC-2', 'D82C55AC-2 Programmable I/O', 'nec', 'Interface ICs', 'Programmable I/O (PPI)', 'Commercial', 'DIP-40', 'Through-Hole', false, 46, '#046', 'Sample Available', null, 'Quote via RFQ', 'High-speed CMOS Programmable Peripheral Interface (PPI) providing 24 programmable I/O pins across three 8-bit ports for microprocessor I/O expansion.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['d82c55ac-2', 'nec', 'interface ics', 'programmable i/o (ppi)', 'dip-40', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"2.5 mA (Out Sink)"},{"label":"Package","value":"DIP-40"}]'::jsonb, '{"Catalog Ref":"#046","Manufacturer":"NEC","Category":"Interface ICs","Subcategory":"Programmable I/O (PPI)","Package":"DIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"2.5 mA (Out Sink)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pc901922fn', 'PC901922FN', 'PC901922FN Specialty / Custom IC', 'motorola', 'Integrated Circuits', 'Specialty / Custom ICs', 'Industrial', 'PLCC', 'SMD', false, 47, '#047', 'Sample Available', null, 'Quote via RFQ', 'Motorola OEM/custom semiconductor integrated circuit in PLCC form factor, supplied for industrial board refurbishment and legacy equipment maintenance.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['pc901922fn', 'mot', 'motorola (mot)', 'integrated circuits', 'specialty / custom ics', 'plcc', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"PLCC"}]'::jsonb, '{"Catalog Ref":"#047","Manufacturer":"Motorola (MOT)","Category":"Integrated Circuits","Subcategory":"Specialty / Custom ICs","Package":"PLCC","Mount Type":"SMD","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('cy7c199-15vc', 'CY7C199-15VC', 'CY7C199-15VC High-Speed SRAM', 'cypress', 'Memory ICs', 'High-Speed SRAM', 'Commercial', 'SOJ-28', 'SMD', false, 48, '#048', 'Sample Available', null, 'Quote via RFQ', '32K × 8 (256 Kbit) high-speed CMOS static RAM with 15 ns access time, automatic power-down when deselected, and compact 28-pin SOJ footprint.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['cy7c199-15vc', 'cypress', 'cypress semiconductor', 'memory ics', 'high-speed sram', 'soj-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~85 mA (Active)"},{"label":"Package","value":"SOJ-28"}]'::jsonb, '{"Catalog Ref":"#048","Manufacturer":"Cypress Semiconductor","Category":"Memory ICs","Subcategory":"High-Speed SRAM","Package":"SOJ-28","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"~85 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('s29cl016j0mqfm033', 'S29CL016J0MQFM033', 'S29CL016J0MQFM033 NOR Flash Memory', 'spansion', 'Memory ICs', 'NOR Flash Memory', 'Industrial', 'PQFP-80', 'SMD', false, 49, '#049', 'Sample Available', null, 'Quote via RFQ', '16 Mbit (512K × 32) burst-mode MirrorBit NOR Flash memory designed for high-reliability automotive engine control units and industrial embedded systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['s29cl016j0mqfm033', 'spansion', 'memory ics', 'nor flash memory', 'pqfp-80', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~25 mA (Read)"},{"label":"Package","value":"PQFP-80"}]'::jsonb, '{"Catalog Ref":"#049","Manufacturer":"Spansion","Category":"Memory ICs","Subcategory":"NOR Flash Memory","Package":"PQFP-80","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~25 mA (Read)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pef4364tv2-1', 'PEF4364TV2.1', 'PEF4364TV2.1 Telecom Line IC', 'lantiq', 'Communication ICs', 'Telecom Line ICs', 'Commercial', 'TQFP', 'SMD', false, 50, '#050', 'Sample Available', null, 'Quote via RFQ', 'Lantiq subscriber line interface and voice-processing IC engineered for VoIP gateways, PBX switches, and central-office telecommunications line cards.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['pef4364tv2.1', 'lantiq', 'communication ics', 'telecom line ics', 'tqfp', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V (Core)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"TQFP"}]'::jsonb, '{"Catalog Ref":"#050","Manufacturer":"Lantiq","Category":"Communication ICs","Subcategory":"Telecom Line ICs","Package":"TQFP","Mount Type":"SMD","Voltage":"3.3 V (Core)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mpc5565mzq132', 'MPC5565MZQ132', 'MPC5565MZQ132 32-Bit Power Arch.', 'freescale', 'Microcontrollers', '32-Bit Power Arch.', 'Automotive', 'BGA-416', 'SMD', false, 51, '#051', 'Sample Available', null, 'Quote via RFQ', '32-bit Power Architecture automotive MCU running at 132 MHz with 2 MB Flash, eTPU timer coprocessor, FlexCAN, and 12-bit ADC for engine and transmission control.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mpc5565mzq132', 'freescale', 'microcontrollers', '32-bit power arch.', 'bga-416', 'smd', 'automotive']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V / 3.3 V / 5 V"},{"label":"Current","value":"~300 mA (Max)"},{"label":"Package","value":"BGA-416"}]'::jsonb, '{"Catalog Ref":"#051","Manufacturer":"Freescale","Category":"Microcontrollers","Subcategory":"32-Bit Power Arch.","Package":"BGA-416","Mount Type":"SMD","Voltage":"1.5 V / 3.3 V / 5 V","Current":"~300 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('fzl4146g-geg', 'FZL4146G GEG', 'FZL4146G GEG Telecom / Industrial', 'infineon', 'Communication ICs', 'Telecom / Industrial', 'Industrial', 'SMD IC', 'SMD', false, 52, '#052', 'Sample Available', null, 'Quote via RFQ', 'Infineon industrial and telecommunications semiconductor IC suited for OEM production runs and network infrastructure board maintenance.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['fzl4146g geg', 'infineon', 'communication ics', 'telecom / industrial', 'smd ic', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"SMD IC"}]'::jsonb, '{"Catalog Ref":"#052","Manufacturer":"Infineon","Category":"Communication ICs","Subcategory":"Telecom / Industrial","Package":"SMD IC","Mount Type":"SMD","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('peb3265f-v1-5', 'PEB3265F-V1.5', 'PEB3265F-V1.5 Telecom Signal IC', 'infineon', 'Communication ICs', 'Telecom Signal ICs', 'Commercial', 'MQFP', 'SMD', false, 53, '#053', 'Sample Available', null, 'Quote via RFQ', 'Infineon subscriber line interface and signal conditioning IC designed for digital PBX exchanges, ISDN terminals, and telecom carrier equipment.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['peb3265f-v1.5', 'infineon', 'communication ics', 'telecom signal ics', 'mqfp', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V / 5.0 V"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"MQFP"}]'::jsonb, '{"Catalog Ref":"#053","Manufacturer":"Infineon","Category":"Communication ICs","Subcategory":"Telecom Signal ICs","Package":"MQFP","Mount Type":"SMD","Voltage":"3.3 V / 5.0 V","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pef4268f-v1-2', 'PEF4268F-V1.2', 'PEF4268F-V1.2 SLIC / Codec IC', 'infineon', 'Communication ICs', 'SLIC / Codec ICs', 'Commercial', 'MQFP', 'SMD', false, 54, '#054', 'Sample Available', null, 'Quote via RFQ', 'Integrated SLIC and voice codec controller IC enabling low-power analog telephone line interfacing in enterprise telephony and broadband routers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['pef4268f-v1.2', 'infineon', 'communication ics', 'slic / codec ics', 'mqfp', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V (Digital)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"MQFP"}]'::jsonb, '{"Catalog Ref":"#054","Manufacturer":"Infineon","Category":"Communication ICs","Subcategory":"SLIC / Codec ICs","Package":"MQFP","Mount Type":"SMD","Voltage":"3.3 V (Digital)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mur220g', 'MUR220G', 'MUR220G Ultrafast Rectifiers', 'on-semiconductor', 'Discrete Semis', 'Ultrafast Rectifiers', 'Commercial', 'DO-15', 'Through-Hole', false, 55, '#055', 'Sample Available', null, 'Quote via RFQ', 'Ultrafast recovery power rectifier diode (25 ns trr, 200V, 2A) in axial DO-15 package, ideal for freewheeling diodes, inverters, and high-frequency SMPS output stages.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mur220g', 'on', 'on semiconductor', 'discrete semis', 'ultrafast rectifiers', 'do-15', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"200 V (VRRM)"},{"label":"Current","value":"2.0 A (IF Avg)"},{"label":"Package","value":"DO-15"}]'::jsonb, '{"Catalog Ref":"#055","Manufacturer":"ON Semiconductor","Category":"Discrete Semis","Subcategory":"Ultrafast Rectifiers","Package":"DO-15","Mount Type":"Through-Hole","Voltage":"200 V (VRRM)","Current":"2.0 A (IF Avg)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc79l12acpg', 'MC79L12ACPG', 'MC79L12ACPG Negative Linear Regs', 'on-semiconductor', 'Power Management', 'Negative Linear Regs', 'Commercial', 'TO-92', 'Through-Hole', false, 56, '#056', 'Sample Available', null, 'Quote via RFQ', 'Fixed -12V negative linear voltage regulator (±5% tolerance) delivering up to 100 mA with internal thermal shutdown and current limiting for analog op-amp rails.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mc79l12acpg', 'on', 'on semiconductor', 'power management', 'negative linear regs', 'to-92', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"-12 V Out (-35V In)"},{"label":"Current","value":"100 mA (Max)"},{"label":"Package","value":"TO-92"}]'::jsonb, '{"Catalog Ref":"#056","Manufacturer":"ON Semiconductor","Category":"Power Management","Subcategory":"Negative Linear Regs","Package":"TO-92","Mount Type":"Through-Hole","Voltage":"-12 V Out (-35V In)","Current":"100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc78l12acpg', 'MC78L12ACPG', 'MC78L12ACPG Positive Linear Regs', 'on-semiconductor', 'Power Management', 'Positive Linear Regs', 'Commercial', 'TO-92', 'Through-Hole', false, 57, '#057', 'Sample Available', null, 'Quote via RFQ', 'Fixed +12V positive three-terminal linear voltage regulator in compact TO-92 package with safe-area compensation for local on-card regulation.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mc78l12acpg', 'on', 'on semiconductor', 'power management', 'positive linear regs', 'to-92', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"+12 V Out (35V In)"},{"label":"Current","value":"100 mA (Max)"},{"label":"Package","value":"TO-92"}]'::jsonb, '{"Catalog Ref":"#057","Manufacturer":"ON Semiconductor","Category":"Power Management","Subcategory":"Positive Linear Regs","Package":"TO-92","Mount Type":"Through-Hole","Voltage":"+12 V Out (35V In)","Current":"100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ds2e-s-dc12v', 'DS2E-S-DC12V', 'DS2E-S-DC12V Signal Relays', 'nais', 'Electromechanical', 'Signal Relays (DPDT)', 'Commercial', 'DIP Relay', 'Through-Hole', false, 58, '#058', 'Sample Available', null, 'Quote via RFQ', 'Compact sealed DPDT (2 Form C) miniature signal relay with 12V DC coil, gold-clad silver contacts, and high sensitivity for telecom and measurement switching.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['ds2e-s-dc12v', 'nais', 'nais (panasonic)', 'electromechanical', 'signal relays (dpdt)', 'dip relay', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"12 VDC Coil"},{"label":"Current","value":"2.0 A (Contact)"},{"label":"Package","value":"DIP Relay"}]'::jsonb, '{"Catalog Ref":"#058","Manufacturer":"NAIS (Panasonic)","Category":"Electromechanical","Subcategory":"Signal Relays (DPDT)","Package":"DIP Relay","Mount Type":"Through-Hole","Voltage":"12 VDC Coil","Current":"2.0 A (Contact)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pic16c54b-jw', 'PIC16C54B/JW', 'PIC16C54B/JW 8-Bit PIC16 MCU', 'microchip', 'Microcontrollers', '8-Bit PIC16 MCUs', 'Commercial', 'CDIP-18', 'Through-Hole', false, 59, '#059', 'Sample Available', null, 'Quote via RFQ', '8-bit CMOS microcontroller in a UV-erasable ceramic windowed DIP-18 package with 512 × 12 EPROM program memory, 25 bytes RAM, and 12 bidirectional I/O pins.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pic16c54b/jw', 'microchip', 'microcontrollers', '8-bit pic16 mcus', 'cdip-18', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–5.5 V"},{"label":"Current","value":"~2 mA (4 MHz)"},{"label":"Package","value":"CDIP-18"}]'::jsonb, '{"Catalog Ref":"#059","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"8-Bit PIC16 MCUs","Package":"CDIP-18","Mount Type":"Through-Hole","Voltage":"3.0 V–5.5 V","Current":"~2 mA (4 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('c80287xl', 'C80287XL', 'C80287XL Math Coprocessors', 'intel', 'Microprocessors', 'Math Coprocessors', 'Industrial', 'CDIP-40', 'Through-Hole', false, 60, '#060', 'Sample Available', null, 'Quote via RFQ', 'CHMOS III 80287XL floating-point math coprocessor supporting IEEE 754 arithmetic, trigonometric, and logarithmic operations for 80286 industrial computers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['c80287xl', 'intel', 'microprocessors', 'math coprocessors', 'cdip-40', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~50 mA (Max)"},{"label":"Package","value":"CDIP-40"}]'::jsonb, '{"Catalog Ref":"#060","Manufacturer":"Intel","Category":"Microprocessors","Subcategory":"Math Coprocessors","Package":"CDIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 10%","Current":"~50 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('51190115-114', '51190115-114', '51190115-114 Honeywell OEM Parts', 'honeywell', 'Industrial Control', 'Honeywell OEM Parts', 'Industrial', 'OEM Part', 'Module', false, 61, '#061', 'Sample Available', null, 'Quote via RFQ', 'Original Honeywell industrial process control replacement component/IC engineered for TDC/Experion DCS hardware maintenance and plant uptime continuity.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['51190115-114', 'honeywell', 'industrial control', 'honeywell oem parts', 'oem part', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per OEM Spec"},{"label":"Current","value":"Per OEM Spec"},{"label":"Package","value":"OEM Part"}]'::jsonb, '{"Catalog Ref":"#061","Manufacturer":"Honeywell","Category":"Industrial Control","Subcategory":"Honeywell OEM Parts","Package":"OEM Part","Mount Type":"Module","Voltage":"Per OEM Spec","Current":"Per OEM Spec"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('51190115-122', '51190115-122', '51190115-122 Honeywell OEM Parts', 'honeywell', 'Industrial Control', 'Honeywell OEM Parts', 'Industrial', 'OEM Part', 'Module', false, 62, '#062', 'Sample Available', null, 'Quote via RFQ', 'Genuine Honeywell automation spare semiconductor/module designed for direct service replacement in compatible Honeywell industrial control assemblies.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['51190115-122', 'honeywell', 'industrial control', 'honeywell oem parts', 'oem part', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per OEM Spec"},{"label":"Current","value":"Per OEM Spec"},{"label":"Package","value":"OEM Part"}]'::jsonb, '{"Catalog Ref":"#062","Manufacturer":"Honeywell","Category":"Industrial Control","Subcategory":"Honeywell OEM Parts","Package":"OEM Part","Mount Type":"Module","Voltage":"Per OEM Spec","Current":"Per OEM Spec"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('st70-27f-7072', 'ST70-27F-7072', 'ST70-27F-7072 Power Semiconductors', 'shindengen', 'Discrete Semis', 'Power Semiconductors', 'Industrial', 'Power Pkg', 'Module', false, 63, '#063', 'Sample Available', null, 'Quote via RFQ', 'Shindengen high-reliability power semiconductor device engineered for industrial power conversion, rectification, and inverter stage maintenance.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['st70-27f-7072', 'shindengen', 'discrete semis', 'power semiconductors', 'power pkg', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"Power Pkg"}]'::jsonb, '{"Catalog Ref":"#063","Manufacturer":"Shindengen","Category":"Discrete Semis","Subcategory":"Power Semiconductors","Package":"Power Pkg","Mount Type":"Module","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ps9505-ax', 'PS9505-AX', 'PS9505-AX Gate Drive Optos', 'renesas', 'Optoelectronics', 'Gate Drive Optos', 'Commercial', 'DIP-8', 'Through-Hole', false, 64, '#064', 'Sample Available', null, 'Quote via RFQ', 'High-speed 2.5A output current IGBT and power MOSFET gate drive optocoupler featuring 5,000 Vrms isolation and 15 kV/µs common-mode transient immunity.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['ps9505-ax', 'renesas', 'optoelectronics', 'gate drive optos', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"15 V–30 V (VCC)"},{"label":"Current","value":"±2.5 A (Peak Out)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#064","Manufacturer":"Renesas","Category":"Optoelectronics","Subcategory":"Gate Drive Optos","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"15 V–30 V (VCC)","Current":"±2.5 A (Peak Out)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc34163p', 'MC34163P', 'MC34163P Switching Regulators', 'motorola', 'Power Management', 'Switching Regulators', 'Commercial', 'DIP-16', 'Through-Hole', false, 65, '#065', 'Sample Available', null, 'Quote via RFQ', 'Monolithic 3.4A peak switch-current DC-DC converter IC supporting step-down (buck), step-up (boost), and voltage-inverting topologies with minimal external parts.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mc34163p', 'mot', 'motorola (mot)', 'power management', 'switching regulators', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V–40 V In"},{"label":"Current","value":"3.4 A (Switch Max)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#065","Manufacturer":"Motorola (MOT)","Category":"Power Management","Subcategory":"Switching Regulators","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"2.5 V–40 V In","Current":"3.4 A (Switch Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mw4ic915nb', 'MW4IC915NB', 'MW4IC915NB RF Power Amplifiers', 'freescale', 'RF & Wireless', 'RF Power Amplifiers', 'Commercial', 'RF Flange', 'Module', false, 66, '#066', 'Sample Available', null, 'Quote via RFQ', 'Wideband 2-stage LDMOS RF power integrated circuit (700–1000 MHz) delivering high gain and linearity for cellular base station driver and transmitter stages.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['mw4ic915nb', 'freescale', 'rf & wireless', 'rf power amplifiers', 'rf flange', 'module', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"26 V–28 V (VDD)"},{"label":"Current","value":"~15 W RF Out"},{"label":"Package","value":"RF Flange"}]'::jsonb, '{"Catalog Ref":"#066","Manufacturer":"Freescale","Category":"RF & Wireless","Subcategory":"RF Power Amplifiers","Package":"RF Flange","Mount Type":"Module","Voltage":"26 V–28 V (VDD)","Current":"~15 W RF Out"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sw7ic2220gn', 'SW7IC2220GN', 'SW7IC2220GN RF Power Amplifiers', 'freescale', 'RF & Wireless', 'RF Power Amplifiers', 'Commercial', 'RF QFN/SO', 'SMD', false, 67, '#067', 'Sample Available', null, 'Quote via RFQ', 'High-efficiency 2.1–2.2 GHz LDMOS RF power amplifier IC engineered for W-CDMA/LTE wireless infrastructure transmitters and repeater amplifier modules.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['sw7ic2220gn', 'freescale', 'rf & wireless', 'rf power amplifiers', 'rf qfn/so', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"28 V (VDD)"},{"label":"Current","value":"~20 W RF Out"},{"label":"Package","value":"RF QFN/SO"}]'::jsonb, '{"Catalog Ref":"#067","Manufacturer":"Freescale","Category":"RF & Wireless","Subcategory":"RF Power Amplifiers","Package":"RF QFN/SO","Mount Type":"SMD","Voltage":"28 V (VDD)","Current":"~20 W RF Out"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('irfb3806pbf', 'IRFB3806PBF', 'IRFB3806PBF N-Channel MOSFETs', 'international-rectifier', 'Discrete Semis', 'N-Channel MOSFETs', 'Commercial', 'TO-220AB', 'Through-Hole', true, 68, '#068', 'Sample Available', null, 'Quote via RFQ', 'HEXFET N-channel power MOSFET featuring ultra-low 12.6 mΩ RDS(on), 60V breakdown, and 43A continuous drain current for high-efficiency synchronous rectification and motor drives.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['irfb3806pbf', 'ir', 'international rectifier (ir)', 'discrete semis', 'n-channel mosfets', 'to-220ab', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"60 V (VDSS)"},{"label":"Current","value":"43 A (ID Cont.)"},{"label":"Package","value":"TO-220AB"}]'::jsonb, '{"Catalog Ref":"#068","Manufacturer":"International Rectifier (IR)","Category":"Discrete Semis","Subcategory":"N-Channel MOSFETs","Package":"TO-220AB","Mount Type":"Through-Hole","Voltage":"60 V (VDSS)","Current":"43 A (ID Cont.)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('clc016ajq', 'CLC016AJQ', 'CLC016AJQ Data Retimers / CDR', 'national-semiconductor', 'Communication ICs', 'Data Retimers / CDR', 'Commercial', 'CDIP-16', 'Through-Hole', false, 69, '#069', 'Sample Available', null, 'Quote via RFQ', 'High-speed multi-rate data retimer and clock-recovery IC supporting data rates up to 400 Mbps for serial digital video (SDI) and telecommunication transmission links.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['clc016ajq', 'nsc', 'national semiconductor (nsc)', 'communication ics', 'data retimers / cdr', 'cdip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~95 mA (Supply)"},{"label":"Package","value":"CDIP-16"}]'::jsonb, '{"Catalog Ref":"#069","Manufacturer":"National Semiconductor (NSC)","Category":"Communication ICs","Subcategory":"Data Retimers / CDR","Package":"CDIP-16","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~95 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sw7ic2040gnr1', 'SW7IC2040GNR1', 'SW7IC2040GNR1 RF Power Amplifiers', 'freescale', 'RF & Wireless', 'RF Power Amplifiers', 'Commercial', 'RF QFN/SO', 'SMD', false, 70, '#070', 'Sample Available', null, 'Quote via RFQ', 'Integrated 2-stage LDMOS RF power amplifier (1.8–2.0 GHz) built for PCS/GSM cellular base station transmitters and high-gain RF amplification.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['sw7ic2040gnr1', 'freescale', 'rf & wireless', 'rf power amplifiers', 'rf qfn/so', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"28 V (VDD)"},{"label":"Current","value":"~40 W RF Out"},{"label":"Package","value":"RF QFN/SO"}]'::jsonb, '{"Catalog Ref":"#070","Manufacturer":"Freescale","Category":"RF & Wireless","Subcategory":"RF Power Amplifiers","Package":"RF QFN/SO","Mount Type":"SMD","Voltage":"28 V (VDD)","Current":"~40 W RF Out"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sm8s36ahe3-2d', 'SM8S36AHE3/2D', 'SM8S36AHE3/2D Automotive TVS Diodes', 'vishay', 'Circuit Protection', 'Automotive TVS Diodes', 'Automotive', 'DO-218AB', 'SMD', true, 71, '#071', 'Sample Available', null, 'Quote via RFQ', 'AEC-Q101 automotive-grade 6,600W unidirectional Transient Voltage Suppressor (TVS) diode protecting 24V vehicle electronics against high-energy load dump surges.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['sm8s36ahe3/2d', 'vishay', 'circuit protection', 'automotive tvs diodes', 'do-218ab', 'smd', 'automotive']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"36 V (VRWM)"},{"label":"Current","value":"114 A (IPPM Surge)"},{"label":"Package","value":"DO-218AB"}]'::jsonb, '{"Catalog Ref":"#071","Manufacturer":"Vishay","Category":"Circuit Protection","Subcategory":"Automotive TVS Diodes","Package":"DO-218AB","Mount Type":"SMD","Voltage":"36 V (VRWM)","Current":"114 A (IPPM Surge)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sn74hc4851qpwrsv', 'SN74HC4851QPWRSV', 'SN74HC4851QPWRSV Analog Multiplexers', 'texas-instruments', 'Analog ICs', 'Analog Multiplexers', 'Automotive', 'TSSOP-16', 'SMD', false, 72, '#072', 'Sample Available', null, 'Quote via RFQ', 'Automotive-qualified 8-channel analog multiplexer/demultiplexer featuring built-in injection-current control to prevent channel crosstalk when inputs exceed VCC.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['sn74hc4851qpwrsv', 'texas', 'texas instruments', 'analog ics', 'analog multiplexers', 'tssop-16', 'smd', 'automotive']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–6.0 V"},{"label":"Current","value":"±25 mA (Switch)"},{"label":"Package","value":"TSSOP-16"}]'::jsonb, '{"Catalog Ref":"#072","Manufacturer":"Texas Instruments","Category":"Analog ICs","Subcategory":"Analog Multiplexers","Package":"TSSOP-16","Mount Type":"SMD","Voltage":"2.0 V–6.0 V","Current":"±25 mA (Switch)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('m95256-wmn6tp', 'M95256-WMN6TP', 'M95256-WMN6TP Serial SPI EEPROM', 'stmicroelectronics', 'Memory ICs', 'Serial SPI EEPROM', 'Commercial', 'SOIC-8', 'SMD', false, 73, '#073', 'Sample Available', null, 'Quote via RFQ', '256 Kbit (32K × 8) serial SPI bus EEPROM supporting up to 20 MHz clock speed, 64-byte page write, and over 4 million write cycles for calibration and configuration data.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['m95256-wmn6tp', 'stm', 'stmicroelectronics (stm)', 'memory ics', 'serial spi eeprom', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V–5.5 V"},{"label":"Current","value":"3 mA (Write/Read)"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#073","Manufacturer":"STMicroelectronics (STM)","Category":"Memory ICs","Subcategory":"Serial SPI EEPROM","Package":"SOIC-8","Mount Type":"SMD","Voltage":"2.5 V–5.5 V","Current":"3 mA (Write/Read)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sp8604b', 'SP8604B', 'SP8604B RF Frequency Dividers', 'plessey', 'RF & Wireless', 'RF Frequency Dividers', 'Commercial', 'DIP-8', 'Through-Hole', false, 74, '#074', 'Sample Available', null, 'Quote via RFQ', 'High-frequency ECL divide-by-10/11 dual-modulus prescaler IC operating up to 1.2 GHz for PLL frequency synthesizers, radio transceivers, and frequency counters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['sp8604b', 'plessey', 'rf & wireless', 'rf frequency dividers', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~55 mA (Supply)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#074","Manufacturer":"Plessey","Category":"RF & Wireless","Subcategory":"RF Frequency Dividers","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~55 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sp8659a', 'SP8659A', 'SP8659A RF Prescaler IC', 'plessey', 'RF & Wireless', 'RF Prescaler ICs', 'Commercial', 'DIP-16', 'Through-Hole', false, 75, '#075', 'Sample Available', null, 'Quote via RFQ', 'High-speed programmable divider/prescaler integrated circuit used in VHF/UHF communication synthesizers, radar systems, and RF test instrumentation.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['sp8659a', 'plessey', 'rf & wireless', 'rf prescaler ics', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~45 mA (Supply)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#075","Manufacturer":"Plessey","Category":"RF & Wireless","Subcategory":"RF Prescaler ICs","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~45 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('x9241ms', 'X9241MS', 'X9241MS Digital Potentiometers', 'xicor', 'Data Converters', 'Digital Potentiometers', 'Commercial', 'SOIC-24', 'SMD', false, 76, '#076', 'Sample Available', null, 'Quote via RFQ', 'Quad 64-tap digitally controlled potentiometer (XDCP) with 2-wire I²C serial interface and non-volatile EEPROM wiper storage for automated circuit calibration.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['x9241ms', 'xicor', 'data converters', 'digital potentiometers', 'soic-24', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"3 mA (Active)"},{"label":"Package","value":"SOIC-24"}]'::jsonb, '{"Catalog Ref":"#076","Manufacturer":"Xicor","Category":"Data Converters","Subcategory":"Digital Potentiometers","Package":"SOIC-24","Mount Type":"SMD","Voltage":"5.0 V ± 10%","Current":"3 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ir2101s', 'IR2101S', 'IR2101S MOSFET/IGBT Drivers', 'international-rectifier', 'Power Management', 'MOSFET/IGBT Drivers', 'Commercial', 'SOIC-8', 'SMD', false, 77, '#077', 'Sample Available', null, 'Quote via RFQ', 'High-voltage, high-speed half-bridge power MOSFET and IGBT gate driver with independent high- and low-side referenced output channels up to +600V bootstrap offset.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['ir2101s', 'ir', 'international rectifier (ir)', 'power management', 'mosfet/igbt drivers', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"10 V–20 V (600V Off)"},{"label":"Current","value":"130 mA / 270 mA"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#077","Manufacturer":"International Rectifier (IR)","Category":"Power Management","Subcategory":"MOSFET/IGBT Drivers","Package":"SOIC-8","Mount Type":"SMD","Voltage":"10 V–20 V (600V Off)","Current":"130 mA / 270 mA"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('bsm30-1822', 'BSM30-1822', 'BSM30-1822 Specialty / OEM IC', 'fujitsu', 'Integrated Circuits', 'Specialty / OEM ICs', 'Industrial', 'IC Module', 'Module', false, 78, '#078', 'Sample Available', null, 'Quote via RFQ', 'Fujitsu electronic component/module engineered for industrial hardware repair, legacy system maintenance, and OEM replacement inventory.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['bsm30-1822', 'fujitsu', 'integrated circuits', 'specialty / oem ics', 'ic module', 'module', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"IC Module"}]'::jsonb, '{"Catalog Ref":"#078","Manufacturer":"Fujitsu","Category":"Integrated Circuits","Subcategory":"Specialty / OEM ICs","Package":"IC Module","Mount Type":"Module","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sab80c517a-n18-t3', 'SAB80C517A-N18-T3', 'SAB80C517A-N18-T3 8-Bit 8051 MCU', 'infineon', 'Microcontrollers', '8-Bit 8051 MCUs', 'Commercial', 'PLCC-84', 'SMD', false, 79, '#079', 'Sample Available', null, 'Quote via RFQ', '18 MHz 8051-core 8-bit CMOS microcontroller featuring 32 KB ROM, 2 KB XRAM, 32-bit hardware multiply/divide unit, 12-channel ADC, and 9 I/O ports in PLCC-84.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['sab80c517a-n18-t3', 'infineon', 'microcontrollers', '8-bit 8051 mcus', 'plcc-84', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~45 mA (18 MHz)"},{"label":"Package","value":"PLCC-84"}]'::jsonb, '{"Catalog Ref":"#079","Manufacturer":"Infineon","Category":"Microcontrollers","Subcategory":"8-Bit 8051 MCUs","Package":"PLCC-84","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"~45 mA (18 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('epm3128atc144-10n', 'EPM3128ATC144-10N', 'EPM3128ATC144-10N MAX 3000A CPLD', 'altera', 'Programmable Logic', 'MAX 3000A CPLDs', 'Commercial', 'TQFP-144', 'SMD', false, 80, '#080', 'Sample Available', null, 'Quote via RFQ', 'MAX 3000A 3.3V EEPROM-based CPLD delivering 128 macrocells, 2,500 usable gates, 10 ns pin-to-pin delay, and 96 user I/Os in a 144-pin TQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['epm3128atc144-10n', 'altera', 'programmable logic', 'max 3000a cplds', 'tqfp-144', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~40 mA (Typ)"},{"label":"Package","value":"TQFP-144"}]'::jsonb, '{"Catalog Ref":"#080","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"MAX 3000A CPLDs","Package":"TQFP-144","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~40 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lc4256v75tn144-10i', 'LC4256V75TN144-10I', 'LC4256V75TN144-10I ispMACH 4000V CPLD', 'lattice', 'Programmable Logic', 'ispMACH 4000V CPLDs', 'Industrial', 'TQFP-144', 'SMD', false, 81, '#081', 'Sample Available', null, 'Quote via RFQ', 'Industrial-temperature ispMACH 4000V 3.3V SuperFAST CPLD offering 256 macrocells, 7.5 ns / 10 ns speed grade, and 96 I/Os in TQFP-144 for industrial logic control.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['lc4256v75tn144-10i', 'lattice', 'lattice semiconductor', 'programmable logic', 'ispmach 4000v cplds', 'tqfp-144', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~35 mA (Typ)"},{"label":"Package","value":"TQFP-144"}]'::jsonb, '{"Catalog Ref":"#081","Manufacturer":"Lattice Semiconductor","Category":"Programmable Logic","Subcategory":"ispMACH 4000V CPLDs","Package":"TQFP-144","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~35 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lc4064v75tn100-10i', 'LC4064V75TN100-10I', 'LC4064V75TN100-10I ispMACH 4000V CPLD', 'lattice', 'Programmable Logic', 'ispMACH 4000V CPLDs', 'Industrial', 'TQFP-100', 'SMD', false, 82, '#082', 'Sample Available', null, 'Quote via RFQ', 'Low-power 3.3V ispMACH 4000V CPLD with 64 macrocells, 5V-tolerant I/O pins, and industrial temperature rating (-40°C to +85°C) in a 100-pin TQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['lc4064v75tn100-10i', 'lattice', 'lattice semiconductor', 'programmable logic', 'ispmach 4000v cplds', 'tqfp-100', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~15 mA (Typ)"},{"label":"Package","value":"TQFP-100"}]'::jsonb, '{"Catalog Ref":"#082","Manufacturer":"Lattice Semiconductor","Category":"Programmable Logic","Subcategory":"ispMACH 4000V CPLDs","Package":"TQFP-100","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~15 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('epm7128aetc100-10n', 'EPM7128AETC100-10N', 'EPM7128AETC100-10N MAX 7000AE CPLD', 'altera', 'Programmable Logic', 'MAX 7000AE CPLDs', 'Commercial', 'TQFP-100', 'SMD', false, 83, '#083', 'Sample Available', null, 'Quote via RFQ', 'MAX 7000AE 3.3V high-density CPLD providing 128 macrocells, 2,500 usable gates, 10 ns logic delay, and MultiVolt I/O compatibility in TQFP-100.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['epm7128aetc100-10n', 'altera', 'programmable logic', 'max 7000ae cplds', 'tqfp-100', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~45 mA (Typ)"},{"label":"Package","value":"TQFP-100"}]'::jsonb, '{"Catalog Ref":"#083","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"MAX 7000AE CPLDs","Package":"TQFP-100","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~45 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1k50qc208-3n', 'EP1K50QC208-3N', 'EP1K50QC208-3N ACEX 1K FPGA', 'altera', 'Programmable Logic', 'ACEX 1K FPGAs', 'Commercial', 'QFP-208', 'SMD', false, 84, '#084', 'Sample Available', null, 'Quote via RFQ', 'ACEX 1K SRAM-based FPGA offering 50,000 typical gates, 2,880 logic elements, and 40,960 RAM bits in a 208-pin PQFP package for telecom and data processing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1k50qc208-3n', 'altera', 'programmable logic', 'acex 1k fpgas', 'qfp-208', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V (Core) / 3.3V"},{"label":"Current","value":"~60 mA (Typ)"},{"label":"Package","value":"QFP-208"}]'::jsonb, '{"Catalog Ref":"#084","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"ACEX 1K FPGAs","Package":"QFP-208","Mount Type":"SMD","Voltage":"2.5 V (Core) / 3.3V","Current":"~60 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lc4128v75tn144-10i', 'LC4128V75TN144-10I', 'LC4128V75TN144-10I ispMACH 4000V CPLD', 'lattice', 'Programmable Logic', 'ispMACH 4000V CPLDs', 'Industrial', 'TQFP-144', 'SMD', false, 85, '#085', 'Sample Available', null, 'Quote via RFQ', 'ispMACH 4000V 3.3V CPLD with 128 macrocells, JTAG in-system programmability, and industrial temperature range in a 144-pin TQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['lc4128v75tn144-10i', 'lattice', 'lattice semiconductor', 'programmable logic', 'ispmach 4000v cplds', 'tqfp-144', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~25 mA (Typ)"},{"label":"Package","value":"TQFP-144"}]'::jsonb, '{"Catalog Ref":"#085","Manufacturer":"Lattice Semiconductor","Category":"Programmable Logic","Subcategory":"ispMACH 4000V CPLDs","Package":"TQFP-144","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~25 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lcmxo1200c3ftn256c', 'LCMXO1200C3FTN256C', 'LCMXO1200C3FTN256C MachXO Crossover PLDs', 'lattice', 'Programmable Logic', 'MachXO Crossover PLDs', 'Commercial', 'FTBGA-256', 'SMD', false, 86, '#086', 'Sample Available', null, 'Quote via RFQ', 'MachXO non-volatile, instant-on crossover PLD with 1,200 LUTs, embedded Flash configuration memory, and 211 user I/Os in a 256-ball FTBGA package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['lcmxo1200c3ftn256c', 'lattice', 'lattice semiconductor', 'programmable logic', 'machxo crossover plds', 'ftbga-256', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V / 2.5 V / 3.3V"},{"label":"Current","value":"~20 mA (Typ)"},{"label":"Package","value":"FTBGA-256"}]'::jsonb, '{"Catalog Ref":"#086","Manufacturer":"Lattice Semiconductor","Category":"Programmable Logic","Subcategory":"MachXO Crossover PLDs","Package":"FTBGA-256","Mount Type":"SMD","Voltage":"1.8 V / 2.5 V / 3.3V","Current":"~20 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1c6f256c8n', 'EP1C6F256C8N', 'EP1C6F256C8N Cyclone FPGA', 'altera', 'Programmable Logic', 'Cyclone FPGAs', 'Commercial', 'FBGA-256', 'SMD', false, 87, '#087', 'Sample Available', null, 'Quote via RFQ', 'Cyclone series FPGA featuring 5,980 logic elements, 92,160 bits of M4K embedded RAM, and 2 PLLs in a 256-ball FineLine BGA for embedded Nios soft-processor systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1c6f256c8n', 'altera', 'programmable logic', 'cyclone fpgas', 'fbga-256', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V (Core) / 3.3V"},{"label":"Current","value":"~80 mA (Typ)"},{"label":"Package","value":"FBGA-256"}]'::jsonb, '{"Catalog Ref":"#087","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Cyclone FPGAs","Package":"FBGA-256","Mount Type":"SMD","Voltage":"1.5 V (Core) / 3.3V","Current":"~80 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lc4512v75ftn256-10i', 'LC4512V75FTN256-10I', 'LC4512V75FTN256-10I ispMACH 4000V CPLD', 'lattice', 'Programmable Logic', 'ispMACH 4000V CPLDs', 'Industrial', 'FTBGA-256', 'SMD', false, 88, '#088', 'Sample Available', null, 'Quote via RFQ', 'High-density ispMACH 4000V 3.3V CPLD integrating 512 macrocells and 208 user I/O pins in a 256-ball FTBGA industrial-temperature package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['lc4512v75ftn256-10i', 'lattice', 'lattice semiconductor', 'programmable logic', 'ispmach 4000v cplds', 'ftbga-256', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~55 mA (Typ)"},{"label":"Package","value":"FTBGA-256"}]'::jsonb, '{"Catalog Ref":"#088","Manufacturer":"Lattice Semiconductor","Category":"Programmable Logic","Subcategory":"ispMACH 4000V CPLDs","Package":"FTBGA-256","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~55 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('epm570f256c5n', 'EPM570F256C5N', 'EPM570F256C5N MAX II CPLD', 'altera', 'Programmable Logic', 'MAX II CPLDs', 'Commercial', 'FBGA-256', 'SMD', false, 89, '#089', 'Sample Available', null, 'Quote via RFQ', 'MAX II non-volatile instant-on CPLD with 570 logic elements (440 macrocells), 8 Kbits user Flash memory, and 160 user I/Os in a 256-ball FineLine BGA.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['epm570f256c5n', 'altera', 'programmable logic', 'max ii cplds', 'fbga-256', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V / 3.3 V"},{"label":"Current","value":"~12 mA (Static)"},{"label":"Package","value":"FBGA-256"}]'::jsonb, '{"Catalog Ref":"#089","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"MAX II CPLDs","Package":"FBGA-256","Mount Type":"SMD","Voltage":"2.5 V / 3.3 V","Current":"~12 mA (Static)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1c12f324c8n', 'EP1C12F324C8N', 'EP1C12F324C8N Cyclone FPGA', 'altera', 'Programmable Logic', 'Cyclone FPGAs', 'Commercial', 'FBGA-324', 'SMD', false, 90, '#090', 'Sample Available', null, 'Quote via RFQ', 'Cyclone FPGA providing 12,060 logic elements, 239,616 bits of embedded RAM, and 249 user I/O pins in a 324-ball FBGA for cost-sensitive high-volume digital designs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1c12f324c8n', 'altera', 'programmable logic', 'cyclone fpgas', 'fbga-324', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V (Core) / 3.3V"},{"label":"Current","value":"~120 mA (Typ)"},{"label":"Package","value":"FBGA-324"}]'::jsonb, '{"Catalog Ref":"#090","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Cyclone FPGAs","Package":"FBGA-324","Mount Type":"SMD","Voltage":"1.5 V (Core) / 3.3V","Current":"~120 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1c4f400c8n', 'EP1C4F400C8N', 'EP1C4F400C8N Cyclone FPGA', 'altera', 'Programmable Logic', 'Cyclone FPGAs', 'Commercial', 'FBGA-400', 'SMD', false, 91, '#091', 'Sample Available', null, 'Quote via RFQ', 'Cyclone FPGA with 4,000 logic elements, 78 Kbits of RAM, and 301 user I/Os in a 400-ball FBGA package, ideal for wide parallel bus bridging and I/O expansion.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1c4f400c8n', 'altera', 'programmable logic', 'cyclone fpgas', 'fbga-400', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V (Core) / 3.3V"},{"label":"Current","value":"~65 mA (Typ)"},{"label":"Package","value":"FBGA-400"}]'::jsonb, '{"Catalog Ref":"#091","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Cyclone FPGAs","Package":"FBGA-400","Mount Type":"SMD","Voltage":"1.5 V (Core) / 3.3V","Current":"~65 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1c20f400c8n', 'EP1C20F400C8N', 'EP1C20F400C8N Cyclone FPGA', 'altera', 'Programmable Logic', 'Cyclone FPGAs', 'Commercial', 'FBGA-400', 'SMD', false, 92, '#092', 'Sample Available', null, 'Quote via RFQ', 'High-capacity Cyclone FPGA integrating 20,060 logic elements, 294,912 RAM bits, and 301 user I/O pins in a 400-ball FineLine BGA for complex embedded SoC designs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1c20f400c8n', 'altera', 'programmable logic', 'cyclone fpgas', 'fbga-400', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V (Core) / 3.3V"},{"label":"Current","value":"~160 mA (Typ)"},{"label":"Package","value":"FBGA-400"}]'::jsonb, '{"Catalog Ref":"#092","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Cyclone FPGAs","Package":"FBGA-400","Mount Type":"SMD","Voltage":"1.5 V (Core) / 3.3V","Current":"~160 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep1s25f672c8n', 'EP1S25F672C8N', 'EP1S25F672C8N Stratix FPGA', 'altera', 'Programmable Logic', 'Stratix FPGAs', 'Commercial', 'FBGA-672', 'SMD', false, 93, '#093', 'Sample Available', null, 'Quote via RFQ', 'Stratix high-performance FPGA with 25,660 logic elements, 1.94 Mbits TriMatrix memory, 80 embedded DSP multipliers, and 473 user I/Os in a 672-ball FBGA.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep1s25f672c8n', 'altera', 'programmable logic', 'stratix fpgas', 'fbga-672', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.5 V (Core) / 3.3V"},{"label":"Current","value":"~250 mA (Typ)"},{"label":"Package","value":"FBGA-672"}]'::jsonb, '{"Catalog Ref":"#093","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Stratix FPGAs","Package":"FBGA-672","Mount Type":"SMD","Voltage":"1.5 V (Core) / 3.3V","Current":"~250 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ep2c50f672c8n', 'EP2C50F672C8N', 'EP2C50F672C8N Cyclone II FPGA', 'altera', 'Programmable Logic', 'Cyclone II FPGAs', 'Commercial', 'FBGA-672', 'SMD', true, 94, '#094', 'Sample Available', null, 'Quote via RFQ', 'Cyclone II FPGA delivering 50,528 logic elements, 594 Kbits embedded memory, 86 18×18 multipliers, and 450 user I/Os in a 672-ball FBGA for video and DSP processing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['ep2c50f672c8n', 'altera', 'programmable logic', 'cyclone ii fpgas', 'fbga-672', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.2 V (Core) / 3.3V"},{"label":"Current","value":"~200 mA (Typ)"},{"label":"Package","value":"FBGA-672"}]'::jsonb, '{"Catalog Ref":"#094","Manufacturer":"Altera","Category":"Programmable Logic","Subcategory":"Cyclone II FPGAs","Package":"FBGA-672","Mount Type":"SMD","Voltage":"1.2 V (Core) / 3.3V","Current":"~200 mA (Typ)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc68030fe16b', 'MC68030FE16B', 'MC68030FE16B 32-Bit 68k CPU', 'motorola', 'Microprocessors', '32-Bit 68k CPUs', 'Commercial', 'CQFP-132', 'SMD', false, 95, '#095', 'Sample Available', null, 'Quote via RFQ', 'Enhanced 32-bit CISC microprocessor (16.67 MHz) with integrated paged memory management unit (PMMU) and 256-byte instruction/data caches in a 132-lead CQFP.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mc68030fe16b', 'mot', 'motorola (mot)', 'microprocessors', '32-bit 68k cpus', 'cqfp-132', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~250 mA (Max)"},{"label":"Package","value":"CQFP-132"}]'::jsonb, '{"Catalog Ref":"#095","Manufacturer":"Motorola (MOT)","Category":"Microprocessors","Subcategory":"32-Bit 68k CPUs","Package":"CQFP-132","Mount Type":"SMD","Voltage":"5.0 V ± 5%","Current":"~250 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc908lk24cpkr2', 'MC908LK24CPKR2', 'MC908LK24CPKR2 8-Bit HC08 LCD MCU', 'nxp', 'Microcontrollers', '8-Bit HC08 LCD MCUs', 'Commercial', 'LQFP-80', 'SMD', false, 96, '#096', 'Sample Available', null, 'Quote via RFQ', '8-bit HC08 microcontroller integrating 24 KB Flash memory, 768 bytes RAM, and an integrated multi-segment LCD controller/driver for utility meters and thermostats.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mc908lk24cpkr2', 'nxp', 'microcontrollers', '8-bit hc08 lcd mcus', 'lqfp-80', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~12 mA (Run)"},{"label":"Package","value":"LQFP-80"}]'::jsonb, '{"Catalog Ref":"#096","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"8-Bit HC08 LCD MCUs","Package":"LQFP-80","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~12 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('b82422a1472k100', 'B82422A1472K100', 'B82422A1472K100 SMD Power Inductors', 'epcos', 'Passive Components', 'SMD Power Inductors', 'Commercial', 'SMD 1210', 'SMD', false, 97, '#097', 'Sample Available', null, 'Quote via RFQ', 'SIMID 1210-H surface-mount wirewound ferrite inductor (4.7 µH, ±10% tolerance, 315 mA rated current) for RF chokes, LC filtering, and DC-DC decoupling.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['b82422a1472k100', 'epcos', 'epcos (tdk)', 'passive components', 'smd power inductors', 'smd 1210', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Inductance","value":"4.7 µH (±10%)"},{"label":"Current","value":"315 mA (Rated)"},{"label":"Package","value":"SMD 1210"}]'::jsonb, '{"Catalog Ref":"#097","Manufacturer":"EPCOS (TDK)","Category":"Passive Components","Subcategory":"SMD Power Inductors","Package":"SMD 1210","Mount Type":"SMD","Inductance":"4.7 µH (±10%)","Current":"315 mA (Rated)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('aqv254haz', 'AQV254HAZ', 'AQV254HAZ PhotoMOS Solid Relays', 'matsushita', 'Electromechanical', 'PhotoMOS Solid Relays', 'Commercial', 'DIP-6', 'Through-Hole', false, 98, '#098', 'Sample Available', null, 'Quote via RFQ', '400V AC/DC 1 Form A solid-state PhotoMOS relay offering 5,000 Vrms I/O isolation, low on-resistance, and silent bounce-free switching for test equipment and telecom.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['aqv254haz', 'matsushita', 'matsushita (panasonic)', 'electromechanical', 'photomos solid relays', 'dip-6', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"400 V (Load Max)"},{"label":"Current","value":"150 mA (Load Cont.)"},{"label":"Package","value":"DIP-6"}]'::jsonb, '{"Catalog Ref":"#098","Manufacturer":"Matsushita (Panasonic)","Category":"Electromechanical","Subcategory":"PhotoMOS Solid Relays","Package":"DIP-6","Mount Type":"Through-Hole","Voltage":"400 V (Load Max)","Current":"150 mA (Load Cont.)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('max3100eee-t', 'MAX3100EEE+T', 'MAX3100EEE+T SPI/I2C UARTs', 'maxim', 'Interface ICs', 'SPI/I2C UARTs', 'Commercial', 'QSOP-16', 'SMD', false, 99, '#099', 'Sample Available', null, 'Quote via RFQ', 'Ultra-low-power universal asynchronous receiver transmitter (UART) with SPI/MICROWIRE interface, 8-word receive FIFO, and IrDA infrared support in QSOP-16.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['max3100eee+t', 'maxim', 'maxim integrated', 'interface ics', 'spi/i2c uarts', 'qsop-16', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"150 µA (Operating)"},{"label":"Package","value":"QSOP-16"}]'::jsonb, '{"Catalog Ref":"#099","Manufacturer":"Maxim Integrated","Category":"Interface ICs","Subcategory":"SPI/I2C UARTs","Package":"QSOP-16","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"150 µA (Operating)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('tu121a1k4ho', 'TU121A1K4HO', 'TU121A1K4HO Industrial Relays', 'american-relay-inc', 'Electromechanical', 'Industrial Relays', 'Industrial', 'Relay', 'Through-Hole', false, 100, '#100', 'Sample Available', null, 'Quote via RFQ', 'American Relay Inc electromechanical relay engineered for reliable load switching, industrial automation panels, and control circuit replacement.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['tu121a1k4ho', 'american relay inc', 'electromechanical', 'industrial relays', 'relay', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"Per Datasheet"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"Relay"}]'::jsonb, '{"Catalog Ref":"#100","Manufacturer":"American Relay Inc","Category":"Electromechanical","Subcategory":"Industrial Relays","Package":"Relay","Mount Type":"Through-Hole","Voltage":"Per Datasheet","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('e05b02ea', 'E05B02EA', 'E05B02EA Epson Custom ASICs', 'epson', 'Integrated Circuits', 'Epson Custom ASICs', 'Industrial', 'QFP ASIC', 'SMD', false, 101, '#101', 'Sample Available', null, 'Quote via RFQ', 'Epson gate-array/ASIC integrated circuit commonly deployed in industrial printers, dot-matrix terminals, and OEM controller board repairs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['e05b02ea', 'epson', 'integrated circuits', 'epson custom asics', 'qfp asic', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V (Typ)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"QFP ASIC"}]'::jsonb, '{"Catalog Ref":"#101","Manufacturer":"Epson","Category":"Integrated Circuits","Subcategory":"Epson Custom ASICs","Package":"QFP ASIC","Mount Type":"SMD","Voltage":"5.0 V (Typ)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('e01a10na', 'E01A10NA', 'E01A10NA Epson Custom ASICs', 'epson', 'Integrated Circuits', 'Epson Custom ASICs', 'Industrial', 'QFP ASIC', 'SMD', false, 102, '#102', 'Sample Available', null, 'Quote via RFQ', 'Epson application-specific integrated circuit built for peripheral control, motor/head driving logic, and legacy office/industrial hardware servicing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['e01a10na', 'epson', 'integrated circuits', 'epson custom asics', 'qfp asic', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V (Typ)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"QFP ASIC"}]'::jsonb, '{"Catalog Ref":"#102","Manufacturer":"Epson","Category":"Integrated Circuits","Subcategory":"Epson Custom ASICs","Package":"QFP ASIC","Mount Type":"SMD","Voltage":"5.0 V (Typ)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('e01a15ca', 'E01A15CA', 'E01A15CA Epson Custom ASICs', 'epson', 'Integrated Circuits', 'Epson Custom ASICs', 'Industrial', 'QFP ASIC', 'SMD', false, 103, '#103', 'Sample Available', null, 'Quote via RFQ', 'Epson dedicated control ASIC supplied as an exact spare-part replacement for compatible Epson industrial printing and display equipment.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/hero-die.jpg', array['e01a15ca', 'epson', 'integrated circuits', 'epson custom asics', 'qfp asic', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V (Typ)"},{"label":"Current","value":"Per Datasheet"},{"label":"Package","value":"QFP ASIC"}]'::jsonb, '{"Catalog Ref":"#103","Manufacturer":"Epson","Category":"Integrated Circuits","Subcategory":"Epson Custom ASICs","Package":"QFP ASIC","Mount Type":"SMD","Voltage":"5.0 V (Typ)","Current":"Per Datasheet"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('upd7810hg-36', 'UPD7810HG-36', 'UPD7810HG-36 8-Bit uPD7800 MCU', 'nec', 'Microcontrollers', '8-Bit uPD7800 MCUs', 'Commercial', 'QFP-64', 'SMD', false, 104, '#104', 'Sample Available', null, 'Quote via RFQ', '8-bit NMOS single-chip microcomputer featuring an 8-channel 8-bit ADC, 256 bytes RAM, full-duplex USART, and dual 16-bit timers in a 64-pin QFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['upd7810hg-36', 'nec', 'microcontrollers', '8-bit upd7800 mcus', 'qfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 10%"},{"label":"Current","value":"~85 mA (Active)"},{"label":"Package","value":"QFP-64"}]'::jsonb, '{"Catalog Ref":"#104","Manufacturer":"NEC","Category":"Microcontrollers","Subcategory":"8-Bit uPD7800 MCUs","Package":"QFP-64","Mount Type":"SMD","Voltage":"5.0 V ± 10%","Current":"~85 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc68b44p', 'MC68B44P', 'MC68B44P DMA Controllers', 'motorola', 'Interface ICs', 'DMA Controllers', 'Commercial', 'DIP-40', 'Through-Hole', false, 105, '#105', 'Sample Available', null, 'Quote via RFQ', '2 MHz 4-channel Direct Memory Access Controller (DMAC) managing high-speed block transfers between system memory and peripheral controllers without CPU intervention.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['mc68b44p', 'mot', 'motorola (mot)', 'interface ics', 'dma controllers', 'dip-40', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~100 mA (Max)"},{"label":"Package","value":"DIP-40"}]'::jsonb, '{"Catalog Ref":"#105","Manufacturer":"Motorola (MOT)","Category":"Interface ICs","Subcategory":"DMA Controllers","Package":"DIP-40","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc68b54p', 'MC68B54P', 'MC68B54P Data Link Controllers', 'motorola', 'Communication ICs', 'Data Link Controllers', 'Industrial', 'DIP-28', 'Through-Hole', false, 106, '#106', 'Sample Available', null, 'Quote via RFQ', '2 MHz Advanced Data Link Controller (ADLC) supporting bit-oriented synchronous serial protocols (HDLC, SDLC, ADCCP) with FIFO buffers for industrial networks.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['mc68b54p', 'mot', 'motorola (mot)', 'communication ics', 'data link controllers', 'dip-28', 'through-hole', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"~100 mA (Max)"},{"label":"Package","value":"DIP-28"}]'::jsonb, '{"Catalog Ref":"#106","Manufacturer":"Motorola (MOT)","Category":"Communication ICs","Subcategory":"Data Link Controllers","Package":"DIP-28","Mount Type":"Through-Hole","Voltage":"5.0 V ± 5%","Current":"~100 mA (Max)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mad1108p', 'MAD1108P', 'MAD1108P Monolithic Diode Arrays', 'motorola', 'Discrete Semis', 'Monolithic Diode Arrays', 'Commercial', 'DIP-16', 'Through-Hole', false, 108, '#108', 'Sample Available', null, 'Quote via RFQ', 'High-speed monolithic 8-diode array in a 16-pin DIP package offering compact board layout for line termination, inductive flyback clamping, and logic isolation.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['mad1108p', 'mot', 'motorola (mot)', 'discrete semis', 'monolithic diode arrays', 'dip-16', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"75 V (VRRM)"},{"label":"Current","value":"200 mA (IF)"},{"label":"Package","value":"DIP-16"}]'::jsonb, '{"Catalog Ref":"#108","Manufacturer":"Motorola (MOT)","Category":"Discrete Semis","Subcategory":"Monolithic Diode Arrays","Package":"DIP-16","Mount Type":"Through-Hole","Voltage":"75 V (VRRM)","Current":"200 mA (IF)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ds1216e', 'DS1216E', 'DS1216E SmartWatch RTC Sockets', 'dallas-semiconductor', 'Clock & Timing', 'SmartWatch RTC Sockets', 'Commercial', 'DIP-28 Skt', 'Through-Hole', false, 109, '#109', 'Sample Available', null, 'Quote via RFQ', '28-pin SmartWatch ROM socket with embedded CMOS real-time clock, quartz crystal, and lithium battery that adds non-volatile timekeeping beneath a standard EPROM.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['ds1216e', 'dallas', 'dallas semiconductor', 'clock & timing', 'smartwatch rtc sockets', 'dip-28 skt', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~10 mA (Active)"},{"label":"Package","value":"DIP-28 Skt"}]'::jsonb, '{"Catalog Ref":"#109","Manufacturer":"Dallas Semiconductor","Category":"Clock & Timing","Subcategory":"SmartWatch RTC Sockets","Package":"DIP-28 Skt","Mount Type":"Through-Hole","Voltage":"4.5 V–5.5 V","Current":"~10 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc34072ap', 'MC34072AP', 'MC34072AP Single-Supply Op-Amps', 'on-semiconductor', 'Analog ICs', 'Single-Supply Op-Amps', 'Commercial', 'DIP-8', 'Through-Hole', false, 110, '#110', 'Sample Available', null, 'Quote via RFQ', 'Dual high-slew-rate (13 V/µs), wide-bandwidth (4.5 MHz) single-supply operational amplifier featuring ground-sensing inputs and high capacitive load stability.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['mc34072ap', 'on', 'on semiconductor', 'analog ics', 'single-supply op-amps', 'dip-8', 'through-hole', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–44 V (±22V)"},{"label":"Current","value":"1.9 mA/ch (Supply)"},{"label":"Package","value":"DIP-8"}]'::jsonb, '{"Catalog Ref":"#110","Manufacturer":"ON Semiconductor","Category":"Analog ICs","Subcategory":"Single-Supply Op-Amps","Package":"DIP-8","Mount Type":"Through-Hole","Voltage":"3.0 V–44 V (±22V)","Current":"1.9 mA/ch (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('74lvc14ad', '74LVC14AD', '74LVC14AD Schmitt Trigger Inverters', 'nxp', 'Logic ICs', 'Schmitt Trigger Inverters', 'Commercial', 'SOIC-14', 'SMD', false, 111, '#111', 'Sample Available', null, 'Quote via RFQ', 'Hex inverting Schmitt trigger with 5.5V-tolerant inputs for mixed-voltage level translation, slow-edge wave shaping, and mechanical switch debouncing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['74lvc14ad', 'nxp', 'logic ics', 'schmitt trigger inverters', 'soic-14', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.2 V–3.6 V (5V Tol)"},{"label":"Current","value":"±24 mA (Out Drive)"},{"label":"Package","value":"SOIC-14"}]'::jsonb, '{"Catalog Ref":"#111","Manufacturer":"NXP","Category":"Logic ICs","Subcategory":"Schmitt Trigger Inverters","Package":"SOIC-14","Mount Type":"SMD","Voltage":"1.2 V–3.6 V (5V Tol)","Current":"±24 mA (Out Drive)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('fm3116s', 'FM3116S', 'FM3116S F-RAM + RTC Companion', 'ramtron', 'Memory ICs', 'F-RAM + RTC Companion', 'Commercial', 'SOIC-14', 'SMD', false, 112, '#112', 'Sample Available', null, 'Quote via RFQ', 'Integrated processor companion combining 16 Kbit non-volatile Ferroelectric RAM (F-RAM), real-time clock, processor reset supervisor, and watchdog timer via I²C.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['fm3116s', 'ramtron', 'memory ics', 'f-ram + rtc companion', 'soic-14', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.0 V–5.5 V"},{"label":"Current","value":"1.5 mA (Active)"},{"label":"Package","value":"SOIC-14"}]'::jsonb, '{"Catalog Ref":"#112","Manufacturer":"Ramtron","Category":"Memory ICs","Subcategory":"F-RAM + RTC Companion","Package":"SOIC-14","Mount Type":"SMD","Voltage":"4.0 V–5.5 V","Current":"1.5 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('max186ccap', 'MAX186CCAP', 'MAX186CCAP 12-Bit Serial ADCs', 'maxim', 'Data Converters', '12-Bit Serial ADCs', 'Commercial', 'SSOP-20', 'SMD', false, 113, '#113', 'Sample Available', null, 'Quote via RFQ', 'Low-power 8-channel, 12-bit serial ADC (133 ksps) featuring an internal 4.096V reference, track/hold amplifier, and SPI/QSPI interface in a 20-pin SSOP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['max186ccap', 'maxim', 'maxim integrated', 'data converters', '12-bit serial adcs', 'ssop-20', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"5.0 V ± 5%"},{"label":"Current","value":"1.5 mA (Operating)"},{"label":"Package","value":"SSOP-20"}]'::jsonb, '{"Catalog Ref":"#113","Manufacturer":"Maxim Integrated","Category":"Data Converters","Subcategory":"12-Bit Serial ADCs","Package":"SSOP-20","Mount Type":"SMD","Voltage":"5.0 V ± 5%","Current":"1.5 mA (Operating)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('nuc130ld2bn', 'NUC130LD2BN', 'NUC130LD2BN 32-Bit Cortex-M0 MCU', 'nuvoton', 'Microcontrollers', '32-Bit Cortex-M0 MCUs', 'Industrial', 'LQFP-48', 'SMD', false, 114, '#114', 'Sample Available', null, 'Quote via RFQ', '50 MHz ARM Cortex-M0 32-bit microcontroller with 64 KB Flash, 16 KB SRAM, integrated CAN 2.0B controller, 12-bit ADC, and wide 2.5V–5.5V industrial supply range.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['nuc130ld2bn', 'nuvoton', 'microcontrollers', '32-bit cortex-m0 mcus', 'lqfp-48', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V–5.5 V"},{"label":"Current","value":"~27 mA (50 MHz)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#114","Manufacturer":"Nuvoton","Category":"Microcontrollers","Subcategory":"32-Bit Cortex-M0 MCUs","Package":"LQFP-48","Mount Type":"SMD","Voltage":"2.5 V–5.5 V","Current":"~27 mA (50 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mb89p485l', 'MB89P485L', 'MB89P485L 8-Bit F2MC-8L MCU', 'fujitsu', 'Microcontrollers', '8-Bit F2MC-8L MCUs', 'Industrial', 'LQFP-48', 'SMD', false, 115, '#115', 'Sample Available', null, 'Quote via RFQ', 'F2MC-8L family 8-bit OTP microcontroller with 16 KB PROM, 512 bytes RAM, 10-bit ADC, and serial I/O designed for home appliances and industrial controllers.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mb89p485l', 'fujitsu', 'microcontrollers', '8-bit f2mc-8l mcus', 'lqfp-48', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.2 V–5.5 V"},{"label":"Current","value":"~10 mA (Run)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#115","Manufacturer":"Fujitsu","Category":"Microcontrollers","Subcategory":"8-Bit F2MC-8L MCUs","Package":"LQFP-48","Mount Type":"SMD","Voltage":"2.2 V–5.5 V","Current":"~10 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('r5f10rfca', 'R5F10RFCA', 'R5F10RFCA 16-Bit RL78 LCD MCU', 'renesas', 'Microcontrollers', '16-Bit RL78 LCD MCUs', 'Commercial', 'LQFP-80', 'SMD', false, 116, '#116', 'Sample Available', null, 'Quote via RFQ', 'Ultra-low-power RL78/L12 16-bit microcontroller featuring 32 KB Flash, 1.5 KB RAM, and an integrated LCD controller/driver for battery-operated meters and displays.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['r5f10rfca', 'renesas', 'microcontrollers', '16-bit rl78 lcd mcus', 'lqfp-80', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.6 V–5.5 V"},{"label":"Current","value":"~3.5 mA (24 MHz)"},{"label":"Package","value":"LQFP-80"}]'::jsonb, '{"Catalog Ref":"#116","Manufacturer":"Renesas","Category":"Microcontrollers","Subcategory":"16-Bit RL78 LCD MCUs","Package":"LQFP-80","Mount Type":"SMD","Voltage":"1.6 V–5.5 V","Current":"~3.5 mA (24 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('nuc130rd2bn', 'NUC130RD2BN', 'NUC130RD2BN 32-Bit Cortex-M0 MCU', 'nuvoton', 'Microcontrollers', '32-Bit Cortex-M0 MCUs', 'Commercial', 'LQFP-64', 'SMD', false, 117, '#117', 'Sample Available', null, 'Quote via RFQ', 'ARM Cortex-M0 32-bit microcontroller (50 MHz) in LQFP-64 with 64 KB Flash, CAN 2.0B transceiver interface, 8-channel 12-bit ADC, and SPI/I²C/UART connectivity.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['nuc130rd2bn', 'nuvoton', 'microcontrollers', '32-bit cortex-m0 mcus', 'lqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.5 V–5.5 V"},{"label":"Current","value":"~27 mA (50 MHz)"},{"label":"Package","value":"LQFP-64"}]'::jsonb, '{"Catalog Ref":"#117","Manufacturer":"Nuvoton","Category":"Microcontrollers","Subcategory":"32-Bit Cortex-M0 MCUs","Package":"LQFP-64","Mount Type":"SMD","Voltage":"2.5 V–5.5 V","Current":"~27 mA (50 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('m38d24g6hp', 'M38D24G6HP', 'M38D24G6HP 8-Bit 740-Family MCU', 'renesas', 'Microcontrollers', '8-Bit 740-Family MCUs', 'Industrial', 'QFP-64', 'SMD', false, 118, '#118', 'Sample Available', null, 'Quote via RFQ', 'Renesas 38D2 group 8-bit CMOS microcomputer with 24 KB ROM, 1 KB RAM, 10-bit ADC, and multi-function timers for office automation and industrial embedded control.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['m38d24g6hp', 'renesas', 'microcontrollers', '8-bit 740-family mcus', 'qfp-64', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~12 mA (Run)"},{"label":"Package","value":"QFP-64"}]'::jsonb, '{"Catalog Ref":"#118","Manufacturer":"Renesas","Category":"Microcontrollers","Subcategory":"8-Bit 740-Family MCUs","Package":"QFP-64","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~12 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2138fbd64', 'LPC2138FBD64', 'LPC2138FBD64 32-Bit ARM7 MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Commercial', 'LQFP-64', 'SMD', false, 119, '#119', 'Sample Available', null, 'Quote via RFQ', '16/32-bit ARM7TDMI-S microcontroller (60 MHz) with 512 KB Flash, 32 KB SRAM, two 8-channel 10-bit ADCs, and a 10-bit DAC in a 64-pin LQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2138fbd64', 'nxp', 'microcontrollers', '32-bit arm7 mcus', 'lqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~40 mA (60 MHz)"},{"label":"Package","value":"LQFP-64"}]'::jsonb, '{"Catalog Ref":"#119","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"LQFP-64","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~40 mA (60 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2148fbd64', 'LPC2148FBD64', 'LPC2148FBD64 32-Bit ARM7 USB MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 USB MCUs', 'Commercial', 'LQFP-64', 'SMD', true, 120, '#120', 'Sample Available', null, 'Quote via RFQ', 'Popular 60 MHz ARM7TDMI-S 32-bit MCU featuring 512 KB Flash, 40 KB SRAM, integrated USB 2.0 full-speed device controller with 2 KB endpoint RAM, and dual ADCs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2148fbd64', 'nxp', 'microcontrollers', '32-bit arm7 usb mcus', 'lqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~45 mA (60 MHz)"},{"label":"Package","value":"LQFP-64"}]'::jsonb, '{"Catalog Ref":"#120","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 USB MCUs","Package":"LQFP-64","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~45 mA (60 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('p89c669bbd', 'P89C669BBD', 'P89C669BBD 8-Bit 51MX MCU', 'philips', 'Microcontrollers', '8-Bit 51MX MCUs', 'Commercial', 'LQFP-44', 'SMD', false, 121, '#121', 'Sample Available', null, 'Quote via RFQ', '51MX-architecture 8-bit Flash microcontroller expanding 80C51 addressing with 96 KB Flash, 2 KB RAM, dual full-duplex UARTs, and I²C interface in LQFP-44.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['p89c669bbd', 'philips', 'philips semiconductors', 'microcontrollers', '8-bit 51mx mcus', 'lqfp-44', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"~30 mA (Active)"},{"label":"Package","value":"LQFP-44"}]'::jsonb, '{"Catalog Ref":"#121","Manufacturer":"Philips Semiconductors","Category":"Microcontrollers","Subcategory":"8-Bit 51MX MCUs","Package":"LQFP-44","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"~30 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pxag49kbbd', 'PXAG49KBBD', 'PXAG49KBBD 16-Bit XA MCU', 'philips', 'Microcontrollers', '16-Bit XA MCUs', 'Commercial', 'LQFP-44', 'SMD', false, 122, '#122', 'Sample Available', null, 'Quote via RFQ', '16-bit eXtended Architecture (XA-G49) microcontroller offering 64 KB Flash, 2 KB SRAM, dual UARTs, and upward source-code compatibility with 80C51 designs.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pxag49kbbd', 'philips', 'philips semiconductors', 'microcontrollers', '16-bit xa mcus', 'lqfp-44', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~35 mA (30 MHz)"},{"label":"Package","value":"LQFP-44"}]'::jsonb, '{"Catalog Ref":"#122","Manufacturer":"Philips Semiconductors","Category":"Microcontrollers","Subcategory":"16-Bit XA MCUs","Package":"LQFP-44","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~35 mA (30 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pic16f914-i-pt', 'PIC16F914-I/PT', 'PIC16F914-I/PT 8-Bit PIC16 LCD MCU', 'microchip', 'Microcontrollers', '8-Bit PIC16 LCD MCUs', 'Commercial', 'TQFP-44', 'SMD', false, 123, '#123', 'Sample Available', null, 'Quote via RFQ', 'nanoWatt 8-bit PIC microcontroller featuring 7 KB Flash, 256 bytes EEPROM, 8-channel 10-bit ADC, and an integrated 96-segment LCD driver in a 44-pin TQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pic16f914-i/pt', 'microchip', 'microcontrollers', '8-bit pic16 lcd mcus', 'tqfp-44', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–5.5 V"},{"label":"Current","value":"~1.4 mA (4 MHz)"},{"label":"Package","value":"TQFP-44"}]'::jsonb, '{"Catalog Ref":"#123","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"8-Bit PIC16 LCD MCUs","Package":"TQFP-44","Mount Type":"SMD","Voltage":"2.0 V–5.5 V","Current":"~1.4 mA (4 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('str712fr2t6', 'STR712FR2T6', 'STR712FR2T6 32-Bit ARM7 MCU', 'stmicroelectronics', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Commercial', 'TQFP-64', 'SMD', false, 124, '#124', 'Sample Available', null, 'Quote via RFQ', '66 MHz ARM7TDMI 32-bit microcontroller with 256 KB Flash, 64 KB RAM, USB 2.0 full-speed, CAN 2.0B, and 12-bit sigma-delta ADC in a 64-pin TQFP package.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['str712fr2t6', 'stm', 'stmicroelectronics (stm)', 'microcontrollers', '32-bit arm7 mcus', 'tqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~50 mA (66 MHz)"},{"label":"Package","value":"TQFP-64"}]'::jsonb, '{"Catalog Ref":"#124","Manufacturer":"STMicroelectronics (STM)","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"TQFP-64","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~50 mA (66 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2214fbd144-00', 'LPC2214FBD144/00', 'LPC2214FBD144/00 32-Bit ARM7 MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Commercial', 'LQFP-144', 'SMD', false, 125, '#125', 'Sample Available', null, 'Quote via RFQ', '16/32-bit ARM7TDMI-S microcontroller (60 MHz) featuring 256 KB Flash, 16 KB SRAM, up to 112 GPIO pins, and a configurable external memory bus in LQFP-144.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2214fbd144/00', 'nxp', 'microcontrollers', '32-bit arm7 mcus', 'lqfp-144', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V / 3.3 V"},{"label":"Current","value":"~50 mA (60 MHz)"},{"label":"Package","value":"LQFP-144"}]'::jsonb, '{"Catalog Ref":"#125","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"LQFP-144","Mount Type":"SMD","Voltage":"1.8 V / 3.3 V","Current":"~50 mA (60 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2378fbd144', 'LPC2378FBD144', 'LPC2378FBD144 32-Bit ARM7 MCU', 'philips', 'Microcontrollers', '32-Bit ARM7 MCUs', 'Commercial', 'LQFP-144', 'SMD', false, 126, '#126', 'Sample Available', null, 'Quote via RFQ', '72 MHz ARM7TDMI-S 32-bit MCU integrating 512 KB Flash, 58 KB SRAM, 10/100 Ethernet MAC, USB 2.0 full-speed, dual CAN, and external memory controller in LQFP-144.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2378fbd144', 'philips', 'philips semiconductors', 'microcontrollers', '32-bit arm7 mcus', 'lqfp-144', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~55 mA (72 MHz)"},{"label":"Package","value":"LQFP-144"}]'::jsonb, '{"Catalog Ref":"#126","Manufacturer":"Philips Semiconductors","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 MCUs","Package":"LQFP-144","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~55 mA (72 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mc9s12a128cpv', 'MC9S12A128CPV', 'MC9S12A128CPV 16-Bit HCS12 MCU', 'on-semiconductor', 'Microcontrollers', '16-Bit HCS12 MCUs', 'Commercial', 'LQFP-112', 'SMD', false, 127, '#127', 'Sample Available', null, 'Quote via RFQ', '16-bit HCS12 microcontroller (25 MHz bus) featuring 128 KB Flash, 2 KB EEPROM, 8 KB RAM, 16-channel 10-bit ADC, and dual SCI/SPI interfaces in LQFP-112.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mc9s12a128cpv', 'on', 'on semiconductor', 'microcontrollers', '16-bit hcs12 mcus', 'lqfp-112', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.35 V–5.25 V"},{"label":"Current","value":"~45 mA (25 MHz)"},{"label":"Package","value":"LQFP-112"}]'::jsonb, '{"Catalog Ref":"#127","Manufacturer":"ON Semiconductor","Category":"Microcontrollers","Subcategory":"16-Bit HCS12 MCUs","Package":"LQFP-112","Mount Type":"SMD","Voltage":"2.35 V–5.25 V","Current":"~45 mA (25 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lpc2478fbd208', 'LPC2478FBD208', 'LPC2478FBD208 32-Bit ARM7 HMI MCU', 'nxp', 'Microcontrollers', '32-Bit ARM7 HMI MCUs', 'Industrial', 'LQFP-208', 'SMD', false, 128, '#128', 'Sample Available', null, 'Quote via RFQ', '72 MHz ARM7TDMI-S 32-bit MCU with built-in TFT/STN LCD controller, 512 KB Flash, 98 KB SRAM, Ethernet, USB Host/OTG/Device, and CAN for industrial HMI panels.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lpc2478fbd208', 'nxp', 'microcontrollers', '32-bit arm7 hmi mcus', 'lqfp-208', 'smd', 'industrial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~65 mA (72 MHz)"},{"label":"Package","value":"LQFP-208"}]'::jsonb, '{"Catalog Ref":"#128","Manufacturer":"NXP","Category":"Microcontrollers","Subcategory":"32-Bit ARM7 HMI MCUs","Package":"LQFP-208","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~65 mA (72 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mcs7705cq-gr', 'MCS7705CQ-GR', 'MCS7705CQ-GR USB Bridge Controllers', 'moschip', 'Interface ICs', 'USB Bridge Controllers', 'Commercial', 'LQFP-48', 'SMD', false, 129, '#129', 'Sample Available', null, 'Quote via RFQ', 'Single-chip USB 2.0 full-speed to IEEE 1284 bidirectional parallel port bridge controller enabling seamless connection of legacy Centronics printers to modern USB ports.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-rf.jpg', array['mcs7705cq-gr', 'moschp', 'moschip (moschp)', 'interface ics', 'usb bridge controllers', 'lqfp-48', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.3 V / 5.0 V"},{"label":"Current","value":"~50 mA (Active)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#129","Manufacturer":"MosChip (MOSCHP)","Category":"Interface ICs","Subcategory":"USB Bridge Controllers","Package":"LQFP-48","Mount Type":"SMD","Voltage":"3.3 V / 5.0 V","Current":"~50 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('c8051f023', 'C8051F023', 'C8051F023 Mixed-Signal 8051 MCU', 'silicon-labs', 'Microcontrollers', 'Mixed-Signal 8051 MCUs', 'Commercial', 'TQFP-64', 'SMD', false, 130, '#130', 'Sample Available', null, 'Quote via RFQ', '25 MIPS mixed-signal 8051-core MCU featuring 64 KB Flash, 4,352 bytes RAM, 10-bit 100 ksps ADC, 8-bit 500 ksps ADC, and dual 12-bit DACs in TQFP-64.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['c8051f023', 'silicon lab', 'silicon labs', 'microcontrollers', 'mixed-signal 8051 mcus', 'tqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–3.6 V"},{"label":"Current","value":"~12 mA (25 MHz)"},{"label":"Package","value":"TQFP-64"}]'::jsonb, '{"Catalog Ref":"#130","Manufacturer":"Silicon Labs","Category":"Microcontrollers","Subcategory":"Mixed-Signal 8051 MCUs","Package":"TQFP-64","Mount Type":"SMD","Voltage":"2.7 V–3.6 V","Current":"~12 mA (25 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('c8051f020', 'C8051F020', 'C8051F020 Mixed-Signal 8051 MCU', 'silicon-labs', 'Microcontrollers', 'Mixed-Signal 8051 MCUs', 'Commercial', 'TQFP-100', 'SMD', false, 131, '#131', 'Sample Available', null, 'Quote via RFQ', 'High-integration 25 MIPS mixed-signal 8051 MCU combining 12-bit 100 ksps ADC, 8-bit ADC, dual 12-bit DACs, 64 KB Flash, and 64 digital I/O pins in TQFP-100.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['c8051f020', 'silicon lab', 'silicon labs', 'microcontrollers', 'mixed-signal 8051 mcus', 'tqfp-100', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–3.6 V"},{"label":"Current","value":"~15 mA (25 MHz)"},{"label":"Package","value":"TQFP-100"}]'::jsonb, '{"Catalog Ref":"#131","Manufacturer":"Silicon Labs","Category":"Microcontrollers","Subcategory":"Mixed-Signal 8051 MCUs","Package":"TQFP-100","Mount Type":"SMD","Voltage":"2.7 V–3.6 V","Current":"~15 mA (25 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('at91rm9200qu-002', 'AT91RM9200QU-002', 'AT91RM9200QU-002 32-Bit ARM9 MPU', 'atmel', 'Microprocessors', '32-Bit ARM9 MPUs', 'Commercial', 'PQFP-208', 'SMD', false, 132, '#132', 'Sample Available', null, 'Quote via RFQ', '180 MHz ARM920T 32-bit embedded microprocessor (200 MIPS) with MMU, 10/100 Ethernet MAC, USB Host/Device, and SDRAM/Flash memory controllers for embedded Linux boards.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['at91rm9200qu-002', 'atmel', 'microprocessors', '32-bit arm9 mpus', 'pqfp-208', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V (Core) / 3.3V"},{"label":"Current","value":"~150 mA (180 MHz)"},{"label":"Package","value":"PQFP-208"}]'::jsonb, '{"Catalog Ref":"#132","Manufacturer":"Atmel","Category":"Microprocessors","Subcategory":"32-Bit ARM9 MPUs","Package":"PQFP-208","Mount Type":"SMD","Voltage":"1.8 V (Core) / 3.3V","Current":"~150 mA (180 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('msc1210y5pagt', 'MSC1210Y5PAGT', 'MSC1210Y5PAGT 24-Bit ADC + 8051 MCU', 'burr-brown', 'Data Converters', '24-Bit ADC + 8051 MCU', 'Commercial', 'TQFP-64', 'SMD', false, 133, '#133', 'Sample Available', null, 'Quote via RFQ', 'Precision system-on-chip integrating an 8-channel 24-bit Delta-Sigma ADC, programmable gain amplifier, 33 MHz 8051 CPU, and 32 KB Flash for weigh scales and smart sensors.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['msc1210y5pagt', 'bb', 'burr-brown (bb)', 'data converters', '24-bit adc + 8051 mcu', 'tqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.25 V"},{"label":"Current","value":"~4 mA (Active)"},{"label":"Package","value":"TQFP-64"}]'::jsonb, '{"Catalog Ref":"#133","Manufacturer":"Burr-Brown (BB)","Category":"Data Converters","Subcategory":"24-Bit ADC + 8051 MCU","Package":"TQFP-64","Mount Type":"SMD","Voltage":"2.7 V–5.25 V","Current":"~4 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('r5f21134fp', 'R5F21134FP', 'R5F21134FP 16-Bit R8C MCU', 'renesas', 'Microcontrollers', '16-Bit R8C MCUs', 'Commercial', 'LQFP-32', 'SMD', false, 134, '#134', 'Sample Available', null, 'Quote via RFQ', 'R8C/13 series 16-bit CISC microcontroller (20 MHz) featuring 16 KB Flash, 1 KB RAM, 10-bit ADC, and timers in a compact 32-pin LQFP footprint.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['r5f21134fp', 'renesas', 'microcontrollers', '16-bit r8c mcus', 'lqfp-32', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~8 mA (20 MHz)"},{"label":"Package","value":"LQFP-32"}]'::jsonb, '{"Catalog Ref":"#134","Manufacturer":"Renesas","Category":"Microcontrollers","Subcategory":"16-Bit R8C MCUs","Package":"LQFP-32","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~8 mA (20 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pic24fj256gb106-i-pt', 'PIC24FJ256GB106-I/PT', 'PIC24FJ256GB106-I/PT 16-Bit PIC24F USB MCU', 'microchip', 'Microcontrollers', '16-Bit PIC24F USB MCUs', 'Commercial', 'TQFP-64', 'SMD', false, 135, '#135', 'Sample Available', null, 'Quote via RFQ', '16-bit PIC24F microcontroller (16 MIPS) integrating 256 KB Flash, 16 KB RAM, USB 2.0 On-The-Go (Host/Device), Peripheral Pin Select, and 16-channel 10-bit ADC.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pic24fj256gb106-i/pt', 'microchip', 'microcontrollers', '16-bit pic24f usb mcus', 'tqfp-64', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–3.6 V"},{"label":"Current","value":"~16 mA (32 MHz)"},{"label":"Package","value":"TQFP-64"}]'::jsonb, '{"Catalog Ref":"#135","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"16-Bit PIC24F USB MCUs","Package":"TQFP-64","Mount Type":"SMD","Voltage":"2.0 V–3.6 V","Current":"~16 mA (32 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('s1d13305f00a1', 'S1D13305F00A1', 'S1D13305F00A1 LCD Graphic Controllers', 'epson', 'Display Drivers', 'LCD Graphic Controllers', 'Commercial', 'QFP-60', 'SMD', false, 136, '#136', 'Sample Available', null, 'Quote via RFQ', 'Dot-matrix LCD controller IC (formerly SED1335) supporting up to 640×256 resolution, three overlapping text/graphic display layers, and 8080/6800 MPU interfaces.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-sensor.jpg', array['s1d13305f00a1', 'epson', 'display drivers', 'lcd graphic controllers', 'qfp-60', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–5.5 V"},{"label":"Current","value":"~10 mA (Active)"},{"label":"Package","value":"QFP-60"}]'::jsonb, '{"Catalog Ref":"#136","Manufacturer":"Epson","Category":"Display Drivers","Subcategory":"LCD Graphic Controllers","Package":"QFP-60","Mount Type":"SMD","Voltage":"2.7 V–5.5 V","Current":"~10 mA (Active)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('at25df041a', 'AT25DF041A', 'AT25DF041A Serial SPI Flash', 'atmel', 'Memory ICs', 'Serial SPI Flash', 'Commercial', 'SOIC-8', 'SMD', false, 137, '#137', 'Sample Available', null, 'Quote via RFQ', '4 Mbit (512K × 8) 2.7V-only serial SPI Flash memory operating up to 70 MHz with flexible 4 KB block erase and rapid programming for FPGA/MCU code shadowing.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['at25df041a', 'atmel', 'memory ics', 'serial spi flash', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–3.6 V"},{"label":"Current","value":"10 mA (Read) / 12 mA"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#137","Manufacturer":"Atmel","Category":"Memory ICs","Subcategory":"Serial SPI Flash","Package":"SOIC-8","Mount Type":"SMD","Voltage":"2.7 V–3.6 V","Current":"10 mA (Read) / 12 mA"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pic18f25k80-i-ss', 'PIC18F25K80-I/SS', 'PIC18F25K80-I/SS 8-Bit PIC18 CAN MCU', 'microchip', 'Microcontrollers', '8-Bit PIC18 CAN MCUs', 'Commercial', 'SSOP-28', 'SMD', false, 138, '#138', 'Sample Available', null, 'Quote via RFQ', '64 MHz 8-bit PIC18 microcontroller featuring integrated ECAN controller, 32 KB Flash, 1 KB EEPROM, 3.6 KB RAM, and 12-bit differential ADC in SSOP-28.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pic18f25k80-i/ss', 'microchip', 'microcontrollers', '8-bit pic18 can mcus', 'ssop-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V–5.5 V"},{"label":"Current","value":"~12 mA (64 MHz)"},{"label":"Package","value":"SSOP-28"}]'::jsonb, '{"Catalog Ref":"#138","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"8-Bit PIC18 CAN MCUs","Package":"SSOP-28","Mount Type":"SMD","Voltage":"1.8 V–5.5 V","Current":"~12 mA (64 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('isl6401cb', 'ISL6401CB', 'ISL6401CB Multi-Output Controllers', 'intersil', 'Power Management', 'Multi-Output Controllers', 'Commercial', 'SOIC-14', 'SMD', false, 139, '#139', 'Sample Available', null, 'Quote via RFQ', 'Single synchronous buck PWM controller paired with an integrated linear regulator controller for generating dual regulated DC supply rails in networking and DSP boards.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['isl6401cb', 'intersil', 'power management', 'multi-output controllers', 'soic-14', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–24 V In"},{"label":"Current","value":"1.0 A (Gate Drive)"},{"label":"Package","value":"SOIC-14"}]'::jsonb, '{"Catalog Ref":"#139","Manufacturer":"Intersil","Category":"Power Management","Subcategory":"Multi-Output Controllers","Package":"SOIC-14","Mount Type":"SMD","Voltage":"4.5 V–24 V In","Current":"1.0 A (Gate Drive)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sn74ahc14dr', 'SN74AHC14DR', 'SN74AHC14DR Schmitt Trigger Inverters', 'texas-instruments', 'Logic ICs', 'Schmitt Trigger Inverters', 'Commercial', 'SOIC-14', 'SMD', false, 140, '#140', 'Sample Available', null, 'Quote via RFQ', 'Advanced High-Speed CMOS (AHC) hex Schmitt-trigger inverter offering fast 6.5 ns propagation delay and high noise immunity across 2V to 5.5V supply rails.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['sn74ahc14dr', 'texas', 'texas instruments', 'logic ics', 'schmitt trigger inverters', 'soic-14', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–5.5 V"},{"label":"Current","value":"±8 mA (Out Drive)"},{"label":"Package","value":"SOIC-14"}]'::jsonb, '{"Catalog Ref":"#140","Manufacturer":"Texas Instruments","Category":"Logic ICs","Subcategory":"Schmitt Trigger Inverters","Package":"SOIC-14","Mount Type":"SMD","Voltage":"2.0 V–5.5 V","Current":"±8 mA (Out Drive)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('p89lpc935fdh', 'P89LPC935FDH', 'P89LPC935FDH 8-Bit 8051 LPC MCU', 'philips', 'Microcontrollers', '8-Bit 8051 LPC MCUs', 'Commercial', 'TSSOP-28', 'SMD', false, 141, '#141', 'Sample Available', null, 'Quote via RFQ', 'High-speed 2-clock 80C51-core 8-bit MCU featuring 8 KB Flash, 512 bytes EEPROM, 8-bit ADC/DAC, two analog comparators, and internal RC oscillator in TSSOP-28.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['p89lpc935fdh', 'philips', 'philips semiconductors', 'microcontrollers', '8-bit 8051 lpc mcus', 'tssop-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.4 V–3.6 V (5V Tol)"},{"label":"Current","value":"~12 mA (18 MHz)"},{"label":"Package","value":"TSSOP-28"}]'::jsonb, '{"Catalog Ref":"#141","Manufacturer":"Philips Semiconductors","Category":"Microcontrollers","Subcategory":"8-Bit 8051 LPC MCUs","Package":"TSSOP-28","Mount Type":"SMD","Voltage":"2.4 V–3.6 V (5V Tol)","Current":"~12 mA (18 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('74hct595d', '74HCT595D', '74HCT595D Shift Registers', 'philips', 'Logic ICs', 'Shift Registers', 'Commercial', 'SOIC-16', 'SMD', false, 142, '#142', 'Sample Available', null, 'Quote via RFQ', '8-bit serial-in/serial-or-parallel-out shift register with storage register, 3-state outputs, and TTL-compatible inputs for LED matrix and GPIO pin expansion.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/package-bga.jpg', array['74hct595d', 'philips', 'philips semiconductors', 'logic ics', 'shift registers', 'soic-16', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.5 V–5.5 V"},{"label":"Current","value":"±6 mA (3-State Out)"},{"label":"Package","value":"SOIC-16"}]'::jsonb, '{"Catalog Ref":"#142","Manufacturer":"Philips Semiconductors","Category":"Logic ICs","Subcategory":"Shift Registers","Package":"SOIC-16","Mount Type":"SMD","Voltage":"4.5 V–5.5 V","Current":"±6 mA (3-State Out)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ad7751aars', 'AD7751AARS', 'AD7751AARS Energy Metering IC', 'analog-devices', 'Data Converters', 'Energy Metering ICs', 'Commercial', 'SSOP-24', 'SMD', false, 143, '#143', 'Sample Available', null, 'Quote via RFQ', 'High-accuracy single-phase active energy metering IC with dual current-channel fault detection, on-chip reference, and pulse frequency outputs for residential power meters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['ad7751aars', 'ad', 'analog devices (ad)', 'data converters', 'energy metering ics', 'ssop-24', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"4.75 V–5.25 V"},{"label":"Current","value":"3 mA (Supply)"},{"label":"Package","value":"SSOP-24"}]'::jsonb, '{"Catalog Ref":"#143","Manufacturer":"Analog Devices (AD)","Category":"Data Converters","Subcategory":"Energy Metering ICs","Package":"SSOP-24","Mount Type":"SMD","Voltage":"4.75 V–5.25 V","Current":"3 mA (Supply)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('lm3s102irn20c2p', 'LM3S102IRN20C2P', 'LM3S102IRN20C2P 32-Bit Cortex-M3 MCU', 'texas-instruments', 'Microcontrollers', '32-Bit Cortex-M3 MCUs', 'Commercial', 'SOIC-28', 'SMD', false, 144, '#144', 'Sample Available', null, 'Quote via RFQ', 'Stellaris ARM Cortex-M3 32-bit microcontroller (20 MHz) featuring 8 KB single-cycle Flash, 2 KB SRAM, I²C, SSI/SPI, UART, and analog comparator in SOIC-28.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['lm3s102irn20c2p', 'texas', 'texas instruments', 'microcontrollers', '32-bit cortex-m3 mcus', 'soic-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"3.0 V–3.6 V"},{"label":"Current","value":"~20 mA (20 MHz)"},{"label":"Package","value":"SOIC-28"}]'::jsonb, '{"Catalog Ref":"#144","Manufacturer":"Texas Instruments","Category":"Microcontrollers","Subcategory":"32-Bit Cortex-M3 MCUs","Package":"SOIC-28","Mount Type":"SMD","Voltage":"3.0 V–3.6 V","Current":"~20 mA (20 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('pic16f913-i-so', 'PIC16F913-I/SO', 'PIC16F913-I/SO 8-Bit PIC16 LCD MCU', 'microchip', 'Microcontrollers', '8-Bit PIC16 LCD MCUs', 'Commercial', 'SOIC-28', 'SMD', false, 145, '#145', 'Sample Available', null, 'Quote via RFQ', 'nanoWatt 8-bit PIC microcontroller in SOIC-28 integrating 7 KB Flash, 256 bytes EEPROM, 5-channel 10-bit ADC, and a 60-segment LCD driver for handheld meters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['pic16f913-i/so', 'microchip', 'microcontrollers', '8-bit pic16 lcd mcus', 'soic-28', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–5.5 V"},{"label":"Current","value":"~1.4 mA (4 MHz)"},{"label":"Package","value":"SOIC-28"}]'::jsonb, '{"Catalog Ref":"#145","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"8-Bit PIC16 LCD MCUs","Package":"SOIC-28","Mount Type":"SMD","Voltage":"2.0 V–5.5 V","Current":"~1.4 mA (4 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('sst32hf164-70-4c-ek', 'SST32HF164-70-4C-EK', 'SST32HF164-70-4C-EK Parallel NOR Flash', 'sst', 'Memory ICs', 'Parallel NOR Flash', 'Commercial', 'TSOP-48', 'SMD', false, 146, '#146', 'Sample Available', null, 'Quote via RFQ', '16 Mbit (1M × 16) Multi-Purpose Flash memory with 70 ns read access time, uniform 2 KWord sectors, and fast Split-Gate SuperFlash programming for embedded systems.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-memory.jpg', array['sst32hf164-70-4c-ek', 'sst', 'sst (silicon storage technology)', 'memory ics', 'parallel nor flash', 'tsop-48', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.7 V–3.6 V"},{"label":"Current","value":"20 mA (Read) / 30 mA"},{"label":"Package","value":"TSOP-48"}]'::jsonb, '{"Catalog Ref":"#146","Manufacturer":"SST (Silicon Storage Technology)","Category":"Memory ICs","Subcategory":"Parallel NOR Flash","Package":"TSOP-48","Mount Type":"SMD","Voltage":"2.7 V–3.6 V","Current":"20 mA (Read) / 30 mA"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('n79e824arg', 'N79E824ARG', 'N79E824ARG 8-Bit 8051 Flash MCU', 'nuvoton', 'Microcontrollers', '8-Bit 8051 Flash MCUs', 'Commercial', 'LQFP-48', 'SMD', false, 147, '#147', 'Sample Available', null, 'Quote via RFQ', '4-clock 8051-core 8-bit microcontroller featuring 8 KB Flash, 10-bit ADC, 4-channel PWM, I²C/SPI/UART interfaces, and brown-out detection in LQFP-48.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['n79e824arg', 'nuvoton', 'microcontrollers', '8-bit 8051 flash mcus', 'lqfp-48', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.4 V–5.5 V"},{"label":"Current","value":"~14 mA (Run)"},{"label":"Package","value":"LQFP-48"}]'::jsonb, '{"Catalog Ref":"#147","Manufacturer":"Nuvoton","Category":"Microcontrollers","Subcategory":"8-Bit 8051 Flash MCUs","Package":"LQFP-48","Mount Type":"SMD","Voltage":"2.4 V–5.5 V","Current":"~14 mA (Run)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mcv08a-i-sn', 'MCV08A-I/SN', 'MCV08A-I/SN 8-Bit Baseline MCU', 'microchip', 'Microcontrollers', '8-Bit Baseline MCUs', 'Commercial', 'SOIC-8', 'SMD', false, 148, '#148', 'Sample Available', null, 'Quote via RFQ', 'Ultra-compact 8-bit OTP microcontroller in SOIC-8 offering 768 bytes program memory, 24 bytes RAM, internal 4 MHz oscillator, and 6 I/O pins for cost-sensitive control.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-mcu.jpg', array['mcv08a-i/sn', 'microchip', 'microcontrollers', '8-bit baseline mcus', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"2.0 V–5.5 V"},{"label":"Current","value":"~1.1 mA (4 MHz)"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#148","Manufacturer":"Microchip","Category":"Microcontrollers","Subcategory":"8-Bit Baseline MCUs","Package":"SOIC-8","Mount Type":"SMD","Voltage":"2.0 V–5.5 V","Current":"~1.1 mA (4 MHz)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('mcp6002-i-sn', 'MCP6002-I/SN', 'MCP6002-I/SN Rail-to-Rail Op-Amps', 'microchip', 'Analog ICs', 'Rail-to-Rail Op-Amps', 'Commercial', 'SOIC-8', 'SMD', false, 149, '#149', 'Sample Available', null, 'Quote via RFQ', 'Dual general-purpose low-power operational amplifier featuring rail-to-rail input/output swing, 1 MHz gain-bandwidth product, and 100 µA quiescent current in SOIC-8.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-analog.jpg', array['mcp6002-i/sn', 'microchip', 'analog ics', 'rail-to-rail op-amps', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"1.8 V–6.0 V"},{"label":"Current","value":"100 µA/ch (Quiesc.)"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#149","Manufacturer":"Microchip","Category":"Analog ICs","Subcategory":"Rail-to-Rail Op-Amps","Package":"SOIC-8","Mount Type":"SMD","Voltage":"1.8 V–6.0 V","Current":"100 µA/ch (Quiesc.)"}'::jsonb);
insert into public.products (id, part_number, name, manufacturer_id, category, subcategory, grade, package, mount, featured, node_rank, badge, sample_status, stock_qty, lead_time, summary, datasheet_note, image_url, tags, pricing_tiers, key_specs, specs) values ('ucc3813d-3', 'UCC3813D-3', 'UCC3813D-3 Current-Mode PWM IC', 'unitrode', 'Power Management', 'Current-Mode PWM ICs', 'Commercial', 'SOIC-8', 'SMD', false, 150, '#150', 'Sample Available', null, 'Quote via RFQ', 'Low-power BiCMOS high-speed current-mode PWM controller (50% max duty cycle, 8.3V/7.6V UVLO) with 1A totem-pole MOSFET gate drive for off-line forward and flyback converters.', 'Master Catalog reference — verify exact datasheet suffix parameters before high-stress design deployment.', '/images/cat-power.jpg', array['ucc3813d-3', 'unitrode', 'power management', 'current-mode pwm ics', 'soic-8', 'smd', 'commercial']::text[], '[]'::jsonb, '[{"label":"Voltage","value":"9.0 V–12 V (UVLO)"},{"label":"Current","value":"100 µA (Startup)"},{"label":"Package","value":"SOIC-8"}]'::jsonb, '{"Catalog Ref":"#150","Manufacturer":"Unitrode","Category":"Power Management","Subcategory":"Current-Mode PWM ICs","Package":"SOIC-8","Mount Type":"SMD","Voltage":"9.0 V–12 V (UVLO)","Current":"100 µA (Startup)"}'::jsonb);

insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('ADAU1701JSTZ', 'Audio DSP Processors Specifications', 'Part Number: ADAU1701JSTZ
Catalog Ref: #001
Manufacturer: Analog Devices (AD)
Category: Integrated Circuits
Subcategory: Audio DSP Processors
Package: LQFP-48 (SMD)
Voltage: 3.3 V
Current: ~47 mA (Typ)
Overview: Complete single-chip SigmaDSP 28-/56-bit audio processor featuring integrated 24-bit ADCs and DACs. Ideal for active speaker crossovers, automotive sound systems, and digital room equalization.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AD1954YSTZ', 'Audio DAC / DSP Specifications', 'Part Number: AD1954YSTZ
Catalog Ref: #002
Manufacturer: Analog Devices (AD)
Category: Integrated Circuits
Subcategory: Audio DAC / DSP
Package: LQFP-48 (SMD)
Voltage: 3.3 V / 5.0 V
Current: ~65 mA (Typ)
Overview: High-performance 3-channel audio digital-to-analog converter with embedded DSP core. Supports dynamic bass boost, multi-band EQ, and digital volume control for home theater receivers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2365FBD100', '32-Bit ARM7 MCUs Specifications', 'Part Number: LPC2365FBD100
Catalog Ref: #003
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: LQFP-100 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~45 mA (Run)
Overview: 32-bit ARM7TDMI-S microcontroller operating up to 72 MHz with 256 KB Flash, Ethernet MAC, USB 2.0 full-speed, and dual CAN channels for industrial networking gateways.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TC94A23FG-503', 'Digital Audio ICs Specifications', 'Part Number: TC94A23FG-503
Catalog Ref: #004
Manufacturer: Toshiba
Category: Integrated Circuits
Subcategory: Digital Audio ICs
Package: QFP (SMD)
Voltage: 3.3 V (Core/IO)
Current: Per Datasheet
Overview: Single-chip digital audio processor IC engineered for compressed audio decoding (MP3/WMA) and CD playback control in consumer and automotive audio head units.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TMS57002DPHA', 'Audio DSP Processors Specifications', 'Part Number: TMS57002DPHA
Catalog Ref: #005
Manufacturer: Texas Instruments
Category: Integrated Circuits
Subcategory: Audio DSP Processors
Package: QFP-80 (SMD)
Voltage: 5.0 V
Current: ~120 mA (Typ)
Overview: Dedicated Digital Audio Signal Processor (DASP) optimized for real-time reverb, parametric filtering, and multi-channel mixing in professional studio and broadcast equipment.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2114FBD64', '32-Bit ARM7 MCUs Specifications', 'Part Number: LPC2114FBD64
Catalog Ref: #006
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: LQFP-64 (SMD)
Voltage: 1.8 V / 3.3 V
Current: ~35 mA (Run)
Overview: 16/32-bit ARM7TDMI-S microcontroller featuring 128 KB high-speed embedded Flash, 16 KB SRAM, 10-bit ADC, and dual UARTs in a compact 64-pin LQFP footprint.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC9572XL-10TQG100C', 'CPLDs (3.3V) Specifications', 'Part Number: XC9572XL-10TQG100C
Catalog Ref: #007
Manufacturer: Xilinx
Category: Programmable Logic
Subcategory: CPLDs (3.3V)
Package: TQFP-100 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~30 mA (Typ)
Overview: 3.3V high-performance in-system programmable CPLD with 72 macrocells, 1,600 usable gates, and 10 ns pin-to-pin delay for fast address decoding and glue logic.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC2S30-5VQG100C', 'Spartan-II FPGAs Specifications', 'Part Number: XC2S30-5VQG100C
Catalog Ref: #008
Manufacturer: Xilinx
Category: Programmable Logic
Subcategory: Spartan-II FPGAs
Package: VQFP-100 (SMD)
Voltage: 2.5 V (Core)
Current: ~50 mA (Quiesc.)
Overview: Spartan-II series FPGA delivering 30,000 system gates, 972 logic cells, and 24 Kbits of block RAM in a 100-pin VQFP package for custom digital signal and bus interfaces.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PBH-R022-5.0%', 'Current Sense Resistors Specifications', 'Part Number: PBH-R022-5.0%
Catalog Ref: #009
Manufacturer: Isabellenhutte
Category: Passive Components
Subcategory: Current Sense Resistors
Package: SMD Shunt (SMD)
Resistance: 0.022 Ω (5%)
Current: High Current (10W)
Overview: Low-ohmic precision power shunt resistor (22 mΩ, ±5% tolerance) with low TCR alloy element for accurate current monitoring in motor drives and battery management systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('FT5761M', 'Specialty / Legacy ICs Specifications', 'Part Number: FT5761M
Catalog Ref: #010
Manufacturer: Fujitsu
Category: Integrated Circuits
Subcategory: Specialty / Legacy ICs
Package: IC Module (Module)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Genuine Fujitsu semiconductor integrated circuit designed for industrial equipment maintenance, OEM board replacement, and legacy hardware servicing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('T68X7210', 'Specialty / Legacy ICs Specifications', 'Part Number: T68X7210
Catalog Ref: #011
Manufacturer: Toshiba
Category: Integrated Circuits
Subcategory: Specialty / Legacy ICs
Package: IC Module (Module)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Toshiba application-specific integrated circuit built for embedded control, display/logic interfacing, and spare-parts repair of industrial systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('UM61512AK-15', 'Asynchronous SRAM Specifications', 'Part Number: UM61512AK-15
Catalog Ref: #012
Manufacturer: UMC
Category: Memory ICs
Subcategory: Asynchronous SRAM
Package: DIP/SOJ-32 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: ~95 mA (Active)
Overview: High-speed 64K × 8 (512 Kbit) CMOS static RAM with 15 ns access time, TTL-compatible I/O, and low standby current for cache and microprocessor buffers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('W24257AK-15', 'Asynchronous SRAM Specifications', 'Part Number: W24257AK-15
Catalog Ref: #013
Manufacturer: Winbond
Category: Memory ICs
Subcategory: Asynchronous SRAM
Package: DIP/SOJ-28 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: ~80 mA (Active)
Overview: 32K × 8 (256 Kbit) high-speed CMOS SRAM featuring 15 ns fast access speed, single 5V operation, and fully static architecture for networking and industrial boards.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('W24129AK-15', 'Asynchronous SRAM Specifications', 'Part Number: W24129AK-15
Catalog Ref: #014
Manufacturer: Winbond
Category: Memory ICs
Subcategory: Asynchronous SRAM
Package: DIP/SOJ-28 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: ~70 mA (Active)
Overview: 16K × 8 (128 Kbit) high-speed CMOS static RAM offering 15 ns access time, equal cycle/access times, and reliable non-clocked operation for DSP and MCU systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MOC3041', 'Triac Optocouplers Specifications', 'Part Number: MOC3041
Catalog Ref: #015
Manufacturer: Fairchild Semiconductor
Category: Optoelectronics
Subcategory: Triac Optocouplers
Package: DIP-6 (Through-Hole)
Voltage: 400 V (Off-State)
Current: 15 mA (IFT Trig)
Overview: Zero-crossing optoisolator triac driver with 7.5 kV peak isolation rating. Safely interfaces low-voltage logic circuits to 115V/240V AC loads, solenoids, and heaters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TL082ACN', 'JFET Op-Amps Specifications', 'Part Number: TL082ACN
Catalog Ref: #016
Manufacturer: STMicroelectronics (STM)
Category: Analog ICs
Subcategory: JFET Op-Amps
Package: DIP-8 (Through-Hole)
Voltage: ±3.5 V to ±18 V
Current: 1.4 mA/ch (Supply)
Overview: Dual high-speed JFET-input operational amplifier featuring 13 V/µs slew rate, 3 MHz bandwidth, and ultra-low input bias current for audio preamps and active filters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MAD1103P', 'Monolithic Diode Arrays Specifications', 'Part Number: MAD1103P
Catalog Ref: #017
Manufacturer: Motorola (MOT)
Category: Discrete Semis
Subcategory: Monolithic Diode Arrays
Package: DIP-14 (Through-Hole)
Voltage: 75 V (VRRM)
Current: 200 mA (IF)
Overview: Monolithic high-speed switching diode array in a 14-pin DIP package, providing matched forward voltage drops for bus clamping, core memory, and logic steering.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('HCNR201', 'Analog Optocouplers Specifications', 'Part Number: HCNR201
Catalog Ref: #018
Manufacturer: Avago Technologies
Category: Optoelectronics
Subcategory: Analog Optocouplers
Package: DIP-8 (Through-Hole)
Voltage: 1414 Vpeak (Viso)
Current: 20 mA (IF Max)
Overview: High-linearity analog optocoupler with dual matched photodiodes achieving 0.01% nonlinearity. Engineered for isolated DC/AC voltage sensing and industrial 4–20 mA loops.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('DS12887A+', 'Real-Time Clock Modules Specifications', 'Part Number: DS12887A+
Catalog Ref: #019
Manufacturer: Dallas Semiconductor
Category: Clock & Timing
Subcategory: Real-Time Clock Modules
Package: EDIP-24 (Through-Hole)
Voltage: 4.5 V–5.5 V
Current: ~15 mA (Active)
Overview: Self-contained Real-Time Clock (RTC) module with built-in 32.768 kHz crystal, lithium energy source, and 114 bytes of NV SRAM for industrial PCs and instrumentation.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AMP01BIFX', 'Instrumentation Amps Specifications', 'Part Number: AMP01BIFX
Catalog Ref: #020
Manufacturer: PMI (Precision Monolithics)
Category: Analog ICs
Subcategory: Instrumentation Amps
Package: DIP-18 (Through-Hole)
Voltage: ±4.5 V to ±18 V
Current: 50 mA (Out Drive)
Overview: Low-noise precision instrumentation amplifier with programmable gain (0.1 to 10,000) and high capacitive load drive for strain gauges, thermocouples, and medical sensors.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('CDM6116AEZ', 'CMOS Static RAM Specifications', 'Part Number: CDM6116AEZ
Catalog Ref: #021
Manufacturer: RCA
Category: Memory ICs
Subcategory: CMOS Static RAM
Package: DIP-24 (Through-Hole)
Voltage: 4.5 V–5.5 V
Current: ~35 mA (Active)
Overview: 2,048-word × 8-bit (16 Kbit) low-power CMOS static RAM with battery-backup data retention capability for legacy microprocessor systems and industrial controllers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('CDP1852CDZ', 'Parallel I/O Ports Specifications', 'Part Number: CDP1852CDZ
Catalog Ref: #022
Manufacturer: RCA
Category: Interface ICs
Subcategory: Parallel I/O Ports
Package: DIP-24 (Through-Hole)
Voltage: 4.0 V–10.5 V
Current: Low CMOS Quiesc.
Overview: CMOS 8-bit mode-programmable input/output port IC with service-request handshake logic, designed for CDP1802/1800 series microprocessors and parallel bus expansion.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MAX3241EAI+', 'RS-232 Transceivers Specifications', 'Part Number: MAX3241EAI+
Catalog Ref: #023
Manufacturer: Maxim Integrated
Category: Interface ICs
Subcategory: RS-232 Transceivers
Package: SSOP-28 (SMD)
Voltage: 3.0 V–5.5 V
Current: 0.3 mA (Supply)
Overview: 3V–5.5V multichannel RS-232 transceiver (3 drivers / 5 receivers) with ±15 kV ESD protection and AutoShutdown Plus power saving for serial ports and POS terminals.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('NE571N', 'Audio Compandors Specifications', 'Part Number: NE571N
Catalog Ref: #024
Manufacturer: Philips Semiconductors
Category: Analog ICs
Subcategory: Audio Compandors
Package: DIP-16 (Through-Hole)
Voltage: 6.0 V–24 V
Current: ~3.5 mA (Supply)
Overview: Dual gain-control compandor IC containing two independent full-wave rectifiers, variable gain cells, and op-amps for dynamic range compression and noise reduction.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TLP621-4', 'Quad Phototransistor Specifications', 'Part Number: TLP621-4
Catalog Ref: #025
Manufacturer: Toshiba
Category: Optoelectronics
Subcategory: Quad Phototransistor
Package: DIP-16 (Through-Hole)
Voltage: 55 V (VCEO) / 5kV
Current: 50 mA (IC Max)
Overview: Quad-channel phototransistor optocoupler in a 16-pin DIP providing 5,000 Vrms isolation between high-density PLC digital I/O channels and controller logic.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PC817-4', 'Quad Phototransistor Specifications', 'Part Number: PC817-4
Catalog Ref: #026
Manufacturer: Sharp
Category: Optoelectronics
Subcategory: Quad Phototransistor
Package: DIP-16 (Through-Hole)
Voltage: 35 V (VCEO) / 5kV
Current: 50 mA (IC Max)
Overview: High-density 4-channel DIP optocoupler integrating four GaAs infrared LEDs and phototransistors for compact galvanic signal isolation in power supplies and controllers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('NM27C128Q-150', 'UV EPROM (128K) Specifications', 'Part Number: NM27C128Q-150
Catalog Ref: #027
Manufacturer: National Semiconductor (NSC)
Category: Memory ICs
Subcategory: UV EPROM (128K)
Package: CDIP-28 (Through-Hole)
Voltage: 5.0 V (Read)
Current: ~30 mA (Active)
Overview: 128 Kbit (16K × 8) UV-erasable CMOS EPROM with 150 ns read access time and quartz window, designed for non-volatile firmware storage in embedded boards.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('NM27C128-150-DC12.5V', 'EPROM (128K) Specifications', 'Part Number: NM27C128-150-DC12.5V
Catalog Ref: #028
Manufacturer: National Semiconductor (NSC)
Category: Memory ICs
Subcategory: EPROM (128K)
Package: DIP-28 (Through-Hole)
Voltage: 5.0 V / 12.5 V VPP
Current: ~30 mA (Read)
Overview: 128 Kbit (16K × 8) CMOS EPROM featuring 150 ns access speed and 12.5V VPP programming voltage support for legacy industrial machinery and arcade/retro repair.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MCR908JL3ECDWE', '8-Bit HC08 MCUs Specifications', 'Part Number: MCR908JL3ECDWE
Catalog Ref: #029
Manufacturer: Freescale
Category: Microcontrollers
Subcategory: 8-Bit HC08 MCUs
Package: SOIC-28 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~15 mA (Run)
Overview: 8-bit M68HC08 microcontroller with 4 KB Flash memory, 128 bytes RAM, 12-channel 8-bit ADC, and timers in a 28-pin SOIC package for appliance and sensor control.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC9572-15PCG84C', 'CPLDs (5.0V) Specifications', 'Part Number: XC9572-15PCG84C
Catalog Ref: #030
Manufacturer: Xilinx
Category: Programmable Logic
Subcategory: CPLDs (5.0V)
Package: PLCC-84 (SMD)
Voltage: 4.75 V–5.25 V
Current: ~65 mA (Typ)
Overview: 5V in-system programmable CPLD featuring 72 macrocells, 15 ns pin-to-pin delay, and 69 user I/O pins in a socketable PLCC-84 commercial-temperature package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC9572-15PCG84I', 'CPLDs (5.0V Ind.) Specifications', 'Part Number: XC9572-15PCG84I
Catalog Ref: #031
Manufacturer: Xilinx
Category: Programmable Logic
Subcategory: CPLDs (5.0V Ind.)
Package: PLCC-84 (SMD)
Voltage: 4.5 V–5.5 V
Current: ~65 mA (Typ)
Overview: Industrial-grade (-40°C to +85°C) 5V in-system programmable CPLD with 72 macrocells and 15 ns propagation speed in an 84-pin PLCC package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EF68B40P', 'Programmable Timers Specifications', 'Part Number: EF68B40P
Catalog Ref: #032
Manufacturer: STMicroelectronics (STM)
Category: Clock & Timing
Subcategory: Programmable Timers
Package: DIP-28 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~100 mA (Max)
Overview: 2 MHz Programmable Timer Module (PTM) containing three independent 16-bit binary counters with gated clocks for frequency generation and pulse-width measurement.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC68B40P', 'Programmable Timers Specifications', 'Part Number: MC68B40P
Catalog Ref: #033 (also listed as #107 in Master Catalog)
Manufacturer: Motorola (MOT)
Category: Clock & Timing
Subcategory: Programmable Timers
Package: DIP-28 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~100 mA (Max)
Overview: Motorola 2 MHz triple 16-bit programmable timer module (PTM) compatible with M6800 bus architectures for industrial event counting, PWM generation, frequency synthesis, and interval timing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC68HC40CP', 'CMOS Timers Specifications', 'Part Number: MC68HC40CP
Catalog Ref: #034
Manufacturer: Motorola (MOT)
Category: Clock & Timing
Subcategory: CMOS Timers
Package: DIP-28 (Through-Hole)
Voltage: 3.0 V–6.0 V
Current: ~10 mA (Max)
Overview: Low-power HCMOS version of the 6840 programmable timer module offering three 16-bit counters, wide supply voltage range, and drop-in bus compatibility.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC34060AP', 'PWM Controllers Specifications', 'Part Number: MC34060AP
Catalog Ref: #035
Manufacturer: Motorola (MOT)
Category: Power Management
Subcategory: PWM Controllers
Package: DIP-14 (Through-Hole)
Voltage: 7.0 V–40 V
Current: 200 mA (Out Sink)
Overview: Switchmode pulse-width modulation (PWM) control circuit with on-chip 5V reference, error amplifiers, and adjustable dead-time control for DC-DC converters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LT1008CN8', 'Precision Op-Amps Specifications', 'Part Number: LT1008CN8
Catalog Ref: #036
Manufacturer: Linear Technology (LT)
Category: Analog ICs
Subcategory: Precision Op-Amps
Package: DIP-8 (Through-Hole)
Voltage: ±2.0 V to ±20 V
Current: 0.38 mA (Supply)
Overview: Universal precision operational amplifier featuring 30 pA input bias current, 120 µV max offset voltage, and low power draw for photodiode and pH sensor amplifiers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LT1001CN8', 'Precision Op-Amps Specifications', 'Part Number: LT1001CN8
Catalog Ref: #037
Manufacturer: Linear Technology (LT)
Category: Analog ICs
Subcategory: Precision Op-Amps
Package: DIP-8 (Through-Hole)
Voltage: ±3.0 V to ±20 V
Current: 1.5 mA (Supply)
Overview: Ultra-low offset voltage (60 µV max) and low-drift precision operational amplifier engineered for bridge transducers, precision integrators, and laboratory test gear.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('DAC811BH', '12-Bit DACs Specifications', 'Part Number: DAC811BH
Catalog Ref: #038
Manufacturer: Burr-Brown (BB)
Category: Data Converters
Subcategory: 12-Bit DACs
Package: CDIP-28 (Through-Hole)
Voltage: ±12 V to ±15 V
Current: ±5 mA (Out Drive)
Overview: Complete 12-bit microprocessor-compatible digital-to-analog converter with double-buffered latches, buried Zener reference, and fast-settling output op-amp.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TIBPAL20L8-25CNT', 'PAL Devices Specifications', 'Part Number: TIBPAL20L8-25CNT
Catalog Ref: #039
Manufacturer: Texas Instruments
Category: Programmable Logic
Subcategory: PAL Devices
Package: DIP-24 (Through-Hole)
Voltage: 4.75 V–5.25 V
Current: 180 mA (ICC Max)
Overview: High-speed 20-input, 8-output Programmable Array Logic (PAL) device with 25 ns propagation delay for replacing discrete TTL logic gates in legacy systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC17S30LPC', 'FPGA Config PROMs Specifications', 'Part Number: XC17S30LPC
Catalog Ref: #040
Manufacturer: Xilinx
Category: Memory ICs
Subcategory: FPGA Config PROMs
Package: DIP-8 (Through-Hole)
Voltage: 3.0 V–3.6 V
Current: ~10 mA (Active)
Overview: 3.3V low-power serial configuration PROM engineered to automatically load configuration bitstreams into Xilinx Spartan-XL and Spartan-II FPGAs on power-up.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('XC17S30PC', 'FPGA Config PROMs Specifications', 'Part Number: XC17S30PC
Catalog Ref: #041
Manufacturer: Xilinx
Category: Memory ICs
Subcategory: FPGA Config PROMs
Package: DIP-8 (Through-Hole)
Voltage: 4.75 V–5.25 V
Current: ~10 mA (Active)
Overview: 5V one-time programmable (OTP) serial configuration PROM providing simple, reliable non-volatile bitstream storage for Spartan series FPGAs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('P87C766BDR', '8-Bit 8051 MCUs Specifications', 'Part Number: P87C766BDR
Catalog Ref: #042
Manufacturer: Philips Semiconductors
Category: Microcontrollers
Subcategory: 8-Bit 8051 MCUs
Package: SOIC-24 (SMD)
Voltage: 4.5 V–5.5 V
Current: ~20 mA (Active)
Overview: 80C51-architecture 8-bit microcontroller with 2 KB OTP EPROM, I²C serial interface, PWM outputs, and analog comparators in a 24-pin SOIC package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('R65C02P2', '8-Bit CPUs Specifications', 'Part Number: R65C02P2
Catalog Ref: #043
Manufacturer: Rockwell
Category: Microprocessors
Subcategory: 8-Bit CPUs
Package: DIP-40 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~8 mA (2 MHz)
Overview: Enhanced 2 MHz CMOS 8-bit microprocessor featuring expanded instruction set, low power consumption, and full compatibility with 6502-based industrial and vintage systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('HD6321P', 'Peripheral Adapters Specifications', 'Part Number: HD6321P
Catalog Ref: #044
Manufacturer: Hitachi
Category: Interface ICs
Subcategory: Peripheral Adapters
Package: DIP-40 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~10 mA (Max)
Overview: CMOS Peripheral Interface Adapter (PIA) offering two 8-bit bidirectional parallel I/O ports and four interrupt/handshake control lines for 6300/6800 bus systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('P8049AH', '8-Bit MCS-48 MCUs Specifications', 'Part Number: P8049AH
Catalog Ref: #045
Manufacturer: Intel
Category: Microcontrollers
Subcategory: 8-Bit MCS-48 MCUs
Package: DIP-40 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: ~65 mA (Active)
Overview: Classic HMOS-II 8-bit single-chip microcontroller (MCS-48 family) integrating 2 KB mask ROM, 128 bytes RAM, 27 I/O lines, and an 8-bit timer/event counter.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('D82C55AC-2', 'Programmable I/O (PPI) Specifications', 'Part Number: D82C55AC-2
Catalog Ref: #046
Manufacturer: NEC
Category: Interface ICs
Subcategory: Programmable I/O (PPI)
Package: DIP-40 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: 2.5 mA (Out Sink)
Overview: High-speed CMOS Programmable Peripheral Interface (PPI) providing 24 programmable I/O pins across three 8-bit ports for microprocessor I/O expansion.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PC901922FN', 'Specialty / Custom ICs Specifications', 'Part Number: PC901922FN
Catalog Ref: #047
Manufacturer: Motorola (MOT)
Category: Integrated Circuits
Subcategory: Specialty / Custom ICs
Package: PLCC (SMD)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Motorola OEM/custom semiconductor integrated circuit in PLCC form factor, supplied for industrial board refurbishment and legacy equipment maintenance.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('CY7C199-15VC', 'High-Speed SRAM Specifications', 'Part Number: CY7C199-15VC
Catalog Ref: #048
Manufacturer: Cypress Semiconductor
Category: Memory ICs
Subcategory: High-Speed SRAM
Package: SOJ-28 (SMD)
Voltage: 4.5 V–5.5 V
Current: ~85 mA (Active)
Overview: 32K × 8 (256 Kbit) high-speed CMOS static RAM with 15 ns access time, automatic power-down when deselected, and compact 28-pin SOJ footprint.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('S29CL016J0MQFM033', 'NOR Flash Memory Specifications', 'Part Number: S29CL016J0MQFM033
Catalog Ref: #049
Manufacturer: Spansion
Category: Memory ICs
Subcategory: NOR Flash Memory
Package: PQFP-80 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~25 mA (Read)
Overview: 16 Mbit (512K × 32) burst-mode MirrorBit NOR Flash memory designed for high-reliability automotive engine control units and industrial embedded systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PEF4364TV2.1', 'Telecom Line ICs Specifications', 'Part Number: PEF4364TV2.1
Catalog Ref: #050
Manufacturer: Lantiq
Category: Communication ICs
Subcategory: Telecom Line ICs
Package: TQFP (SMD)
Voltage: 3.3 V (Core)
Current: Per Datasheet
Overview: Lantiq subscriber line interface and voice-processing IC engineered for VoIP gateways, PBX switches, and central-office telecommunications line cards.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MPC5565MZQ132', '32-Bit Power Arch. Specifications', 'Part Number: MPC5565MZQ132
Catalog Ref: #051
Manufacturer: Freescale
Category: Microcontrollers
Subcategory: 32-Bit Power Arch.
Package: BGA-416 (SMD)
Voltage: 1.5 V / 3.3 V / 5 V
Current: ~300 mA (Max)
Overview: 32-bit Power Architecture automotive MCU running at 132 MHz with 2 MB Flash, eTPU timer coprocessor, FlexCAN, and 12-bit ADC for engine and transmission control.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('FZL4146G GEG', 'Telecom / Industrial Specifications', 'Part Number: FZL4146G GEG
Catalog Ref: #052
Manufacturer: Infineon
Category: Communication ICs
Subcategory: Telecom / Industrial
Package: SMD IC (SMD)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Infineon industrial and telecommunications semiconductor IC suited for OEM production runs and network infrastructure board maintenance.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PEB3265F-V1.5', 'Telecom Signal ICs Specifications', 'Part Number: PEB3265F-V1.5
Catalog Ref: #053
Manufacturer: Infineon
Category: Communication ICs
Subcategory: Telecom Signal ICs
Package: MQFP (SMD)
Voltage: 3.3 V / 5.0 V
Current: Per Datasheet
Overview: Infineon subscriber line interface and signal conditioning IC designed for digital PBX exchanges, ISDN terminals, and telecom carrier equipment.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PEF4268F-V1.2', 'SLIC / Codec ICs Specifications', 'Part Number: PEF4268F-V1.2
Catalog Ref: #054
Manufacturer: Infineon
Category: Communication ICs
Subcategory: SLIC / Codec ICs
Package: MQFP (SMD)
Voltage: 3.3 V (Digital)
Current: Per Datasheet
Overview: Integrated SLIC and voice codec controller IC enabling low-power analog telephone line interfacing in enterprise telephony and broadband routers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MUR220G', 'Ultrafast Rectifiers Specifications', 'Part Number: MUR220G
Catalog Ref: #055
Manufacturer: ON Semiconductor
Category: Discrete Semis
Subcategory: Ultrafast Rectifiers
Package: DO-15 (Through-Hole)
Voltage: 200 V (VRRM)
Current: 2.0 A (IF Avg)
Overview: Ultrafast recovery power rectifier diode (25 ns trr, 200V, 2A) in axial DO-15 package, ideal for freewheeling diodes, inverters, and high-frequency SMPS output stages.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC79L12ACPG', 'Negative Linear Regs Specifications', 'Part Number: MC79L12ACPG
Catalog Ref: #056
Manufacturer: ON Semiconductor
Category: Power Management
Subcategory: Negative Linear Regs
Package: TO-92 (Through-Hole)
Voltage: -12 V Out (-35V In)
Current: 100 mA (Max)
Overview: Fixed -12V negative linear voltage regulator (±5% tolerance) delivering up to 100 mA with internal thermal shutdown and current limiting for analog op-amp rails.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC78L12ACPG', 'Positive Linear Regs Specifications', 'Part Number: MC78L12ACPG
Catalog Ref: #057
Manufacturer: ON Semiconductor
Category: Power Management
Subcategory: Positive Linear Regs
Package: TO-92 (Through-Hole)
Voltage: +12 V Out (35V In)
Current: 100 mA (Max)
Overview: Fixed +12V positive three-terminal linear voltage regulator in compact TO-92 package with safe-area compensation for local on-card regulation.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('DS2E-S-DC12V', 'Signal Relays (DPDT) Specifications', 'Part Number: DS2E-S-DC12V
Catalog Ref: #058
Manufacturer: NAIS (Panasonic)
Category: Electromechanical
Subcategory: Signal Relays (DPDT)
Package: DIP Relay (Through-Hole)
Voltage: 12 VDC Coil
Current: 2.0 A (Contact)
Overview: Compact sealed DPDT (2 Form C) miniature signal relay with 12V DC coil, gold-clad silver contacts, and high sensitivity for telecom and measurement switching.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PIC16C54B/JW', '8-Bit PIC16 MCUs Specifications', 'Part Number: PIC16C54B/JW
Catalog Ref: #059
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 8-Bit PIC16 MCUs
Package: CDIP-18 (Through-Hole)
Voltage: 3.0 V–5.5 V
Current: ~2 mA (4 MHz)
Overview: 8-bit CMOS microcontroller in a UV-erasable ceramic windowed DIP-18 package with 512 × 12 EPROM program memory, 25 bytes RAM, and 12 bidirectional I/O pins.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('C80287XL', 'Math Coprocessors Specifications', 'Part Number: C80287XL
Catalog Ref: #060
Manufacturer: Intel
Category: Microprocessors
Subcategory: Math Coprocessors
Package: CDIP-40 (Through-Hole)
Voltage: 5.0 V ± 10%
Current: ~50 mA (Max)
Overview: CHMOS III 80287XL floating-point math coprocessor supporting IEEE 754 arithmetic, trigonometric, and logarithmic operations for 80286 industrial computers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('51190115-114', 'Honeywell OEM Parts Specifications', 'Part Number: 51190115-114
Catalog Ref: #061
Manufacturer: Honeywell
Category: Industrial Control
Subcategory: Honeywell OEM Parts
Package: OEM Part (Module)
Voltage: Per OEM Spec
Current: Per OEM Spec
Overview: Original Honeywell industrial process control replacement component/IC engineered for TDC/Experion DCS hardware maintenance and plant uptime continuity.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('51190115-122', 'Honeywell OEM Parts Specifications', 'Part Number: 51190115-122
Catalog Ref: #062
Manufacturer: Honeywell
Category: Industrial Control
Subcategory: Honeywell OEM Parts
Package: OEM Part (Module)
Voltage: Per OEM Spec
Current: Per OEM Spec
Overview: Genuine Honeywell automation spare semiconductor/module designed for direct service replacement in compatible Honeywell industrial control assemblies.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('ST70-27F-7072', 'Power Semiconductors Specifications', 'Part Number: ST70-27F-7072
Catalog Ref: #063
Manufacturer: Shindengen
Category: Discrete Semis
Subcategory: Power Semiconductors
Package: Power Pkg (Module)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Shindengen high-reliability power semiconductor device engineered for industrial power conversion, rectification, and inverter stage maintenance.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PS9505-AX', 'Gate Drive Optos Specifications', 'Part Number: PS9505-AX
Catalog Ref: #064
Manufacturer: Renesas
Category: Optoelectronics
Subcategory: Gate Drive Optos
Package: DIP-8 (Through-Hole)
Voltage: 15 V–30 V (VCC)
Current: ±2.5 A (Peak Out)
Overview: High-speed 2.5A output current IGBT and power MOSFET gate drive optocoupler featuring 5,000 Vrms isolation and 15 kV/µs common-mode transient immunity.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC34163P', 'Switching Regulators Specifications', 'Part Number: MC34163P
Catalog Ref: #065
Manufacturer: Motorola (MOT)
Category: Power Management
Subcategory: Switching Regulators
Package: DIP-16 (Through-Hole)
Voltage: 2.5 V–40 V In
Current: 3.4 A (Switch Max)
Overview: Monolithic 3.4A peak switch-current DC-DC converter IC supporting step-down (buck), step-up (boost), and voltage-inverting topologies with minimal external parts.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MW4IC915NB', 'RF Power Amplifiers Specifications', 'Part Number: MW4IC915NB
Catalog Ref: #066
Manufacturer: Freescale
Category: RF & Wireless
Subcategory: RF Power Amplifiers
Package: RF Flange (Module)
Voltage: 26 V–28 V (VDD)
Current: ~15 W RF Out
Overview: Wideband 2-stage LDMOS RF power integrated circuit (700–1000 MHz) delivering high gain and linearity for cellular base station driver and transmitter stages.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SW7IC2220GN', 'RF Power Amplifiers Specifications', 'Part Number: SW7IC2220GN
Catalog Ref: #067
Manufacturer: Freescale
Category: RF & Wireless
Subcategory: RF Power Amplifiers
Package: RF QFN/SO (SMD)
Voltage: 28 V (VDD)
Current: ~20 W RF Out
Overview: High-efficiency 2.1–2.2 GHz LDMOS RF power amplifier IC engineered for W-CDMA/LTE wireless infrastructure transmitters and repeater amplifier modules.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('IRFB3806PBF', 'N-Channel MOSFETs Specifications', 'Part Number: IRFB3806PBF
Catalog Ref: #068
Manufacturer: International Rectifier (IR)
Category: Discrete Semis
Subcategory: N-Channel MOSFETs
Package: TO-220AB (Through-Hole)
Voltage: 60 V (VDSS)
Current: 43 A (ID Cont.)
Overview: HEXFET N-channel power MOSFET featuring ultra-low 12.6 mΩ RDS(on), 60V breakdown, and 43A continuous drain current for high-efficiency synchronous rectification and motor drives.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('CLC016AJQ', 'Data Retimers / CDR Specifications', 'Part Number: CLC016AJQ
Catalog Ref: #069
Manufacturer: National Semiconductor (NSC)
Category: Communication ICs
Subcategory: Data Retimers / CDR
Package: CDIP-16 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~95 mA (Supply)
Overview: High-speed multi-rate data retimer and clock-recovery IC supporting data rates up to 400 Mbps for serial digital video (SDI) and telecommunication transmission links.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SW7IC2040GNR1', 'RF Power Amplifiers Specifications', 'Part Number: SW7IC2040GNR1
Catalog Ref: #070
Manufacturer: Freescale
Category: RF & Wireless
Subcategory: RF Power Amplifiers
Package: RF QFN/SO (SMD)
Voltage: 28 V (VDD)
Current: ~40 W RF Out
Overview: Integrated 2-stage LDMOS RF power amplifier (1.8–2.0 GHz) built for PCS/GSM cellular base station transmitters and high-gain RF amplification.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SM8S36AHE3/2D', 'Automotive TVS Diodes Specifications', 'Part Number: SM8S36AHE3/2D
Catalog Ref: #071
Manufacturer: Vishay
Category: Circuit Protection
Subcategory: Automotive TVS Diodes
Package: DO-218AB (SMD)
Voltage: 36 V (VRWM)
Current: 114 A (IPPM Surge)
Overview: AEC-Q101 automotive-grade 6,600W unidirectional Transient Voltage Suppressor (TVS) diode protecting 24V vehicle electronics against high-energy load dump surges.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SN74HC4851QPWRSV', 'Analog Multiplexers Specifications', 'Part Number: SN74HC4851QPWRSV
Catalog Ref: #072
Manufacturer: Texas Instruments
Category: Analog ICs
Subcategory: Analog Multiplexers
Package: TSSOP-16 (SMD)
Voltage: 2.0 V–6.0 V
Current: ±25 mA (Switch)
Overview: Automotive-qualified 8-channel analog multiplexer/demultiplexer featuring built-in injection-current control to prevent channel crosstalk when inputs exceed VCC.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('M95256-WMN6TP', 'Serial SPI EEPROM Specifications', 'Part Number: M95256-WMN6TP
Catalog Ref: #073
Manufacturer: STMicroelectronics (STM)
Category: Memory ICs
Subcategory: Serial SPI EEPROM
Package: SOIC-8 (SMD)
Voltage: 2.5 V–5.5 V
Current: 3 mA (Write/Read)
Overview: 256 Kbit (32K × 8) serial SPI bus EEPROM supporting up to 20 MHz clock speed, 64-byte page write, and over 4 million write cycles for calibration and configuration data.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SP8604B', 'RF Frequency Dividers Specifications', 'Part Number: SP8604B
Catalog Ref: #074
Manufacturer: Plessey
Category: RF & Wireless
Subcategory: RF Frequency Dividers
Package: DIP-8 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~55 mA (Supply)
Overview: High-frequency ECL divide-by-10/11 dual-modulus prescaler IC operating up to 1.2 GHz for PLL frequency synthesizers, radio transceivers, and frequency counters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SP8659A', 'RF Prescaler ICs Specifications', 'Part Number: SP8659A
Catalog Ref: #075
Manufacturer: Plessey
Category: RF & Wireless
Subcategory: RF Prescaler ICs
Package: DIP-16 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~45 mA (Supply)
Overview: High-speed programmable divider/prescaler integrated circuit used in VHF/UHF communication synthesizers, radar systems, and RF test instrumentation.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('X9241MS', 'Digital Potentiometers Specifications', 'Part Number: X9241MS
Catalog Ref: #076
Manufacturer: Xicor
Category: Data Converters
Subcategory: Digital Potentiometers
Package: SOIC-24 (SMD)
Voltage: 5.0 V ± 10%
Current: 3 mA (Active)
Overview: Quad 64-tap digitally controlled potentiometer (XDCP) with 2-wire I²C serial interface and non-volatile EEPROM wiper storage for automated circuit calibration.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('IR2101S', 'MOSFET/IGBT Drivers Specifications', 'Part Number: IR2101S
Catalog Ref: #077
Manufacturer: International Rectifier (IR)
Category: Power Management
Subcategory: MOSFET/IGBT Drivers
Package: SOIC-8 (SMD)
Voltage: 10 V–20 V (600V Off)
Current: 130 mA / 270 mA
Overview: High-voltage, high-speed half-bridge power MOSFET and IGBT gate driver with independent high- and low-side referenced output channels up to +600V bootstrap offset.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('BSM30-1822', 'Specialty / OEM ICs Specifications', 'Part Number: BSM30-1822
Catalog Ref: #078
Manufacturer: Fujitsu
Category: Integrated Circuits
Subcategory: Specialty / OEM ICs
Package: IC Module (Module)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: Fujitsu electronic component/module engineered for industrial hardware repair, legacy system maintenance, and OEM replacement inventory.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SAB80C517A-N18-T3', '8-Bit 8051 MCUs Specifications', 'Part Number: SAB80C517A-N18-T3
Catalog Ref: #079
Manufacturer: Infineon
Category: Microcontrollers
Subcategory: 8-Bit 8051 MCUs
Package: PLCC-84 (SMD)
Voltage: 4.5 V–5.5 V
Current: ~45 mA (18 MHz)
Overview: 18 MHz 8051-core 8-bit CMOS microcontroller featuring 32 KB ROM, 2 KB XRAM, 32-bit hardware multiply/divide unit, 12-channel ADC, and 9 I/O ports in PLCC-84.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EPM3128ATC144-10N', 'MAX 3000A CPLDs Specifications', 'Part Number: EPM3128ATC144-10N
Catalog Ref: #080
Manufacturer: Altera
Category: Programmable Logic
Subcategory: MAX 3000A CPLDs
Package: TQFP-144 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~40 mA (Typ)
Overview: MAX 3000A 3.3V EEPROM-based CPLD delivering 128 macrocells, 2,500 usable gates, 10 ns pin-to-pin delay, and 96 user I/Os in a 144-pin TQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LC4256V75TN144-10I', 'ispMACH 4000V CPLDs Specifications', 'Part Number: LC4256V75TN144-10I
Catalog Ref: #081
Manufacturer: Lattice Semiconductor
Category: Programmable Logic
Subcategory: ispMACH 4000V CPLDs
Package: TQFP-144 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~35 mA (Typ)
Overview: Industrial-temperature ispMACH 4000V 3.3V SuperFAST CPLD offering 256 macrocells, 7.5 ns / 10 ns speed grade, and 96 I/Os in TQFP-144 for industrial logic control.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LC4064V75TN100-10I', 'ispMACH 4000V CPLDs Specifications', 'Part Number: LC4064V75TN100-10I
Catalog Ref: #082
Manufacturer: Lattice Semiconductor
Category: Programmable Logic
Subcategory: ispMACH 4000V CPLDs
Package: TQFP-100 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~15 mA (Typ)
Overview: Low-power 3.3V ispMACH 4000V CPLD with 64 macrocells, 5V-tolerant I/O pins, and industrial temperature rating (-40°C to +85°C) in a 100-pin TQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EPM7128AETC100-10N', 'MAX 7000AE CPLDs Specifications', 'Part Number: EPM7128AETC100-10N
Catalog Ref: #083
Manufacturer: Altera
Category: Programmable Logic
Subcategory: MAX 7000AE CPLDs
Package: TQFP-100 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~45 mA (Typ)
Overview: MAX 7000AE 3.3V high-density CPLD providing 128 macrocells, 2,500 usable gates, 10 ns logic delay, and MultiVolt I/O compatibility in TQFP-100.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1K50QC208-3N', 'ACEX 1K FPGAs Specifications', 'Part Number: EP1K50QC208-3N
Catalog Ref: #084
Manufacturer: Altera
Category: Programmable Logic
Subcategory: ACEX 1K FPGAs
Package: QFP-208 (SMD)
Voltage: 2.5 V (Core) / 3.3V
Current: ~60 mA (Typ)
Overview: ACEX 1K SRAM-based FPGA offering 50,000 typical gates, 2,880 logic elements, and 40,960 RAM bits in a 208-pin PQFP package for telecom and data processing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LC4128V75TN144-10I', 'ispMACH 4000V CPLDs Specifications', 'Part Number: LC4128V75TN144-10I
Catalog Ref: #085
Manufacturer: Lattice Semiconductor
Category: Programmable Logic
Subcategory: ispMACH 4000V CPLDs
Package: TQFP-144 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~25 mA (Typ)
Overview: ispMACH 4000V 3.3V CPLD with 128 macrocells, JTAG in-system programmability, and industrial temperature range in a 144-pin TQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LCMXO1200C3FTN256C', 'MachXO Crossover PLDs Specifications', 'Part Number: LCMXO1200C3FTN256C
Catalog Ref: #086
Manufacturer: Lattice Semiconductor
Category: Programmable Logic
Subcategory: MachXO Crossover PLDs
Package: FTBGA-256 (SMD)
Voltage: 1.8 V / 2.5 V / 3.3V
Current: ~20 mA (Typ)
Overview: MachXO non-volatile, instant-on crossover PLD with 1,200 LUTs, embedded Flash configuration memory, and 211 user I/Os in a 256-ball FTBGA package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1C6F256C8N', 'Cyclone FPGAs Specifications', 'Part Number: EP1C6F256C8N
Catalog Ref: #087
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Cyclone FPGAs
Package: FBGA-256 (SMD)
Voltage: 1.5 V (Core) / 3.3V
Current: ~80 mA (Typ)
Overview: Cyclone series FPGA featuring 5,980 logic elements, 92,160 bits of M4K embedded RAM, and 2 PLLs in a 256-ball FineLine BGA for embedded Nios soft-processor systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LC4512V75FTN256-10I', 'ispMACH 4000V CPLDs Specifications', 'Part Number: LC4512V75FTN256-10I
Catalog Ref: #088
Manufacturer: Lattice Semiconductor
Category: Programmable Logic
Subcategory: ispMACH 4000V CPLDs
Package: FTBGA-256 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~55 mA (Typ)
Overview: High-density ispMACH 4000V 3.3V CPLD integrating 512 macrocells and 208 user I/O pins in a 256-ball FTBGA industrial-temperature package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EPM570F256C5N', 'MAX II CPLDs Specifications', 'Part Number: EPM570F256C5N
Catalog Ref: #089
Manufacturer: Altera
Category: Programmable Logic
Subcategory: MAX II CPLDs
Package: FBGA-256 (SMD)
Voltage: 2.5 V / 3.3 V
Current: ~12 mA (Static)
Overview: MAX II non-volatile instant-on CPLD with 570 logic elements (440 macrocells), 8 Kbits user Flash memory, and 160 user I/Os in a 256-ball FineLine BGA.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1C12F324C8N', 'Cyclone FPGAs Specifications', 'Part Number: EP1C12F324C8N
Catalog Ref: #090
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Cyclone FPGAs
Package: FBGA-324 (SMD)
Voltage: 1.5 V (Core) / 3.3V
Current: ~120 mA (Typ)
Overview: Cyclone FPGA providing 12,060 logic elements, 239,616 bits of embedded RAM, and 249 user I/O pins in a 324-ball FBGA for cost-sensitive high-volume digital designs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1C4F400C8N', 'Cyclone FPGAs Specifications', 'Part Number: EP1C4F400C8N
Catalog Ref: #091
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Cyclone FPGAs
Package: FBGA-400 (SMD)
Voltage: 1.5 V (Core) / 3.3V
Current: ~65 mA (Typ)
Overview: Cyclone FPGA with 4,000 logic elements, 78 Kbits of RAM, and 301 user I/Os in a 400-ball FBGA package, ideal for wide parallel bus bridging and I/O expansion.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1C20F400C8N', 'Cyclone FPGAs Specifications', 'Part Number: EP1C20F400C8N
Catalog Ref: #092
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Cyclone FPGAs
Package: FBGA-400 (SMD)
Voltage: 1.5 V (Core) / 3.3V
Current: ~160 mA (Typ)
Overview: High-capacity Cyclone FPGA integrating 20,060 logic elements, 294,912 RAM bits, and 301 user I/O pins in a 400-ball FineLine BGA for complex embedded SoC designs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP1S25F672C8N', 'Stratix FPGAs Specifications', 'Part Number: EP1S25F672C8N
Catalog Ref: #093
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Stratix FPGAs
Package: FBGA-672 (SMD)
Voltage: 1.5 V (Core) / 3.3V
Current: ~250 mA (Typ)
Overview: Stratix high-performance FPGA with 25,660 logic elements, 1.94 Mbits TriMatrix memory, 80 embedded DSP multipliers, and 473 user I/Os in a 672-ball FBGA.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('EP2C50F672C8N', 'Cyclone II FPGAs Specifications', 'Part Number: EP2C50F672C8N
Catalog Ref: #094
Manufacturer: Altera
Category: Programmable Logic
Subcategory: Cyclone II FPGAs
Package: FBGA-672 (SMD)
Voltage: 1.2 V (Core) / 3.3V
Current: ~200 mA (Typ)
Overview: Cyclone II FPGA delivering 50,528 logic elements, 594 Kbits embedded memory, 86 18×18 multipliers, and 450 user I/Os in a 672-ball FBGA for video and DSP processing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC68030FE16B', '32-Bit 68k CPUs Specifications', 'Part Number: MC68030FE16B
Catalog Ref: #095
Manufacturer: Motorola (MOT)
Category: Microprocessors
Subcategory: 32-Bit 68k CPUs
Package: CQFP-132 (SMD)
Voltage: 5.0 V ± 5%
Current: ~250 mA (Max)
Overview: Enhanced 32-bit CISC microprocessor (16.67 MHz) with integrated paged memory management unit (PMMU) and 256-byte instruction/data caches in a 132-lead CQFP.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC908LK24CPKR2', '8-Bit HC08 LCD MCUs Specifications', 'Part Number: MC908LK24CPKR2
Catalog Ref: #096
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 8-Bit HC08 LCD MCUs
Package: LQFP-80 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~12 mA (Run)
Overview: 8-bit HC08 microcontroller integrating 24 KB Flash memory, 768 bytes RAM, and an integrated multi-segment LCD controller/driver for utility meters and thermostats.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('B82422A1472K100', 'SMD Power Inductors Specifications', 'Part Number: B82422A1472K100
Catalog Ref: #097
Manufacturer: EPCOS (TDK)
Category: Passive Components
Subcategory: SMD Power Inductors
Package: SMD 1210 (SMD)
Inductance: 4.7 µH (±10%)
Current: 315 mA (Rated)
Overview: SIMID 1210-H surface-mount wirewound ferrite inductor (4.7 µH, ±10% tolerance, 315 mA rated current) for RF chokes, LC filtering, and DC-DC decoupling.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AQV254HAZ', 'PhotoMOS Solid Relays Specifications', 'Part Number: AQV254HAZ
Catalog Ref: #098
Manufacturer: Matsushita (Panasonic)
Category: Electromechanical
Subcategory: PhotoMOS Solid Relays
Package: DIP-6 (Through-Hole)
Voltage: 400 V (Load Max)
Current: 150 mA (Load Cont.)
Overview: 400V AC/DC 1 Form A solid-state PhotoMOS relay offering 5,000 Vrms I/O isolation, low on-resistance, and silent bounce-free switching for test equipment and telecom.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MAX3100EEE+T', 'SPI/I2C UARTs Specifications', 'Part Number: MAX3100EEE+T
Catalog Ref: #099
Manufacturer: Maxim Integrated
Category: Interface ICs
Subcategory: SPI/I2C UARTs
Package: QSOP-16 (SMD)
Voltage: 2.7 V–5.5 V
Current: 150 µA (Operating)
Overview: Ultra-low-power universal asynchronous receiver transmitter (UART) with SPI/MICROWIRE interface, 8-word receive FIFO, and IrDA infrared support in QSOP-16.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('TU121A1K4HO', 'Industrial Relays Specifications', 'Part Number: TU121A1K4HO
Catalog Ref: #100
Manufacturer: American Relay Inc
Category: Electromechanical
Subcategory: Industrial Relays
Package: Relay (Through-Hole)
Voltage: Per Datasheet
Current: Per Datasheet
Overview: American Relay Inc electromechanical relay engineered for reliable load switching, industrial automation panels, and control circuit replacement.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('E05B02EA', 'Epson Custom ASICs Specifications', 'Part Number: E05B02EA
Catalog Ref: #101
Manufacturer: Epson
Category: Integrated Circuits
Subcategory: Epson Custom ASICs
Package: QFP ASIC (SMD)
Voltage: 5.0 V (Typ)
Current: Per Datasheet
Overview: Epson gate-array/ASIC integrated circuit commonly deployed in industrial printers, dot-matrix terminals, and OEM controller board repairs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('E01A10NA', 'Epson Custom ASICs Specifications', 'Part Number: E01A10NA
Catalog Ref: #102
Manufacturer: Epson
Category: Integrated Circuits
Subcategory: Epson Custom ASICs
Package: QFP ASIC (SMD)
Voltage: 5.0 V (Typ)
Current: Per Datasheet
Overview: Epson application-specific integrated circuit built for peripheral control, motor/head driving logic, and legacy office/industrial hardware servicing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('E01A15CA', 'Epson Custom ASICs Specifications', 'Part Number: E01A15CA
Catalog Ref: #103
Manufacturer: Epson
Category: Integrated Circuits
Subcategory: Epson Custom ASICs
Package: QFP ASIC (SMD)
Voltage: 5.0 V (Typ)
Current: Per Datasheet
Overview: Epson dedicated control ASIC supplied as an exact spare-part replacement for compatible Epson industrial printing and display equipment.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('UPD7810HG-36', '8-Bit uPD7800 MCUs Specifications', 'Part Number: UPD7810HG-36
Catalog Ref: #104
Manufacturer: NEC
Category: Microcontrollers
Subcategory: 8-Bit uPD7800 MCUs
Package: QFP-64 (SMD)
Voltage: 5.0 V ± 10%
Current: ~85 mA (Active)
Overview: 8-bit NMOS single-chip microcomputer featuring an 8-channel 8-bit ADC, 256 bytes RAM, full-duplex USART, and dual 16-bit timers in a 64-pin QFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC68B44P', 'DMA Controllers Specifications', 'Part Number: MC68B44P
Catalog Ref: #105
Manufacturer: Motorola (MOT)
Category: Interface ICs
Subcategory: DMA Controllers
Package: DIP-40 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~100 mA (Max)
Overview: 2 MHz 4-channel Direct Memory Access Controller (DMAC) managing high-speed block transfers between system memory and peripheral controllers without CPU intervention.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC68B54P', 'Data Link Controllers Specifications', 'Part Number: MC68B54P
Catalog Ref: #106
Manufacturer: Motorola (MOT)
Category: Communication ICs
Subcategory: Data Link Controllers
Package: DIP-28 (Through-Hole)
Voltage: 5.0 V ± 5%
Current: ~100 mA (Max)
Overview: 2 MHz Advanced Data Link Controller (ADLC) supporting bit-oriented synchronous serial protocols (HDLC, SDLC, ADCCP) with FIFO buffers for industrial networks.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MAD1108P', 'Monolithic Diode Arrays Specifications', 'Part Number: MAD1108P
Catalog Ref: #108
Manufacturer: Motorola (MOT)
Category: Discrete Semis
Subcategory: Monolithic Diode Arrays
Package: DIP-16 (Through-Hole)
Voltage: 75 V (VRRM)
Current: 200 mA (IF)
Overview: High-speed monolithic 8-diode array in a 16-pin DIP package offering compact board layout for line termination, inductive flyback clamping, and logic isolation.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('DS1216E', 'SmartWatch RTC Sockets Specifications', 'Part Number: DS1216E
Catalog Ref: #109
Manufacturer: Dallas Semiconductor
Category: Clock & Timing
Subcategory: SmartWatch RTC Sockets
Package: DIP-28 Skt (Through-Hole)
Voltage: 4.5 V–5.5 V
Current: ~10 mA (Active)
Overview: 28-pin SmartWatch ROM socket with embedded CMOS real-time clock, quartz crystal, and lithium battery that adds non-volatile timekeeping beneath a standard EPROM.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC34072AP', 'Single-Supply Op-Amps Specifications', 'Part Number: MC34072AP
Catalog Ref: #110
Manufacturer: ON Semiconductor
Category: Analog ICs
Subcategory: Single-Supply Op-Amps
Package: DIP-8 (Through-Hole)
Voltage: 3.0 V–44 V (±22V)
Current: 1.9 mA/ch (Supply)
Overview: Dual high-slew-rate (13 V/µs), wide-bandwidth (4.5 MHz) single-supply operational amplifier featuring ground-sensing inputs and high capacitive load stability.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('74LVC14AD', 'Schmitt Trigger Inverters Specifications', 'Part Number: 74LVC14AD
Catalog Ref: #111
Manufacturer: NXP
Category: Logic ICs
Subcategory: Schmitt Trigger Inverters
Package: SOIC-14 (SMD)
Voltage: 1.2 V–3.6 V (5V Tol)
Current: ±24 mA (Out Drive)
Overview: Hex inverting Schmitt trigger with 5.5V-tolerant inputs for mixed-voltage level translation, slow-edge wave shaping, and mechanical switch debouncing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('FM3116S', 'F-RAM + RTC Companion Specifications', 'Part Number: FM3116S
Catalog Ref: #112
Manufacturer: Ramtron
Category: Memory ICs
Subcategory: F-RAM + RTC Companion
Package: SOIC-14 (SMD)
Voltage: 4.0 V–5.5 V
Current: 1.5 mA (Active)
Overview: Integrated processor companion combining 16 Kbit non-volatile Ferroelectric RAM (F-RAM), real-time clock, processor reset supervisor, and watchdog timer via I²C.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MAX186CCAP', '12-Bit Serial ADCs Specifications', 'Part Number: MAX186CCAP
Catalog Ref: #113
Manufacturer: Maxim Integrated
Category: Data Converters
Subcategory: 12-Bit Serial ADCs
Package: SSOP-20 (SMD)
Voltage: 5.0 V ± 5%
Current: 1.5 mA (Operating)
Overview: Low-power 8-channel, 12-bit serial ADC (133 ksps) featuring an internal 4.096V reference, track/hold amplifier, and SPI/QSPI interface in a 20-pin SSOP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('NUC130LD2BN', '32-Bit Cortex-M0 MCUs Specifications', 'Part Number: NUC130LD2BN
Catalog Ref: #114
Manufacturer: Nuvoton
Category: Microcontrollers
Subcategory: 32-Bit Cortex-M0 MCUs
Package: LQFP-48 (SMD)
Voltage: 2.5 V–5.5 V
Current: ~27 mA (50 MHz)
Overview: 50 MHz ARM Cortex-M0 32-bit microcontroller with 64 KB Flash, 16 KB SRAM, integrated CAN 2.0B controller, 12-bit ADC, and wide 2.5V–5.5V industrial supply range.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MB89P485L', '8-Bit F2MC-8L MCUs Specifications', 'Part Number: MB89P485L
Catalog Ref: #115
Manufacturer: Fujitsu
Category: Microcontrollers
Subcategory: 8-Bit F2MC-8L MCUs
Package: LQFP-48 (SMD)
Voltage: 2.2 V–5.5 V
Current: ~10 mA (Run)
Overview: F2MC-8L family 8-bit OTP microcontroller with 16 KB PROM, 512 bytes RAM, 10-bit ADC, and serial I/O designed for home appliances and industrial controllers.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('R5F10RFCA', '16-Bit RL78 LCD MCUs Specifications', 'Part Number: R5F10RFCA
Catalog Ref: #116
Manufacturer: Renesas
Category: Microcontrollers
Subcategory: 16-Bit RL78 LCD MCUs
Package: LQFP-80 (SMD)
Voltage: 1.6 V–5.5 V
Current: ~3.5 mA (24 MHz)
Overview: Ultra-low-power RL78/L12 16-bit microcontroller featuring 32 KB Flash, 1.5 KB RAM, and an integrated LCD controller/driver for battery-operated meters and displays.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('NUC130RD2BN', '32-Bit Cortex-M0 MCUs Specifications', 'Part Number: NUC130RD2BN
Catalog Ref: #117
Manufacturer: Nuvoton
Category: Microcontrollers
Subcategory: 32-Bit Cortex-M0 MCUs
Package: LQFP-64 (SMD)
Voltage: 2.5 V–5.5 V
Current: ~27 mA (50 MHz)
Overview: ARM Cortex-M0 32-bit microcontroller (50 MHz) in LQFP-64 with 64 KB Flash, CAN 2.0B transceiver interface, 8-channel 12-bit ADC, and SPI/I²C/UART connectivity.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('M38D24G6HP', '8-Bit 740-Family MCUs Specifications', 'Part Number: M38D24G6HP
Catalog Ref: #118
Manufacturer: Renesas
Category: Microcontrollers
Subcategory: 8-Bit 740-Family MCUs
Package: QFP-64 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~12 mA (Run)
Overview: Renesas 38D2 group 8-bit CMOS microcomputer with 24 KB ROM, 1 KB RAM, 10-bit ADC, and multi-function timers for office automation and industrial embedded control.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2138FBD64', '32-Bit ARM7 MCUs Specifications', 'Part Number: LPC2138FBD64
Catalog Ref: #119
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: LQFP-64 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~40 mA (60 MHz)
Overview: 16/32-bit ARM7TDMI-S microcontroller (60 MHz) with 512 KB Flash, 32 KB SRAM, two 8-channel 10-bit ADCs, and a 10-bit DAC in a 64-pin LQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2148FBD64', '32-Bit ARM7 USB MCUs Specifications', 'Part Number: LPC2148FBD64
Catalog Ref: #120
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 USB MCUs
Package: LQFP-64 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~45 mA (60 MHz)
Overview: Popular 60 MHz ARM7TDMI-S 32-bit MCU featuring 512 KB Flash, 40 KB SRAM, integrated USB 2.0 full-speed device controller with 2 KB endpoint RAM, and dual ADCs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('P89C669BBD', '8-Bit 51MX MCUs Specifications', 'Part Number: P89C669BBD
Catalog Ref: #121
Manufacturer: Philips Semiconductors
Category: Microcontrollers
Subcategory: 8-Bit 51MX MCUs
Package: LQFP-44 (SMD)
Voltage: 4.5 V–5.5 V
Current: ~30 mA (Active)
Overview: 51MX-architecture 8-bit Flash microcontroller expanding 80C51 addressing with 96 KB Flash, 2 KB RAM, dual full-duplex UARTs, and I²C interface in LQFP-44.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PXAG49KBBD', '16-Bit XA MCUs Specifications', 'Part Number: PXAG49KBBD
Catalog Ref: #122
Manufacturer: Philips Semiconductors
Category: Microcontrollers
Subcategory: 16-Bit XA MCUs
Package: LQFP-44 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~35 mA (30 MHz)
Overview: 16-bit eXtended Architecture (XA-G49) microcontroller offering 64 KB Flash, 2 KB SRAM, dual UARTs, and upward source-code compatibility with 80C51 designs.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PIC16F914-I/PT', '8-Bit PIC16 LCD MCUs Specifications', 'Part Number: PIC16F914-I/PT
Catalog Ref: #123
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 8-Bit PIC16 LCD MCUs
Package: TQFP-44 (SMD)
Voltage: 2.0 V–5.5 V
Current: ~1.4 mA (4 MHz)
Overview: nanoWatt 8-bit PIC microcontroller featuring 7 KB Flash, 256 bytes EEPROM, 8-channel 10-bit ADC, and an integrated 96-segment LCD driver in a 44-pin TQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('STR712FR2T6', '32-Bit ARM7 MCUs Specifications', 'Part Number: STR712FR2T6
Catalog Ref: #124
Manufacturer: STMicroelectronics (STM)
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: TQFP-64 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~50 mA (66 MHz)
Overview: 66 MHz ARM7TDMI 32-bit microcontroller with 256 KB Flash, 64 KB RAM, USB 2.0 full-speed, CAN 2.0B, and 12-bit sigma-delta ADC in a 64-pin TQFP package.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2214FBD144/00', '32-Bit ARM7 MCUs Specifications', 'Part Number: LPC2214FBD144/00
Catalog Ref: #125
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: LQFP-144 (SMD)
Voltage: 1.8 V / 3.3 V
Current: ~50 mA (60 MHz)
Overview: 16/32-bit ARM7TDMI-S microcontroller (60 MHz) featuring 256 KB Flash, 16 KB SRAM, up to 112 GPIO pins, and a configurable external memory bus in LQFP-144.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2378FBD144', '32-Bit ARM7 MCUs Specifications', 'Part Number: LPC2378FBD144
Catalog Ref: #126
Manufacturer: Philips Semiconductors
Category: Microcontrollers
Subcategory: 32-Bit ARM7 MCUs
Package: LQFP-144 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~55 mA (72 MHz)
Overview: 72 MHz ARM7TDMI-S 32-bit MCU integrating 512 KB Flash, 58 KB SRAM, 10/100 Ethernet MAC, USB 2.0 full-speed, dual CAN, and external memory controller in LQFP-144.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MC9S12A128CPV', '16-Bit HCS12 MCUs Specifications', 'Part Number: MC9S12A128CPV
Catalog Ref: #127
Manufacturer: ON Semiconductor
Category: Microcontrollers
Subcategory: 16-Bit HCS12 MCUs
Package: LQFP-112 (SMD)
Voltage: 2.35 V–5.25 V
Current: ~45 mA (25 MHz)
Overview: 16-bit HCS12 microcontroller (25 MHz bus) featuring 128 KB Flash, 2 KB EEPROM, 8 KB RAM, 16-channel 10-bit ADC, and dual SCI/SPI interfaces in LQFP-112.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LPC2478FBD208', '32-Bit ARM7 HMI MCUs Specifications', 'Part Number: LPC2478FBD208
Catalog Ref: #128
Manufacturer: NXP
Category: Microcontrollers
Subcategory: 32-Bit ARM7 HMI MCUs
Package: LQFP-208 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~65 mA (72 MHz)
Overview: 72 MHz ARM7TDMI-S 32-bit MCU with built-in TFT/STN LCD controller, 512 KB Flash, 98 KB SRAM, Ethernet, USB Host/OTG/Device, and CAN for industrial HMI panels.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MCS7705CQ-GR', 'USB Bridge Controllers Specifications', 'Part Number: MCS7705CQ-GR
Catalog Ref: #129
Manufacturer: MosChip (MOSCHP)
Category: Interface ICs
Subcategory: USB Bridge Controllers
Package: LQFP-48 (SMD)
Voltage: 3.3 V / 5.0 V
Current: ~50 mA (Active)
Overview: Single-chip USB 2.0 full-speed to IEEE 1284 bidirectional parallel port bridge controller enabling seamless connection of legacy Centronics printers to modern USB ports.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('C8051F023', 'Mixed-Signal 8051 MCUs Specifications', 'Part Number: C8051F023
Catalog Ref: #130
Manufacturer: Silicon Labs
Category: Microcontrollers
Subcategory: Mixed-Signal 8051 MCUs
Package: TQFP-64 (SMD)
Voltage: 2.7 V–3.6 V
Current: ~12 mA (25 MHz)
Overview: 25 MIPS mixed-signal 8051-core MCU featuring 64 KB Flash, 4,352 bytes RAM, 10-bit 100 ksps ADC, 8-bit 500 ksps ADC, and dual 12-bit DACs in TQFP-64.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('C8051F020', 'Mixed-Signal 8051 MCUs Specifications', 'Part Number: C8051F020
Catalog Ref: #131
Manufacturer: Silicon Labs
Category: Microcontrollers
Subcategory: Mixed-Signal 8051 MCUs
Package: TQFP-100 (SMD)
Voltage: 2.7 V–3.6 V
Current: ~15 mA (25 MHz)
Overview: High-integration 25 MIPS mixed-signal 8051 MCU combining 12-bit 100 ksps ADC, 8-bit ADC, dual 12-bit DACs, 64 KB Flash, and 64 digital I/O pins in TQFP-100.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AT91RM9200QU-002', '32-Bit ARM9 MPUs Specifications', 'Part Number: AT91RM9200QU-002
Catalog Ref: #132
Manufacturer: Atmel
Category: Microprocessors
Subcategory: 32-Bit ARM9 MPUs
Package: PQFP-208 (SMD)
Voltage: 1.8 V (Core) / 3.3V
Current: ~150 mA (180 MHz)
Overview: 180 MHz ARM920T 32-bit embedded microprocessor (200 MIPS) with MMU, 10/100 Ethernet MAC, USB Host/Device, and SDRAM/Flash memory controllers for embedded Linux boards.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MSC1210Y5PAGT', '24-Bit ADC + 8051 MCU Specifications', 'Part Number: MSC1210Y5PAGT
Catalog Ref: #133
Manufacturer: Burr-Brown (BB)
Category: Data Converters
Subcategory: 24-Bit ADC + 8051 MCU
Package: TQFP-64 (SMD)
Voltage: 2.7 V–5.25 V
Current: ~4 mA (Active)
Overview: Precision system-on-chip integrating an 8-channel 24-bit Delta-Sigma ADC, programmable gain amplifier, 33 MHz 8051 CPU, and 32 KB Flash for weigh scales and smart sensors.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('R5F21134FP', '16-Bit R8C MCUs Specifications', 'Part Number: R5F21134FP
Catalog Ref: #134
Manufacturer: Renesas
Category: Microcontrollers
Subcategory: 16-Bit R8C MCUs
Package: LQFP-32 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~8 mA (20 MHz)
Overview: R8C/13 series 16-bit CISC microcontroller (20 MHz) featuring 16 KB Flash, 1 KB RAM, 10-bit ADC, and timers in a compact 32-pin LQFP footprint.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PIC24FJ256GB106-I/PT', '16-Bit PIC24F USB MCUs Specifications', 'Part Number: PIC24FJ256GB106-I/PT
Catalog Ref: #135
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 16-Bit PIC24F USB MCUs
Package: TQFP-64 (SMD)
Voltage: 2.0 V–3.6 V
Current: ~16 mA (32 MHz)
Overview: 16-bit PIC24F microcontroller (16 MIPS) integrating 256 KB Flash, 16 KB RAM, USB 2.0 On-The-Go (Host/Device), Peripheral Pin Select, and 16-channel 10-bit ADC.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('S1D13305F00A1', 'LCD Graphic Controllers Specifications', 'Part Number: S1D13305F00A1
Catalog Ref: #136
Manufacturer: Epson
Category: Display Drivers
Subcategory: LCD Graphic Controllers
Package: QFP-60 (SMD)
Voltage: 2.7 V–5.5 V
Current: ~10 mA (Active)
Overview: Dot-matrix LCD controller IC (formerly SED1335) supporting up to 640×256 resolution, three overlapping text/graphic display layers, and 8080/6800 MPU interfaces.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AT25DF041A', 'Serial SPI Flash Specifications', 'Part Number: AT25DF041A
Catalog Ref: #137
Manufacturer: Atmel
Category: Memory ICs
Subcategory: Serial SPI Flash
Package: SOIC-8 (SMD)
Voltage: 2.7 V–3.6 V
Current: 10 mA (Read) / 12 mA
Overview: 4 Mbit (512K × 8) 2.7V-only serial SPI Flash memory operating up to 70 MHz with flexible 4 KB block erase and rapid programming for FPGA/MCU code shadowing.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PIC18F25K80-I/SS', '8-Bit PIC18 CAN MCUs Specifications', 'Part Number: PIC18F25K80-I/SS
Catalog Ref: #138
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 8-Bit PIC18 CAN MCUs
Package: SSOP-28 (SMD)
Voltage: 1.8 V–5.5 V
Current: ~12 mA (64 MHz)
Overview: 64 MHz 8-bit PIC18 microcontroller featuring integrated ECAN controller, 32 KB Flash, 1 KB EEPROM, 3.6 KB RAM, and 12-bit differential ADC in SSOP-28.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('ISL6401CB', 'Multi-Output Controllers Specifications', 'Part Number: ISL6401CB
Catalog Ref: #139
Manufacturer: Intersil
Category: Power Management
Subcategory: Multi-Output Controllers
Package: SOIC-14 (SMD)
Voltage: 4.5 V–24 V In
Current: 1.0 A (Gate Drive)
Overview: Single synchronous buck PWM controller paired with an integrated linear regulator controller for generating dual regulated DC supply rails in networking and DSP boards.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SN74AHC14DR', 'Schmitt Trigger Inverters Specifications', 'Part Number: SN74AHC14DR
Catalog Ref: #140
Manufacturer: Texas Instruments
Category: Logic ICs
Subcategory: Schmitt Trigger Inverters
Package: SOIC-14 (SMD)
Voltage: 2.0 V–5.5 V
Current: ±8 mA (Out Drive)
Overview: Advanced High-Speed CMOS (AHC) hex Schmitt-trigger inverter offering fast 6.5 ns propagation delay and high noise immunity across 2V to 5.5V supply rails.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('P89LPC935FDH', '8-Bit 8051 LPC MCUs Specifications', 'Part Number: P89LPC935FDH
Catalog Ref: #141
Manufacturer: Philips Semiconductors
Category: Microcontrollers
Subcategory: 8-Bit 8051 LPC MCUs
Package: TSSOP-28 (SMD)
Voltage: 2.4 V–3.6 V (5V Tol)
Current: ~12 mA (18 MHz)
Overview: High-speed 2-clock 80C51-core 8-bit MCU featuring 8 KB Flash, 512 bytes EEPROM, 8-bit ADC/DAC, two analog comparators, and internal RC oscillator in TSSOP-28.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('74HCT595D', 'Shift Registers Specifications', 'Part Number: 74HCT595D
Catalog Ref: #142
Manufacturer: Philips Semiconductors
Category: Logic ICs
Subcategory: Shift Registers
Package: SOIC-16 (SMD)
Voltage: 4.5 V–5.5 V
Current: ±6 mA (3-State Out)
Overview: 8-bit serial-in/serial-or-parallel-out shift register with storage register, 3-state outputs, and TTL-compatible inputs for LED matrix and GPIO pin expansion.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('AD7751AARS', 'Energy Metering ICs Specifications', 'Part Number: AD7751AARS
Catalog Ref: #143
Manufacturer: Analog Devices (AD)
Category: Data Converters
Subcategory: Energy Metering ICs
Package: SSOP-24 (SMD)
Voltage: 4.75 V–5.25 V
Current: 3 mA (Supply)
Overview: High-accuracy single-phase active energy metering IC with dual current-channel fault detection, on-chip reference, and pulse frequency outputs for residential power meters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('LM3S102IRN20C2P', '32-Bit Cortex-M3 MCUs Specifications', 'Part Number: LM3S102IRN20C2P
Catalog Ref: #144
Manufacturer: Texas Instruments
Category: Microcontrollers
Subcategory: 32-Bit Cortex-M3 MCUs
Package: SOIC-28 (SMD)
Voltage: 3.0 V–3.6 V
Current: ~20 mA (20 MHz)
Overview: Stellaris ARM Cortex-M3 32-bit microcontroller (20 MHz) featuring 8 KB single-cycle Flash, 2 KB SRAM, I²C, SSI/SPI, UART, and analog comparator in SOIC-28.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('PIC16F913-I/SO', '8-Bit PIC16 LCD MCUs Specifications', 'Part Number: PIC16F913-I/SO
Catalog Ref: #145
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 8-Bit PIC16 LCD MCUs
Package: SOIC-28 (SMD)
Voltage: 2.0 V–5.5 V
Current: ~1.4 mA (4 MHz)
Overview: nanoWatt 8-bit PIC microcontroller in SOIC-28 integrating 7 KB Flash, 256 bytes EEPROM, 5-channel 10-bit ADC, and a 60-segment LCD driver for handheld meters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('SST32HF164-70-4C-EK', 'Parallel NOR Flash Specifications', 'Part Number: SST32HF164-70-4C-EK
Catalog Ref: #146
Manufacturer: SST (Silicon Storage Technology)
Category: Memory ICs
Subcategory: Parallel NOR Flash
Package: TSOP-48 (SMD)
Voltage: 2.7 V–3.6 V
Current: 20 mA (Read) / 30 mA
Overview: 16 Mbit (1M × 16) Multi-Purpose Flash memory with 70 ns read access time, uniform 2 KWord sectors, and fast Split-Gate SuperFlash programming for embedded systems.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('N79E824ARG', '8-Bit 8051 Flash MCUs Specifications', 'Part Number: N79E824ARG
Catalog Ref: #147
Manufacturer: Nuvoton
Category: Microcontrollers
Subcategory: 8-Bit 8051 Flash MCUs
Package: LQFP-48 (SMD)
Voltage: 2.4 V–5.5 V
Current: ~14 mA (Run)
Overview: 4-clock 8051-core 8-bit microcontroller featuring 8 KB Flash, 10-bit ADC, 4-channel PWM, I²C/SPI/UART interfaces, and brown-out detection in LQFP-48.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MCV08A-I/SN', '8-Bit Baseline MCUs Specifications', 'Part Number: MCV08A-I/SN
Catalog Ref: #148
Manufacturer: Microchip
Category: Microcontrollers
Subcategory: 8-Bit Baseline MCUs
Package: SOIC-8 (SMD)
Voltage: 2.0 V–5.5 V
Current: ~1.1 mA (4 MHz)
Overview: Ultra-compact 8-bit OTP microcontroller in SOIC-8 offering 768 bytes program memory, 24 bytes RAM, internal 4 MHz oscillator, and 6 I/O pins for cost-sensitive control.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('MCP6002-I/SN', 'Rail-to-Rail Op-Amps Specifications', 'Part Number: MCP6002-I/SN
Catalog Ref: #149
Manufacturer: Microchip
Category: Analog ICs
Subcategory: Rail-to-Rail Op-Amps
Package: SOIC-8 (SMD)
Voltage: 1.8 V–6.0 V
Current: 100 µA/ch (Quiesc.)
Overview: Dual general-purpose low-power operational amplifier featuring rail-to-rail input/output swing, 1 MHz gain-bandwidth product, and 100 µA quiescent current in SOIC-8.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);
insert into public.datasheet_notes (part_number, title, content, source_note, active) values ('UCC3813D-3', 'Current-Mode PWM ICs Specifications', 'Part Number: UCC3813D-3
Catalog Ref: #150
Manufacturer: Unitrode
Category: Power Management
Subcategory: Current-Mode PWM ICs
Package: SOIC-8 (SMD)
Voltage: 9.0 V–12 V (UVLO)
Current: 100 µA (Startup)
Overview: Low-power BiCMOS high-speed current-mode PWM controller (50% max duty cycle, 8.3V/7.6V UVLO) with 1A totem-pole MOSFET gate drive for off-line forward and flyback converters.', 'Electronic Components E-Commerce Master Catalog (150 SKUs) — verify exact datasheet suffix before deployment.', true);

insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'How many products are in the NAEMCON catalog?', array['how many', 'total products', 'total skus', 'catalog size', 'master catalog', 'component count']::text[], 'The NAEMCON Master Catalog contains 149 unique semiconductor & electronic component SKUs (compiled from the 150-row Master Catalog; MC68B40P appears at both #033 and #107).
Coverage: 20 categories across 55 manufacturers.
Note: Verify exact datasheet suffix parameters before high-stress design deployment.', 'General', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Should I verify datasheet suffix parameters before deployment?', array['suffix', 'high stress', 'verify datasheet', 'verification', 'disclaimer', 'design deployment']::text[], 'Yes — always verify exact datasheet suffix parameters (voltage, current, package, temperature grade, and ordering options) before high-stress design deployment.
Submit your exact part number and quantity via the RFQ Form for verified sourcing details from the NAEMCON sales team.', 'Quality & Compliance', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Integrated Circuits products do you have?', array['integrated circuits', 'integrated-circuits', 'audio dsp processors', 'audio dac / dsp', 'digital audio ics', 'specialty / legacy ics', 'specialty / custom ics', 'specialty / oem ics']::text[], 'Integrated Circuits: 11 unique SKUs in the catalog.
ADAU1701JSTZ (LQFP-48)
AD1954YSTZ (LQFP-48)
TC94A23FG-503 (QFP)
TMS57002DPHA (QFP-80)
FT5761M (IC Module)
T68X7210 (IC Module)
PC901922FN (PLCC)
BSM30-1822 (IC Module)
E05B02EA (QFP ASIC)
E01A10NA (QFP ASIC)
E01A15CA (QFP ASIC)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Microcontrollers products do you have?', array['microcontrollers', 'microcontrollers', '32-bit arm7 mcus', '8-bit hc08 mcus', '8-bit 8051 mcus', '8-bit mcs-48 mcus', '32-bit power arch.', '8-bit pic16 mcus']::text[], 'Microcontrollers: 35 unique SKUs in the catalog.
LPC2365FBD100 (LQFP-100)
LPC2114FBD64 (LQFP-64)
MCR908JL3ECDWE (SOIC-28)
P87C766BDR (SOIC-24)
P8049AH (DIP-40)
MPC5565MZQ132 (BGA-416)
PIC16C54B/JW (CDIP-18)
SAB80C517A-N18-T3 (PLCC-84)
MC908LK24CPKR2 (LQFP-80)
UPD7810HG-36 (QFP-64)
NUC130LD2BN (LQFP-48)
MB89P485L (LQFP-48)
...and 23 more. Browse /products?category=Microcontrollers for the complete list.', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Programmable Logic products do you have?', array['programmable logic', 'programmable-logic', 'cplds (3.3v)', 'spartan-ii fpgas', 'cplds (5.0v)', 'cplds (5.0v ind.)', 'pal devices', 'max 3000a cplds', 'ispmach 4000v cplds']::text[], 'Programmable Logic: 20 unique SKUs in the catalog.
XC9572XL-10TQG100C (TQFP-100)
XC2S30-5VQG100C (VQFP-100)
XC9572-15PCG84C (PLCC-84)
XC9572-15PCG84I (PLCC-84)
TIBPAL20L8-25CNT (DIP-24)
EPM3128ATC144-10N (TQFP-144)
LC4256V75TN144-10I (TQFP-144)
LC4064V75TN100-10I (TQFP-100)
EPM7128AETC100-10N (TQFP-100)
EP1K50QC208-3N (QFP-208)
LC4128V75TN144-10I (TQFP-144)
LCMXO1200C3FTN256C (FTBGA-256)
...and 8 more. Browse /products?category=Programmable%20Logic for the complete list.', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Passive Components products do you have?', array['passive components', 'passive-components', 'current sense resistors', 'smd power inductors']::text[], 'Passive Components: 2 unique SKUs in the catalog.
PBH-R022-5.0% (SMD Shunt)
B82422A1472K100 (SMD 1210)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Memory ICs products do you have?', array['memory ics', 'memory-ics', 'asynchronous sram', 'cmos static ram', 'uv eprom (128k)', 'eprom (128k)', 'fpga config proms']::text[], 'Memory ICs: 14 unique SKUs in the catalog.
UM61512AK-15 (DIP/SOJ-32)
W24257AK-15 (DIP/SOJ-28)
W24129AK-15 (DIP/SOJ-28)
CDM6116AEZ (DIP-24)
NM27C128Q-150 (CDIP-28)
NM27C128-150-DC12.5V (DIP-28)
XC17S30LPC (DIP-8)
XC17S30PC (DIP-8)
CY7C199-15VC (SOJ-28)
S29CL016J0MQFM033 (PQFP-80)
M95256-WMN6TP (SOIC-8)
FM3116S (SOIC-14)
...and 2 more. Browse /products?category=Memory%20ICs for the complete list.', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Optoelectronics products do you have?', array['optoelectronics', 'optoelectronics', 'triac optocouplers', 'analog optocouplers', 'quad phototransistor', 'gate drive optos']::text[], 'Optoelectronics: 5 unique SKUs in the catalog.
MOC3041 (DIP-6)
HCNR201 (DIP-8)
TLP621-4 (DIP-16)
PC817-4 (DIP-16)
PS9505-AX (DIP-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Analog ICs products do you have?', array['analog ics', 'analog-ics', 'jfet op-amps', 'instrumentation amps', 'audio compandors', 'precision op-amps', 'analog multiplexers', 'single-supply op-amps', 'rail-to-rail op-amps']::text[], 'Analog ICs: 8 unique SKUs in the catalog.
TL082ACN (DIP-8)
AMP01BIFX (DIP-18)
NE571N (DIP-16)
LT1008CN8 (DIP-8)
LT1001CN8 (DIP-8)
SN74HC4851QPWRSV (TSSOP-16)
MC34072AP (DIP-8)
MCP6002-I/SN (SOIC-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Discrete Semis products do you have?', array['discrete semis', 'discrete-semis', 'monolithic diode arrays', 'ultrafast rectifiers', 'power semiconductors', 'n-channel mosfets']::text[], 'Discrete Semis: 5 unique SKUs in the catalog.
MAD1103P (DIP-14)
MUR220G (DO-15)
ST70-27F-7072 (Power Pkg)
IRFB3806PBF (TO-220AB)
MAD1108P (DIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Clock & Timing products do you have?', array['clock & timing', 'clock-timing', 'real-time clock modules', 'programmable timers', 'cmos timers', 'smartwatch rtc sockets']::text[], 'Clock & Timing: 5 unique SKUs in the catalog.
DS12887A+ (EDIP-24)
EF68B40P (DIP-28)
MC68B40P (DIP-28)
MC68HC40CP (DIP-28)
DS1216E (DIP-28 Skt)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Interface ICs products do you have?', array['interface ics', 'interface-ics', 'parallel i/o ports', 'rs-232 transceivers', 'peripheral adapters', 'programmable i/o (ppi)', 'spi/i2c uarts', 'dma controllers', 'usb bridge controllers']::text[], 'Interface ICs: 7 unique SKUs in the catalog.
CDP1852CDZ (DIP-24)
MAX3241EAI+ (SSOP-28)
HD6321P (DIP-40)
D82C55AC-2 (DIP-40)
MAX3100EEE+T (QSOP-16)
MC68B44P (DIP-40)
MCS7705CQ-GR (LQFP-48)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Power Management products do you have?', array['power management', 'power-management', 'pwm controllers', 'negative linear regs', 'positive linear regs', 'switching regulators', 'mosfet/igbt drivers', 'multi-output controllers', 'current-mode pwm ics']::text[], 'Power Management: 7 unique SKUs in the catalog.
MC34060AP (DIP-14)
MC79L12ACPG (TO-92)
MC78L12ACPG (TO-92)
MC34163P (DIP-16)
IR2101S (SOIC-8)
ISL6401CB (SOIC-14)
UCC3813D-3 (SOIC-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Data Converters products do you have?', array['data converters', 'data-converters', '12-bit dacs', 'digital potentiometers', '12-bit serial adcs', '24-bit adc + 8051 mcu', 'energy metering ics']::text[], 'Data Converters: 5 unique SKUs in the catalog.
DAC811BH (CDIP-28)
X9241MS (SOIC-24)
MAX186CCAP (SSOP-20)
MSC1210Y5PAGT (TQFP-64)
AD7751AARS (SSOP-24)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Microprocessors products do you have?', array['microprocessors', 'microprocessors', '8-bit cpus', 'math coprocessors', '32-bit 68k cpus', '32-bit arm9 mpus']::text[], 'Microprocessors: 4 unique SKUs in the catalog.
R65C02P2 (DIP-40)
C80287XL (CDIP-40)
MC68030FE16B (CQFP-132)
AT91RM9200QU-002 (PQFP-208)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Communication ICs products do you have?', array['communication ics', 'communication-ics', 'telecom line ics', 'telecom / industrial', 'telecom signal ics', 'slic / codec ics', 'data retimers / cdr', 'data link controllers']::text[], 'Communication ICs: 6 unique SKUs in the catalog.
PEF4364TV2.1 (TQFP)
FZL4146G GEG (SMD IC)
PEB3265F-V1.5 (MQFP)
PEF4268F-V1.2 (MQFP)
CLC016AJQ (CDIP-16)
MC68B54P (DIP-28)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Electromechanical products do you have?', array['electromechanical', 'electromechanical', 'signal relays (dpdt)', 'photomos solid relays', 'industrial relays']::text[], 'Electromechanical: 3 unique SKUs in the catalog.
DS2E-S-DC12V (DIP Relay)
AQV254HAZ (DIP-6)
TU121A1K4HO (Relay)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Industrial Control products do you have?', array['industrial control', 'industrial-control', 'honeywell oem parts']::text[], 'Industrial Control: 2 unique SKUs in the catalog.
51190115-114 (OEM Part)
51190115-122 (OEM Part)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which RF & Wireless products do you have?', array['rf & wireless', 'rf-wireless', 'rf power amplifiers', 'rf frequency dividers', 'rf prescaler ics']::text[], 'RF & Wireless: 5 unique SKUs in the catalog.
MW4IC915NB (RF Flange)
SW7IC2220GN (RF QFN/SO)
SW7IC2040GNR1 (RF QFN/SO)
SP8604B (DIP-8)
SP8659A (DIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Circuit Protection products do you have?', array['circuit protection', 'circuit-protection', 'automotive tvs diodes']::text[], 'Circuit Protection: 1 unique SKU in the catalog.
SM8S36AHE3/2D (DO-218AB)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Logic ICs products do you have?', array['logic ics', 'logic-ics', 'schmitt trigger inverters', 'shift registers']::text[], 'Logic ICs: 3 unique SKUs in the catalog.
74LVC14AD (SOIC-14)
SN74AHC14DR (SOIC-14)
74HCT595D (SOIC-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Display Drivers products do you have?', array['display drivers', 'display-drivers', 'lcd graphic controllers']::text[], 'Display Drivers: 1 unique SKU in the catalog.
S1D13305F00A1 (QFP-60)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Analog Devices (AD) parts are available?', array['ad', 'analog devices (ad)', 'analog-devices']::text[], 'Analog Devices (AD) (USA): 3 SKUs in the catalog.
ADAU1701JSTZ — Audio DSP Processors (LQFP-48)
AD1954YSTZ — Audio DAC / DSP (LQFP-48)
AD7751AARS — Energy Metering ICs (SSOP-24)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which NXP parts are available?', array['nxp', 'nxp', 'nxp']::text[], 'NXP (Netherlands · 2006): 8 SKUs in the catalog.
LPC2365FBD100 — 32-Bit ARM7 MCUs (LQFP-100)
LPC2114FBD64 — 32-Bit ARM7 MCUs (LQFP-64)
MC908LK24CPKR2 — 8-Bit HC08 LCD MCUs (LQFP-80)
74LVC14AD — Schmitt Trigger Inverters (SOIC-14)
LPC2138FBD64 — 32-Bit ARM7 MCUs (LQFP-64)
LPC2148FBD64 — 32-Bit ARM7 USB MCUs (LQFP-64)
LPC2214FBD144/00 — 32-Bit ARM7 MCUs (LQFP-144)
LPC2478FBD208 — 32-Bit ARM7 HMI MCUs (LQFP-208)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Toshiba parts are available?', array['toshiba', 'toshiba', 'toshiba']::text[], 'Toshiba (Japan · 1875): 3 SKUs in the catalog.
TC94A23FG-503 — Digital Audio ICs (QFP)
T68X7210 — Specialty / Legacy ICs (IC Module)
TLP621-4 — Quad Phototransistor (DIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Texas Instruments parts are available?', array['ti', 'texas instruments', 'texas-instruments']::text[], 'Texas Instruments (USA · 1930): 5 SKUs in the catalog.
TMS57002DPHA — Audio DSP Processors (QFP-80)
TIBPAL20L8-25CNT — PAL Devices (DIP-24)
SN74HC4851QPWRSV — Analog Multiplexers (TSSOP-16)
SN74AHC14DR — Schmitt Trigger Inverters (SOIC-14)
LM3S102IRN20C2P — 32-Bit Cortex-M3 MCUs (SOIC-28)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Xilinx parts are available?', array['xilinx', 'xilinx', 'xilinx']::text[], 'Xilinx (USA): 6 SKUs in the catalog.
XC9572XL-10TQG100C — CPLDs (3.3V) (TQFP-100)
XC2S30-5VQG100C — Spartan-II FPGAs (VQFP-100)
XC9572-15PCG84C — CPLDs (5.0V) (PLCC-84)
XC9572-15PCG84I — CPLDs (5.0V Ind.) (PLCC-84)
XC17S30LPC — FPGA Config PROMs (DIP-8)
XC17S30PC — FPGA Config PROMs (DIP-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Fujitsu parts are available?', array['fujitsu', 'fujitsu', 'fujitsu']::text[], 'Fujitsu (Japan · 1935): 3 SKUs in the catalog.
FT5761M — Specialty / Legacy ICs (IC Module)
BSM30-1822 — Specialty / OEM ICs (IC Module)
MB89P485L — 8-Bit F2MC-8L MCUs (LQFP-48)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Winbond parts are available?', array['winbond', 'winbond', 'winbond']::text[], 'Winbond (Taiwan · 1987): 2 SKUs in the catalog.
W24257AK-15 — Asynchronous SRAM (DIP/SOJ-28)
W24129AK-15 — Asynchronous SRAM (DIP/SOJ-28)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which STMicroelectronics (STM) parts are available?', array['stm', 'stmicroelectronics (stm)', 'stmicroelectronics']::text[], 'STMicroelectronics (STM) (Switzerland): 4 SKUs in the catalog.
TL082ACN — JFET Op-Amps (DIP-8)
EF68B40P — Programmable Timers (DIP-28)
M95256-WMN6TP — Serial SPI EEPROM (SOIC-8)
STR712FR2T6 — 32-Bit ARM7 MCUs (TQFP-64)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Motorola (MOT) parts are available?', array['motorola', 'motorola (mot)', 'motorola']::text[], 'Motorola (MOT) (USA): 10 SKUs in the catalog.
MAD1103P — Monolithic Diode Arrays (DIP-14)
MC68B40P — Programmable Timers (DIP-28)
MC68HC40CP — CMOS Timers (DIP-28)
MC34060AP — PWM Controllers (DIP-14)
PC901922FN — Specialty / Custom ICs (PLCC)
MC34163P — Switching Regulators (DIP-16)
MC68030FE16B — 32-Bit 68k CPUs (CQFP-132)
MC68B44P — DMA Controllers (DIP-40)
MC68B54P — Data Link Controllers (DIP-28)
MAD1108P — Monolithic Diode Arrays (DIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Dallas Semiconductor parts are available?', array['dallas', 'dallas semiconductor', 'dallas-semiconductor']::text[], 'Dallas Semiconductor (USA · 1984): 2 SKUs in the catalog.
DS12887A+ — Real-Time Clock Modules (EDIP-24)
DS1216E — SmartWatch RTC Sockets (DIP-28 Skt)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which RCA parts are available?', array['rca', 'rca', 'rca']::text[], 'RCA (USA): 2 SKUs in the catalog.
CDM6116AEZ — CMOS Static RAM (DIP-24)
CDP1852CDZ — Parallel I/O Ports (DIP-24)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Maxim Integrated parts are available?', array['maxim', 'maxim integrated', 'maxim']::text[], 'Maxim Integrated (USA): 3 SKUs in the catalog.
MAX3241EAI+ — RS-232 Transceivers (SSOP-28)
MAX3100EEE+T — SPI/I2C UARTs (QSOP-16)
MAX186CCAP — 12-Bit Serial ADCs (SSOP-20)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Philips Semiconductors parts are available?', array['philips', 'philips semiconductors', 'philips']::text[], 'Philips Semiconductors (Netherlands): 7 SKUs in the catalog.
NE571N — Audio Compandors (DIP-16)
P87C766BDR — 8-Bit 8051 MCUs (SOIC-24)
P89C669BBD — 8-Bit 51MX MCUs (LQFP-44)
PXAG49KBBD — 16-Bit XA MCUs (LQFP-44)
LPC2378FBD144 — 32-Bit ARM7 MCUs (LQFP-144)
P89LPC935FDH — 8-Bit 8051 LPC MCUs (TSSOP-28)
74HCT595D — Shift Registers (SOIC-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which National Semiconductor (NSC) parts are available?', array['nsc', 'national semiconductor (nsc)', 'national-semiconductor']::text[], 'National Semiconductor (NSC) (USA): 3 SKUs in the catalog.
NM27C128Q-150 — UV EPROM (128K) (CDIP-28)
NM27C128-150-DC12.5V — EPROM (128K) (DIP-28)
CLC016AJQ — Data Retimers / CDR (CDIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Freescale parts are available?', array['freescale', 'freescale', 'freescale']::text[], 'Freescale (USA): 5 SKUs in the catalog.
MCR908JL3ECDWE — 8-Bit HC08 MCUs (SOIC-28)
MPC5565MZQ132 — 32-Bit Power Arch. (BGA-416)
MW4IC915NB — RF Power Amplifiers (RF Flange)
SW7IC2220GN — RF Power Amplifiers (RF QFN/SO)
SW7IC2040GNR1 — RF Power Amplifiers (RF QFN/SO)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Linear Technology (LT) parts are available?', array['lt', 'linear technology (lt)', 'linear-technology']::text[], 'Linear Technology (LT) (USA): 2 SKUs in the catalog.
LT1008CN8 — Precision Op-Amps (DIP-8)
LT1001CN8 — Precision Op-Amps (DIP-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Burr-Brown (BB) parts are available?', array['bb', 'burr-brown (bb)', 'burr-brown']::text[], 'Burr-Brown (BB) (USA): 2 SKUs in the catalog.
DAC811BH — 12-Bit DACs (CDIP-28)
MSC1210Y5PAGT — 24-Bit ADC + 8051 MCU (TQFP-64)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Intel parts are available?', array['intel', 'intel', 'intel']::text[], 'Intel (USA): 2 SKUs in the catalog.
P8049AH — 8-Bit MCS-48 MCUs (DIP-40)
C80287XL — Math Coprocessors (CDIP-40)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which NEC parts are available?', array['nec', 'nec', 'nec']::text[], 'NEC (Japan): 2 SKUs in the catalog.
D82C55AC-2 — Programmable I/O (PPI) (DIP-40)
UPD7810HG-36 — 8-Bit uPD7800 MCUs (QFP-64)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Infineon parts are available?', array['infineon', 'infineon', 'infineon']::text[], 'Infineon (Germany): 4 SKUs in the catalog.
FZL4146G GEG — Telecom / Industrial (SMD IC)
PEB3265F-V1.5 — Telecom Signal ICs (MQFP)
PEF4268F-V1.2 — SLIC / Codec ICs (MQFP)
SAB80C517A-N18-T3 — 8-Bit 8051 MCUs (PLCC-84)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which ON Semiconductor parts are available?', array['on semiconductor', 'on-semiconductor', 'onsemi']::text[], 'ON Semiconductor (USA): 5 SKUs in the catalog.
MUR220G — Ultrafast Rectifiers (DO-15)
MC79L12ACPG — Negative Linear Regs (TO-92)
MC78L12ACPG — Positive Linear Regs (TO-92)
MC34072AP — Single-Supply Op-Amps (DIP-8)
MC9S12A128CPV — 16-Bit HCS12 MCUs (LQFP-112)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Microchip parts are available?', array['microchip', 'microchip', 'microchip']::text[], 'Microchip (USA): 7 SKUs in the catalog.
PIC16C54B/JW — 8-Bit PIC16 MCUs (CDIP-18)
PIC16F914-I/PT — 8-Bit PIC16 LCD MCUs (TQFP-44)
PIC24FJ256GB106-I/PT — 16-Bit PIC24F USB MCUs (TQFP-64)
PIC18F25K80-I/SS — 8-Bit PIC18 CAN MCUs (SSOP-28)
PIC16F913-I/SO — 8-Bit PIC16 LCD MCUs (SOIC-28)
MCV08A-I/SN — 8-Bit Baseline MCUs (SOIC-8)
MCP6002-I/SN — Rail-to-Rail Op-Amps (SOIC-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Honeywell parts are available?', array['honeywell', 'honeywell', 'honeywell']::text[], 'Honeywell (USA): 2 SKUs in the catalog.
51190115-114 — Honeywell OEM Parts (OEM Part)
51190115-122 — Honeywell OEM Parts (OEM Part)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Renesas parts are available?', array['renesas', 'renesas', 'renesas']::text[], 'Renesas (Japan): 4 SKUs in the catalog.
PS9505-AX — Gate Drive Optos (DIP-8)
R5F10RFCA — 16-Bit RL78 LCD MCUs (LQFP-80)
M38D24G6HP — 8-Bit 740-Family MCUs (QFP-64)
R5F21134FP — 16-Bit R8C MCUs (LQFP-32)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which International Rectifier (IR) parts are available?', array['ir', 'international rectifier (ir)', 'international-rectifier']::text[], 'International Rectifier (IR) (USA): 2 SKUs in the catalog.
IRFB3806PBF — N-Channel MOSFETs (TO-220AB)
IR2101S — MOSFET/IGBT Drivers (SOIC-8)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Plessey parts are available?', array['plessey', 'plessey', 'plessey']::text[], 'Plessey (UK): 2 SKUs in the catalog.
SP8604B — RF Frequency Dividers (DIP-8)
SP8659A — RF Prescaler ICs (DIP-16)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Altera parts are available?', array['altera', 'altera', 'altera']::text[], 'Altera (USA): 10 SKUs in the catalog.
EPM3128ATC144-10N — MAX 3000A CPLDs (TQFP-144)
EPM7128AETC100-10N — MAX 7000AE CPLDs (TQFP-100)
EP1K50QC208-3N — ACEX 1K FPGAs (QFP-208)
EP1C6F256C8N — Cyclone FPGAs (FBGA-256)
EPM570F256C5N — MAX II CPLDs (FBGA-256)
EP1C12F324C8N — Cyclone FPGAs (FBGA-324)
EP1C4F400C8N — Cyclone FPGAs (FBGA-400)
EP1C20F400C8N — Cyclone FPGAs (FBGA-400)
EP1S25F672C8N — Stratix FPGAs (FBGA-672)
EP2C50F672C8N — Cyclone II FPGAs (FBGA-672)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Lattice Semiconductor parts are available?', array['lattice', 'lattice semiconductor', 'lattice']::text[], 'Lattice Semiconductor (USA): 5 SKUs in the catalog.
LC4256V75TN144-10I — ispMACH 4000V CPLDs (TQFP-144)
LC4064V75TN100-10I — ispMACH 4000V CPLDs (TQFP-100)
LC4128V75TN144-10I — ispMACH 4000V CPLDs (TQFP-144)
LCMXO1200C3FTN256C — MachXO Crossover PLDs (FTBGA-256)
LC4512V75FTN256-10I — ispMACH 4000V CPLDs (FTBGA-256)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Epson parts are available?', array['epson', 'epson', 'epson']::text[], 'Epson (Japan): 4 SKUs in the catalog.
E05B02EA — Epson Custom ASICs (QFP ASIC)
E01A10NA — Epson Custom ASICs (QFP ASIC)
E01A15CA — Epson Custom ASICs (QFP ASIC)
S1D13305F00A1 — LCD Graphic Controllers (QFP-60)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Nuvoton parts are available?', array['nuvoton', 'nuvoton', 'nuvoton']::text[], 'Nuvoton (Taiwan): 3 SKUs in the catalog.
NUC130LD2BN — 32-Bit Cortex-M0 MCUs (LQFP-48)
NUC130RD2BN — 32-Bit Cortex-M0 MCUs (LQFP-64)
N79E824ARG — 8-Bit 8051 Flash MCUs (LQFP-48)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Silicon Labs parts are available?', array['silicon labs', 'silicon labs', 'silicon-labs']::text[], 'Silicon Labs (USA): 2 SKUs in the catalog.
C8051F023 — Mixed-Signal 8051 MCUs (TQFP-64)
C8051F020 — Mixed-Signal 8051 MCUs (TQFP-100)', 'Part Spec', true);
insert into public.ai_knowledge (part_number, question, keywords, answer, category, active) values ('', 'Which Atmel parts are available?', array['atmel', 'atmel', 'atmel']::text[], 'Atmel (USA): 2 SKUs in the catalog.
AT91RM9200QU-002 — 32-Bit ARM9 MPUs (PQFP-208)
AT25DF041A — Serial SPI Flash (SOIC-8)', 'Part Spec', true);
commit;
