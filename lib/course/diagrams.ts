/**
 * What every part of a drawing means, in easy words.
 *
 *   == drawing | Title | chapters
 *   label | what the teacher says          the label is lit up on the drawing while she speaks, if it is written there
 *   ~ how to draw it in the exam
 */
export type Diagram = { id: string; title: string; chapters: string[]; parts: { label: string; say: string }[]; draw: string };

const SOURCE = String.raw`
== parabola | Graph of a quadratic polynomial | polynomials
2 zeroes | The curve cuts the x axis at two points. So this polynomial has two zeroes.
2 | This point is one zero. Here the value of the polynomial becomes zero.
3 | This is the second zero. Read zeroes on the x axis, never on the curve.
~ Draw the two axes with a ruler. Mark the zeroes on the x axis first. Then draw one smooth curve through them by hand.
== lines | Two lines on a graph | linear
1 solution | These lines cross at one point. That point is the only answer.
0 solutions | These lines are parallel. They never meet, so there is no answer.
infinite | Here one line lies on top of the other. Every point is common, so there are endless answers.
~ Take three points for each line and join them with a ruler. Write the equation along each line, and mark the scale at the corner.
== jumps | An AP on a number line | ap
+3 | Every jump has the same length. This length is the common difference, d.
2 | This is where we start. It is the first term, {a}.
~ Draw a line, mark the terms, and show equal jumps above it.
== similar | Two similar triangles | triangles
A | {a} matches P. Matching corners have equal angles.
3 | This side matches the side of length six. So every side of the second triangle is two times longer.
x | To find x, multiply its matching side, four, by the same number, two.
~ Draw both triangles facing the same way, and write the letters in matching order. Then you will never mix up the sides.
== bpt | Basic proportionality theorem | triangles
DE ∥ BC | D E is parallel to the base. That is the condition of the theorem.
D | D cuts the left side into two parts, A D and D B.
E | E cuts the right side in the same ratio, A E is to E C.
~ Draw the triangle, then draw D E parallel to the base. Put small arrows on both parallel lines. For the proof, also join B E and C D.
== common-height | Triangles with the same height | similar-areas
h | Both triangles have their top at {a}. So this one height belongs to both.
4 | This is the base of the left triangle.
6 | This is the base of the right triangle. The areas are in the ratio four is to six.
~ Draw the big triangle, take D on the base, and join {a} to D. Then drop one dotted height from {a}.
== right-triangle | Sides of a right-angled triangle | trig pythagoras
θ | Always start from this angle. The names of the sides depend on it.
opposite | This side is in front of the angle, and does not touch it.
adjacent | This side is next to the angle.
hypotenuse | This is the longest side. It is always opposite the right angle.
~ Draw the right angle first and mark it with a small square. Then mark the angle theta, and name the three sides.
== altitude | Height drawn to the hypotenuse | pythagoras
h | This line comes from the right angle and stands straight on the longest side.
part 1 | The height cuts the hypotenuse into two parts. This is the first part.
part 2 | This is the second part. Height squared equals part one times part two.
~ Draw the hypotenuse as the base. Put the right angle on top, and drop a perpendicular from it. Mark both right angles.
== plane | Distance between two points | coordinate
(1, 1) | Start from this point. First go right, then go up.
3 | This is how far we go right. It is the difference of the x values.
4 | This is how far we go up. It is the difference of the y values.
5 | The slanting line is the distance. Three squared plus four squared is twenty five, and its root is five.
~ Draw the axes, mark the points, and join them. A small rough graph helps you to check your answer.
== tower | Angle of elevation | heights
60° | We look up from the ground. The angle between the ground and our sight line is the angle of elevation.
30 m | This is the distance from the tower. It is next to the angle, so it is the adjacent side.
h | This is the height that we want. It is opposite to the angle. Opposite and adjacent means tan.
~ Draw the ground, then the tower straight up. Join the top to the point on the ground. Mark the angle on the ground, and write what is given.
== depression | Looking up and looking down | heights
60° | From the top of the building, we look up at the top of the tower. This is the angle of elevation.
45° | From the same place, we look down at the foot of the tower. This is the angle of depression.
E | This flat line at eye level cuts the tower into two pieces. Find each piece, and add them.
7 m | The lower piece of the tower is as tall as this building.
~ Draw the ground, the building and the tower. Then draw the flat line from the top of the building. Both angles are measured from this flat line.
== tangent | Tangent and radius | circles
P | The line touches the circle only at this point. It is the point of contact.
5 | This is the radius. It meets the tangent at a right angle, always.
12 | This is the length of the tangent.
13 | This is the distance from the centre. It is the longest side of the right angled triangle.
~ Draw the circle with a compass. Draw the radius, and then draw the tangent at ninety degrees to it. Mark the right angle.
== two-tangents | Two tangents from one point | circles
P | From an outside point we can draw exactly two tangents.
equal | Both tangents have the same length. This is one of the most asked theorems.
A | The radius meets the tangent here at ninety degrees. It is the same at B.
~ Draw the circle and take P outside. Draw both tangents, join O to {a}, O to B and O to P, and mark the two right angles.
== inscribed | Inscribed angle | circle-angles
50° | This corner is on the circle. An angle like this is called an inscribed angle.
arc 100° | This is the arc in front of the angle. The angle is always half of this arc.
~ Mark three points on the circle. Join two of them to the third one. Then colour the arc that the angle opens to.
== cyclic | Cyclic quadrilateral | circle-angles
110° | All the four corners of this shape lie on the circle.
70° | This angle is opposite to the first one. Opposite angles add up to one hundred and eighty.
~ Draw the circle first, then put four points on it, and join them in order.
== tangent-inside | Tangent at a point on the circle | constructions
A | This is the point where we want the tangent.
tangent | Extend the radius beyond {a}. Then draw a line at a right angle to it. That line is the tangent.
~ Draw the ray from O through {a}. Put the compass at {a} and cut the ray on both sides. From these two points, draw arcs that cross. Join the crossing points.
== tangent-outside | Tangents from an outside point | constructions
P | This is the outside point. First join it to O.
M | M is the middle point of O P. Find it with a perpendicular bisector.
A | Draw a circle with the centre M that passes through O. It cuts the first circle at {a} and B. Join P to both. These are the two tangents.
~ Keep your pencil sharp, and leave all the compass arcs on the paper. The examiner gives marks for them.
== sector | Sector and segment | areas-circles
θ | This is the angle at the centre. It decides how big the slice is.
arc | The curved edge is the arc.
sector = slice | A sector is like a slice of pizza. It has two radii and one arc.
segment | A segment is the piece cut off by a straight line, the chord. It is the slice without its triangle.
~ Draw the circle and two radii. For a segment, join the ends of the radii, and shade the part between the chord and the arc.
== solids | Cylinder, cone and sphere | surface-volume
cylinder | It has two circles and one curved side. You need the radius and the height.
cone | It has one circle and a pointed top. The slope l is the slant height.
sphere | It is round everywhere. You need only the radius.
~ Draw the front edges with full lines and the hidden edges with dotted lines. Write r, h and l on the figure.
== joined | Two solids joined together | surface-volume
cone | The cone sits on top. Only its curved side is outside.
hemisphere | The hemisphere is below. Only its curved side is outside too.
hidden | The circles where they join are hidden inside. Don't count them in the surface area.
~ Draw the two shapes with the same radius, one on the other. Shade the part that we can touch from outside.
== histogram | Histogram | statistics
modal class | The tallest bar is the modal class. Most students are here.
mode | Join the top corners of the tallest bar with the bars on its two sides. They cross at one point. Drop a line from there, and you can read the mode.
students | The up line always shows the frequency.
marks | The flat line shows the classes. The bars touch each other, with no gaps.
~ Write the scale first. Make all bars of equal width, and use a ruler. No gaps between the bars.
== ph | The pH scale | acids
0 | The scale starts at zero. The strongest acids are here.
acid | Below seven is acid. Lemon juice and vinegar are here.
neutral | Seven is exactly neutral. Pure water is here.
base | Above seven is base. Soap and baking soda solution are here.
14 | The scale ends at fourteen, with the strongest bases.
~ Draw a long bar and write zero, seven and fourteen on it. Write acid on the left and base on the right.
== electrolysis | Electrolysis of water | reactions
cathode | This is joined to the negative side of the battery. Hydrogen comes here.
anode | This is joined to the positive side. Oxygen comes here.
2 parts | Water has two hydrogens for one oxygen. So we get two parts of hydrogen.
1 part | And only one part of oxygen.
water | A few drops of dilute acid are added, so that the water carries the current.
~ Draw a bowl of water, two test tubes upside down, and the two electrodes under them. Join the battery below. Show more gas in the hydrogen tube.
== nacl | How sodium chloride is formed | metals
2, 8, 1 | Sodium has only one electron in its last shell, so it is easy to give away.
2, 8, 7 | Chlorine needs one more electron to complete eight.
e^- | Sodium gives this electron to chlorine.
Na^+ | Now sodium has a plus charge, because it lost an electron.
Cl^- | Chlorine has a minus charge, because it gained one. Plus and minus pull each other, and the salt is formed.
~ Draw the shells as circles. Show the last electrons as dots. Draw one arrow from sodium to chlorine, and write the charges.
== methane | Methane | carbon
C | Carbon is in the middle. It has four electrons to share.
H | Each hydrogen shares one electron with carbon.
4 single bonds | Every line is one shared pair of electrons. Four lines mean four single covalent bonds.
~ Write C in the middle and four H around it. Join each one with a single line. For an electron dot diagram, draw circles that overlap, with two dots in each overlap.
== micelle | How soap holds dirt | carbon
oil | The oily dirt is in the middle.
tail | The tails of the soap mix with oil. So they all point inside.
head | The heads like water. So they stay outside.
water | The water carries the whole group away, with the dirt inside.
~ Draw a small circle for the oil. Around it draw eight pins with their heads outside. Label the head and the tail.
== orbit | A satellite in its orbit | gravitation space
Earth | The earth pulls the satellite all the time.
gravity | This pull is towards the centre of the earth. It keeps the satellite from flying away.
speed | The satellite is also moving sideways, very fast. So it keeps going around and does not fall.
~ Draw the earth, a circle around it, and the satellite on the circle. Show two arrows: gravity towards the earth, and speed along the circle.
== wire-field | Magnetic field around a wire | current-effects magnetic
current I | The current goes up through the wire. Point your right thumb this way.
field B | Your fingers curl around the wire. The field goes around in circles, in the same way.
~ Draw the wire straight up with an arrow for the current. Draw circles around it, closer together near the wire. Put arrows on the circles.
== motor | Electric motor | current-effects
N | This is the north pole of the magnet.
S | And this is the south pole. The magnetic field goes from north to south.
coil | The current flows in this coil. See the green arrows. It goes in opposite directions in the two long sides.
up | So this side is pushed up.
down | And this side is pushed down. That makes the coil turn.
split ring | After every half turn, it reverses the current, so the coil keeps turning the same way.
brush | The brushes touch the ring and bring the current from the battery.
~ Draw the two poles first, then the coil between them. Add the split ring, the brushes and the battery below. Label all five.
== heating-curve | Heating ice into steam | heat
0 | At zero degrees ice starts to melt.
melting | The line is flat. The heat is used only to melt the ice, so the temperature does not change.
100 | At one hundred degrees water starts to boil.
boiling | The line is flat again, and longer. Boiling needs much more heat than melting.
~ Draw the axes. Then draw a line up, a short flat line, a line up, and a long flat line. Write the two temperatures on the side.
== concave-mirror | Concave mirror and its focus | mirrors
C | This is the centre of curvature. It is two times as far as the focus.
F | Parallel rays meet at this point after reflection. It is the focus.
~ Draw the mirror with a compass, and shade its back with small lines. Draw the axis, and mark P, F and C at equal gaps.
== mirror-image | Image in a concave mirror | mirrors
object | The object stands beyond C, far from the mirror.
F | The first ray goes straight to the mirror, and comes back through the focus.
C | The second ray goes through C, and comes back on the same path.
image | The two rays meet here. The image is real, upside down and smaller.
~ Draw the axis, the mirror, F and C. Draw the object with an arrow on top. Then draw the two rays with arrows. The image is where they meet.
== refraction | Light going from air into glass | refraction
normal | This line stands straight on the surface. All angles are measured from it.
i | This is the angle of incidence, in air.
r | This is the angle of refraction, in glass. It is smaller.
bends in | Light slows down in glass, so it bends towards the normal.
~ Draw the surface with a ruler. Draw the normal as a dotted line. Then draw the two rays with arrows, and mark i and r.
== slab | Light through a glass slab | refraction
i | The ray comes in at this angle.
r | Inside the glass it bends towards the normal.
e | When it comes out, it bends away from the normal. This angle is equal to the first one.
shift | The ray that comes out is parallel to the first ray, but it has moved a little to the side.
~ Draw the slab with a ruler. Draw a normal at both the surfaces. Then draw the three rays with arrows, and extend the first ray as a dotted line to show the shift.
== convex-lens | Image in a convex lens | lenses
object | The object stands at two F, in front of the lens.
F | A ray parallel to the axis bends and goes through the focus on the other side.
image | The ray through the centre goes straight. Where the two rays meet, we get the image. It is real, upside down and of the same size.
~ Draw the axis and the lens. Mark F and two F on both sides, at equal gaps. Draw the object, then the two rays with arrows.
== concave-lens | Image in a concave lens | lenses
object | The object stands in front of the lens.
F | The parallel ray spreads out. It looks as if it came from this focus.
image | Follow it back with a dotted line. It cuts the centre ray here. The image is virtual, upright and small.
~ A concave lens is thin in the middle. Draw the parallel ray going outwards, and its dotted line back to F. The image is always between the lens and F.
== eye | The human eye | human-eye
light | Light enters the eye from the front.
cornea | The clear front layer. Most of the bending of light happens here.
lens | The lens makes the final focus. It becomes thick for near things and thin for far things.
retina | This is the screen at the back. The picture falls here, upside down.
optic nerve | This nerve takes the message to the brain, and the brain turns the picture the right way up.
~ Draw a big circle with a small bump in front for the cornea. Draw the lens behind it. Colour the back wall for the retina, and draw the nerve coming out of it. Label on one side only.
== myopia | Short sight and its correction | human-eye
meet too early | In short sight, light from far objects meets before the retina. So far things look blurred.
concave lens: | A concave lens spreads the light a little before it enters the eye.
the retina | Now the rays meet exactly on the retina, and the picture is clear.
~ Draw two eyes, one below the other. In the first, the rays meet before the back wall. In the second, add a concave lens, and make the rays meet on the back wall.
== prism | A prism splits white light | human-eye
white light | White light is a mixture of seven colours.
red | Red bends the least, so it is at the top.
violet | Violet bends the most, so it is at the bottom.
~ Draw a triangle. One ray goes in. Seven rays come out and spread. Write red at the top and violet at the bottom.
== series | Resistors in series | electricity
R_1 | The resistors stand one after the other.
one road only | There is only one road, so the same current goes through both. Add the resistances.
battery | The voltage of the battery is shared between them.
~ Draw one loop with a ruler. Put the resistors in the same line, and the battery on the other side. Show the current from plus to minus.
== parallel | Resistors in parallel | electricity
two roads | Here the current has two roads, so it divides.
R_1 | Both resistors get the full voltage of the battery.
R_2 | The total resistance becomes smaller than even the smallest one.
~ Draw two resistors, one below the other, and join their ends. Then join the battery to the same two ends.
== ohm | Circuit for Ohm’s law | electricity
resistor | This is the conductor that we want to study.
A | The ammeter measures current. It stands in the road, in series.
V | The voltmeter measures voltage. It stands across the resistor, in parallel.
key | The key opens and closes the circuit.
cell | The cell pushes the current around.
~ Draw one big loop with the cell, key, ammeter and resistor. Then add the voltmeter as a small side road across the resistor. Mark plus and minus.
== bar-magnet | Field of a bar magnet | magnetic
N | Outside the magnet, the lines start from the north pole.
S | They end at the south pole. Inside, they go from south to north, so each line is a closed loop.
~ Draw the magnet in the middle. Draw smooth curves from N to S on both sides. The lines must never cross. Put arrows on them.
== solenoid | Field of a solenoid | magnetic
N | A coil with current behaves like a bar magnet. This end is its north.
S | And this end is its south.
~ Draw a long coil. Inside it, draw two or three straight parallel lines. Outside, curve them back like a bar magnet. Put arrows on every line.
== heart | The human heart | life-processes
less O_2 | Blood that has less oxygen comes from the body to the right side.
to lungs | The right side sends it to the lungs, to get oxygen.
more O_2 | Blood full of oxygen comes back to the left side.
to body | The left side pumps it to the whole body. So its wall is the thickest.
~ Left and right are of the person, not of your paper. So the left side of the heart is drawn on your right. Draw four rooms, and show the flow with arrows.
== nephron | A nephron, the filter in the kidney | life-processes
blood | Blood with waste comes in here.
glomerulus | This is a knot of tiny blood vessels. The blood is filtered here.
capsule | This cup is Bowman's capsule. It collects the filtered liquid.
tubule | In this long tube, the useful things go back into the blood: glucose, salts and most of the water.
collecting duct | What is left is urine. It flows down this duct.
~ Draw the cup first, with the knot of blood vessels inside. Then draw the long twisted tube, and join it to the straight duct. Label the four parts.
== digestive | The human digestive system | life-processes
mouth | Food is chewed here, and saliva starts to digest starch.
food pipe | The food pipe pushes the food down.
stomach | Acid and pepsin start to digest proteins here.
liver | The liver makes bile, which breaks fat into small drops.
pancreas | The pancreas sends juice that digests starch, protein and fat.
small | In the small intestine, digestion is completed, and the food goes into the blood.
large | The large intestine takes back water from what is left.
~ Draw it as one long pipe: mouth, food pipe, stomach, small intestine, large intestine. Then add the liver on one side and the pancreas below the stomach. Label with straight lines that don't cross.
== neuron | A nerve cell | control
dendrite | These branches pick up the message.
axon | The message runs along this long fibre.
message | It goes in one direction only, from the dendrites to the nerve ending.
~ Draw a star shaped body with a dot for the nucleus. Add short branches on it, one long fibre, and small endings. Show the direction with an arrow.
== reflex | A reflex arc | control
hand on hot pan | The skin feels the heat.
sensory | The sensory neuron carries the message to the spinal cord.
relay | The relay neuron, inside the spinal cord, passes it on at once.
motor (to muscle) | The motor neuron carries the order to the muscle, and the hand moves away.
~ Draw the hand on one side and the spinal cord on the other. Draw one line going in and one line coming out, with arrows. Label sensory, relay and motor.
== brain | The human brain | control
cerebrum | The biggest part. It is for thinking, memory, seeing, hearing, and moving when you want to.
cerebellum | It keeps your balance, and makes your movements exact.
medulla | It controls the heartbeat and breathing, even when you sleep.
pituitary | This small gland sends out many hormones.
spinal cord | It joins the brain to the rest of the body.
~ Draw a big shape like a boxing glove for the cerebrum. Put the small cerebellum below it at the back, and the medulla going down into the spinal cord.
== flower | Parts of a flower | reproduction
anther | The anther makes pollen grains. They carry the male cells.
stamen | The anther and its stalk together are the stamen, the male part.
stigma | The stigma is sticky. It catches the pollen.
ovary | The ovary holds the ovules. After fertilisation it becomes the fruit.
~ Draw the pistil in the centre first, then the stamens on both sides, then the petals. Label the female parts on one side and the male parts on the other.
== pollen-tube | Fertilisation in a flower | reproduction
pollen grain | The pollen grain falls on the top of the pistil.
stigma | The stigma holds it.
pollen tube | It grows a thin tube down through the style. The male cell travels inside this tube.
ovule | The tube reaches the ovule. The male cell joins the egg here. This is fertilisation.
ovary | Later the ovary becomes the fruit, and the ovule becomes the seed.
~ Draw a bottle shape for the pistil. Put a round pollen grain on top, and one long tube going down to the ovule. Label the five parts.
== budding | Budding in hydra | reproduction
hydra | This is the parent hydra.
bud | A small bump grows on its body. It is called a bud.
new | The bud becomes a small hydra. Then it separates and lives on its own.
~ Draw three stages in a row: the hydra, the hydra with a bud, and the parent with the new hydra. Join them with arrows.
== female-system | Female reproductive system | reproduction
ovary | There are two ovaries. One of them releases an egg every month.
oviduct | The egg travels through this tube. Fertilisation takes place here.
uterus | The baby grows here, in the thick and soft wall.
cervix | This is the narrow lower end of the uterus.
vagina | The baby comes out through here at birth.
~ Draw the uterus like an upside down pear. Add a curved tube on each side, and an oval ovary near the end of each tube. Label only one side.
== punnett | Cross between two Tt plants | heredity
T | One parent gives a capital T, or a small t.
TT | Two capital letters. This plant is tall.
Tt | One capital and one small. It is still tall, because T is dominant.
tt | Two small letters. Only this plant is short. So the ratio is three is to one.
~ Draw a square with four boxes. Write one parent's letters on top, and the other's on the side. Fill in each box with one letter from the top and one from the side.
== food-chain | A food chain | environment env-management
grass | Plants make food using sunlight. They are the producers.
grasshopper | It eats the grass. It is a primary consumer.
frog | The frog eats the grasshopper. It is a secondary consumer.
snake | The snake eats the frog. It is at the top of this chain.
~ Write or draw them in one line. The arrow points from the food to the one who eats it, because energy moves that way.
== pyramid | Pyramid of energy | environment
grass | Producers are at the bottom. They have the most energy.
grasshopper | The grasshopper gets only one tenth of it.
frog | The frog gets one tenth of that.
snake | The snake gets very little. That is why food chains are short.
~ Draw a triangle and cut it into four layers. Put plants at the bottom. Take away one zero at each step as you go up.
== mitosis | Two stages of mitosis | energy-life
metaphase | All the chromosomes stand in one line, in the middle of the cell.
anaphase | They split, and the two halves are pulled to the opposite sides.
~ Draw a round cell for metaphase, with the chromosomes in the middle, and thin fibres from both the ends. For anaphase, draw a longer cell, with V shaped halves moving apart.
== power-plant | Thermal power plant | green-energy
fuel | Coal or gas is burnt here.
boiler | The heat turns water into steam.
steam | The steam comes out with great force.
turbine | The steam turns the blades of the turbine.
generator | The turbine turns the generator.
electricity | And the generator gives us electricity.
~ Draw five boxes joined by arrows. Write the name inside each box, and the kind of energy on each arrow.
== disaster-cycle | Disaster management cycle | disaster
preparedness | Before a disaster, we plan, practise and keep things ready.
disaster | Then the disaster strikes.
response | At once, people are rescued, and they get first aid, food and shelter.
recovery | Slowly, houses, schools and roads are repaired.
prevention | We learn from it, and make stronger buildings and better warning systems.
~ Draw a circle with arrows in one direction. Write the stages around it, in order.
`;

export const DIAGRAMS: Diagram[] = SOURCE.split(/^== /m).slice(1).map((block) => {
  const [head, ...lines] = block.trim().split("\n").map((l) => l.trim());
  const [id, title, chapters] = head.split(" | ");
  return {
    id, title, chapters: chapters.split(" "),
    parts: lines.filter((l) => !l.startsWith("~ ")).map((l) => { const [label, say] = l.split(" | "); return { label, say }; }),
    draw: lines.find((l) => l.startsWith("~ "))!.slice(2),
  };
});
export const chapterDiagrams = (id: string) => DIAGRAMS.filter((d) => d.chapters.includes(id));
