/** The rest of each chapter, after the first lesson. See ../parts.ts for the format. */
export default String.raw`
== triangles
# The famous proof: BPT | If a line is parallel to one side of a triangle, it cuts the other two sides in the same ratio. Let us prove it.
@bpt | Here D E is parallel to B C. We must show that A D by D B is equal to A E by E C.
Join BE and CD. Draw EN ⊥ AB, DM ⊥ AC | First the construction. Join B E and C D. Draw a height from E, and a height from D.
[ar(ADE)/ar(BDE)] = [[1/2] × AD × EN/[1/2] × DB × EN] = [AD/DB] | These two triangles have the same height, E N. So their areas are in the ratio of the bases. A D by D B.
[ar(ADE)/ar(CED)] = [AE/EC] | In the same way, with the height D M, we get A E by E C.
! ar(BDE) = ar(CED): same base DE, same parallels | Now the main line. These two triangles stand on the same base D E, between the same parallel lines. So their areas are equal.
So [AD/DB] = [AE/EC]. Proved | The left sides are equal, so the right sides are equal too. Proved.
? Triangles BDE and CED have equal areas because > same base, same parallels > they are similar > both are right-angled | Which reason do we write here?
= Both stand on DE, and BC is parallel to DE.
Figure 1 , given 1 , construction 1 , proof 2 | In the exam, the figure and the construction carry marks too. So never skip them.
# Three tests of similarity | To say that two triangles are similar, you must name the test. There are only three.
AA: two angles equal | If two angles are equal, the third is equal by itself. This is used the most.
SAS: two sides in ratio, and the angle between them equal | For S A S, two pairs of sides are in the same ratio, and the angle between them is equal.
SSS: all three sides in the same ratio | For S S S, all three pairs of sides are in the same ratio.
[4/6] = [5/7.5] = [6/9]  → similar by SSS | Four by six, five by seven point five, and six by nine. All are two by three. So they are similar.
Where do equal angles hide? | Now, where do you find equal angles? Look for these three things.
! Common angle ,  opposite angles ,  parallel lines | An angle shared by both triangles. Angles opposite each other when lines cross. And equal angles made by parallel lines.
AB ∥ DC , diagonals meet at O | For example, a trapezium. A B is parallel to D C, and the diagonals meet at O.
∆AOB ∼ ∆COD by AA → [OA/OC] = [OB/OD] | The angles at O are opposite, and the parallel lines give another pair. So the triangles are similar, and we get this ratio.
? Two triangles have angles 50°, 60° and 50°, 70°. They are > similar > not similar > can't say | Your turn. First find the third angle in both.
= The third angles are 70° and 60°, so all three match.
# Shadows and heights | Similar triangles can measure a tall building, without climbing it.
Same time of the day → same angle of the sun | At the same time, the sun makes the same angle with everything. So the triangles are similar.
[height of pole/its shadow] = [height of tower/its shadow] | So height by shadow is the same for both.
Pole 6 m , shadow 4 m.   Tower's shadow 28 m | A pole of six metres has a shadow of four metres. The tower has a shadow of twenty eight.
[6/4] = [h/28] → h = 42 m | Six by four equals h by twenty eight. So the tower is forty two metres.
Lamp post 6 m , girl 1.5 m , 9 m away | Now a harder one. A lamp post is six metres high. A girl of one and a half metres stands nine metres away. How long is her shadow?
Shadow = x : [6/1.5] = [9 + x/x] | Let the shadow be x. The big triangle has the base nine plus x. The small one has the base x.
4x = 9 + x → x = 3 m | Six by one point five is four. So four x is nine plus x. The shadow is three metres.
? A 2 m stick has a 3 m shadow. A tree's shadow is 15 m. The tree is > 10 m > 22.5 m > 14 m | Your turn.
= [2/3] = [h/15], so h = 10
# Sides and perimeters | One more easy fact, that gives quick marks.
! Perimeters are in the same ratio as the sides | If two triangles are similar, their perimeters are in the same ratio as their sides.
Sides 4, 5, 6.   Similar triangle: perimeter 90 | The sides are four, five and six. A similar triangle has the perimeter ninety. Find its sides.
4 + 5 + 6 = 15 , [90/15] = 6 | The first perimeter is fifteen. Ninety is six times that.
! Sides: 24 , 30 , 36 | So every side is six times bigger. Twenty four, thirty, and thirty six.
Heights and medians too | Heights and medians are also in the same ratio. But areas are not. Areas go with the square.
? The sides are in the ratio 2 : 3. The first perimeter is 20. The second is > 30 > 45 > 25 | Your turn.
= 20 × [3/2] = 30
#ssc Angle bisector, and three parallel lines | Two more properties, only for the Maharashtra board. Both are just ratios.
Bisector of ∠B meets AC at D | A line cuts angle B into two equal parts, and meets A C at D.
! [AB/BC] = [AD/DC] | Then A B by B C is equal to A D by D C. The two sides, and the two parts.
LM = 6 , MN = 10 , TN = 8 , MT bisects ∠M | From a board paper. L M is six, M N is ten, T N is eight. M T bisects angle M. Find L T.
[6/10] = [LT/8] → LT = 4.8 | Six by ten equals L T by eight. So L T is four point eight.
Three parallel lines: AB ∥ PQ ∥ DC | Now, three parallel lines cut by two lines.
! [AP/PD] = [BQ/QC] | They cut both lines in the same ratio.
AP = 15 , PD = 12 , QC = 14 → BQ = 17.5 | Fifteen by twelve equals B Q by fourteen. So B Q is seventeen point five.
? AB = 9, BC = 12, AD = 3 and BD bisects ∠B. DC is > 4 > 6 > 2.25 | Your turn.
= [9/12] = [3/DC], so DC = 4
#ssc A question that came three times | This question came in twenty twenty two, twenty twenty five and twenty twenty six. So learn it well.
XY ∥ AC , 2AX = 3BX , XY = 9. Find AC | In triangle A B C, X Y is parallel to A C. Two A X equals three B X, and X Y is nine. Find A C.
[AX/BX] = [3/2] | From two A X equals three B X, A X by B X is three by two.
[AX + BX/BX] = [3 + 2/2] → [AB/BX] = [5/2] | Add one to both sides. This gives A B by B X, five by two.
∆BCA ∼ ∆BYX by AA | The triangles are similar, because angle B is common, and the lines are parallel.
[AB/BX] = [AC/XY] → [5/2] = [AC/9] | So the sides are in the same ratio. Five by two equals A C by nine.
! AC = 22.5 | A C is twenty two point five.
? If 3AX = 4BX, then AB : BX is > 7 : 3 > 4 : 3 > 7 : 4 | Your turn. First write A X by B X.
= AX : BX = 4 : 3, so AB : BX = 7 : 3
BD bisects ∠B , DE ∥ BC → [AB/BC] = [AE/EB] | Another favourite. B D bisects angle B, and D E is parallel to B C.
[AB/BC] = [AD/DC] = [AE/EB] | The bisector gives A D by D C. The parallel line gives the same thing. So the two are equal. Only two lines, for three marks!
== similar-areas
# When the height or the base is the same | Three short cases. Learn to see which one it is.
! Same height: areas are like the bases | If the height is the same, only the bases matter.
@common-height | Both triangles go up to the same point A. So the height is the same.
BD = 7 , BC = 20 → [A(ABD)/A(ABC)] = [7/20] | Here B D is seven, and B C is twenty. So the ratio is seven by twenty. One full mark, in one line.
! Same base: areas are like the heights | If the base is the same, only the heights matter.
Heights 4 and 6 on the same base → [4/6] = [2/3] | Heights of four and six on the same base give two by three.
Same base, same parallels → equal areas | And if two triangles have the same base, between the same parallel lines, the areas are equal.
? BD = 5 and DC = 8 on one line, same top point. A(ABD) : A(ABC) is > 5 : 13 > 5 : 8 > 8 : 13 | Careful. B C is the whole line.
= BC = 5 + 8 = 13, so the ratio is 5 : 13
# Sums on similar triangles | Similar triangles means the square of the sides. Say it every time you start.
! [A_1/A_2] = ([side_1/side_2])^2 | The ratio of areas is the square of the ratio of sides.
AB : PQ = 4 : 5 , A(∆PQR) = 125 | The sides are four to five. The bigger area is one hundred and twenty five.
[A(∆ABC)/125] = [16/25] → A = 80 cm^2 | Square them. Sixteen by twenty five. So the smaller area is eighty.
Areas 81 : 49 → sides 9 : 7 | Going back, take the root. Eighty one to forty nine gives nine to seven.
BC = 6.3 → EF = [6.3 × 7/9] = 4.9 | So if the first side is six point three, the other is four point nine.
Equilateral triangles are always similar | All equilateral triangles are similar. So for them you can always use this rule.
? Sides are in the ratio 2 : 3. The areas are in the ratio > 4 : 9 > 2 : 3 > 8 : 27 | Your turn.
= 2^2 : 3^2 = 4 : 9
# A line that cuts a triangle | This type is for four marks, and it repeats. The trick is a small triangle inside a big one.
PQ ∥ BC cuts ∆ABC into two equal areas | P Q is parallel to B C, and it cuts the triangle into two parts of equal area.
[A(∆APQ)/A(∆ABC)] = [1/2] | The small triangle is half of the big one.
[AP^2/AB^2] = [1/2] → [AP/AB] = [1/√2] | They are similar. So the square of A P by A B is half. Take the root.
! [BP/AB] = 1 - [1/√2] = [√2 - 1/√2] | They ask B P by A B. That is one minus the first one.
DE ∥ BC , DE = 4 , BC = 8 , A(∆ADE) = 25 | Next, D E is four, B C is eight, and the small area is twenty five.
A(∆ABC) = 25 × 4 = 100 | The sides are one to two, so the areas are one to four. The big triangle is a hundred.
! A(trapezium DBCE) = 100 - 25 = 75 | The part below is the big one minus the small one. Seventy five.
? DE : BC = 3 : 5. A(∆ADE) : A(trapezium) is > 9 : 16 > 9 : 25 > 3 : 2 | Your turn. The trapezium is what is left.
= 25 - 9 = 16, so it is 9 : 16
== pythagoras
# Is it a right-angled triangle? | You can check with only three squares. This gives one or two easy marks.
! Biggest side^2 = sum of the other two squares | If the square of the biggest side equals the sum of the other two squares, there is a right angle.
9^2 + 40^2 = 81 + 1600 = 1681 = 41^2 | Nine, forty and forty one. Eighty one plus sixteen hundred is sixteen eighty one. That is forty one squared. Yes.
4^2 + 9^2 = 97 , but 12^2 = 144 | Four, nine and twelve. Ninety seven is not one hundred and forty four. So no.
Name it: converse of Pythagoras theorem | The reason is the converse of Pythagoras theorem. Write this name.
Square of side 10 → diagonal = 10√2 | Now squares. If the side is ten, the diagonal is ten root two.
! Diagonal of a square = side × √2 | The diagonal of a square is always the side into root two.
Rectangle 35 × 12 → √{1225 + 144} = √{1369} = 37 | A rectangle of thirty five by twelve has a diagonal of thirty seven.
? The diagonal of a square is 10√2 cm. Its side is > 10 cm > 20 cm > 5 cm | Your turn. This came in two board papers.
= side × √2 = 10√2, so the side is 10
# Two special triangles | You do not need Pythagoras for these two. Just remember the pattern.
! 30°-60°-90° :  half , [√3/2] , whole | With thirty and sixty degrees, the side opposite thirty is half the hypotenuse. The side opposite sixty is root three by two of it.
Hypotenuse 12 → 6 and 6√3 | If the hypotenuse is twelve, the sides are six and six root three.
Small side first! | Always find the side opposite thirty first. The other one is that, into root three.
! 45°-45°-90° : side = [hypotenuse/√2] | With two angles of forty five, the two sides are equal. Each is the hypotenuse by root two.
AC = 9√2 → AB = 9 | If the hypotenuse is nine root two, each side is nine.
∠A = 30° , ∠B = 90° , BC = 5 → AC = 10 | If the side opposite thirty is five, the hypotenuse is double, ten.
? The hypotenuse is 18, and one angle is 30°. The side opposite 60° is > 9√3 > 9 > 18√3 | Your turn. Half first, then root three.
= [√3/2] × 18 = 9√3
# The height on the hypotenuse | From the right angle, draw a height to the longest side. Something beautiful happens.
@altitude | The height cuts the big triangle into two small ones. All three are similar to each other.
! h^2 = part 1 × part 2 | The height squared is equal to the product of the two parts. This is the theorem of geometric mean.
MQ = 9 , QP = 4 → NQ^2 = 36 → NQ = *6* | Nine and four. The product is thirty six. So the height is six. This came in three papers.
Why? The two small triangles are similar | The proof is short. The two small triangles are similar by A A.
[part 1/h] = [h/part 2] | So part one by the height equals the height by part two. Cross multiply, and it is done.
Also: side^2 = its part × whole hypotenuse | One more. The square of a side is the part next to it, into the whole hypotenuse.
? The two parts are 4 and 16. The height is > 8 > 10 > 64 | Your turn. Multiply, and take the root.
= 4 × 16 = 64 = 8^2
# Apollonius theorem | A big name for a small formula. Use it whenever you see a median.
Median: joins a corner to the middle of the opposite side | A median goes from a corner to the middle of the opposite side.
! PQ^2 + PR^2 = 2PM^2 + 2QM^2 | The two sides squared and added, is twice the median squared, plus twice the half base squared.
PQ^2 + PR^2 = 290 , PM = 9. Find QR | The sum of squares is two hundred and ninety, and the median is nine. Find the base.
290 = 2 × 81 + 2QM^2 | Put them in.
2QM^2 = 128 → QM^2 = 64 → QM = 8 | One hundred and twenty eight, by two, is sixty four. So half the base is eight.
! QR = 2 × 8 = 16 | The base is double, sixteen. Do not forget to double it!
PQ = 11 , PR = 17 , PM = 13 → QR = 12 | Another one that came twice. Eleven, seventeen, and median thirteen. You will get twelve.
? The half base is 7. The base is > 14 > 7 > 49 | Quick check.
= 2 × 7 = 14
== coordinate
# A point equally far from two points | Here the point is on an axis, and that makes it easy.
On the x-axis: (x, 0).   On the y-axis: (0, y) | On the x axis, y is zero. On the other axis, x is zero. So only one letter is unknown.
Point on the y-axis, same distance from (5, -2) and (-3, 2) | Find the point on the y axis that is equally far from these two.
P = (0, y) , PA^2 = PB^2 | Call it zero comma y. The distances are equal, so their squares are equal. Now there is no root!
25 + (y + 2)^2 = 9 + (y - 2)^2 | Write both squares.
25 + y^2 + 4y + 4 = 9 + y^2 - 4y + 4 | Open the brackets. y squared goes away from both sides.
8y = -16 → y = -2 | Eight y is minus sixteen. So y is minus two.
! The point is (0, -2) | Write the answer as a point. Zero comma minus two.
? A point on the x-axis looks like > (x, 0) > (0, x) > (x, x) | Quick check.
= On the x-axis the height y is 0.
(x, y) equally far from two points → a relation | If the point is x comma y, do the same steps. You get a relation between x and y.
# Square, rhombus or rectangle? | Four points are given. What shape is it? Find four sides, and then two diagonals.
A(3, 2) , B(0, 5) , C(-3, 2) , D(0, -1) | Let us take these four points.
AB = √{9 + 9} = √{18} | From A to B, across three, up three. Root eighteen.
BC = CD = DA = √{18} | The other three are the same. So all the sides are equal. It is a square or a rhombus.
AC = 6 , BD = 6 | Now the diagonals. Both are six.
! 4 equal sides + equal diagonals → square | Equal sides and equal diagonals. So it is a square.
4 equal sides, diagonals different → rhombus | If the diagonals were different, it would be a rhombus.
Opposite sides equal + equal diagonals → rectangle | If only opposite sides are equal, and the diagonals are equal, it is a rectangle. If the diagonals are different, a parallelogram.
? All sides are √34 and both diagonals are √68. It is a > square > rhombus > rectangle | Your turn.
= Equal sides and equal diagonals make a square.
Triangle: two equal sides → isosceles.  a^2 + b^2 = c^2 → right angle | For three points, check for equal sides, and check Pythagoras too.
# Finding the ratio | Now the point is given, and the ratio is asked. We use a small trick. Take the ratio as k to one.
(-4, 6) divides A(-6, 10) and B(3, -8). Ratio? | Minus four comma six lies on the line from A to B. In what ratio does it divide it?
Let the ratio be k : 1 | Say k to one.
-4 = [3k - 6/k + 1] | Use the section formula, only for x.
-4k - 4 = 3k - 6 → 7k = 2 | Cross multiply. Seven k is two.
! k = [2/7] → ratio 2 : 7 | So k is two by seven. The ratio is two to seven. You can check it with y.
Cut by the x-axis? Put y = 0 | If the x axis cuts the line, then y is zero at that point. So use the formula for y.
(1, -5) and (-4, 5): [5k - 5/k + 1] = 0 → k = 1 | Here five k minus five is zero. So k is one. The ratio is one to one.
? The y-axis cuts a line. Which one is zero there? > x > y > both | Quick check.
= On the y-axis, x = 0
# The missing corner | Easy marks with midpoints. No long formula at all.
! Parallelogram: diagonals cut each other in half | In a parallelogram, the diagonals have the same midpoint.
A(1, 2) , B(4, y) , C(x, 6) , D(3, 5) | These four points make a parallelogram. Find x and y.
Midpoint of AC = midpoint of BD | The middle of A C is the middle of B D.
[1 + x/2] = [4 + 3/2] → x = 6 | One plus x equals seven. So x is six.
[2 + 6/2] = [y + 5/2] → y = 3 | Eight equals y plus five. So y is three.
Centre (2, -3) , one end of the diameter (1, 4) | A circle is the same idea. The centre is the midpoint of a diameter.
! Other end = (2 × 2 - 1 , 2 × (-3) - 4) = (3, -10) | Double the centre, and take away the known end. Three comma minus ten.
? The midpoint is (4, 5) and one end is (1, 3). The other end is > (7, 7) > (5, 8) > (3, 2) | Your turn. Double, then subtract.
= (2 × 4 - 1, 2 × 5 - 3) = (7, 7)
#ssc Slope of a line | Slope tells how steep a road is. How much it goes up, for one step forward.
! m = [y_2 - y_1/x_2 - x_1] | The slope m is the change in y, by the change in x.
(3, 1) and (5, 3) → m = [2/2] = 1 | From three comma one to five comma three. Two up, two across. The slope is one.
! m = tan θ | The slope is also tan of the angle with the x axis.
30° → [1/√3] ,  45° → 1 ,  60° → √3 | So for thirty degrees it is one by root three. For forty five, one. For sixty, root three. It is often asked for one mark.
x-axis: slope 0.   y-axis: no slope | The x axis is flat, so its slope is zero. The slope of the other axis can not be found.
Parallel lines → same slope | Parallel lines have equal slopes.
! Same line? slope AB = slope BC | Three points are on one line, if the slopes are equal.
A(1, -3) , B(2, -5) , C(-4, 7) | This one came in three papers.
AB: [-5 + 3/2 - 1] = -2.   BC: [7 + 5/-4 - 2] = -2 | A B gives minus two. B C is twelve by minus six, also minus two. So they are collinear.
? The slope of a line at 45° to the x-axis is > 1 > 0 > √3 | Your turn.
= tan 45° = 1
#ssc The centroid | The centroid is the point where the three medians meet. It is just the average.
! G = ( [x_1 + x_2 + x_3/3] , [y_1 + y_2 + y_3/3] ) | Add the three x values, and divide by three. Do the same with y.
(-7, 6) , (2, -2) , (8, 5) | Let us find it for these three.
x: [-7 + 2 + 8/3] = [3/3] = 1 | Minus seven plus two plus eight is three. By three is one.
y: [6 - 2 + 5/3] = [9/3] = 3 | Six minus two plus five is nine. By three is three.
! G = (1, 3) | So the centroid is one comma three.
The centroid cuts a median in the ratio 2 : 1 | And it divides every median in the ratio two to one, from the corner.
? The y values are 5, 9 and 4. The centroid's y is > 6 > 9 > 18 | Your turn.
= [5 + 9 + 4/3] = [18/3] = 6
== trig
# One ratio given, find the rest | If you know one ratio, you can find all six. Just draw the triangle.
sin θ = [5/13] | Sin theta is five by thirteen.
opposite = 5 , hypotenuse = 13 | Sin is opposite by hypotenuse. So opposite is five, and hypotenuse is thirteen.
third side = √{169 - 25} = √{144} = 12 | Find the third side with Pythagoras. It is twelve.
! cos θ = [12/13] , tan θ = [5/12] | Now read them. Cos is twelve by thirteen. Tan is five by twelve.
Or with the identity: cos^2 θ = 1 - sin^2 θ | You can also use the identity. The Maharashtra papers often want this way.
sin θ = [11/61] → cos^2 θ = 1 - [121/3721] = [3600/3721] | Eleven by sixty one. One minus one twenty one by thirty seven twenty one.
! cos θ = [60/61] | Take the root. Sixty by sixty one. This came in three papers.
? tan θ = [3/4]. sin θ is > [3/5] > [4/5] > [4/3] | Your turn. First find the hypotenuse.
= Hypotenuse = √{9 + 16} = 5, so sin θ = [3/5]
3 cot A = 4? First write cot A = [4/3] | If they write three cot {a} equals four, first make it cot {a} equals four by three.
# The table, and angles from it | You do not have to learn fifteen values. Learn one line, and make the rest.
sin: 0° , 30° , 45° , 60° , 90° | Write the five angles.
[√0/2] , [√1/2] , [√2/2] , [√3/2] , [√4/2] | Now write root zero, root one, root two, root three and root four, all by two. That is sin!
! 0 , [1/2] , [1/√2] , [√3/2] , 1 | It becomes zero, half, one by root two, root three by two, and one.
cos = the same line, backwards | Cos is the same line read backwards. And tan is sin by cos.
sin 60° cos 30° + sin 30° cos 60° | Let us use it.
= [√3/2] × [√3/2] + [1/2] × [1/2] = [3/4] + [1/4] = *1* | Three by four plus one by four. The answer is one.
sin(A - B) = [1/2] ,  cos(A + B) = [1/2] | Now go backwards. Which angle has sin half? Thirty. Which angle has cos half? Sixty.
A - B = 30° , A + B = 60° → A = 45° , B = 15° | Add them. Two {a} is ninety. So {a} is forty five, and b is fifteen.
? If 2 sin θ = √3, then θ is > 60° > 30° > 45° | Your turn.
= sin θ = [√3/2], and that is sin 60°
# How to prove an identity | Do not be scared of proofs. There is a plan, and it works nearly every time.
! 1. Start from the harder side | One. Start from the side that looks harder, and leave the other side alone.
! 2. Change all to sin and cos | Two. If you are stuck, change everything to sin and cos.
! 3. Common denominator, then sin^2 + cos^2 = 1 | Three. Take a common denominator, and look for sin squared plus cos squared.
Prove: cot θ + tan θ = cosec θ × sec θ | Let us prove this one. It came in two Maharashtra papers.
= [cos θ/sin θ] + [sin θ/cos θ] | Change to sin and cos.
= [cos^2 θ + sin^2 θ/sin θ cos θ] = [1/sin θ cos θ] | Common denominator. The top becomes one.
! = cosec θ × sec θ | One by sin is cosec. One by cos is sec. Done.
√{[1 + sin A/1 - sin A]} = sec A + tan A | If there is a root of a fraction, multiply top and bottom by the top.
= √{[(1 + sin A)^2/cos^2 A]} = [1 + sin A/cos A] | The bottom becomes one minus sin squared, that is cos squared. Now the root goes away.
= sec A + tan A | Split it into two parts. Sec {a} plus tan {a}.
? 1 - sin^2 A can be written as > cos^2 A > sec^2 A > tan^2 A | Quick check.
= From sin^2 A + cos^2 A = 1
Write LHS = RHS at the end | Always finish with, left side equals right side. That line has half a mark.
# Harder proofs that repeat | These two look big, but they only need squares and patience.
(sin A + cosec A)^2 + (cos A + sec A)^2 = 7 + tan^2 A + cot^2 A | Prove this one. Open both squares first.
sin^2 A + cosec^2 A + 2 sin A cosec A | The first square. Sin into cosec is one. So the last part is just two.
cos^2 A + sec^2 A + 2 cos A sec A | The second one is the same. The last part is two again.
= (sin^2 A + cos^2 A) + cosec^2 A + sec^2 A + 4 | Put them together. Sin squared plus cos squared is one.
= 1 + (1 + cot^2 A) + (1 + tan^2 A) + 4 | Change cosec squared and sec squared with the identities.
! = 7 + tan^2 A + cot^2 A | One and one and one and four is seven. Proved!
sin θ + sin^2 θ = 1. Prove cos^2 θ + cos^4 θ = 1 | Second one. This is short and clever.
sin θ = 1 - sin^2 θ = cos^2 θ | From the given line, sin theta is one minus sin squared, that is cos squared.
! cos^2 θ + cos^4 θ = sin θ + sin^2 θ = 1 | So put sin in place of cos squared. We get back the given line. It is one.
? sin A × cosec A is > 1 > 2 > sin^2 A | Quick check.
= cosec A = [1/sin A], so the product is 1
== heights
# One tower, two angles | The most common long question. You look at the same tower from two places.
Angles 60° and 30° , 40 m apart , same line | From one point the angle is sixty. You walk forty metres back, and it is thirty. How high is the tower?
Tower = h , near distance = x | Let the height be h, and the near distance x. The far distance is x plus forty.
tan 60° = [h/x] → h = √3 x | From the near point, h is root three into x.
tan 30° = [h/x + 40] → √3 h = x + 40 | From the far point, root three h is x plus forty.
√3 × √3 x = x + 40 → 3x = x + 40 → x = 20 | Put the first in the second. Three x is x plus forty. So x is twenty.
! h = 20√3 m = 34.64 m | The height is twenty root three. That is about thirty four point six metres.
Nearer point → bigger angle | Remember, when you are nearer, the angle is bigger. If your figure shows the opposite, it is wrong.
? You walk towards a tower. The angle of elevation > increases > decreases > stays the same | Quick check.
= The nearer you are, the more you must look up.
# Looking down from the top | The angle of depression is measured from a flat line at your eye, going down.
! Angle of depression = angle of elevation from below | Because the flat lines are parallel, the angle below is the same. So put it inside the triangle, at the ground.
Lighthouse 75 m , two ships at 45° and 30° | From a lighthouse of seventy five metres, two ships are seen, one behind the other. The angles are forty five and thirty. How far apart are they?
tan 45° = [75/x] → x = 75 | For the near ship, tan forty five is one. So it is seventy five metres away.
tan 30° = [75/y] → y = 75√3 | For the far ship, the distance is seventy five root three.
! Gap = 75√3 - 75 = 75(√3 - 1) m | Subtract them. Seventy five into root three minus one.
= 75 × 0.732 = 54.9 m | If they give the value of root three, find the number too.
Ships on opposite sides → add | If the ships are on opposite sides, add the two distances.
? From a 50 m cliff, a boat is seen at a depression of 45°. The boat is how far? > 50 m > 50√3 m > 25 m | Your turn.
= tan 45° = 1, so distance = height
# From one building to another | Now you stand on one building, and look at another one.
@depression | You stand on a building of seven metres. You look up at the top of a tower at sixty degrees, and down at its foot at forty five.
Draw a flat line from the eye | The secret is the flat line from the eye. It cuts the figure into two right triangles.
Below: tan 45° = [7/AE] → AE = 7 | The lower triangle first. The height is seven, and the angle is forty five. So the flat distance is seven.
Above: tan 60° = [DE/7] → DE = 7√3 | Now the upper triangle. The part above is seven root three.
! Tower = 7 + 7√3 = 7(√3 + 1) m | Add both the parts. Seven into root three plus one.
? In this figure, which distance is the same in both triangles? > the flat one > the slanting one > the height | Quick check.
= Both triangles share the flat distance AE.
First the triangle where you know two things | Always begin with the triangle where one side and one angle are known.
# Broken tree, kite and ladder | When the slanting length comes in, tan is not enough. We need sin or cos.
Broken tree: top touches the ground 20 m away at 60° | A tree breaks, and its top touches the ground twenty metres away, at sixty degrees. How tall was the tree?
Standing part: tan 60° = [h/20] → h = 20√3 | The standing part is twenty root three.
Fallen part: cos 60° = [20/l] → l = 40 | The fallen part is the slanting side. Use cos. Half equals twenty by l. So it is forty.
! Tree = 40 + 20√3 m | The tree was both parts together.
Kite 60 m high , string at 60° | A kite is sixty metres high. The string makes sixty degrees with the ground. How long is the string?
sin 60° = [60/l] → l = [120/√3] = 40√3 m | The height is opposite, and the string is the hypotenuse. So use sin. It is forty root three.
! Slant + height → sin.   Slant + ground → cos | Slant with height is sin. Slant with ground is cos.
? A ladder of 10 m makes 60° with the ground. Its foot is how far from the wall? > 5 m > 5√3 m > 20 m | Your turn. Slant and ground.
= cos 60° = [1/2], and 10 × [1/2] = 5
== circles
# A shape drawn around a circle | A quadrilateral touches a circle on all four sides. Only one rule is needed.
! Tangents from one point are equal | From each corner, the two tangents are equal.
AP = AS , BP = BQ , CR = CQ , DR = DS | The circle touches at P, Q, R and S. Write these four equalities.
AP + BP + CR + DR = AS + BQ + CQ + DS | Add all four.
! AB + CD = AD + BC | On the left we get A B plus C D. On the right, A D plus B C. This proof has come many times.
AB = 6 , BC = 7 , CD = 4 → AD = 3 | A small sum. Six plus four is ten. Ten minus seven is three.
Parallelogram around a circle → rhombus | And if it is a parallelogram, all its sides become equal. So it is a rhombus.
? AB = 8, CD = 5, AD = 6. BC is > 7 > 9 > 3 | Your turn. Opposite sides added together.
= 8 + 5 = 13 and 13 - 6 = 7
# Angles with two tangents | Two tangents and two radii make a shape with four corners. Its angles are easy.
@two-tangents | The angles at the points of contact are ninety each.
! ∠P + ∠O = 180° | So the other two add up to one hundred and eighty.
∠APB = 80° → ∠AOB = 100° | If the angle outside is eighty, the angle at the centre is a hundred.
OA = OB → ∠OAB = [180 - 100/2] = 40° | O A and O B are both radii. So this triangle has two equal angles. Forty each.
! ∠APB = 2 × ∠OAB | See, eighty is twice forty. This is always true, and they ask you to prove it.
Let ∠APB = x. PA = PB → ∠PAB = [180 - x/2] = 90 - [x/2] | For the proof, let the outside angle be x. P A equals P B, so angle P A B is ninety minus half x.
∠OAB = 90 - (90 - [x/2]) = [x/2] | The radius makes ninety. Take away, and half x is left. Proved.
? ∠AOB = 130°. ∠APB is > 50° > 65° > 130° | Your turn.
= 180 - 130 = 50
# A circle inside a triangle | The circle touches all three sides. Again, equal tangents do all the work.
Radius 4 , BD = 8 , DC = 6 | The circle has a radius of four. It touches B C at D. B D is eight, D C is six. Find the other two sides.
Let the third pair of tangents be x | The other tangents from B are eight, from C are six, and from A we call them x.
AB = 8 + x , AC = 6 + x , BC = 14 | Now write the three sides.
s = 14 + x | Half the perimeter is fourteen plus x.
! Area = r × s = 4(14 + x) | The area is the radius into half the perimeter.
Heron: √{(14 + x) × x × 6 × 8} | Heron's formula gives the same area in another way.
48x(14 + x) = 16(14 + x)^2 → 3x = 14 + x → x = 7 | Make them equal, and square both sides. We get x as seven.
! AB = 15 , AC = 13 | So the sides are fifteen and thirteen.
Right-angled triangle: r = [a + b - c/2] | For a right angled triangle there is a short way. Add the two short sides, take away the longest, and halve it.
? Sides 8, 15, 17. The radius of the circle inside is > 3 > 6 > 4 | Your turn.
= [8 + 15 - 17/2] = [6/2] = 3
#ssc Circles that touch each other | One easy mark, only for knowing plus or minus.
! Touch from outside: distance = r_1 + r_2 | If two circles touch from outside, the distance between the centres is the sum of the radii.
! Touch from inside: distance = r_1 - r_2 | If one is inside the other, it is the difference.
5.5 and 3.3 , outside → 8.8 | Five point five and three point three, from outside, is eight point eight.
The centres and the touching point are on one line | The two centres and the touching point are always on one straight line. Many proofs use this.
Radii 3 , 3 , 4 , all touching → 6 , 7 , 7 | Three circles touch each other. The radii are three, three and four. Joining the centres gives sides of six, seven and seven.
? Radii 4 and 9 touch from inside. The distance between centres is > 5 > 13 > 6.5 | Your turn.
= 9 - 4 = 5
AM = [1/2] × perimeter of ∆ABC | Last one. A circle touches B C, and the lines A B and A C made longer. Then the tangent from A is half the perimeter.
BC = BP + PC = BM + CN | Because B P equals B M, and C P equals C N. So A M plus A N is the whole perimeter.
== circle-angles
# Arcs and their measures | First the arc, then the angle. Go in this order.
! Arc = its angle at the centre | The measure of a small arc is the angle it makes at the centre.
Major arc = 360 - minor arc | The big arc is three sixty minus the small arc.
Minor 70° → major 290° | If the small one is seventy, the big one is two hundred and ninety.
! Angle on the circle = [1/2] × arc | An angle with its corner on the circle is half the arc inside it.
∠ = 65° → arc = 130° | So if the angle is sixty five, the arc is one hundred and thirty.
Chord = radius → triangle with 60° | If a chord is as long as the radius, then we have an equilateral triangle. Sixty degrees at the centre.
! On the big side: 30°.  On the small side: 150° | So the angle on the big side is thirty, and on the small side, one hundred and fifty. This came in two papers.
Equal chords ↔ equal arcs | Equal chords cut equal arcs.
? ∠ECF = 70° at the centre, and arc DGF = 200°. Arc DE is > 90° > 130° > 70° | From a real paper. The whole circle is three sixty.
= 360 - 200 - 70 = 90
# Four corners on a circle | The theorem has come many times as a proof, and as a sum.
@cyclic | All four corners are on the circle. Opposite angles add up to one hundred and eighty.
Prove: ∠B + ∠D = 180° | Let us prove it. It takes three lines.
∠D = [1/2] arc ABC ,  ∠B = [1/2] arc ADC | Each angle is half of the arc in front of it.
∠B + ∠D = [1/2] (arc ABC + arc ADC) | Add them. The two arcs together make the full circle.
! = [1/2] × 360° = 180° | Half of three sixty is one eighty. Proved.
2x and 7x are opposite → 9x = 180 → x = 20 | A quick sum. Two x and seven x are opposite. So x is twenty.
Outside angle = opposite inside angle | And the angle outside a corner is equal to the inside angle opposite to it.
? In cyclic ABCD, ∠A = 110°. ∠C is > 70° > 110° > 250° | Your turn.
= 180 - 110 = 70
# Chords that cross, and lines from outside | Three products to remember. In all three, always start from the crossing point.
! Inside: AE × EB = CE × ED | Two chords cross inside at E. The products of the parts are equal.
AE = 4 , EB = 10 , CE = 8 → ED = [40/8] = 5 | Four into ten is forty. By eight is five.
Proof: ∆CEA ∼ ∆BED by AA | The proof. Angles at E are opposite. Angles on the same arc are equal. So the triangles are similar.
! Two secants: PA × PB = PC × PD | Two lines from outside point P. The outer part into the whole, is the same for both.
! Tangent and secant: PT^2 = PA × PB | If one of them is a tangent, it is multiplied by itself.
PA = 3.6 , AB = 6.4 → PB = 10 → PT^2 = 36 → PT = 6 | The outer part is three point six. The whole is ten, not six point four! Thirty six. So the tangent is six.
? Chords cross at D. RD = 15, DS = 4, MD = 8. DT is > 7.5 > 30 > 2.1 | Your turn. This came in two papers.
= 15 × 4 = 60 and 60 ÷ 8 = 7.5
# Tangent with a chord, and lines that meet | Three more angle rules. All of them use half.
! Tangent and chord: angle = [1/2] × arc inside | The angle between a tangent and a chord is half of the arc inside it.
So it equals the angle on the other side | So it is also equal to the angle that the chord makes on the circle, on the other side.
! Chords cross inside: [1/2] × (arc + arc) | When two chords cross inside, the angle is half the sum of the two arcs.
! Lines meet outside: [1/2] × (big arc - small arc) | When they meet outside, it is half the difference.
Arcs 125° and 37° , meeting outside | Two arcs, one hundred and twenty five, and thirty seven.
∠ = [1/2] × (125 - 37) = [1/2] × 88 = *44°* | The difference is eighty eight. Half is forty four. This came in three papers.
Inside → add.  Outside → subtract | Inside, add. Outside, subtract. Then half.
? Two chords cross inside. The arcs are 80° and 40°. The angle is > 60° > 20° > 120° | Your turn.
= [1/2] × (80 + 40) = 60
== constructions
# Two similar triangles, drawn apart | First find the new sides with the ratio. Then it is an ordinary triangle.
∆RST ∼ ∆XYZ , RS = 4.5 , ST = 5.2 , RT = 5.8 , [RS/XY] = [3/5] | Here is one from a board paper. The ratio of the sides is three by five.
XY = 4.5 × [5/3] = 7.5 | R S by X Y is three by five. So X Y is four point five into five by three. Seven point five.
Bigger or smaller? Think first | Before the sum, ask yourself, will the new triangle be bigger or smaller? Here, bigger.
5.5 , 6 , 4.5 with ratio [5/4] → 4.4 , 4.8 , 3.6 | In this one, the first by the second is five by four. So the second is smaller. Four point four, four point eight and three point six.
! Base, then two arcs, then join | Draw the base with a ruler. Then cut two arcs with the compass. Join.
Side + angle + side: draw the angle in between | If an angle is given, draw the base, make the angle, and mark the second side.
? AB = 6 cm and [AB/PQ] = [3/2]. PQ is > 4 cm > 9 cm > 12 cm | Your turn. Which one is bigger?
= 6 × [2/3] = 4
# Two similar triangles with one common corner | Now the two triangles share a corner. We do not calculate at all. We cut equal parts.
∆AMT ∼ ∆AHE , [AM/AH] = [7/5] | Triangle A M T is similar to A H E. The ratio is seven by five. This was a four mark question.
1. Draw ∆AMT | One. Draw the triangle that is given.
2. A ray from A below AM , 7 equal parts | Two. Draw a ray from A, below the side. With the compass, cut seven equal parts. Seven is the bigger number.
3. Join the 7th point to M | Three. Join the seventh point to M.
! 4. From the 5th point, a parallel line → H | Four. From the fifth point, draw a line parallel to it. It cuts A M at H.
! 5. From H, a line parallel to MT → E | Five. From H, draw a line parallel to M T. It cuts A T at E. Finished.
Ratio [5/7]: H is outside, make AM longer | If the new triangle is bigger, first make the side longer, and go out to the bigger number.
? For the ratio 7 : 4, how many equal parts do we cut on the ray? > 7 > 4 > 11 | Your turn.
= Always the bigger number, so 7 parts
# Tangents, all kinds | There are four kinds of tangent questions. Let us see how each one begins.
On the circle, centre known: 90° with the radius | One. The point is on the circle, and the centre is known. Draw the radius, and make ninety degrees at its end.
@tangent-inside | The tangent stands straight on the radius.
Centre not used: chord + equal angle | Two. Without using the centre. Draw a chord from the point, and an angle on the circle. Copy the same angle at the point.
@tangent-outside | Three. From a point outside. Find the middle of O P, draw the green circle, and join the two crossing points.
At both ends of a chord | Four. Tangents at the ends of a chord. Draw both radii, and make ninety degrees at both ends.
! Chord = diameter → the two tangents are parallel | If the chord is a diameter, like radius three point three and chord six point six, the two tangents are parallel.
! ∠APB = 70° → angle at the centre = 110° | If the angle between the tangents is given, first find the angle at the centre. One eighty minus it.
? The tangents must make 60° with each other. Draw the radii at > 120° > 60° > 90° | Your turn.
= 180 - 60 = 120
Dark figure, light arcs, names on every point | Keep the arcs light, and the final lines dark. Write the name of every point.
== areas-circles
# Clock hands, and a horse on a rope | Sector questions often hide inside a story. Find two things, the radius and the angle.
! Minute hand: 6° in 1 minute | The minute hand goes three hundred and sixty degrees in sixty minutes. So six degrees each minute.
Hand 14 cm , 5 minutes → 30° | The hand is fourteen centimetres. In five minutes it turns thirty degrees.
[30/360] × [22/7] × 14 × 14 = [154/3] = *51.33 cm^2* | Thirty by three sixty is one by twelve. So the area is about fifty one point three.
Hour hand: 30° in 1 hour | The hour hand is slower. Thirty degrees in one hour.
Horse tied at the corner of a square field → 90° | A horse is tied at the corner of a square field. It can graze a quarter circle. So the angle is ninety.
Rope 5 m → [1/4] × 3.14 × 25 = 19.625 m^2 | With a rope of five metres, it is one fourth of three point one four into twenty five.
Umbrella with 8 ribs → 360 ÷ 8 = 45° | An umbrella with eight ribs has eight equal sectors. Forty five degrees each.
? In 20 minutes, the minute hand turns > 120° > 20° > 60° | Your turn.
= 20 × 6 = 120
# Segments: 60°, 90° and 120° | Segment is sector minus triangle. The only new thing is the triangle.
! 90°: triangle = [1/2] r^2 | For ninety degrees, the triangle is right angled. Half into r squared.
! 60°: triangle = [√3/4] r^2 | For sixty degrees, it is equilateral. Root three by four, into r squared.
! 120°: triangle = [√3/4] r^2 | And for one hundred and twenty, by a small surprise, it is the same formula.
r = 12 , θ = 120° , π = 3.14 , √3 = 1.73 | Let us do one. The radius is twelve, the angle is one hundred and twenty.
Sector = [1/3] × 3.14 × 144 = 150.72 | The sector is one third of the circle.
Triangle = [1.73/4] × 144 = 62.28 | The triangle is one point seven three by four, into one forty four.
! Segment = 150.72 - 62.28 = *88.44 cm^2* | Subtract. Eighty eight point four four.
? r = 10 and θ = 90°. The triangle's area is > 50 > 100 > 25 | Your turn.
= [1/2] × 10 × 10 = 50
# The big part | If the question says major, first find the small part, and take it away from the full circle.
! Major sector = circle - minor sector | The big sector is the circle minus the small one.
! Major segment = circle - minor segment | The big segment is the circle minus the small segment.
r = 10 , θ = 90° , π = 3.14 | The radius is ten, and the angle is ninety.
Circle = 314 , minor sector = 78.5 | The full circle is three hundred and fourteen. The sector is one fourth of it.
Major sector = 314 - 78.5 = *235.5* | So the big one is two hundred and thirty five point five.
Minor segment = 78.5 - 50 = 28.5 | The small segment is sector minus triangle.
Major segment = 314 - 28.5 = *285.5* | And the big segment is three hundred and fourteen minus twenty eight point five.
Perimeter of a sector = arc + 2r | Careful with perimeter. A sector has one arc and two straight sides. Do not forget the two radii.
? r = 7 and arc = 11. The perimeter of the sector is > 25 > 18 > 11 | Your turn.
= 11 + 7 + 7 = 25
# Shaded parts | For any shaded part, ask one question. What is taken away from what?
Square of 14 cm with a circle inside | A square has a side of fourteen, and the biggest circle is inside it.
Square = 196 , circle: r = 7 → 154 | The square is one ninety six. The radius is half the side, seven. The circle is one fifty four.
! Corners = 196 - 154 = *42 cm^2* | The four corners together are forty two.
Four quarter circles at the corners = 1 full circle | If there is a quarter circle at each corner, together they make one full circle.
Two half circles = 1 full circle | And two half circles make one full circle. So look for pieces that join.
? A square of side 7 has a quarter circle of radius 7 in it. The rest is > 10.5 > 38.5 > 49 | Your turn. Forty nine minus the quarter circle.
= 49 - [1/4] × [22/7] × 49 = 49 - 38.5 = 10.5
#ssc Area from the length of the arc | If the arc is given, you do not need the angle at all.
! Area of sector = [arc × radius/2] | The area is arc into radius, by two.
r = 3.5 , arc = 2.2 | The radius is three point five, and the arc is two point two.
[2.2 × 3.5/2] = [7.7/2] = *3.85 cm^2* | Seven point seven by two. Three point eight five. One line, two marks.
Area and radius given → find the arc | It works backwards too. Double the area, and divide by the radius.
? r = 35 and arc = 22. The area is > 385 > 770 > 57 | Your turn. This was in the June twenty twenty six paper.
= [22 × 35/2] = [770/2] = 385
Angle from the arc: θ = [arc × 360/2πr] | And if they want the angle, use the arc formula, and solve for theta.
== surface-volume
# Capsules, tents and toys | Two solids are joined. For the area, count only what you can touch from outside.
Capsule = cylinder + 2 half balls | A medicine capsule is a cylinder with a half ball at each end.
Total length 14 mm , width 5 mm | The total length is fourteen, and it is five wide.
r = 2.5 , cylinder part h = 14 - 5 = 9 | So the radius is two point five. The two half balls take five from the length. The cylinder is nine.
Area = 2πrh + 4πr^2 | The curved part of the cylinder, plus a full ball.
= 2 × [22/7] × 2.5 × (9 + 5) = *220 mm^2* | Take two pi r common. We get two hundred and twenty.
Tent = cylinder + cone , no floor | A tent is a cylinder with a cone on top. There is no cloth on the floor.
! Canvas = 2πrh + πrl | So the cloth is the curved part of both.
? A rocket toy is a cylinder with a cone on top. Which face is hidden? > where they join > the base > none | Quick check.
= The joining face is inside, so we don't count it.
First write r, h and l for each solid | Always begin by writing r, h, and l for each solid. Most mistakes happen there.
# Something is scooped out | Now a piece is taken out. For volume we subtract. But for area, the new inside surface is added!
! Volume: subtract.   Area: add the new inside | Say it once more. Volume, subtract. Area, add.
Cylinder: h = 2.4 , r = 0.7. A cone is taken out | A cylinder has a height of two point four, and a radius of point seven. A cone of the same size is taken out.
l = √{0.49 + 5.76} = √{6.25} = 2.5 | The slant height of the cone is two point five.
Outside: 2πrh = 10.56 | The outside curved part is ten point five six.
Inside cone: πrl = 5.5 | The inside of the cone is five point five.
Bottom: πr^2 = 1.54 | And the bottom circle is one point five four.
! Total = 10.56 + 5.5 + 1.54 = *17.6 cm^2* | Add all three. Seventeen point six.
? A half ball is scooped from the top of a cube. The total area > increases > decreases > stays the same | Think. We lose a circle, and gain a half ball.
= We lose πr^2 and gain 2πr^2
# Volumes of joined solids | Volume is easier than area. Just add. Nothing is hidden.
Cone on a half ball , r = 1 , cone height = 1 | A cone stands on a half ball. Both have a radius of one, and the cone has a height of one.
Cone: [1/3]π ,  half ball: [2/3]π | The cone is one third pi. The half ball is two thirds pi.
! Total = π cm^3 | Together, exactly pi. A lovely one mark question.
Ice cream: cone + half ball on top | An ice cream is also a cone and a half ball.
r = 3 , cone h = 12 | The radius is three, and the cone is twelve high.
= [1/3]π × 9 × 12 + [2/3]π × 27 = 36π + 18π = 54π | Thirty six pi, plus eighteen pi. Fifty four pi.
10 such cones → 540π cm^3 | Ten of them need ten times as much ice cream.
Wood left = box - holes | In a pen stand, the wood left is the box minus the holes.
? A half ball of radius 3. Its volume is > 18π > 36π > 9π | Your turn. Two by three, pi, r cubed.
= [2/3]π × 27 = 18π
#ssc Melting one solid into another | When metal is melted, the shape changes. The volume does not.
! Volume before = volume after | That is the only equation you need.
! How many? = [big volume/small volume] | And if they ask how many small ones, divide.
Ball r = 30 → cylinders r = 10 , h = 6 | A ball of radius thirty is melted into cylinders. The radius is ten and the height is six. How many?
[[4/3]π × 30^3/π × 10^2 × 6] = [36000/600] = *60* | Pi cancels, so do not put its value. Thirty six thousand by six hundred. Sixty cylinders.
Coins from a box: [16 × 11 × 10/volume of one coin] | Coins from a metal box are the same. A coin is a very short cylinder.
2 mm = 0.2 cm | Change the units first. Two millimetres is zero point two centimetres. Many answers go wrong here.
Water rising: volume of the ball = πr^2 × rise | When a ball is dropped in water, the water rises. The volume of the ball is the volume of the water that rose.
? A solid is melted and made again. What stays the same? > volume > surface area > height | Quick check.
= The amount of metal does not change.
#ssc Frustum: a bucket | Cut the top of a cone, and you get a frustum. A bucket or a glass.
! l = √{h^2 + (r_1 - r_2)^2} | First find the slant height. The radii are subtracted here.
! CSA = π(r_1 + r_2) l | The curved area. Here the radii are added.
! V = [1/3]πh(r_1^2 + r_2^2 + r_1 r_2) | And the volume has three parts in the bracket.
r_1 = 14 , r_2 = 6 , h = 6 , π = 3.14 | From a board paper. Fourteen, six, and height six.
l = √{36 + 64} = √{100} = 10 | Fourteen minus six is eight. Thirty six plus sixty four. The slant height is ten.
CSA = 3.14 × 20 × 10 = *628 cm^2* | Three point one four, into twenty, into ten. Six hundred and twenty eight.
1000 cm^3 = 1 litre | For a bucket of water, divide by a thousand to get litres.
? r_1 = 14, r_2 = 8, h = 8. The slant height is > 10 > 14 > 6 | Your turn. This was in the twenty twenty five paper.
= √{64 + 36} = √{100} = 10
`;
