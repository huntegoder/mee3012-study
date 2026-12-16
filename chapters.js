const chapters=[null];
function chapter(raw){
 return raw.trim().split(/^# /m).filter(x=>x.trim()).map(section=>{
 const [head,...lines]=section.trim().split('\n'),[title,source]=head.split('|');
 return {title,source,lines:lines.filter(Boolean)}
 })
}
chapters[1]=chapter(`# What manufacturing changes|Slides 1–8
A steel bar and a finished axle may contain almost the same material. The axle is worth more because it has the geometry, surface finish and strength to do a particular job. A factory creates that value by controlling a sequence of operations.
**The technical definition** covers physical and chemical processes that change geometry, properties or appearance. It also includes assembling several components. A process receives material, energy, equipment, tooling and labour. The outputs include useful parts, scrap and waste. A good process plan accounts for all three.
@1-7|Follow the material across the diagram. The resources entering from above allow the transformation. Scrap leaves through a different route from the finished part.
**The economic definition** asks how much usefulness and value the operations add. Making accurate threads changes a blank’s geometry. Hardening improves its wear resistance. Coating protects it against corrosion. Each can make the same piece of metal more useful to a customer.
The term originally referred to making things by hand. Modern plants combine skilled manual work, powered equipment, computers and automation. A design becomes useful at scale when a manufacturer can repeat it at the cost, quality and rate the market requires. This explains the historical link between manufacturing skill, technological development and economic output.
# Industries and what they supply|Slides 9–11
A production chain often crosses all three sectors. Mining bauxite supplies a resource. Refining and shaping aluminium turn it into usable products. Transport and distribution bring them to a customer.
|Sector|Main activity|Examples
|Primary|Obtain or cultivate resources|Mining, agriculture, forestry, fishing
|Secondary|Transform resources into usable goods or infrastructure|Manufacturing, construction, power generation
|Tertiary|Provide services|Transport, retail, banking, communications, education
A **consumer good** goes to the end user, such as a refrigerator. A **capital good**, such as a press, helps another organisation produce goods. The same material may enter either category. Manufacturing includes food processing, chemicals, textiles and electronics, although the course concentrates on discrete engineering parts and assemblies.
# Production quantity, variety and capability|Slides 12–18
**Annual quantity Q** counts units made during a year. **Product variety P** counts distinct product types. A plant can make 50,000 copies of one design or a few copies each of hundreds of designs. The first plant can spread dedicated tooling costs over many pieces. The second needs equipment that changes jobs quickly.
@1-14|Read the horizontal axis as annual output and the vertical axis as variety. The downward trend describes typical factories, with overlap at the boundaries.
Hard variety means products differ enough to need substantially different processes or setups. Soft variety means closely related designs share much of their routing and tooling, such as different lengths of the same shaft.
Before accepting an order, a manufacturer checks three limits.
-**Technological capability.** Which materials can the processes handle? Can the people and equipment produce and inspect the specified tolerance?
-**Physical limits.** Check dimensions and mass against the machine envelope, fixtures, lifting equipment, transport routes and building.
-**Production capacity.** Determine maximum output per time period under stated assumptions about shifts, staffing, availability and product mix. The slowest required stage can restrict an entire line.
!A line has three stations rated at 50, 36 and 48 pieces per hour. Each part visits all three. At steady state the line can deliver at most 36 pieces per hour, or 288 in eight productive hours. Planned stops and rejects reduce the quantity available for sale.
# Engineering materials|Slides 19–24
Process selection begins with material behaviour. A ductile metal can tolerate large permanent deformation. A brittle ceramic may fracture under the same loading, making powder shaping and sintering more attractive.
|Family|Structure and behaviour|Examples and implications
|Metals|Often alloys of several elements. Many conduct heat and electricity and deform plastically.|Iron-based steels and cast irons are ferrous. Aluminium, copper, nickel, magnesium and titanium alloys are non-ferrous.
|Ceramics|Compounds such as oxides, nitrides and carbides. Often hard and heat resistant with limited tensile ductility.|Crystalline ceramics include clay products and alumina. Glasses lack long-range crystalline order and are often silica based.
|Polymers|Long molecules built from repeating units. Temperature and chain structure strongly affect stiffness and flow.|Thermoplastics soften again, thermosets cure into networks and elastomers tolerate large recoverable strains.
|Composites|Distinct phases work together. A matrix supports and transfers load to reinforcement.|Glass fibres in a polymer provide stiffness along the fibre direction. Fibre orientation and bonding affect strength.
The lecture places steel at roughly 0.02–2.11% carbon by mass and common cast irons around 2–4%. Carbon content, other alloying elements and microstructure influence how these materials cast, form, machine and respond to heat treatment.
@1-20|The overlaps show how constituents from different material families combine. A composite retains distinct phases after processing.
# Shaping a part|Slides 25–34
A processing operation advances one workpiece towards its final state. Shaping changes geometry, property enhancement changes internal behaviour, and surface processing changes the exterior. The starting state distinguishes the four shaping families.
|Starting state|Mechanism|Typical operations
|Liquid or softened material|A cavity defines the shape as the material sets.|Casting a housing, moulding a polymer cover
|Loose particles|A tool gives powder its form and heat bonds the particles.|Pressing and sintering a bearing
|Ductile solid|Applied stress causes permanent change of shape with little loss of volume.|Rolling, forging, extrusion, wire drawing, deep drawing
|Solid stock|A tool or another energy source removes unwanted material.|Turning, drilling, milling, grinding, electrical discharge machining
In **forging**, dies compress the work. In **extrusion**, pressure forces material through an opening to produce a continuous profile. In **drawing**, tensile force pulls stock through a die. **Deep drawing** uses a punch to draw a flat sheet blank into a hollow cup.
@1-32|The forging dies close on the workpiece. In extrusion the material flows out through the die opening.
@1-33|In turning the workpiece rotates. In drilling and milling the cutting tool normally rotates. Compare the cutting edges with the surfaces they create.
A **net-shape** part leaves shaping with the final geometry. A **near-net-shape** part needs a small finishing allowance. Cutting a component from bar gives flexibility but produces chips. A casting with stock left only on sealing faces can reduce cutting time and material loss.
# Properties, surfaces and assembly|Slides 35–37
Heat treatment changes microstructure and can improve hardness, strength or ductility. Sintering strengthens particle contacts. Small dimensional changes may occur even when the intended change concerns properties. Finish critical dimensions after an operation likely to cause distortion.
Cleaning removes oil, dirt and oxides. Abrasive treatment changes texture, diffusion treatment changes near-surface composition, and coating or deposition adds a layer. Surface operations can protect against corrosion, improve wear behaviour, prepare a bond or build functional layers in electronics.
**Permanent joining** includes welding, brazing, soldering and adhesive bonding. In fusion welding the parent material melts locally. Brazing and soldering use a lower-melting filler while the parent parts remain solid. Mechanical assembly uses screws, nuts, bolts or interference fits. A replaceable cover usually favours removable fasteners. A sealed structural seam may favour welding.
# Choosing a factory layout|Slides 38–45
The ranges below are approximate annual quantities from the course. Product complexity, changeover time and demand stability can move a factory across a boundary.
|Production range|Equipment and layout|Typical example
|Low, about 1–100|A job shop groups general-purpose machines by function. Skilled operators follow different routes. Very large products may stay fixed while people and tools move.|Prototype aircraft or a custom machine
|Medium, about 100–10,000|Batch production completes a lot before changing setup. A cell groups dissimilar machines around a family of related parts.|Several sizes of pump shaft or gear
|High, about 10,000 to millions|Dedicated equipment or a sequence of specialised stations repeats the same operations.|Fasteners or vehicle assembly
**Quantity production** concentrates a high volume of one part on one or a few machines. **Flow-line production** moves a more complex product through successive operations. A line gains efficiency from specialisation but is sensitive to stoppages and unequal station times.
# How a production system works|Slides 38–39 and 46–47
Facilities include the plant, machines, tools, material handling and layout. Support systems organise what those facilities do. A cell may combine a robot and two machine tools, but it still requires a process plan, a production schedule and inspection criteria.
@1-47|Trace the order from planning to production. Quality information feeds back to the people who can adjust the method or schedule.
|Function|Decision|Output
|Manufacturing engineering|How should the design be made?|Routing, tooling, work instructions and process settings
|Production planning and control|What should run, where and when?|Material requirements, job releases and revised schedules
|Quality control|Does the output meet the specification?|Measurements, acceptance decisions and corrective feedback
# Applying the ideas to the exam|2023 Q1 and Q2(b) · 2024 Q1
Computers link the support functions. CAD defines geometry and tolerances. Computer-aided process planning selects a route. CAM generates machining instructions. Material requirements planning converts orders and stock records into purchase and production needs. Computer-aided inspection compares measured dimensions with the design.
**Lean manufacturing** begins with customer value. Trace the steps from order to delivery, identify waste, improve flow, let consumption trigger replenishment and keep testing improvements. Typical waste includes waiting, excess inventory, transport, unnecessary movement, overproduction, overprocessing and defects.
!For a prototype timing gear, speed of design changes favours rapid prototyping. A working metal gear needs accurate tooth geometry and a suitable material, so a forged blank followed by machining may be appropriate. A small printer gear made in large quantities can justify an injection mould. The word “gear” alone cannot select the process.
@products`);
chapters[2]=chapter(`# From pattern to finished casting|Pages 2–10
Casting is useful when a cavity can reproduce a shape more easily than a cutting tool can reach it. A pump housing, for example, needs an outer shell and an internal passage. The mould defines the outside. A core occupies the space that must remain empty.
The designer chooses an alloy and moulding method, decides how the mould will open, locates cores and designs the flow and feeding paths. The foundry prepares the mould, melts and conditions the charge, pours, allows solidification and cooling, removes the casting and finishes and inspects it.
A **pattern** is the positive model used to make a cavity. A **mould** contains the negative space the metal fills. A **core box** produces the core. A pattern can differ from the final drawing because the metal contracts, surfaces may be machined later and the pattern may need a slight taper called draft for withdrawal.
|What is reused?|Process|Reason
|Pattern only|Sand casting and shell moulding|A new mould is made around reusable tooling for each cycle.
|Neither pattern nor mould|Lost-wax investment casting|The pattern leaves by melting and the ceramic shell breaks away after casting.
|Mould|Gravity or pressure die casting|A metal die opens, ejects the part and closes for another cycle.
# Reading a two-part sand mould|Pages 5–10
@2-7|Follow the metal from the pouring cup down the sprue and through the runner towards the cavity. The riser has a separate feeding job as the metal freezes.
The **flask** holds the moulding sand. The upper half is the **cope** and the lower half is the **drag**. They meet at the parting line. The pattern is withdrawn from packed sand and the core is located in core prints. The halves must register accurately or a step appears at the joint.
The pouring basin receives the stream. A tapered **sprue** delivers it downwards. A runner distributes metal along the mould and ingates control entry to the cavity. Vents and permeable sand let displaced air and gases escape. A **riser** supplies liquid to a region as it contracts. It must remain liquid long enough to feed that region.
Sand accommodates many alloys and large parts with relatively inexpensive tooling. The expendable mould can be broken away from complex features. Grain texture, the alignment of the halves and movement of cores limit finish and accuracy. Cleaning includes removing adhering sand, cutting off gates and risers and grinding excess metal at the parting line.
# Filling the cavity before it freezes|Casting principles · 2023 Q3(c) and 2024 Q3(a)
**Fluidity** describes how far a melt travels through a passage before freezing stops it. A thin channel can freeze shut even when the liquid initially flows easily.
|Metal characteristic|Effect on filling
|Viscosity|Greater resistance to shear reduces flow under the same pressure difference.
|Surface tension and wetting|A non-wetting melt resists entry into fine corners and narrow passages.
|Inclusions and oxide films|Suspended particles and folded films can obstruct the stream and contaminate the casting.
|Freezing range|A broad interval between liquidus and solidus can produce a network of growing crystals that restricts the remaining liquid.
**Superheat** is the pouring temperature above the liquidus. More superheat usually extends the available flow time, although excess temperature can aggravate oxidation, gas pickup or mould reaction. A hotter mould and a less conductive lining reduce early heat loss. A cold metal die draws heat much faster than an insulating sand mould.
A smooth surface lowers resistance. Thin walls have a large cooling area relative to their volume, so they freeze early. Short runners and suitably placed gates reduce heat and pressure losses. A steady flow fills the cavity promptly. Turbulence can entrain air, break oxide films and erode sand.
!If two streams meet after their surfaces have partly frozen, a seam called a cold shut can remain. If metal stops before reaching the end of the cavity, the result is a misrun. Both point to a filling problem. A void in the last region to freeze suggests a feeding problem.
# Solidification, contraction and defects|Pages 3–10 · 2024 Q3(b)
Three stages explain most dimensional changes during cooling.
-**Liquid cooling.** Before the first solid forms, most melts decrease in volume. Fresh liquid can replace that volume while a path remains open.
-**Change of phase.** Most metals contract on freezing. Once a solid skin surrounds an isolated liquid pocket, the pocket can shrink into a cavity or distributed porosity. Some alloys behave differently, particularly when graphite forms.
-**Solid cooling.** The solid part usually continues to contract to room temperature. Pattern allowance compensates for predictable contraction. Restraint during freezing can cause hot tears. Uneven subsequent cooling can leave stress and distortion.
Thick intersections tend to freeze last. Directional solidification aims to make remote thin sections freeze first and the last liquid retreat towards the riser. A local chill extracts heat at a hot spot. A large or insulated feeder retains liquid. A machining allowance provides stock for later removal and serves a different purpose from shrinkage allowance.
Inspection starts with dimensions and visible surfaces. Rounded cavities may suggest trapped gas. Irregular internal voids near hot spots suggest shrinkage. A displaced passage suggests core movement. Confirm the suspected cause before changing pouring temperature or gating.
# Investment casting and the lost-wax route|Pages 11–25
A wax or suitable polymer model makes it possible to form undercuts and fine features that would trap a rigid reusable pattern. Investment refers to surrounding this model with refractory material.
@2-14|Individual wax patterns join a common sprue. The assembly receives a ceramic shell before the wax leaves and the metal enters.
-Produce the patterns and attach them to a central wax runner to form a tree.
-Dip the tree into ceramic slurry, apply refractory grains and dry. Repeat to build a shell with a fine inner surface and enough strength to hold the metal.
-Remove the wax and fire the shell. The empty ceramic cavity withstands alloys whose temperatures would shorten the life of many permanent dies.
-Fill the shell, let the metal solidify, break the shell away, separate individual pieces and finish the gates.
Advantages include repeatability, fine surface detail, freedom from a conventional sand-mould parting line and reduced machining on hard alloys. The slides give ±0.005 in, approximately ±0.127 mm, as an example of achievable tolerance. Actual capability depends on size, geometry and foundry control.
The method suits turbine blades, intricate fittings and surgical parts in a range of alloys. Pattern manufacture, repeated coating, drying, shell firing and inspection add cost and time. Very large pieces and deep narrow features can be difficult. Wax recovery and combining features in one part can offset some expense.
# Gravity and pressure die casting|Pages 26–34
A metal die conducts heat away quickly and reproduces the cavity on every cycle. The process trades higher tooling cost for repeatability, faster output and reduced finishing when enough parts are made.
**Gravity die casting** relies on liquid head to fill the tool. The surface is generally smoother than sand casting. Draft, removable cores and opening direction constrain geometry. The lecture uses walls around 3–5 mm as an indicative gravity-die range. Pressure filling can reach thinner features.
**Pressure die casting** uses a plunger to drive metal into a closed die. Clamping resists the opening force, cooling controls the cycle and ejector pins release the part. Non-ferrous alloys dominate because severe temperatures and chemical attack shorten die and injection-component life.
@2-27|The hot-chamber machine keeps its injection passage in the bath. Locate the furnace, gooseneck, nozzle, two die halves and clamping mechanism.
|Feature|Hot chamber|Cold chamber
|Metal supply|Injection system sits in the molten bath.|A separate furnace supplies each shot.
|How the die fills|A plunger forces metal through a submerged passage and nozzle.|A ram pushes the transferred charge along a shot sleeve.
|Cycle|Automatic refilling supports short cycles.|Transfer adds time and can lose heat.
|Material choice|Common for zinc and some magnesium alloys.|Common for aluminium and copper alloys that attack submerged equipment.
Fast filling reproduces fine detail but can trap gas. Tooling also limits undercuts and may leave ejector marks or flash. For a pressure-tight part, consider internal soundness as well as visible finish.
# Shell moulding|Pages 35–43
Shell moulding uses a reusable heated metal pattern and a thin expendable shell of resin-bonded sand. Investment casting sacrifices a wax pattern. This distinction explains the different cycles.
@2-40|The dump box puts coated sand against the heated pattern. Excess material falls away before the two cured halves are assembled.
The lecture describes heating the pattern to about 175–370 °C, applying a release coating and bringing the resin-sand mixture into contact with it. Heat cures a layer next to the pattern. The loose excess falls away and an oven completes curing. The shells are stripped, cores positioned, halves clamped and the mould supported with backing material. After pouring and cooling the shell breaks away.
Fine sand and controlled tooling give good finish and dimensional repeatability. The process can be automated for small and medium components such as gear housings, connecting rods and lever arms. Pattern and gating tooling are costly. The thin shell limits the amount of relatively expensive resin required.
# Three ways to use rotation|Pages 44–60
In a rotating mould the liquid requires a pressure gradient to move on a circular path. Higher pressure at larger radii helps fill the outer regions. The position of the cavity relative to the axis distinguishes three processes.
@2-52|A long spinning mould forms the outside of the pipe. Metal spreads along the wall and the unfilled centre becomes the bore.
|Method|Geometry and feeding|Typical parts
|True centrifugal|The axis passes through a hollow product. Rotation forms the bore without a central core.|Pipes, liners, bushings and sleeves
|Semi-centrifugal|A centred, usually vertical mould forms a solid axisymmetric component. A core can define a hole.|Wheels, gear blanks, pulleys and flywheels
|Centrifuge|Several cavities sit away from the axis. A central sprue feeds them through radial passages.|Small valve bodies, fittings and jewellery
Long pipe commonly uses a horizontal axis. Either the pouring spout or the mould can travel to distribute metal. Short pieces may use a vertical axis, where gravity produces a curved free surface that may need machining. A thin refractory coating on a metal mould favours cooling from the outside in. A thick insulating lining changes that heat flow.
In the pipe-making arrangement in the lecture, a moving cooled mould receives metal along its length and continues rotating during solidification. Lighter slag and inclusions collect towards the bore. Machining the inner layer removes them and corrects diameter variation. The dense outer region and lack of a central core are useful, while the finishing allowance and restricted geometry must enter the cost estimate.
!Choose by feature first. A hollow pipe suggests true centrifugal casting. A wheel suggests semi-centrifugal casting. A group of irregular small fittings spinning around a shared feed suggests centrifuge casting.`);
chapters[3]=chapter(`# Where a weld gets its strength|Pages 2–9
A welded joint forms when the contacting materials coalesce. Heating, pressure or both bring the surfaces into intimate contact. The process may add filler metal. In a fusion weld, part of the parent metal melts and solidifies with the filler. In pressure gas welding a flame softens the ends below their melting temperature and compression produces the bond.
A section across a fusion weld shows solidified weld metal, an adjacent **heat-affected zone** and relatively unchanged parent material. The heat-affected zone remains solid but its microstructure can change. Temperature, time at temperature and cooling rate therefore affect performance beyond the visible bead.
@3-9|The torch heats the joint, the separate rod adds metal to the pool and the bead forms behind the moving heat source.
# Oxyacetylene equipment and cutting|Pages 5–20
Oxygen supports combustion and acetylene supplies fuel. Cylinders, regulators, hoses, torch and tip form two separate delivery paths until the gases meet in the torch. A regulator lowers cylinder pressure to the working range. Gauges indicate supply and delivery pressures. The tip shapes the flame. Filler composition must be compatible with the joint and its service requirements.
Oxygen is stored as compressed gas. An acetylene cylinder contains a porous mass and solvent in which the gas is dissolved. Connections and hoses are specific to their services. A non-return valve limits reverse flow and a flashback arrestor is designed to stop flame propagation. A transport trolley and securing system protect cylinders against impact.
**Oxyfuel welding** uses the flame to melt joint edges. In **oxyfuel cutting**, preheating brings suitable steel to its ignition temperature. A separate oxygen jet sustains oxidation and expels the oxides through the kerf. Metals that form refractory oxides may cut poorly by this method even if they melt easily.
@3-17|Compare the mixing and delivery passages in the torch drawings. Cutting requires a separate oxygen stream in addition to the preheating flame.
# How flame chemistry affects the joint|Pages 21–24
The oxygen-to-acetylene balance changes the chemical environment at the hot metal. The approximate temperatures in the slides illustrate a trend. They are not equipment settings.
|Flame|How to recognise it|Metallurgical consequence
|Neutral, about 3,200–3,300 °C|Roughly equal supplied gas volumes and a distinct inner cone.|Little net chemical change. Common for low-carbon steel and general applications.
|Carburising or reducing, about 3,050 °C|Fuel-rich mixture with an acetylene feather beyond the inner cone.|Can introduce carbon or limit oxidation. Used in selected high-carbon or nickel-alloy applications. Unwanted carbon pickup can harm mild steel.
|Oxidising, up to about 3,600 °C in the lecture|Excess oxygen, shorter pointed inner cone.|Promotes oxidation. Selected copper alloys can benefit from a controlled oxidising condition, while ordinary steel can suffer oxide contamination.
!A joint can reach melting temperature and still be unsound because the flame changes the metal chemistry. Select a flame for compatibility with the base metal.
# Arc welding and the electrical circuit|Pages 28–33 and 51
An electric arc is a conducting column of ionised gas between electrode and work. Heat at the arc melts metal locally. The power source, leads, electrode, arc, workpiece and return lead complete the circuit. The work return carries welding current. Protective earthing serves a separate electrical safety function.
@3-30|Trace the closed circuit through the electrode and workpiece. Current flows through the welding circuit, while voltage is measured across the arc.
A **consumable electrode** carries current and melts to supply filler. A **non-consumable tungsten electrode** sustains the arc while the operator or machine adds filler separately when necessary. Shielding keeps atmospheric oxygen and nitrogen away from the hot metal. A gas envelope, flux products or a granular blanket can provide it.
The welding procedure specifies current, voltage, polarity, arc length, speed, filler and shielding. Current affects melting and penetration. Voltage relates to arc conditions and bead spread. Faster travel generally reduces heat delivered per unit length when power stays constant. Too little heat can leave incomplete fusion. Too much may increase distortion or burn through thin sheet.
Electrode classifications describe strength, position and operating compatibility. In the common AWS carbon-steel stick designation E6013, E identifies an electrode, 60 represents a minimum tensile strength of 60 ksi for deposited weld metal, 1 indicates all-position classification, and the final part of the code identifies coating and current characteristics.
# Four consumable-electrode processes|Pages 34–44
**Shielded metal arc welding (SMAW or stick)** uses a short flux-coated rod. The core melts into the pool. The coating produces shielding gases and slag, helps stabilise the arc and can add alloying constituents. Portability suits maintenance and construction. Rod changes interrupt the weld and solidified slag must be removed between passes.
@3-36|The electrode holder supplies current. Follow the flux coating to the pool and distinguish the core wire from the protective covering.
**Flux-cored arc welding (FCAW)** feeds a tubular wire containing flux. Some wires generate their own shielding and others require external gas. Continuous feeding increases deposition and reduces interruptions on long structural welds. Consider fume, slag and wire choice when assessing the method.
**Gas metal arc welding (GMAW)** feeds continuous wire through a contact tip. An external gas shields the arc. MIG uses inert gas, while MAG uses an active gas mixture. The process suits automation and produces little slag with solid wire. Draughts disturb shielding, contamination can create defects, and transfer mode influences suitable positions and thicknesses.
@3-41|The nozzle sends shielding gas around the wire. Metal leaves the wire tip and solidifies behind the pool.
**Submerged arc welding (SAW)** maintains the arc under a granular flux blanket. Some flux melts into slag, while unused granules can be recovered where appropriate. High deposition makes it useful for long straight or circumferential seams on thick material. The need to retain a bed of flux makes out-of-position work difficult.
@3-44|The flux hopper precedes the moving arc. Behind it, slag covers the solidifying bead.
# Tungsten and plasma arcs|Pages 45–50
In **GTAW or TIG**, a tungsten electrode produces the arc under inert shielding, often argon. Separate control of filler and heat helps the welder handle thin sections, alloy parts and root passes. The process can produce clean, precise beads with little spatter, but deposition is generally slower and torch and filler control require skill.
**Plasma arc welding** recesses the tungsten inside a constricting nozzle. An orifice gas passes through the arc, forming a concentrated jet of hot ionised gas. An outer gas stream protects the pool. With a transferred arc the workpiece forms one electrical terminal. With a non-transferred arc the circuit closes between electrode and torch nozzle and the jet carries heat to the work.
!For a thin stainless component where bead control dominates, explain the advantages of TIG. For a repetitive vehicle body seam, consider continuous-wire GMAW. For a long thick plate seam in a suitable position, SAW offers high deposition.
# Joint shape, weld shape and penetration|Pages 58–62
@3-59|Learn these five arrangements by tracing the two pieces before looking at the weld. In a sketch, show both pieces and label the joint.
|Joint|Relative position|Typical application
|Butt|Edges face each other in approximately one plane.|Pipe ends or plate seam
|Lap|One piece overlaps the other.|Vehicle sheet metal
|Tee|The edge of one plate meets the face of another.|Stiffening rib
|Corner|Two edges form an angle, often an L.|Box or frame
|Edge|Adjacent parallel pieces are joined along their edges.|Thin flanges
A **fillet** is a roughly triangular weld in an angle between surfaces. A **groove weld** occupies a prepared opening between edges. A tee can receive a fillet on one or both sides. A butt joint may use a square, V or other groove depending on thickness and access.
Complete joint penetration reaches through the intended joint thickness with root fusion. Partial joint penetration deliberately uses less. A specified partial weld differs from a full-penetration design that fails to fuse at the root. Access to the reverse side influences preparation, backing and inspection.
# Solving heat and speed problems|Pages 63–73
Electrical power is voltage V times current I. Efficiency η gives the useful fraction. Specific melting energy u tells how many joules are required per cubic millimetre. Cross-section A multiplied by travel speed v gives the volume deposited each second.
=ηVI = uAv     ·     v = ηVI / (uA)     ·     I = uAv / (ηV)
For the titanium example, the source supplies 30 × 100 = 3,000 W. At 70% efficiency the useful rate is 2,100 J/s. At 14 J/mm³ this melts 150 mm³/s. Dividing by 20 mm² gives **7.5 mm/s**.
For the second example, 72 mm² × 10 mm/s × 12.3 J/mm³ requires 8,856 W of melting power. At 75% efficiency the input is 11,808 W. Using the 20 V in the problem gives **590.4 A**. The printed 15 V in the final substitution is inconsistent with that result.
!For the exam fillet, two perpendicular 8 mm legs give A = ½ × 8 × 8 = 32 mm². The throat is about 5.66 mm. At 30 mm/s, 10 V and 75% efficiency the answer is I = 128u. The 2023 steel table gives 1,164.8–1,318.4 A. Using the separate lecture example’s u = 12.3 gives 1,574.4 A. Name your assumption and keep the units consistent.
%1
# Resistance welding and the spot cycle|Pages 74–84
Resistance welding develops heat inside a current path while electrodes hold the work together. For a simplified constant resistance R and current I over time t, the electrical energy is
=H = I²Rt     (joules when I is in A, R in Ω and t in s)
Doubling current gives four times the heat if resistance and time are unchanged. Contact resistance varies with force, surface films, temperature and contact area. Copper-alloy electrodes conduct heat and current readily, helping concentrate useful heating around the sheet interface.
@3-83|Follow the squeeze, current, hold and release stages. The weld nugget solidifies while the electrodes still exert force.
**Spot welding** produces individual nuggets in overlapping sheets. **Seam welding** uses rolling electrodes to make a succession of overlapping welds. **Projection welding** concentrates current and force at formed projections. **Flash butt welding** heats opposing ends by electrical flashing before axial upsetting joins them.
Spot welding gives rapid, repeatable joints, requires little edge preparation and suits automated body assembly. Equipment and control costs are significant. Both sides usually need electrode access, tips wear, surface films change heating and small indentations can remain. Thick sections demand much greater current and force.
# Hazards and process controls|Pages 18–20, 25–27 and 52–57
Gas work presents fire, flashback, leakage, burn and oxygen-displacement hazards. Arc work adds electric shock, intense ultraviolet and infrared radiation, fumes, spatter and hot slag. Engine-driven sets also introduce exhaust, fuel and rotating machinery hazards.
The lecture connects each risk to a control. Secure cylinders upright and transport them with suitable protection. Keep oxygen fittings free from oil and grease. Inspect hoses, leads and connections. Use suitable ventilation and local extraction, remove combustible materials, screen other people from the arc and wear appropriate filtered eye protection, gloves and protective clothing. Engine exhaust needs a safe discharge location.
These are study principles. Machine settings, filter shades, hot-work precautions and gas-system procedures must follow the supervised workshop procedure for the equipment and material.`);
chapters[4]=chapter(`# Why start with powder?|Pages 2–7
Imagine a plain bearing that releases oil while its shaft turns. A fully dense casting has no reservoir for that oil. By pressing particles together and bonding them while some spaces remain interconnected, a manufacturer can build the reservoir into the bearing wall.
**Powder metallurgy (P/M)** converts a mass of particles into a component of controlled composition, shape and density. A common route uses four operations. Make a suitable powder, distribute its constituents uniformly, press it into a shape that can be handled, then heat it to bond the particles. A finishing operation may follow.
@4-7|Follow the main path through the chart. Separate the preparation of the feedstock from the operations that give the part its shape and final strength.
Automotive production encouraged the growth of iron and steel powders alongside earlier copper applications. A die can reproduce the outline of a cam or gear on every stroke. This saves material and cutting time when thousands of identical parts are required. Powder production, precision dies and the press are expensive, so a small order for a simple shape can still favour machining from bar.
# How particles are made|Pages 8–10
A powder carries a record of its manufacturing route. A drop of liquid pulled into a sphere by surface tension packs and flows differently from a porous fragment left after oxygen is removed from an oxide.
|Method|Physical change and typical result
|Reduction|Remove oxygen from crushed ore or mill scale. The iron left behind often has a spongy, irregular structure.
|Electrolytic deposition|Metal ions deposit on the cathode. Conditions favour a loose deposit which can be collected, washed and broken up.
|Comminution|Impact and grinding fracture a brittle solid into smaller, angular pieces. Ductile material tends to flatten.
|Thermal decomposition|Heat breaks a compound such as a carbonyl or hydride down. Iron and nickel carbonyls can give very fine spherical powders.
|Precipitation|A change in solution chemistry separates a solid which can be collected and dried.
|Vapour condensation|A cooling metal vapour nucleates and grows into very fine particles.
|Atomisation|A gas or water stream breaks molten metal into droplets. Gas often gives round particles. Rapid water cooling tends to preserve irregular shapes.
**Elemental blends** allow the producer to adjust composition by weighing individual powders. Alloy formation then depends on diffusion during heating. **Prealloyed powder** starts with the alloy in each particle, improving chemical uniformity, though harder particles can resist pressing. In **mechanical alloying**, repeated impacts flatten, cold weld and fracture particles until the constituents become finely dispersed.
# Evaluating a batch|Pages 11–13
Bulk chemistry indicates which alloy can form. Surface chemistry matters because two particles touch at their surfaces. A persistent oxide film can inhibit bonding even when the overall analysis is correct. Particle texture, internal pores and work hardening also influence compaction.
-Sieve a representative sample through decreasing openings. Report the fraction retained in each size range. Small particles fill spaces between larger ones, but excess fines can make a powder cohesive.
-Measure how long a fixed mass takes to flow through a standard funnel. Poor flow causes inconsistent filling and a variable mass per stroke.
-Divide loose mass by the volume it occupies to find **apparent density**. Include the spaces between particles.
-Press samples at known pressures and compare their densities to measure **compressibility**. Test the unsintered specimens for **green strength**, their resistance to breaking during ejection and handling.
Smooth gas-atomised spheres tend to flow easily. Irregular water-atomised particles and sponge iron can interlock better. A blend may give both adequate flow and enough strength to survive transfer to the furnace.
!A 120 g charge with apparent density 3 g/cm³ needs 40 cm³ of filling space. At a green density of 6 g/cm³ the same mass occupies 20 cm³. In a straight die of constant area the initial fill height must therefore be twice the pressed height.
# Mixing, pressing and ejection|Pages 14–17
Blending usually combines different size fractions of one material. Mixing distributes different constituents. A lubricant limits friction at the die wall and eases ejection. A temporary binder helps a fragile compact survive handling. Differences in particle size and density can separate an initially uniform mixture during transport, so check the powder arriving at the press.
@4-17|The press supplies the load. The die controls the outside profile, punches compress the charge and a core rod can form an axial hole.
The feed shoe fills the cavity above the lower punch. First particles rearrange and fill gaps. As pressure increases, contacts flatten by plastic deformation or fracture and the real contact area grows. When the load comes off, elastic recovery causes slight expansion or **springback**. The lower punch then lifts the compact out.
Wall friction reduces pressure transmitted to material far from the moving punch. A tall compact pressed from one end can have a weak region near the other end. Opposed punches shorten the distance over which the load must travel. Unequal densities can produce unequal shrinkage and distortion in the furnace.
=Press load F = compaction pressure p × projected powder area A
!For a ring with outside diameter 30 mm and bore 10 mm, A = π(30² − 10²)/4 = 628.3 mm². At 400 MPa or 400 N/mm² the ideal load is 251,300 N, about 251 kN. Subtract the bore because the core occupies that area.
# What happens in the furnace|Pages 18–20
At the end of pressing there are many small contacts and a large free surface area. Heating makes atoms mobile. Transport of atoms into a contact builds a bridge or **neck** between particles and reduces surface energy. Continued neck growth increases strength. Some diffusion paths also bring the particle centres closer, shrinking pores and increasing density.
For solid-state sintering the principal material stays solid. A common classroom estimate is 70–80% of its absolute melting temperature. Some refractory systems require temperatures approaching 90%. Convert both temperatures to kelvin before taking a ratio. Temperature, holding time, atmosphere and powder size all affect the result.
|Furnace region|Purpose
|Preheat and purge|Drive off lubricant and binder gradually and displace air. Trapped decomposition gases can crack a compact.
|High-temperature zone|Hold long enough for diffusion, bonding and any intended alloying. The atmosphere limits oxidation or helps reduce surface oxides.
|Controlled cooling|Protect the hot product from air and control dimensional and microstructural changes before unloading.
In **liquid-phase sintering** a lower-melting constituent forms a liquid which wets the solid particles. Capillary forces help rearrange them and transport through the liquid can accelerate bonding. The remaining solid skeleton supports the shape. Too much liquid can cause slumping.
# Other consolidation routes and finishing|Pages 21–23, 33
|Route|How it changes the conventional sequence
|Press and sinter|Rigid tooling forms a green part. Separate furnace heating develops strength. Suitable for repetitive shapes that eject along the pressing direction.
|Metal injection moulding|Fine powder and binder flow into a mould. Remove the binder before final sintering. Allow for considerable shrinkage in small intricate shapes.
|Hot isostatic pressing|Heat and gas pressure act together from all directions on a sealed powder container or a part with closed pores. This reduces internal porosity.
|Powder forging|A heated preform undergoes large plastic deformation in dies. Pores close and load-bearing capacity increases.
|Hot rolling|Rolls consolidate powder or a powder preform into a continuous strip.
|Spray forming|Atomised droplets collect on a surface to build a deposit directly, which may then be worked to full density.
@4-33|Compare the routes across the same row. A gain in density or freedom of shape can cost more in tooling, processing time or dimensional control.
**Sizing** corrects dimensions by returning the sintered component to a precise die. **Coining** impresses detail and can densify local surfaces. **Repressing** raises density and may precede another sintering cycle. Large deformation moves the operation into powder forging. Machining, heat treatment or plating can provide features the die or furnace cannot.
**Impregnation** fills connected pores with oil or resin. Oil provides lubrication and resin can seal leakage paths. **Infiltration** draws a lower-melting molten metal into pores by capillary action. Once it freezes the metallic phase increases density and can improve strength or conductivity.
# Designing for a press|Pages 24–26
Sketch the direction of punch travel first. The die must be able to release every surface. A straight bore parallel to punch motion fits a simple core. A transverse hole locks the compact to the tool and is usually drilled later. Avoid narrow ribs, sharp internal corners and slender punches. These features fill poorly or concentrate load in fragile tooling.
Keep changes in section height to a minimum. Each level may need an independent punch movement to achieve comparable compression. Check projected area against available force and depth against the pressure that reaches the far end. Radial dimensions generally repeat more closely because a rigid die fixes them. Axial dimensions also respond to fill mass, punch position and elastic recovery. Allow for subsequent sintering changes in both directions.
# Choosing products and density|Pages 27–34
@4-29|Look for repeated outlines, holes parallel to the pressing direction and flat end faces. These features suggest why pressing can save several cutting operations.
|Product family|Reason for choosing powder
|Bearings, filters and flow regulators|Connected pores store oil or allow a controlled flow.
|Small gears, pawls and cams|The die forms complicated outlines repeatedly with little scrap.
|Tungsten products and cemented carbides|Powders permit consolidation of materials difficult to melt, cast or cut.
|Copper–graphite brushes|Copper conducts current while graphite supplies useful sliding behaviour.
|Magnets and demanding structural components|Composition, particle distribution and consolidation can produce specialised properties.
Residual pores reduce the area carrying a load and concentrate stress, particularly under repeated loading. Compare materials at a stated density. A porous filter and a forged connecting rod have opposite requirements. In the first case closing the pores would destroy the function. In the second, the extra cost of densification can be justified by fatigue performance.`);
chapters[5]=chapter(`# Cutting motion and feed motion|Part 1 · pp. 2–4, slides 2–5
A casting can give a shaft its rough outline. A bearing seat needs a more accurate diameter and a smoother surface. Machining achieves these by moving a cutting edge relative to the material and carrying away the excess as chips. Early hand and foot-powered lathes supplied the motion mechanically. Powered machine tools and numerical control make the same relative motions repeatable.
A wedge presses into the work. Material shears ahead of the edge and slides up the rake face as a chip. Clearance behind the edge limits rubbing on the new surface. **Cutting motion** provides the speed needed to form chips. **Feed** puts the edge into fresh material. **Depth of cut** measures penetration below the original surface.
|Operation|Primary motion|Feed and result
|Turning|Work rotates|Tool travels parallel to the axis to reduce the diameter.
|Facing|Work rotates|Tool travels across an end to form a flat face.
|Drilling|Relative rotation of drill and work|Axial feed starts a hole in solid material.
|Boring|Relative rotation of bar and work|A single edge enlarges or corrects an existing hole.
|Milling|Multi-edge cutter rotates|Work and cutter traverse past each other. Each tooth cuts intermittently.
|Shaping and planing|Tool reciprocates in shaping, work reciprocates in planing|Intermittent transverse feed produces a plane or groove.
|Grinding|Abrasive wheel rotates|Many small grains remove fine chips to control size and finish.
For a turned diameter changing from 54 to 50 mm, the tool moves inward by only 2 mm. It cuts at a radius, while the measurement across the shaft covers two radii.
# Turning an eccentric journal|Slides 6–8 · Part 2, pp. 7–8
Two cylindrical surfaces are concentric when they share an axis. An eccentric journal has an axis parallel to the main shaft but displaced by a distance e. This offset lets a rotating shaft produce reciprocating movement. The lathe cuts about its own spindle axis, so the intended centre of each journal must in turn coincide with that axis.
-Machine the main diameters and faces from a common reference. Mark the offset and angular position on the ends. Check there is enough stock for the displaced circle.
-For work between centres, prepare a second matched pair of centres. For chuck work, an independent four-jaw chuck allows opposing jaws to move the shaft sideways. A fixture, eccentric sleeve or calculated packing in a three-jaw chuck can repeat a known offset.
-Indicate the round reference diameter while turning the spindle by hand with power isolated. With parallel axes and a true reference cylinder, the difference between highest and lowest readings is 2e. Check both ends to detect tilt.
-Check clearance around the swept envelope and account for imbalance. Machine the offset portion, then verify its diameter, offset and angular relationship to the datum.
!If e = 3 mm, the indicator on the main reference surface should sweep 6 mm after the offset is set. A self-centring chuck alone would bring the original centre back to the spindle axis.
# Reading a screw thread|Part 1 · pp. 5–12
Picture a right triangle wrapped around a cylinder. Its base runs around the circumference and its rise is the axial distance a particular helix travels in one revolution. A small rise gives a large ideal mechanical advantage. Friction reduces the force actually delivered.
@5-8|Identify one crest, the two flanks descending from it and a neighbouring root. Read pitch in the axial direction and diameters across the axis.
The **major diameter** is the largest limiting diameter. It passes through external crests and internal roots. The **minor diameter** passes through external roots and internal crests. At the **pitch diameter** the basic ridge and groove have equal widths. This is critical to the fit of mating threads.
A **crest** joins the flanks at the top and a **root** joins them at the bottom. Thread depth is radial. The included angle lies between adjacent flanks in an axial section. Pitch P measures the axial spacing of corresponding points on adjacent profiles. For inch threads with t threads per inch, P = 25.4/t mm.
In **M6 × 0.75–5g6g**, M identifies the ISO metric form, 6 mm is nominal major diameter and 0.75 mm is pitch. The first tolerance class applies to the pitch diameter and the second to the major diameter. Numbers denote tolerance grades. Lowercase letters indicate an external thread and specify the tolerance position.
# Profiles, starts and hand|Part 1 · pp. 9–22
|Thread form|Why the geometry matters
|Metric or Unified V|A 60° included angle gives a robust fastening thread. The inclined flanks add friction and radial load.
|Square|Flanks normal to the axis transmit axial force efficiently. Narrow tools and the root shape make production harder.
|Acme|A 29° trapezoid provides a broader root and easier cutting. Split nuts allow backlash adjustment on feed screws.
|Buttress|One nearly square working flank carries a large load predominantly in one direction. The other supports the tooth.
|Worm|A screw-like member meshes with a wheel to transmit rotation between skew axes.
|Pipe|Parallel or tapered threads join pipe fittings. Sealing depends on the thread standard, form and sealing arrangement.
Unified coarse (UNC) suits general fastening. Fine (UNF) gives more threads per length and a larger root diameter at the same nominal size. Extra fine (UNEF) suits short engagement in thin sections. Constant-pitch series such as 8UN, 12UN and 16UN retain their specified threads per inch over several diameters.
@5-20|Trace one helix for a complete revolution. On a multiple-start screw the next visible ridge belongs to another helix.
=Lead L = number of starts × pitch P     ·     tan λ = L/(π × pitch diameter)
A two-start screw of pitch 3 mm advances 6 mm per revolution. The profile spacing remains 3 mm. A second start begins 180° around the work from the first. Viewed from the driven end, clockwise rotation advances a right-hand screw into a stationary nut. A left-hand screw advances anticlockwise.
# Cutting a thread on a lathe|Part 1 · pp. 23–24, slides 23–25
Prepare the blank to the specified diameter with a starting chamfer and sufficient run-out. Select the correct tool profile and use a centre gauge to set the tool square to the axis at centre height. The gearbox or change gears couple spindle rotation to the lead screw so the carriage advances by one **lead** per revolution.
The lecture suggests a lower speed, around a quarter of ordinary turning speed, to allow controlled run-out. Check a light scratch pass with a pitch gauge before deepening the cut. A compound slide set for flank feeding lets one edge remove most of the chip. Use successively smaller infeeds as the length of edge in contact increases.
Retract the tool at the end of a pass and restore the same spindle-to-carriage relationship for the return. Thread dial rules depend on the lead screw and pitch combination. For incompatible metric and inch combinations the half-nuts remain engaged and the drive reverses for return. Check pitch diameter or fit as well as the apparent crest shape.
# Speed, feed and cutting time|Part 1 · pp. 25–28, 30–36
One revolution of a bar of diameter D mm carries πD mm of its surface past the tool. Multiply by spindle speed N in revolutions per minute and divide by 1,000 to obtain metres per minute. In milling, use cutter diameter for peripheral speed.
=V = πDN/1000     ·     N = 1000V/(πD)
=Turning feed rate = fN     ·     Milling feed rate = f_z z N
Here f is millimetres per revolution, f_z is millimetres per tooth and z is the number of cutting teeth. Both products give millimetres per minute. Divide the effective travel, including any specified approach and overrun, by feed rate. Multiply by the number of equal passes. Loading, return and tool changes add to total cycle time.
-A 50 mm bar at 178 rpm gives π × 50 × 178/1000 = **27.96 m/min**.
-At 45 m/min on a 30 mm bar, N = 45,000/(30π) ≈ **477 rpm**. Recalculate actual speed if the lathe has discrete settings.
-For 350 mm of travel on a 50 mm bar at 44 m/min, taking π = 22/7 gives 280 rpm. Feed 0.5 mm/rev gives 140 mm/min. One pass takes 350/140 = **2.5 minutes**.
%2
# Cutting speed and tool life|Part 1 · pp. 29, 34, 37
An edge gradually wears on the clearance face and may crater where the chip rubs the rake face. Tool life is cutting time to a specified limit such as flank wear, loss of finish or dimensional error. Higher speeds usually raise temperature and shorten the useful life.
=Taylor’s equation    VTⁿ = C     ·     T₂ = T₁(V₁/V₂)^(1/n)
Keep tool and work materials, feed, depth, coolant and wear criterion comparable. With T in minutes, C is numerically the speed corresponding to a one-minute life. A straight line results when log V is plotted against log T. Its slope is −n.
-At 60 m/min the tool lasts 1 hour 21 minutes, or 81 minutes. With n = 0.25, C = 60 × 81⁰·²⁵ = 60 × 3 = **180** in the chosen speed and time convention.
-In the past papers T₁ = 1 minute at 60 m/min. Reducing speed to 15 m/min gives T₂ = 1 × 4⁴ = **256 minutes** for n = 0.25. The 2024 paper gives n. The 2023 version needs an explicit assumption, or leave the result as 4^(1/n).
-For high-speed steel with n = 0.185, changing the desired life from 50 to 135 minutes gives V₂ = 200(50/135)⁰·¹⁸⁵ ≈ **166.43 m/min**.
%5
# Dividing a circle accurately|Part 1 · pp. 42–54, 61–62
Each tooth space of a gear must advance the work through 360°/N for N teeth. A dividing head holds the blank and turns it through this increment between cuts. The usual single-start worm and 40-tooth wheel require 40 crank turns per work revolution. One whole crank turn rotates the work by 9°.
@5-48|Distinguish the crank from the work spindle. The worm reduction explains why the crank can turn several times while the work advances by one division.
**Direct indexing** disengages the worm. A plate attached to the spindle gives rapid divisions when the required count divides the plate count. Six equal parts on a 24-hole plate require four spaces each.
**Simple indexing** keeps the plate fixed and uses 40/N crank revolutions. For 64 divisions, 40/64 = 5/8 = 10/16. Move ten spaces on the 16-hole circle. Set sector arms to repeat the interval and approach from the same direction to take up backlash.
@5p-6|Each ring offers a different denominator. Count the spaces travelled, excluding the hole where the pin starts.
|Brown & Sharpe plate|Holes on its concentric circles
|1|15, 16, 17, 18, 19, 20
|2|21, 23, 27, 29, 31, 33
|3|37, 39, 41, 43, 47, 49
**Compound indexing** combines two movements. For 27 divisions, 40/27 can be written as 12/18 + 22/27. That is an arithmetic illustration. On the plate set above the circles are on different plates, so use the simpler 1 + 13/27. For a practical compound example on plate 1, 40/51 = 2/17 + 10/15. Both circles fit the same plate and the movements add.
**Angular indexing** uses crank turns = required work angle/9°. A 24° step requires 2⅔ turns, or two turns plus twelve spaces on an 18-hole circle.
# Differential indexing for 101 divisions|Part 1 · pp. 54–60
When the required fraction cannot be set on a fixed plate, choose a nearby trial count A that the available circles can represent. Release the plate and drive it from the work spindle through change gears. Its small movement corrects the crank setting at every step.
=Crank turns relative to plate = 40/A     ·     Signed ratio = 40(A − N)/A
For one complete work revolution the operator makes N moves of 40/A turns relative to the plate. The absolute crank travel must be 40 turns. Subtracting N × 40/A from 40 gives the correction and its direction.
-For **101 divisions**, choose A = 100. Move 40/100 = 2/5 turn, or eight spaces on a 20-hole circle.
-The ratio is 40(100 − 101)/100 = **−0.4**. Use the 40-tooth driver on the spindle and the 100-tooth driven gear for the plate.
-The negative sign requires the plate to move opposite to the crank. Under the lecture convention use two idlers in a simple train or one in a compound train. For a positive ratio use one simple-train idler or none in a compound train. Idlers change direction without changing the ratio magnitude.
-For the lecture example N = 57 and A = 56. The relative movement is 40/56 = 15/21 turn. The ratio is −40/56, so a 40-tooth driver and 56-tooth driven gear provide the required magnitude.
%3
# Spur gears and form milling|Part 2 · pp. 2–23
A spur gear transmits motion between parallel axes. The pitch circles of a pair roll together in the ideal model. Tooth profiles engage along the line of action. An involute can be traced by unwinding a taut string from a base circle. A pair of mating gears needs compatible module and pressure angle.
@5p-10|Find the pitch circle between root and tip circles. Addendum extends outward from it and dedendum extends inward.
For a standard unshifted full-depth metric spur gear let z be tooth count and m the module in millimetres. The circular pitch is the pitch circumference divided by tooth count.
|Dimension|Expression
|Pitch diameter d and circular pitch p|d = mz and p = πm
|Addendum and dedendum|m and 1.25m
|Working depth, clearance and whole depth|2m, 0.25m and 2.25m
|Outside and root diameters|m(z + 2) and m(z − 2.5)
|Tooth thickness at pitch circle without backlash|πm/2
Gear blanks can be cast, forged, extruded, stamped or pressed from powder. **Form cutting** uses a tool whose section approximates a tooth space. Because the involute curvature changes with tooth count, the cutter must match the module, pressure angle and appropriate range.
@5p-17|Each disc cutter in the set represents a different range of tooth counts. The profile on its edge cuts one space at a time.
|Cutter number in the lecture set|Tooth count
|1 · 2 · 3 · 4|135 to rack · 55–134 · 35–54 · 26–34
|5 · 6 · 7 · 8|21–25 · 17–20 · 14–16 · 12–13
!For 30 teeth and module 2 mm, turn a blank of outside diameter 64 mm. Pitch diameter is 60 mm. Select cutter 4 and centre it on the blank. Set whole depth 4.5 mm, cut across the face, withdraw and index 40/30 = 1 + 6/18 turns. Repeat for all spaces and check closure.
# Generating by shaping and hobbing|Part 2 · pp. 24–42
A generating machine reproduces the relative rolling motion of a meshing pair. Each cutting position removes a small portion of the space. Together the cuts form the involute. One generating tool can cover several tooth counts of the same basic system.
@5p-26|A pinion cutter reciprocates along the tooth face while cutter and blank rotate in a timed relationship. Radial movement establishes tooth depth.
**Pinion shaping** relieves the cutter on the return stroke. It can produce internal gears and reach closer to shoulders than a conventional hob, provided there is stroke clearance. **Rack shaping** rolls the rotating blank along a reciprocating rack cutter. Because the rack has finite length the machine periodically repositions it while maintaining the tooth spacing.
@5p-33|The hob resembles a worm with flutes across its threads. Those flutes supply the cutting edges. Count thread starts separately from flutes.
**Hobbing** uses continuous rotation of both members. If the hob has k starts, each revolution advances a spur blank by k tooth pitches. Thus blank rpm = hob rpm × k/z. At 300 rpm a two-start hob produces 20 rpm on a 30-tooth blank. Hobs may be high-speed steel, solid carbide or carbide tipped. Continuous cutting suits production of external gears and splines. Internal teeth and nearby shoulders restrict access.
Using the lecture’s axis-angle convention, a hob of lead angle λ is set at 90° − λ for a spur gear. For a helical gear of helix angle β use 90° − (β + λ) for opposite hands or 90° − (β − λ) for like hands. Check whether a machine scale reads the angle between axes or the swivel from perpendicular.
@5p-39|Follow the direction of travel relative to the blank axis. Feed direction is separate from the timed rotation which generates the tooth.
**Axial feed** traverses the face after depth is reached. **Radial feed** moves toward the blank centre and is common for worm wheels. **Tangential feed** passes the hob along its axis, often using a tapered entry. **Diagonal feed** combines travel across the face with a shift along the hob to distribute wear.
# Finishing and helical milling|Part 2 · pp. 43–57, Part 1 · pp. 63–64
Small pitch and profile errors cause variable contact force, noise and vibration at speed. The finishing method depends on hardness, remaining allowance and the error to correct.
|Method|Mechanism and suitable use
|Shaving|A serrated gear-like cutter meshes with the work at crossed axes and scrapes fine chips from tooth flanks, usually before hardening.
|Burnishing|Hard smooth gears roll against a softer workpiece. High spots deform plastically without chips.
|Grinding|An abrasive form wheel or generating threaded wheel removes hardened stock and corrects distortion following heat treatment.
|Lapping|Fine abrasive between mating surfaces removes local high spots and improves contact and finish. Large spacing errors require another method.
@5p-48|Compare the abrasive wheel contact with the tooth flank. Grinding can restore accurate profiles on hardened gears.
Helical teeth advance around the blank as they cross its width. For a helix angle β measured from the gear axis, normal module mₙ is measured perpendicular to the tooth. The transverse module is larger. The lead is the axial travel for one complete turn of the helix.
=mₜ = mₙ/cos β     ·     d = zmₜ     ·     outside diameter = d + 2mₙ     ·     lead = πd/tan β
Set the universal mill table to align the cutter with the tooth direction. Couple the table lead screw to the dividing head so travel by one helix lead turns the blank exactly once. With table screw pitch pₛ the crank needs 40pₛ/lead revolutions per screw revolution on a 40∶1 head. Choose the direction for the required hand and index between successive cuts.
# Broaching in one stroke|Slides 106–114
A broach carries a sequence of teeth along its length. The first teeth remove most of the allowance. Later teeth rise by less and finishing teeth repeat the final size. The machine provides linear motion and the successive tooth heights provide the feed. The initial cost of the tool is spread over many identical parts.
@5s-107|Trace the pull end, pilot, roughing teeth, finishing section and rear guide. The pilot enters the starting hole before the larger teeth cut.
An internal broach needs a starting opening and through clearance for features such as keyways or splines. Surface broaches machine external flats and contours. Pulling puts a long tool in tension. A push broach must be short and stiff enough to resist buckling. Spaces between teeth hold chips until each tooth leaves the cut.
Let b be apparent width and f the rise per tooth. Inclining an edge by θ increases engaged length to b/cos θ and decreases effective chip thickness to f cos θ. Their product stays bf. Use the circumference for width when a tooth cuts a complete circular wall.
=Chip area = bf     ·     removal rate per cutting tooth = bfV     ·     stroke time ≈ (work length + broach length)/V
Use matching length and time units. At 200 mm/s a 500 mm broach crossing 100 mm takes about 3 s, excluding handling and return. The instantaneous load is the force per tooth times the number cutting simultaneously. Increasing tooth spacing provides more chip room and reduces simultaneous engagement, but too few engaged teeth can cause uneven motion. The approximate spacing rule 1.75√L uses work length L in mm.`);
chapters[6]=chapter(`# Choosing a way to remove material|Pages 1–2, 48–49
A thin hardened part may deflect under the force of a cutting tool. A very small hole may be deeper than a slender drill can reliably reach. In both cases the important question is how to deliver energy to the small region that must be removed.
Conventional machining usually needs a harder cutting edge, direct mechanical contact and a path for chips. Special processes can remove material by local heating or electrochemical dissolution. Hardness then becomes less important than conductivity, heat flow or chemical response. The equipment, medium and waste stream become part of the selection.
|Process|Where energy acts|Medium|Main restriction
|EDM|Pulsed electrical discharges melt tiny craters|Liquid dielectric|A conducting workpiece and stable spark gap
|EBM|Focused fast electrons heat a very small spot|Vacuum|Chamber size, cost and low bulk removal rate
|ECM|Direct current dissolves metal at the anode|Flowing electrolyte|Conducting work and control of current distribution
|ECG|Anodic dissolution with abrasive cleaning|Electrolyte and conductive wheel|Conducting work and wheel access
Forming belongs to a different group. Pressure or electromagnetic forces move sheet or tube material into a new shape while retaining most of its mass.
# Electrical discharge machining|Pages 3–6
In **EDM**, sometimes called spark erosion, a shaped electrode and the workpiece are separated by a small fluid-filled gap. The dielectric normally resists current. When the local electric field becomes sufficiently high, a narrow channel ionises and conducts. A short pulse concentrates enough thermal energy to melt or vaporise a small volume.
@6-5|Identify the electrode, work, gap and surrounding fluid. The gap allows a spark to cross while keeping the two solid surfaces apart.
When the pulse ends, the conducting channel collapses. Some molten metal is ejected, leaving a crater. Fluid carries debris away and the gap regains its insulating behaviour. Many discharges at different points reproduce the electrode shape in the work, with a small allowance for the gap. In wire EDM a continuously renewed wire follows a programmed path through the material.
A large pulse can remove more material each time but tends to leave deeper craters. Shorter finishing pulses improve surface quality at the expense of time. Metal that melts and resolidifies on the wall forms a **recast layer**. Rapid heating and cooling can leave residual stress and fine cracks, important on a fatigue-loaded part.
# Why the EDM system needs feedback|Pages 7–10
-The pulse supply controls the energy and timing of discharges. The interval between pulses gives the dielectric time to recover.
-The electrode, often graphite or copper, defines the cavity. Electrode erosion changes its dimensions, especially at corners. Roughing and finishing may use separate electrodes.
-The feed servo responds to the electrical condition of the gap. Excessive clearance interrupts sparking. Too little clearance or accumulated debris can cause short circuits or sustained arcing.
-The tank, circulation system and filters supply clean dielectric, remove particles and carry away heat. Deep narrow cavities are difficult to flush.
The process permits die sinking in hardened tool steel, fine holes and removal of broken conductive tooling. Cutting forces are low, which helps slender sections. Production time, electrode manufacture, wear and inspection of the altered surface all add cost. An electrically insulating ceramic rules out ordinary EDM even if it has the same hardness as a machinable carbide.
# Electron beam machining|Pages 11–18
A hot tungsten cathode emits electrons by thermionic emission. A control electrode regulates the beam, and the potential difference to the anode accelerates the electrons. Electromagnetic lenses focus them. Deflection coils aim the spot. A vacuum reduces scattering by air molecules and protects the source.
@6-13|Trace the electrons from the gun through the focusing and deflection elements to the work. The pumping system maintains the environment along this path.
As the electrons slow in the material, their kinetic energy becomes heat. A high energy density raises a tiny region to melting and vaporisation temperatures. Vapour pressure helps eject liquid from a developing hole. The short interaction can confine heat to a narrow zone, though taper, a recast rim or local thermal damage can remain.
A roughing pump and high-vacuum stage evacuate the chamber. Pump-down and part handling add time even if each beam pulse is brief. The electron gun, vacuum system and specialised enclosure increase the investment. The process suits fine perforations, narrow slots and small precision features in difficult materials. Its low volume removal makes it unattractive for opening a large cavity.
!EDM needs a spark path between two electrodes in a dielectric. EBM brings fast electrons from a gun through a vacuum. Both are thermal, but only EDM must reproduce a tool-to-work discharge gap at the cut.
# Electrochemical machining|Pages 19–25
**ECM** reverses the material transfer idea behind electroplating. The work connects to the positive terminal and becomes the dissolving **anode**. The shaped tool is the negative **cathode**. A conducting solution such as aqueous sodium chloride or sodium nitrate carries ionic current across the narrow gap.
@6-24|Read the polarity before tracing the fluid circuit. The positive work loses metal. The returning electrolyte carries products away from the gap.
In the simplified iron example each iron atom releases two electrons. Water at the cathode accepts electrons and produces hydrogen and hydroxide ions. The dissolved iron ions can then form an insoluble hydroxide.
=Anode    Fe → Fe²⁺ + 2e⁻
=Cathode    2H₂O + 2e⁻ → H₂ + 2OH⁻
=Precipitation    Fe²⁺ + 2OH⁻ → Fe(OH)₂
The supply delivers high current at low voltage. Faraday’s law links removed mass to charge. For molar mass M, valence z, current I, time t, current efficiency η and Faraday constant F, the idealised relation is
=Removed mass = ηMIt/(zF)     ·     removed volume = mass/density
For the same material and efficiency, doubling current doubles the mass dissolved per second. Increasing hardness alone does not change the amount of charge required to remove one mole.
# Controlling shape in ECM|Pages 23–29
The tool advances as metal dissolves. A locally narrower gap has lower electrical resistance under otherwise similar conditions. More current passes there and the nearby high spot dissolves faster. A stable operating gap develops when recession balances feed. The electric field also spreads at edges, so the tool may need compensation or insulation where no cutting is intended.
The fixture locates the work and resists fluid pressure. A pump delivers electrolyte through the cut and gauges indicate flow conditions. Filtration removes sludge and cooling controls the temperature rise. Gas bubbles and hot fluid change conductivity and can make the gap remove metal unevenly.
ECM can shape hard alloys, complex contours, blade passages and inaccessible burrs without contact loads, significant cathode wear or a thermally resolidified layer. Its costs include the power supply, a specially shaped cathode, corrosion control and treatment of spent electrolyte. Stray attack and rounded corners can limit accuracy.
# Electrochemical grinding|Pages 30–35
**ECG** replaces the solid cathode with a rotating conductive wheel containing abrasive grains in a metal bond. The grains project above the conducting bond. They maintain separation and mechanically remove films that would otherwise slow dissolution. The bond carries current while the work remains anodic.
@6-31|The abrasive tips can touch the surface while the metal bond remains separated by electrolyte. This distinction explains how mechanical and electrochemical removal coexist.
Most stock can leave by electrochemical action. The abrasive contribution keeps fresh metal exposed and corrects high spots. Lower cutting forces and less frictional heating reduce the risk of burrs, distortion and grinding burn on thin conductive parts. Carbide tools, delicate tubes and hard alloy profiles are typical applications.
The wheel still wears and only surfaces within its reach can be ground. An electrolyte circuit, electrical insulation of the machine and corrosion control are required. Choose conventional grinding for a nonconductive material or when the chemical system is unjustified.
# High-rate forming|Pages 36–47
In **explosive forming**, a short pressure wave acts over a sheet and deforms it against a die. A transmitting medium distributes the pressure. The industrial attraction is the ability to form large panels or housings with a single principal die and without a matching large mechanical press. Specialised facilities, limited repetition rate and stringent safety requirements restrict its use.
**Electromagnetic forming** transfers energy through a changing magnetic field. A brief current pulse in a forming coil induces currents in a nearby conductor. Their opposing magnetic fields produce a mechanical pressure. The work accelerates and deforms plastically when the stress exceeds its dynamic flow resistance.
@6-45|Compare the coil position relative to the tube. An outside coil pushes the wall inward. An inside coil can expand it outward.
An external coil can crimp an aluminium sleeve onto a fitting. An internal coil can expand a tube into a surrounding profile. A flat coil can repel a sheet toward a die. Conductive metals couple efficiently. Low conductivity, excessive separation, coil loading and the practical size of the high-field region limit applications. Contact-free loading can protect a finished surface, though the part may still contact a die.
# Building the automotive answer|2024 · Q2(d)
For each example connect the physical mechanism to a particular feature. Then state why it helps and what limits production.
|Vehicle feature|Choice and benefit|Trade-off
|Small injector orifice|EDM erodes hardened conducting metal without loading a fine mechanical drill.|Control taper, electrode wear and the recast layer.
|Intersecting hydraulic passages|An ECM cathode dissolves a burr that a rigid cutter cannot easily reach.|Insulate nearby surfaces against stray dissolution and handle the electrolyte.
|Thin hard alloy component|ECG combines anodic removal and abrasive film clearing to reduce force and grinding heat.|The wheel must reach the surface and the work must conduct.
!A crimped sleeve is a useful example of special forming. When the question explicitly asks for three machining processes, select three examples that actually remove material.`);
chapters[7]=chapter(`# What a destructive test tells us|Slides 2–5
A design needs evidence about how much load a material can support, how far it will stretch and how it fails. A destructive test deliberately takes a specimen to a specified permanent change or to fracture. The resulting curve, broken surfaces and dimensions provide complementary evidence. A component that has been loaded to failure cannot return to service.
The test may qualify a new alloy, compare heat treatments, establish a design property or check a production batch. It is often quicker to interpret a broken specimen than to infer its strength from an indirect signal. The cost is the lost specimen and the uncertainty of applying a sample result to every part.
Choose a representative location and orientation. A specimen cut along the rolling direction can differ from one cut across it. Record geometry, surface preparation, temperature and loading rate. Repeat the test to reveal scatter. Use non-destructive inspection alongside sampling when every finished component must be screened.
# From tensile load to material properties|Slides 4–8
A tensile machine grips a specimen with a reduced parallel section. Measure its original gauge length L₀ and area A₀. An extensometer records extension over the gauge length while a load cell records force F. Axial alignment keeps bending from distorting the result.
=Engineering stress σ = F/A₀     ·     Engineering strain e = (L − L₀)/L₀
An original area of 50 mm² carrying 10 kN gives 10,000/50 = 200 N/mm² or 200 MPa. If a 50 mm gauge length extends by 0.05 mm, e = 0.001. In the linear elastic region the corresponding modulus is 200/0.001 = 200,000 MPa or 200 GPa.
@7-6|Read the slope near the origin, then find yielding, peak engineering stress and fracture. The falling branch after peak load coincides with local neck formation in a ductile specimen.
-The **proportional limit** marks the end of a linear stress–strain relationship. The **elastic limit** is the highest stress for complete recovery on unloading. These can differ.
-**Young’s modulus E** is the initial linear slope. For a nonlinear curve the tangent modulus is the slope at a specified point. A secant modulus joins the origin to a specified point. State that point when quoting the result.
-**Yielding** begins appreciable permanent deformation. Some steels show upper and lower yield points. Otherwise draw a line parallel to the initial elastic slope starting at strain 0.002. Its intersection gives the 0.2% proof stress.
-Work hardening increases the stress required for further plastic flow. **Ultimate tensile strength** is the maximum load divided by original area. Local necking then concentrates deformation in a shrinking section.
-At fracture the engineering stress is breaking load divided by original area. Fit the broken halves together to measure the final gauge length and measure the minimum area at the break.
=Elongation = 100(L_f − L₀)/L₀ %     ·     Reduction in area = 100(A₀ − A_f)/A₀ %
**Resilience** is elastic energy absorbed per unit volume, the area under the elastic portion. For linear behaviour up to yield it is σᵧ²/(2E). **Toughness** is the area under the whole stress–strain curve to fracture. A very strong but brittle specimen may absorb less energy than a weaker one that extends substantially.
# True stress and the onset of necking|Slides 4–8 · Both papers, Q5(c)
Engineering stress uses the original area throughout. True stress uses the area carrying the force at that instant. True strain adds small extensions as fractions of the current length. For uniform deformation with approximately constant plastic volume, AL = A₀L₀.
=ε = ln(L/L₀) = ln(1 + e)     ·     A = A₀ exp(−ε)     ·     σ true = F/A
Before necking, true stress is engineering stress multiplied by (1 + e) under this volume assumption. Once the neck forms, local area and strain must be measured at the neck. A falling engineering stress does not itself prove material softening.
The cable question gives two identical parallel strands and the power law σ = Kεⁿ. With equal load sharing, multiply the true stress by the **current** area of both strands. Work hardening raises stress while contraction reduces area.
=F = 2A₀Kεⁿ exp(−ε)     ·     (1/F)dF/dε = n/ε − 1
At the maximum load the derivative vanishes. The uniform true strain is therefore ε = n. This is the point where the increase in flow stress just balances loss of area.
-With n = 0.25 and K = 450 MPa, σ = 450(0.25)⁰·²⁵ = 318.20 MPa.
-Each original area of 7 mm² becomes 7 exp(−0.25) = 5.452 mm².
-The maximum combined load is 2 × 318.20 × 5.452 ≈ **3,469 N or 3.47 kN**.
%4
# Measuring energy in a sudden blow|Slides 9–17
Slow tension gives time for plastic strain to redistribute a local peak stress. A rapidly applied load can fracture the same material with much less warning. An impact test uses a standard specimen, often with a machined notch, to compare energy absorbed under a short loading event.
@7-9|The pendulum begins at a known height, breaks the specimen at the bottom of its swing and rises to a lower height. The scale converts the energy difference to joules.
=Absorbed energy ≈ mg(h₁ − h₂) − machine losses
Heights refer to the pendulum centre of mass measured from the same datum. For a 20 kg pendulum dropping from 1.2 m and rebounding to 0.45 m the apparent absorption is 147.15 J. Subtract 2 J of measured machine losses to obtain about 145 J. A lower rebound under identical conditions indicates more energy consumed in breaking the specimen.
|Feature|Charpy|Izod
|Support|Horizontal beam resting on two supports|Vertical cantilever clamped at the lower end
|Notch|Midspan, on the side away from the striker|Near the clamp with the notch facing the striker
|Blow|At midspan opposite the notch|On the free section above the notch
|What to draw|Two supports, central V and arrow on the opposite face|Fixed jaws, upright bar and arrow above the V
A standard full-size Charpy V specimen is 55 mm long with a 10 × 10 mm section. The notch is 45°, 2 mm deep with a 0.25 mm root radius. A tensile impact test instead applies a rapid axial pull. Compare results only for matching method, dimensions, notch and temperature. Pendulum energy in joules is distinct from tensile toughness per unit volume and fracture toughness of a cracked body.
# Temperature, constraint and fracture|Slides 12–23
A sharp notch concentrates stress and constrains lateral contraction. The resulting multiaxial tension makes local plastic relaxation harder. Lower temperatures and high strain rates can further restrict deformation. Together these explain why a steel that stretches well in a room-temperature tensile test may fail suddenly in a cold impact test.
Plot energy against temperature for a series of specimens. Many low- and medium-strength body-centred cubic steels show a **lower shelf** of low-energy cleavage, a steep transition and an **upper shelf** of higher-energy ductile tearing. Specify the criterion used for a transition temperature, for example a chosen energy or a fraction of shear fracture. The lecture’s nil-ductility criterion corresponds to essentially complete cleavage with negligible plastic deformation.
Many low-strength face-centred cubic alloys retain substantial toughness at low temperatures. Very high strength materials can have limited notch toughness over a wide range, especially with existing flaws. The shape of the transition curve therefore matters as much as the value at one temperature.
@7-21|Compare the amount of narrowing next to the fracture. The specimen with visible contraction underwent substantial plastic strain before separation.
**Ductile fracture** generally begins with voids around particles or inclusions. They grow, join and form a crack. In a round tensile bar the centre tears and the outer region often fails on sloping shear lips, giving a cup and cone. Very ductile metals may draw down nearly to a point.
**Brittle fracture** spreads rapidly with little gross change of shape. A relatively flat break can lie nearly perpendicular to the tensile direction. Cleavage crosses crystals on crystallographic planes. Intergranular fracture follows weakened grain boundaries. Surface appearance is evidence to combine with loading history and microscopy.
# Brinell indentation hardness|Slides 24–27
Hardness describes resistance to local permanent indentation or scratching. Indentation tests are quick and leave a small mark, so a part can sometimes remain usable. Check whether a mark is permitted on the surface being tested. A hardness measurement can track heat-treatment consistency and, for a given steel family, provide an approximate indication of tensile strength.
@7-27|The ball diameter D and residual impression diameter d determine the curved contact area. Measure the impression after unloading.
Use the specified ball, force and dwell time. Measure the imprint along two perpendicular diameters and average them. The modern HBW notation refers to a tungsten carbide ball. The conventional expression below uses millimetres and kilogram-force. For force in newtons multiply the numerator by approximately 0.102.
=HBW = 2F / [πD(D − √(D² − d²))]
!With D = 10 mm, d = 4 mm and F = 3,000 kgf, the result is about 229 HBW. A smaller impression at the same load indicates greater hardness. A large ball averages local structure well but needs a sufficiently thick specimen and room between impressions.
# Rockwell, superficial testing and Mohs|Slides 28–34
Rockwell measures permanent depth change. A preliminary load seats the indenter and establishes a depth reference. Apply the additional force, allow the specified dwell, then remove that additional force while retaining the preliminary load. Greater residual depth gives a smaller hardness number on the same scale.
|Scale|Indenter and force|Common application
|HRB|1/16 inch ball, 100 kgf total|Softer alloys and mild steel
|HRC|120° diamond cone, 150 kgf total|Hardened steels
|HRA|Diamond cone, 60 kgf total|Hard materials where a lighter regular load is appropriate
|Superficial N or T|Diamond for N or 1/16 inch ball for T, 15, 30 or 45 kgf total|Thin sections and shallow cases
@7-31|Check thickness, support, surface quality and spacing before comparing readings. A thin specimen can let the underlying support influence the measured depth.
Regular Rockwell uses a 10 kgf preliminary force and superficial Rockwell uses 3 kgf. A result of 62 HR30T identifies both the value and the 30 kgf superficial ball scale. A bare number cannot be compared across scales. Strength correlations depend on the material and treatment.
@7-34|Read Mohs as a ranking from talc to diamond. A higher member scratches a lower one, but the intervals do not represent equal increases in hardness.
The Mohs sequence is talc, gypsum, calcite, fluorite, apatite, orthoclase, quartz, topaz, corundum and diamond. It describes scratch resistance. It does not predict the energy absorbed in an impact.
# Why a rotating shaft can fail below yield|Both papers · Q5(a)
A steady transverse load produces a bending moment fixed in space. A point on a rotating shaft moves from the tensile side to the compressive side every half-turn. That point experiences a full cycle each revolution. Torque reversals add alternating shear and imbalance, vibration or misalignment can increase the stress range.
Fatigue typically starts at a surface imperfection or a geometric stress concentration. A small crack advances over many cycles until the remaining ligament can no longer carry the peak load. The final rapid break can occupy only part of the fracture surface. In a fatigue test an S–N curve relates cyclic stress amplitude to cycles to failure at stated mean stress.
-Increase a shoulder fillet radius so the load changes direction over a smoother contour and peak stress falls.
-Polish out machining scratches to remove small surface notches where cracks can start.
-Shot-peen the critical region to introduce residual surface compression. Applied tensile stress must first overcome that compression before it can open a surface crack.
!In the exam, give the physical reason after each improvement. Explaining how the load alternates earns a different part of the answer from listing treatments.`);
chapters[8]=chapter(`# Testing a part that must still work|Slides 2–5
A finished shaft can contain a crack even if a test coupon from the same heat of steel passed its tensile test. **Non-destructive testing (NDT)** examines the actual component without impairing its intended use. It can screen new production, monitor deterioration in service and help decide when maintenance is needed.
Most methods apply a known input and measure the response. Light reflects from a surface, sound returns from an interface, radiation passes through a section or a magnetic field changes near a crack. The inspector compares the response with a reference and separates material changes from effects of shape, surface condition and instrument settings.
-An **indication** is an observable signal. A change in section can produce a genuine signal even in a sound part.
-A **discontinuity** is an interruption in the material or geometry. A pore, inclusion or crack may account for a relevant indication.
-A **defect** is a discontinuity that fails the applicable acceptance criteria. Size, position, orientation and the intended service all matter.
A reliable inspection plan specifies the region to cover, the smallest relevant flaw, calibration reference, viewing or scanning conditions, evaluation rules and record. A clear result applies to that coverage and sensitivity. No single method proves that every possible flaw is absent.
# Visual testing (VT)|Slides 6–8
Start with the accessible surface. Remove dirt that could hide a feature, arrange suitable light and view from more than one angle. Direct examination can use the eye, magnifier, mirror, straightedge or weld gauge. A borescope, fibre-optic instrument or camera provides a remote view inside a passage.
@8-6|The camera brings an otherwise inaccessible surface into view. The inspector still needs light, line of sight and a reference for the size of a feature.
Look for distortion, incorrect assembly, obvious cracks, corrosion, missing material and weld profile problems such as undercut. Compare dimensions with the drawing. Record the location and include a scale in photographs. On a vehicle, a borescope can reveal scoring on a cylinder wall without removing the engine.
VT is fast, inexpensive and usable on virtually any visible material. It can guide the choice of a second test. Resolution, lighting, access and observer judgement limit the result. A clean exterior alone gives little information about an internal shrinkage cavity.
# Ultrasonic testing (UT)|Slides 9–13
A piezoelectric transducer converts an electrical pulse into a short burst of high-frequency sound. Returning sound produces an electrical signal in a receiving element. Differences in acoustic impedance at an interface cause part of the wave to reflect. A metal–air boundary can give a strong reflection, which is why a thin layer of couplant is needed between probe and component.
@8-10|The inspector holds the probe against the surface while reading the instrument. A return from an internal discontinuity can arrive before the back-wall echo.
In **pulse echo** the instrument measures the time between transmission and return. Calibrate velocity and probe delay with a known reference. A sound region gives a back-wall response at the expected time. An earlier echo or loss of the normal back-wall signal can indicate a discontinuity, a geometric feature or poor coupling.
=Straight-beam depth d = sound speed c × corrected round-trip time t / 2
!A longitudinal pulse travels at 5,900 m/s in the specified steel. A return after 8 μs gives d = 5,900 × 8 × 10⁻⁶/2 = 0.0236 m or **23.6 mm**. With an angled beam this calculation gives the path length to the reflector. Resolve it into depth using the refracted angle.
In **through-transmission** a transmitter and a separate receiver sit on opposite sides. A flaw can reduce the sound arriving at the receiver. The signal loss can locate a suspect region across the surface but gives little direct information about depth. The one-way travel path has no factor of two.
UT often gives immediate internal information from one side and can measure remaining wall thickness. A planar crack reflects best when the beam meets its face nearly normally. Scan with suitable beam angles to avoid missing unfavourably oriented flaws. Rough surfaces weaken coupling, coarse grains scatter sound and complicated contours produce extra echoes. Higher frequency improves resolution at the cost of penetration in attenuating materials.
# Radiographic testing (RT)|Slides 14–18
An X-ray or gamma-ray source, the part and an image detector form a projection system. Material between source and detector attenuates the beam. The amount transmitted depends on thickness, density, composition and radiation energy. Differences across the part produce contrast in the image.
@8-15|Follow the beam from the source through the test material to the film. A void along one path would reduce attenuation there.
A gas pore reduces the amount of metal along the beam path, so more radiation reaches the detector. With conventional negative film this usually appears darker. A dense inclusion may give the opposite contrast. Digital displays can invert the colours. Compare the indication with a known sound region and the image-quality reference.
RT is useful for gas porosity, shrinkage cavities and inclusions in castings and welds. The image can be retained for review. One exposure superimposes features through the thickness, so exact depth is ambiguous. A tightly closed planar crack can be missed if it produces very little thickness change along the beam. Equipment, access to opposite sides and exposure arrangements add cost. Ionising radiation requires qualified personnel and controlled inspection facilities.
# Magnetic particle testing (MT)|Slides 19–22
A ferromagnetic part such as a carbon-steel axle carries magnetic flux readily. A surface or near-surface crack interrupts the path. Flux leaks into the surrounding air and produces local poles that attract fine magnetic particles. A line of accumulated particles makes the interruption easier to see.
@8-20|The particle pattern maps areas where flux leaves and re-enters the surface. A bright line is an indication to evaluate against the shape of the part.
-Check that the material is ferromagnetic. Clean the area and identify likely crack directions, especially near fillets, holes and weld toes.
-Establish a field that crosses the expected crack. Apply the specified dry powder or liquid suspension. Visible particles provide contrast under suitable light and fluorescent particles are viewed under the specified UV-A conditions.
-Examine the pattern, mark relevant indications and repeat with a substantially different field direction. A crack nearly parallel to the first field may have caused little leakage.
-Record the result, demagnetise where required and remove residual particles. A residual field can attract debris during assembly.
MT is rapid and sensitive to fine surface cracks. Sensitivity decreases with depth and indication shape can be affected by abrupt changes in cross-section. Aluminium, copper and most austenitic stainless steels cannot be inspected by this method. The fact that a metal conducts electricity does not guarantee that it is ferromagnetic.
# Liquid penetrant testing (PT)|Slides 23–27
A wetting liquid enters a narrow surface opening by capillary action. After the excess has been removed, a developer draws retained liquid back out and spreads it over a contrasting background. A tight crack can therefore produce a much wider visible line.
@8-23|The inspector applies red penetrant around the machined opening. Only flaws connected to the surface can take up the liquid.
-**Pre-clean and dry.** Oil, oxide and moisture can block the opening. Heavy smearing during surface preparation can close a fine crack.
-**Apply penetrant.** Cover the inspection area and allow the specified dwell time for liquid to enter open discontinuities.
-**Remove excess.** Clear the background using the method for that penetrant system. Excessive cleaning can wash liquid out of the flaw.
-**Apply developer.** A thin, even layer draws the trapped liquid back onto the surface. Observe the required development interval.
-**Inspect and document.** Use appropriate visible light for colour contrast or the specified UV-A viewing conditions for fluorescent systems. Record location and shape, then clean the part.
Long linear indications suggest cracking or laps. Rounded indications may come from open pores. The displayed width includes spreading by the developer and does not directly measure crack depth. PT works on many clean nonporous metals, ceramics and compatible plastics, including nonmagnetic alloys. Rough or porous surfaces retain liquid everywhere and create a confusing background. Handle liquids according to their safety and disposal instructions.
# Other signals available to an inspector|Slides 5, 28–31
|Method|Measured response and useful application|Main qualification
|Eddy current|An alternating magnetic field induces currents in a conductor. A flaw changes coil impedance. Useful for tubes and near-surface cracks.|Requires electrical conductivity. Spacing, shape and material changes also affect the signal.
|Long-range ultrasound|Guided waves travel along pipe walls and reflect at changes in section.|Screens long runs from one location. Follow up local indications for precise sizing.
|Magnetic flux leakage|A sensor records escaped magnetic flux near metal loss in magnetised pipes or tank floors.|Needs a suitable magnetic material and access for the sensor.
|Acoustic emission|Sensors listen for transient elastic waves released by active cracking or other local changes during loading.|Several sensors help locate a source. An inactive flaw can remain silent.
|Leak testing|Pressure change, bubbles or tracer gas reveal a communicating path through a boundary.|Shows loss of tightness. A sealed internal flaw may give no signal.
|Thermal imaging|Abnormal temperature patterns reveal differences in heat flow, for example around a disbond.|Surface emissivity, access and the heating history can alter contrast.
|Laser methods|Optical measurements reveal small displacement or strain variations over an area.|Need optical access and controls appropriate to the laser.
|Vibration analysis|Changes in the vibration spectrum can reveal bearing wear, imbalance or misalignment.|Compare at similar speed and load with a baseline for the machine.
# Choosing two methods for a vehicle|2024 · Q2(c)
Start with the material and the location of the expected damage. Then check access, part shape, required speed and the evidence the test must produce.
|Inspection problem|Choice and reason|What could still be missed
|Fatigue cracking at a steel crankshaft fillet|MT highlights fine surface breaks at a stress concentration. Use two field directions.|A deep internal flaw may cause too little surface leakage.
|Internal discontinuity in a forged axle|Pulse-echo UT can estimate depth from one accessible side with little delay.|An inclined crack can reflect away from the probe.
|Surface crack in an aluminium wheel|PT enters an open crack even though aluminium is nonmagnetic.|A coating can seal the opening. Subsurface pores remain invisible.
|Gas porosity in an aluminium housing|RT records projected changes in material thickness across the casting.|Overlapping walls complicate interpretation and one view gives poor depth information.
!For six marks, give two complete examples. Name the part and the physical signal, tie one advantage to the inspection need and identify one realistic limitation for each. A useful comparison is UT for the inside of a shaft and MT for its ferromagnetic surface.`);
