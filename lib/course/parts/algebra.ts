/** The rest of each chapter, after the first lesson. See ../parts.ts for the format. */
export default String.raw`
== real-numbers
# Breaking a number into primes | Every number is built from prime numbers, like a wall is built from bricks. Let us break one.
A prime has only 2 factors: 1 and itself | A prime number can be divided only by one and by itself. Two, three, five, seven, eleven, and so on.
84 = 2 × 42 = 2 × 2 × 21 | Take eighty four. Start with the smallest prime, two. Half is forty two. Half again is twenty one.
! 84 = 2^2 × 3 × 7 | Twenty one is three times seven. Both are prime, so we stop.
Same number → always the same primes | However you break it, you get the same primes. This is the fundamental theorem of arithmetic.
? 60 as a product of primes is > 2^2 × 3 × 5 > 2 × 5 × 6 > 4 × 3 × 5 | Your turn. Break sixty into primes only.
= 6 and 4 are not prime. 2 × 2 × 3 × 5 = 60
Can 6^n end in 0? | A favourite question. Can six to the power n ever end in zero?
Ends in 0 → has both 2 and 5 | A number that ends in zero can be divided by ten. So it must have both two and five inside it.
6^n = 2^n × 3^n , no 5 | Six is two times three. There is no five in it, however many times you multiply.
! So 6^n never ends in 0 | So six to the power n can never end in zero. Write these three lines, and you get full marks.
# Word problems on HCF and LCM | The sums are easy. The hard part is to know which one to use. Here is the trick.
! Biggest piece, equal groups → HCF | If the question wants the largest size, or to divide things into equal groups, use the H C F.
! Together again, at the same time → LCM | If things repeat, and you need when they come together again, use the L C M.
Bells ring every 12 and 18 minutes | Two bells ring every twelve and every eighteen minutes. They ring together now. When will they ring together again?
12 = 2^2 × 3 , 18 = 2 × 3^2 | Together again means L C M. Break both into primes.
LCM = 2^2 × 3^2 = *36 minutes* | Take the highest powers. Four times nine is thirty six. So, after thirty six minutes.
60 boys and 84 girls , equal rows | Next one. Sixty boys and eighty four girls must stand in rows of equal size, boys and girls separately. What is the biggest row?
60 = 2^2 × 3 × 5 , 84 = 2^2 × 3 × 7 | The biggest size means H C F. Take only the primes that are in both.
HCF = 2^2 × 3 = *12 in a row* | Two squared times three is twelve. So twelve students in each row.
? Three buses leave every 10, 15 and 20 minutes. Together again after > 60 minutes > 5 minutes > 30 minutes | Now you decide. H C F or L C M?
= Together again means LCM. LCM of 10, 15 and 20 is 60
# Proving that a number is irrational | This proof comes almost every year, and every line is the same each time. So let us learn it once.
To prove: √5 is irrational | We have to prove that root five is irrational. We begin by supposing the opposite.
Let √5 = [a/b] , no common factor , b ≠ 0 | Suppose it is rational. Then it is a by b, with no common factor.
a^2 = 5b^2 | Square both sides, and take b across.
5 divides a^2 , so 5 divides a | The right side has a five in it. So five divides {a} squared, and that means five divides {a}.
Put a = 5c → b^2 = 5c^2 | Write {a} as five c. Now b squared is five c squared. So five divides b also.
! 5 divides both: contradiction | But we said there was no common factor. This is a contradiction. So root five is irrational.
? The first line of the proof is > Let √5 be rational > Let √5 be irrational > √5 = 2.23 | What do we suppose at the start?
= We suppose the opposite, and then show that it goes wrong.
3 + 2√5 is irrational? | Now a small extra. Given that root five is irrational, prove that three plus two root five is irrational.
Let 3 + 2√5 = r , a rational number | Again, suppose it is rational, and call it r.
√5 = [r - 3/2] | Take the root to one side alone. The right side is a rational number.
! But √5 is irrational: contradiction | But root five is irrational. They can not be equal. So our number is irrational.
== polynomials
# Reading zeroes from a graph | You can find the number of zeroes without any calculation. Just look at the graph.
! Number of zeroes = times the graph meets the x-axis | Count how many times the curve cuts or touches the line that goes left and right. That is all.
@parabola | This curve meets the x axis at two places. So it has two zeroes.
Degree 1 → 1 zero at most | The degree is the biggest power of x. If the degree is one, the graph is a straight line, and it has one zero.
Degree 2 → 2 zeroes at most | If the degree is two, it is a U shape, and there can be two zeroes, or one, or none.
Degree 3 → 3 zeroes at most | For degree three, at most three.
x^2 : opens up     -x^2 : opens down | If x squared has a plus sign, the U opens upwards. With a minus sign, it opens downwards.
? A curve cuts the x-axis twice and touches it once. Zeroes? > 3 > 2 > 1 | Your turn. Two cuts and one touch.
= Every meeting point counts: 2 + 1 = 3
Do not count the y-axis | Careful. Cutting the other axis does not count. Many students lose this easy mark.
# Finding zeroes when x^2 has a number | Sometimes there is a number in front of x squared. Do not worry. We only need one more step.
6x^2 - 7x - 3 | Find the zeroes of six x squared minus seven x minus three.
6 × (-3) = -18 | First multiply the first number and the last number. Six times minus three is minus eighteen.
-9 × 2 = -18 , -9 + 2 = -7 | Find two numbers that multiply to minus eighteen, and add to minus seven. Minus nine and two.
6x^2 - 9x + 2x - 3 | Break the middle term into those two.
3x(2x - 3) + 1(2x - 3) | Now take out what is common from each pair. The two brackets must come out the same.
(3x + 1)(2x - 3) = 0 | So we have two brackets.
! x = [-1/3]  or  x = [3/2] | Put each bracket equal to zero. The zeroes are minus one by three, and three by two.
Sum = [-1/3] + [3/2] = [7/6] = [-b/a] | Check the sum. Minus one by three plus three by two is seven by six. It matches minus b by {a}.
? For 2x^2 + 5x + 3, the two numbers are > 2 and 3 > 1 and 6 > 5 and 1 | Your turn. They multiply to six, and add to five.
= 2 × 3 = 6 and 2 + 3 = 5
x^2 - 15 = 0 → x = √15 , -√15 | And if there is no x term, just take the root. Remember both the plus and the minus.
# Questions with alpha and beta | Alpha and beta are only names for the two zeroes. You do not need to find them.
! α + β = [-b/a] ,  αβ = [c/a] | Always write these two first. They already give you a mark.
x^2 - 5x + 6 : α + β = 5 , αβ = 6 | For this one, the sum is five, and the product is six.
[1/α] + [1/β] = [α + β/αβ] | Now they ask one by alpha plus one by beta. Take the common denominator. It becomes sum by product.
= [5/6] | So the answer is five by six. No need to find the zeroes at all.
! α^2 + β^2 = (α + β)^2 - 2αβ | For the squares, use this. Square of the sum, minus two times the product.
= 5^2 - 2 × 6 = *13* | Twenty five minus twelve is thirteen.
? α + β = 3 and αβ = 2. Then α^2 + β^2 is > 5 > 9 > 7 | Try it. Square of the sum, minus two times the product.
= 3^2 - 2 × 2 = 9 - 4 = 5
New polynomial: x^2 - (sum)x + (product) | If they want a new polynomial, find the new sum and the new product, and put them here.
One zero is 2 → put x = 2 | And if one zero is given and k is unknown, put that number in place of x. You will get k.
== linear
# The substitution method | Here we find one letter from one equation, and put it in the other. That is why it is called substitution.
x + 2y = 8 ... (1) ,  3x - y = 3 ... (2) | We have two equations. Look for a letter that stands alone, without a number in front.
From (1):  x = 8 - 2y | In the first one, x is alone. So x is eight minus two y.
3(8 - 2y) - y = 3 | Put this in the second equation, in place of x. Use a bracket, always.
24 - 6y - y = 3 | Open the bracket.
7y = 21 → y = 3 | Seven y is twenty one. So y is three.
! x = 8 - 6 = 2 | Now go back. x is eight minus six, that is two.
Check: 3 × 2 - 3 = 3 | Always check in the second equation. Six minus three is three. Correct!
? From 2x + y = 7, y is > 7 - 2x > 7 + 2x > 2x - 7 | Your turn. Get y alone.
= Take 2x to the other side, and its sign changes.
Use this when a letter stands alone | Use substitution when one letter has no number in front. Otherwise, elimination is faster.
# Solving by graph | The graph method is slow but very safe. You get marks for the tables, the lines, and the answer.
x + y = 6 | Take x plus y equals six. Choose any three easy values of x, and find y.
x: 0 , 2 , 6     y: 6 , 4 , 0 | When x is zero, y is six. When x is two, y is four. When x is six, y is zero.
x - y = 2 | Now the second line. x minus y equals two.
x: 0 , 2 , 4     y: -2 , 0 , 2 | When x is zero, y is minus two. Then two gives zero, and four gives two.
Plot, join with a ruler, extend both lines | Plot the points, join them with a ruler, and extend the lines. See where they cross.
! They cross at (4, 2) → x = 4 , y = 2 | The crossing point is the answer. Here it is four comma two.
Write the scale: 1 cm = 1 unit | Write the scale on the graph, and the equation along each line. These carry marks.
? On the line x + y = 6, when x = 5, y is > 1 > 11 > 5 | Your turn.
= 5 + 1 = 6
Triangle with the axes: [1/2] × base × height | If they ask for the area of a triangle, read the base and height from the graph, and use half base into height.
# Do the lines meet? Finding k | Two lines can cross once, never, or lie on each other. We can tell this without solving.
a_1x + b_1y + c_1 = 0 , a_2x + b_2y + c_2 = 0 | Write both equations with zero on the right. Then compare the three ratios.
! [a_1/a_2] ≠ [b_1/b_2] : one answer | If the first two ratios are different, the lines cross. There is one answer.
! [a_1/a_2] = [b_1/b_2] ≠ [c_1/c_2] : no answer | If the first two are equal but the third is different, the lines are parallel. No answer.
! All three equal: endless answers | If all three are equal, it is the same line written twice. There are infinitely many answers.
x + 2y = 3 , 2x + ky = 5 has no answer. k? | For which k does this pair have no solution?
[1/2] = [2/k] → k = 4 | No solution means the first two ratios are equal. One by two equals two by k. So k is four.
[3/5] ≠ [1/2] | Then show that the third ratio is different. This line has a mark too.
? x + y = 2 and 2x + 2y = 4 have > endless answers > one answer > no answer | Your turn. Compare all three ratios.
= [1/2] = [1/2] = [2/4], so it is the same line.
Consistent = at least one answer | One more word. Consistent means there is at least one answer. Inconsistent means there is none.
# Word problems: ages and numbers | First give a letter to each unknown thing. Then turn each sentence into one equation.
Father is x years , son is y years | A father's age and a son's age. Let the father be x, and the son be y.
Now: x = 3y | Today the father is three times as old as the son. So x is three y.
After 12 years: x + 12 = 2(y + 12) | After twelve years he will be twice as old. Add twelve to both of them, not only to one.
3y + 12 = 2y + 24 → y = 12 , x = 36 | Put three y for x. We get y as twelve, and x as thirty six.
! Two-digit number = 10x + y | Now, numbers. If the tens digit is x and the units digit is y, the number is ten x plus y.
Turned around: 10y + x | When the digits are turned around, it becomes ten y plus x.
? Tens digit 4, units digit 7. The number is > 10 × 4 + 7 > 4 + 7 > 10 × 7 + 4 | Your turn.
= 10 × 4 + 7 = 47
Fraction: [x/y] , add 1 to the top: [x + 1/y] | For fractions, call it x by y, and change the top or the bottom as the sentence says.
! End with a full sentence and the unit | At the end, write a sentence. The father is thirty six years old. That line has a mark.
# Boats, trains, and swapped numbers | Two special types that come again and again. First, the boat.
Boat x km/h , river y km/h | Let the boat's own speed be x, and the river's speed be y.
! With the river: x + y.  Against it: x - y | Going with the water, it helps, so we add. Going against it, we subtract.
time = [distance/speed] | And remember, time is distance by speed.
30 km with the river in 3 h → x + y = 10 | Thirty kilometres with the river in three hours means x plus y is ten.
30 km against it in 5 h → x - y = 6 | The same distance against it in five hours means x minus y is six.
x = 8 , y = 2 | Add them. Two x is sixteen. The boat is eight, and the river is two kilometres per hour.
15x + 17y = 21 , 17x + 15y = 11 | Second type. See, the numbers fifteen and seventeen are swapped.
! Add both: 32x + 32y = 32 → x + y = 1 | Do not multiply. Just add. Then divide by thirty two. x plus y is one.
! Subtract: 2x - 2y = -10 → x - y = -5 | Now subtract the first from the second. Divide by two. x minus y is minus five.
x = -2 , y = 3 | Add these two easy equations. x is minus two, and y is three. This same pair came in three Maharashtra papers.
? 5x + 3y = 9 and 3x + 5y = 7. Then x + y is > 2 > 16 > 8 | Your turn. Only add, and divide.
= 8x + 8y = 16, so x + y = 2
#ssc Equations that can be made simple | Sometimes x is at the bottom of a fraction. We give the fraction a new name, and it becomes easy.
[2/x] + [3/y] = 13 , [5/x] - [4/y] = -2 | Here x and y are below. This is not linear yet.
! Put m = [1/x] , n = [1/y] | So call one by x as m, and one by y as n.
2m + 3n = 13 ,  5m - 4n = -2 | Now it is a simple pair of equations.
8m + 12n = 52 ,  15m - 12n = -6 | Multiply the first by four, and the second by three. The n terms are equal now.
23m = 46 → m = 2 , n = 3 | Add. Twenty three m is forty six. So m is two, and n is three.
! x = [1/2] , y = [1/3] | Do not stop here! We need x and y. Turn them over. x is one by two, and y is one by three.
? If [1/x] = 4, then x is > [1/4] > 4 > -4 | Your turn.
= Turn both sides over: x = [1/4]
[1/x + y] = m , [1/x - y] = n | If x plus y is below, call that whole fraction m. Then you get two small equations at the end.
== cramer
# Setting up the three determinants | Most mistakes happen before the sum even starts. So let us set it up slowly.
! ax + by = c | Both equations must look like this. x first, then y, and the number alone on the right.
3x - 4y - 10 = 0 → 3x - 4y = 10 | If the number is on the left, take it across, and change its sign.
4x + 3y = 5 | Here is the second one. It is already in order.
D = det{3,-4;4,3} = 9 + 16 = 25 | D has the numbers in front of x and y. Three into three is nine. Minus of minus sixteen is plus sixteen. Twenty five.
D_x = det{10,-4;5,3} = 30 + 20 = 50 | For D x, the x column goes, and the numbers from the right side come in.
D_y = det{3,10;4,5} = 15 - 40 = -25 | For D y, the y column goes, and the same numbers come in there.
! x = [50/25] = 2 ,  y = [-25/25] = -1 | Now divide by D. x is two, and y is minus one.
? For D_x we replace the > x column > y column > top row | Your turn. Which column goes away?
= D_x replaces the x numbers with the constants.
D = 0 → this rule can't be used | If D is zero, Cramer's rule does not work, because we can not divide by zero.
# Short questions on determinants | These give one or two quick marks, if you know the pattern.
det{5,3;-7,-4} | Find the value. Five, three, minus seven, minus four.
= 5 × (-4) - 3 × (-7) | First, down to the right. Then subtract the other pair.
= -20 + 21 = *1* | Minus twenty, plus twenty one, is one.
det{4,5;m,3} = 22 , m = ? | Now one number is hidden. The answer is given as twenty two.
4 × 3 - 5m = 22 | Open it as usual. Twelve minus five m is twenty two.
-5m = 10 → m = -2 | So five m is minus ten, and m is minus two.
D_x = 49 , D_y = -63 , D = 7 | They may give the three values, and ask for x and y.
! x = [49/7] = 7 , y = [-63/7] = -9 | Only divide. x is seven, and y is minus nine.
? D = -3 and D_x = -42. x is > 14 > -14 > 45 | Your turn. Take care of the signs.
= [-42/-3] = 14
Rows across, columns down | Rows go across, and columns go down. Do not mix them.
== quadratic
# Is it quadratic? | One mark questions often ask this. Let us never lose it.
! ax^2 + bx + c = 0 , a ≠ 0 | The highest power of x must be two, and the number in front of x squared can not be zero.
x + [4/x] = 8 | Is this quadratic? It does not look like it. Multiply everything by x.
x^2 + 4 = 8x → x^2 - 8x + 4 = 0 | Now it is x squared minus eight x plus four equals zero. Yes, it is quadratic.
x^2 + 4x = 11 + x^2 | What about this one? x squared is on both sides.
4x = 11 : not quadratic | They cancel. Only four x equals eleven is left. So it is not quadratic. That is the trap.
? Which one is quadratic? > x(x + 5) = 2 > x - 1 = 2x > x^2 + 3 = x^2 | Your turn. Open it first.
= It opens to x^2 + 5x = 2, so the power is 2.
2y = 10 - y^2 → y^2 + 2y - 10 = 0 | Writing in standard form. Take everything to one side, with the square first.
Is 2 a root of 2m^2 - 5m = 0? | To check a root, just put the number in.
2 × 4 - 5 × 2 = 8 - 10 = -2 | Eight minus ten is minus two. It is not zero.
! Not zero → not a root | So two is not a root. If it comes to zero, it is a root.
One root is 3: kx^2 - 10x + 3 = 0 | And if k is hidden, put the root in.
9k - 30 + 3 = 0 → k = 3 | Nine k is twenty seven. So k is three.
# Factorising the harder ones | When there is a number in front of x squared, we need one more step. Let us do it together.
2x^2 - 7x + 3 = 0 | Two x squared minus seven x plus three.
2 × 3 = 6 | Multiply the first and the last number. Six.
-6 × (-1) = 6 , -6 + (-1) = -7 | Two numbers that multiply to six and add to minus seven. Minus six and minus one.
2x^2 - 6x - x + 3 = 0 | Break the middle term.
2x(x - 3) - 1(x - 3) = 0 | Take out the common part. Be careful, minus one times minus three is plus three.
(2x - 1)(x - 3) = 0 | Now two brackets.
! x = [1/2]  or  x = 3 | So x is half, or three.
? For 3x^2 + 10x + 8, the numbers are > 6 and 4 > 8 and 3 > 12 and 2 | Your turn. Multiply to twenty four, and add to ten.
= 6 × 4 = 24 and 6 + 4 = 10
√2 x^2 + 7x + 5√2 = 0 | With a root, do the same. Root two times five root two is ten.
5 × 2 = 10 , 5 + 2 = 7 | Five and two. They multiply to ten, and add to seven.
! x = -√2  or  x = [-5/√2] | This gives minus root two, and minus five by root two. This sum came in a real paper.
# Nature of roots, and finding k | Without solving, we can say what kind of roots there are.
! D = b^2 - 4ac | The discriminant. b squared minus four {a} c. Write this formula first.
2x^2 - 4x + 3 = 0 | Take this one. {a} is two, b is minus four, and c is three.
D = 16 - 24 = -8 | Sixteen minus twenty four is minus eight.
D < 0 → no real roots | It is less than zero. So there are no real roots.
kx^2 - 6x + 1 = 0 has equal roots. k? | Now the favourite question. Find k for equal roots.
! Equal roots → D = 0 | Equal roots means D is zero. Write this sentence. It has a mark.
36 - 4k = 0 → k = 9 | Thirty six minus four k is zero. So k is nine.
? For equal roots, b^2 - 4ac is > 0 > more than 0 > less than 0 | Quick check.
= Zero under the root gives the same answer twice.
Real roots: D ≥ 0 | If the question only says real roots, then D can be zero, or more than zero.
If k = 0 comes, reject it | And if one of the answers makes x squared disappear, reject it. Then it is not quadratic any more.
# Word problems: numbers and areas | Read slowly. Give the letter x to the smaller thing. Then write the other thing using x.
Two numbers: x and x + 5 , product 84 | Two numbers differ by five, and their product is eighty four.
x(x + 5) = 84 → x^2 + 5x - 84 = 0 | Multiply them. Bring everything to one side.
12 × 7 = 84 , 12 - 7 = 5 | We need twelve and seven, with opposite signs.
(x + 12)(x - 7) = 0 → x = 7 | So x is seven, or minus twelve. The numbers are seven and twelve.
Breadth x , length x + 3 , area 70 | Now a rectangle. The length is three more than the breadth, and the area is seventy.
x^2 + 3x - 70 = 0 → (x + 10)(x - 7) = 0 | Length into breadth is seventy. It factorises with ten and seven.
! A length can't be negative: reject -10 | x can not be minus ten, because a length is never negative. Write this line. It has half a mark.
Breadth = 7 m , length = 10 m | So the breadth is seven metres, and the length is ten metres.
? Two numbers next to each other can be written as > x and x + 1 > x and 2x > x and x^2 | Your turn. Next to each other, like four and five.
= 4 and 5 differ by 1
Odd or even in a row: x and x + 2 | For two odd or two even numbers in a row, take x and x plus two.
# Word problems: speed and work | These look long, but the equation is always made in the same way.
! time = [distance/speed] | Everything comes from this. Time is distance by speed.
360 km at x km/h : time = [360/x] | A train goes three hundred and sixty kilometres at x kilometres per hour.
5 km/h faster: time = [360/x + 5] | If it goes five faster, the time is smaller.
! [360/x] - [360/x + 5] = 1 | It saves one hour. So slow time minus fast time is one. Always put the bigger time first.
360 × 5 = x(x + 5) → x^2 + 5x - 1800 = 0 | Take the common denominator, and cross multiply.
(x + 45)(x - 40) = 0 → x = 40 | Forty five and forty. The speed is forty kilometres per hour. Reject the minus one.
Two taps fill a tank together in 6 h | Now taps. Together, six hours. The smaller tap takes five hours more than the bigger one.
! In 1 hour: [1/x] + [1/x + 5] = [1/6] | Think of one hour. The big tap fills one by x. The small one fills one by x plus five. Together, one by six.
x^2 - 7x - 30 = 0 → x = 10 | It becomes x squared minus seven x minus thirty. So x is ten.
? The big tap takes 10 hours. The small one takes > 15 hours > 5 hours > 6 hours | Five hours more than ten.
= 10 + 5 = 15
#ssc Completing the square | We add one small number, so that the left side becomes a perfect square.
x^2 + 8x - 48 = 0 | Let us solve this one, from a real paper.
x^2 + 8x = 48 | Take the plain number to the other side.
! Add ([1/2] × 8)^2 = 16 to both sides | Take half of the number with x. Half of eight is four. Square it. Sixteen. Add it on both sides.
x^2 + 8x + 16 = 64 | Forty eight plus sixteen is sixty four.
(x + 4)^2 = 8^2 | The left side is now a perfect square. x plus four, whole squared.
x + 4 = 8  or  x + 4 = -8 | Take the root. Remember, plus and minus.
! x = 4  or  x = -12 | So x is four, or minus twelve.
? For x^2 + 10x, we add > 25 > 100 > 10 | Your turn. Half of ten, squared.
= Half of 10 is 5, and 5^2 = 25
Number before x^2? Divide first | If there is a number before x squared, divide the whole equation by it first.
#ssc Roots and the equation | You can make the equation if you know the roots. It is only one formula.
! x^2 - (α + β)x + αβ = 0 | x squared, minus the sum of the roots into x, plus the product.
Roots -3 and -7 | Take the roots minus three and minus seven.
Sum = -10 , product = 21 | The sum is minus ten. The product is plus twenty one.
! x^2 + 10x + 21 = 0 | Minus of minus ten is plus ten. That is the answer.
Sum of roots 7 , sum of cubes 91 | A harder one, from the twenty twenty six paper. The sum of roots is seven, and the sum of their cubes is ninety one.
α^3 + β^3 = (α + β)^3 - 3αβ(α + β) | Use this identity.
343 - 21αβ = 91 → αβ = 12 | Seven cubed is three hundred and forty three. So the product is twelve.
! x^2 - 7x + 12 = 0 | Put the sum and the product in the formula. Done.
? Roots 5 and 12. The equation is > x^2 - 17x + 60 = 0 > x^2 + 17x + 60 = 0 > x^2 - 60x + 17 = 0 | Your turn.
= Sum 5 + 12 = 17, product 5 × 12 = 60
== ap
# Is it an AP? | An A P is a list where the same number is added each time. Let us test one.
2 , -2 , -6 , -10 , ... | Take two, minus two, minus six, minus ten.
-2 - 2 = -4 ,  -6 - (-2) = -4 | Second minus first is minus four. Third minus second is also minus four.
! Same difference → AP , d = -4 | The difference is the same, so it is an A P, and d is minus four. d can be negative.
4 , 4 , 4 , ...  d = 0 | If all the terms are the same, d is zero. It is still an A P.
1 , 4 , 9 , 16  → not an AP | One, four, nine, sixteen. The gaps are three, five, seven. Not the same, so not an A P.
a = -3 , d = 4 → -3 , 1 , 5 , 9 | To write the terms, start with {a}, and keep adding d.
? d of 5, 1, -3, -7 is > -4 > 4 > -3 | Your turn. Second minus first.
= 1 - 5 = -4
k , 2k + 1 , 3k + 2? Use 2 × middle | If three terms are in A P, twice the middle one is the sum of the first and the last.
! 2b = a + c | Remember this one. Two b equals {a} plus c. It solves many one mark questions.
# Which term is it? | Here the term is given, and its place is asked. So n is the unknown.
2 , 11 , 20 , 29 , ... which term is 560? | In this A P, which term is five hundred and sixty? This is a real board question.
a = 2 , d = 9 , t_n = 560 | Write what you know. {a} is two, d is nine.
560 = 2 + (n - 1) × 9 | Put them in the formula.
558 = (n - 1) × 9 → n - 1 = 62 | Take two away, and divide by nine. Sixty two.
! n = 63 | So n is sixty three. It is the sixty third term.
If n is not a whole number → not in the AP | If n comes as a fraction, that number is not in the A P at all.
How many three-digit numbers divide by 5? | Next type. How many three digit numbers can be divided by five?
100 , 105 , ... , 995 | The first is one hundred. The last is nine hundred and ninety five.
995 = 100 + (n - 1) × 5 → n = 180 | Eight hundred and ninety five by five is one seventy nine. Add one. One hundred and eighty numbers.
? In 7, 13, 19, ... which term is 37? > 6th > 5th > 7th | Your turn.
= 7 + 5 × 6 = 37, so it is the 6th term
From the end: l - (n - 1)d | To count from the last term, start from l, and subtract.
# Finding a and d from two terms | Two terms are given. That means two equations, and you know how to solve them.
t_3 = 12 , t_10 = 47 | The third term is twelve, and the tenth term is forty seven.
a + 2d = 12 ,  a + 9d = 47 | The third term is {a} plus two d. The tenth is {a} plus nine d.
Subtract: 7d = 35 → d = 5 | Subtract, and {a} disappears. Seven d is thirty five. d is five.
a = 12 - 10 = 2 | Put it back. {a} is two.
! Now find any term you like | Once you have {a} and d, you can find everything.
? The 7th term is a plus > 6d > 7d > 8d | Your turn. Remember n minus one.
= n - 1 = 7 - 1 = 6
9th term is 0. Show t_29 = 2 × t_19 | A proof type. The ninth term is zero.
a + 8d = 0 → a = -8d | So {a} is minus eight d.
t_29 = 20d , t_19 = 10d | The twenty ninth is {a} plus twenty eight d, that is twenty d. The nineteenth is ten d.
! 20d = 2 × 10d. Proved | Twenty d is twice ten d. Proved.
# Sums of many terms | Now let us add many terms quickly. Choose the right formula first.
! S_n = [n/2](a + l)  if the last term is known | If you know the last term, use this short one.
1 + 2 + 3 + ... + 100 | Add the first hundred numbers.
S = [100/2](1 + 100) = 50 × 101 = *5050* | Fifty into one hundred and one. Five thousand and fifty.
Even numbers from 1 to 350 | How about all even numbers from one to three hundred and fifty?
2 + 4 + ... + 350 , n = 175 | They start at two and end at three hundred and fifty. There are one hundred and seventy five of them.
S = [175/2] × 352 = 175 × 176 = *30800* | Half of three fifty two is one seventy six. The answer is thirty thousand eight hundred.
S_n given? t_n = S_n - S_{n-1} | If the sum is given as a formula, a term is one sum minus the sum before it.
S_n = 3n^2 + 5n : S_1 = 8 , S_2 = 22 | Take three n squared plus five n. The first sum is eight. The second sum is twenty two.
! a = 8 , t_2 = 14 , d = 6 | So the first term is eight, the second is twenty two minus eight, fourteen, and d is six.
? Sum of 1 + 2 + ... + 10 is > 55 > 50 > 110 | Your turn. Ten by two, into one plus ten.
= [10/2] × 11 = 55
How many terms? You get two answers | If they ask how many terms give a sum, you get a quadratic. Sometimes both answers are right!
# Word problems on AP | Savings, seats, loans, and logs. Find a, d and n, and decide. Is it a term, or a sum?
! "In that month" → t_n.  "In all" → S_n | In that month, or in the last row, means one term. In all, or total, means the sum.
Rows: 20 , 22 , 24 , ... 27 rows | A hall has twenty seven rows. Twenty seats in the first, twenty two in the second, and so on.
15th row: 20 + 14 × 2 = 48 seats | How many seats in the fifteenth row? One term. Forty eight.
All: [27/2](40 + 26 × 2) = [27/2] × 92 = *1242* | How many in all? The sum. One thousand two hundred and forty two seats.
Loan ₹1000 + interest ₹140 , 12 parts , ₹10 less each time | Now a loan. A farmer pays back in twelve instalments, each ten rupees less.
S_12 = 1140 , d = -10 | He pays back eleven hundred and forty in all. d is minus ten, because it goes down.
1140 = 6(2a - 110) → 2a = 300 | Six into two {a} minus one hundred and ten. So two {a} is three hundred.
! First = ₹150 , last = 150 - 110 = ₹40 | The first instalment is one hundred and fifty, and the last is forty rupees.
? ₹20, ₹40, ₹60 are saved on days 1, 2, 3. On day 10 she saves > ₹200 > ₹1100 > ₹180 | Your turn. One day only, so it is a term.
= 20 + 9 × 20 = 200
Three terms: a - d , a , a + d | And if three terms with a given sum are asked, take these. The d cancels when you add.
== finance
# Reading a tax invoice | A tax invoice is just a shop bill with G S T. Let us read one, line by line.
GSTIN: 15 letters and numbers | Every registered shop has a G S T I N. It has fifteen characters. This one mark question came in three Maharashtra papers.
HSN: code for goods.  SAC: code for services | H S N is the code for goods. S A C is the code for services.
0% , 5% , 12% , 18% , 28% | The textbook has these rates. Daily needs like milk and vegetables have zero.
Taxable value ₹590? Careful! | Now see a trap. A courier charged five hundred and ninety rupees in all, with ninety as G S T.
Taxable value = 590 - 90 = ₹500 | The price without tax is five hundred.
! Rate = [90/500] × 100 = 18% | The rate is on the taxable value, not on the total. Ninety by five hundred is eighteen percent.
Total with GST ₹2360 , rate 18% | And the other way. A toy car costs two thousand three hundred and sixty with G S T of eighteen percent.
! Taxable value = [2360 × 100/118] = ₹2000 | One hundred and eighteen parts is the total. So one hundred parts is two thousand.
? CGST is 9%. The GST rate is > 18% > 9% > 4.5% | Your turn.
= SGST is also 9%, and 9 + 9 = 18
Same state: CGST + SGST.  Other state: IGST | Inside one state, half goes to the centre and half to the state. Between two states, it is I G S T.
# GST along the chain | G S T is collected at every step. But nobody pays tax twice. Input tax credit takes care of that.
Maker → Trader → Shop → You | Goods go from the maker, to a trader, to a shop, and then to you.
! GST payable = Output tax - ITC | Output tax is what I collect when I sell. I T C is what I already paid when I bought.
Bought: GST ₹2500.  Sold: GST ₹3200 | A shop paid two thousand five hundred when buying, and collected three thousand two hundred when selling.
Pays 3200 - 2500 = ₹700 | So it sends only seven hundred to the government.
Solar panels: 85,000 → 90,000 , GST 5% | A real board sum. Panels bought for eighty five thousand, and sold for ninety thousand. G S T is five percent.
ITC = 5% of 85,000 = ₹4250 | Tax paid when buying is four thousand two hundred and fifty.
Output tax = 5% of 90,000 = ₹4500 | Tax collected when selling is four thousand five hundred.
! Payable = 4500 - 4250 = ₹250 | He pays only two hundred and fifty rupees.
CGST = SGST = ₹125 | Half to the centre, and half to the state.
? Output tax ₹800, ITC ₹650. Payable? > ₹150 > ₹1450 > ₹650 | Your turn.
= 800 - 650 = 150
B2B: shop to shop.  B2C: shop to customer | Two short words. B two B is one business to another. B two C is to a customer.
# Shares: buying at a price | When you buy a share, you own a tiny part of a company. Two prices matter.
! FV: printed price.  MV: today's price | F V is the face value, printed on the share. M V is the market value, what you pay today.
MV > FV : premium | If the market value is more, the share is at a premium.
MV = FV : par.   MV < FV : discount | If they are equal, it is at par. If it is less, it is at a discount.
FV ₹10 , premium ₹2 → MV ₹12 | Face value ten, premium two. So you pay twelve for one share.
! Shares = [money/MV] = [12000/12] = 1000 | With twelve thousand rupees, you get a thousand shares. Always divide by M V.
Dividend: on FV | The company gives a part of its profit. That is the dividend, and it is counted on the face value.
150 shares , FV 100 , MV 120 , dividend 7% | Let us do one full sum from the board papers.
Paid = 150 × 120 = ₹18,000 | Money invested is eighteen thousand.
Dividend = 150 × 7 = ₹1050 | Seven percent of a hundred is seven rupees on each share. One thousand and fifty in all.
! Return = [1050/18000] × 100 = 5.83% | Return is income by investment, into hundred. Five point eight three percent.
? FV ₹20 at a premium of ₹4. ₹24,000 buys > 1000 shares > 1200 shares > 6000 shares | Your turn. First find M V.
= MV = 24, and 24000 ÷ 24 = 1000
# Brokerage, and GST on it | You buy and sell shares through a broker. The broker takes a small fee.
! Brokerage is counted on MV | Brokerage is always counted on the market value. And G S T is counted only on the brokerage.
100 shares , MV ₹900 , 0.5% , GST 18% | A lady buys a hundred shares at nine hundred. Brokerage is half a percent, and G S T is eighteen percent.
Shares: 100 × 900 = ₹90,000 | The shares cost ninety thousand.
Brokerage: 0.5% of 90,000 = ₹450 | Half a percent of that is four hundred and fifty.
GST: 18% of 450 = ₹81 | G S T is on four hundred and fifty only. Eighty one rupees.
! Buying: add → ₹90,531 | When you buy, you add all three. Ninety thousand five hundred and thirty one.
Selling: MV ₹2000 , 0.5% | When you sell, the broker takes his fee out of your money.
! Selling: subtract → 2000 - 10 = ₹1990 | So you get ten rupees less. One thousand nine hundred and ninety.
? You sell a share for ₹200. Brokerage is ₹0.60. You get > ₹199.40 > ₹200.60 > ₹200 | Your turn. Selling, so?
= 200 - 0.60 = 199.40
Buy = add.  Sell = subtract | Say it once more. Buy, add. Sell, subtract.
# Mutual funds and SIP | In a mutual fund, many people put their money together, and an expert invests it.
NAV: price of one unit | The price of one unit is called the N A V. Net asset value.
! Units = [money/NAV] | How many units do you get? Money divided by N A V.
₹10,000 at NAV ₹25 → 400 units | Ten thousand rupees at twenty five each is four hundred units.
NAV grows to ₹30 → 400 × 30 = ₹12,000 | Later the N A V becomes thirty. Your units are now worth twelve thousand.
Profit = ₹2000 → 20% | The profit is two thousand. That is twenty percent.
SIP: a small amount every month | S I P is a plan where you put in a small amount every month, like five hundred rupees.
Low price → more units.  High price → fewer | When the price is low you get more units. When it is high, fewer. So the risk is spread.
? ₹5000 at NAV ₹50 gives > 100 units > 250 units > 50 units | Your turn.
= 5000 ÷ 50 = 100
Market can go up and also down | Remember, the market can go down too. So nobody can promise a fixed profit.
== statistics
# Mean, step by step | Mean is the average. For a table with classes, we need just two extra columns.
Class   f   x   fx | Make four columns. The class, the frequency f, the class mark x, and f into x.
! x = [lower + upper/2] | The class mark is the middle of the class. Lower plus upper, by two.
0-10: 5 ,  10-20: 8 ,  20-30: 7 | Here is a small table. Five students, eight students, and seven students.
x: 5 , 15 , 25 | The middles are five, fifteen and twenty five.
fx: 25 , 120 , 175 | Multiply each f with its x. Twenty five, one hundred and twenty, one hundred and seventy five.
Σf = 20 ,  Σfx = 320 | Now add. The total of f is twenty. The total of f x is three hundred and twenty.
! Mean = [320/20] = *16* | Divide. The mean is sixteen.
? Σfx = 1265 and Σf = 50. The mean is > 25.3 > 2.53 > 253 | Your turn. This was in the Maharashtra paper of twenty twenty six.
= 1265 ÷ 50 = 25.3
Table neat = most of the marks | The table itself has marks. So even if you make a small mistake at the end, you still get most of them.
# Assumed mean: smaller numbers | When the numbers are big, choose a guess first. It keeps the sums small.
x: 100 , 300 , 500 , 700 | Look at these class marks. Multiplying them by f is painful.
Guess A = 300 ,  d = x - A | So choose a middle one as the guess. Say three hundred. Then d is x minus the guess.
d: -200 , 0 , 200 , 400 | Now the numbers are easier, and one of them is zero.
! Mean = A + [Σfd/Σf] | The formula. The guess, plus the average of d.
f: 4 , 6 , 8 , 2 → Σf = 20 | Take these frequencies. The total is twenty.
Σfd = -800 + 0 + 1600 + 800 = 1600 | Multiply and add. Keep the minus sign! We get sixteen hundred.
Mean = 300 + [1600/20] = 300 + 80 = *380* | Sixteen hundred by twenty is eighty. So the mean is three hundred and eighty.
! Step method: u = [d/h] , Mean = A + [Σfu/Σf] × h | Even smaller. Divide d by the class width h. Then multiply by h at the end.
? A = 25 and [Σfd/Σf] = -3. The mean is > 22 > 28 > 25 | Your turn. Watch the minus sign.
= 25 - 3 = 22
Any guess gives the same answer | Do not worry which guess you choose. The answer will be the same.
# Median, with the full table | The median is the middle value. We need one new column, the cumulative frequency.
0-20: 6 ,  20-40: 8 ,  40-60: 10 ,  60-80: 6 | Here is the table. Six, eight, ten and six.
cf: 6 , 14 , 24 , 30 | Keep adding as you go down. Six, then fourteen, then twenty four, then thirty.
N = 30 , [N/2] = 15 | The total is thirty. Half of it is fifteen.
! First cf that is 15 or more: 24 → class 40-60 | Go down the column. Six is less. Fourteen is less. Twenty four is enough. So the median class is forty to sixty.
L = 40 , f = 10 , cf = 14 , h = 20 | Write the four values. The c f is of the class before it. That is where most mistakes happen.
Median = 40 + [15 - 14/10] × 20 | Put them in the formula.
! = 40 + 2 = *42* | One by ten into twenty is two. The median is forty two.
? The cf in the formula belongs to the > class before > median class > class after | Quick check. Which class does c f come from?
= We need the total of all classes before the median class.
Classes like 11-20? Make them 10.5-20.5 | If the classes do not touch each other, subtract half from the lower, and add half to the upper limit.
# Finding a missing frequency | One or two frequencies are hidden, and the mean or median is given.
0-10: 5 , 10-20: x , 20-30: 10 , 30-40: 5 | One frequency is x. The mean is given as twenty one.
Σf = 20 + x | Add the ones you know. Twenty plus x.
Σfx = 25 + 15x + 250 + 175 = 450 + 15x | Now f into the class mark. Four hundred and fifty, plus fifteen x.
! [450 + 15x/20 + x] = 21 | The mean is twenty one. So make the equation.
450 + 15x = 420 + 21x → x = 5 | Cross multiply. Thirty is six x. So x is five.
Two unknowns: use the total too | If two frequencies are hidden, the total gives you a second equation.
Median 28.5 , total 60 | For example, the median is twenty eight point five and the total is sixty.
Median in 20-30 → that is the median class | The median tells you the class directly. Twenty eight point five lies in twenty to thirty.
? Total 60 = 45 + x + y. Then x + y is > 15 > 105 > 45 | Your turn.
= 60 - 45 = 15
# Mode, and all three together | The mode is the value that comes most often. It is the easiest of the three.
0-10: 8 , 10-20: 12 , 20-30: 7 | Look for the biggest frequency. It is twelve. So the modal class is ten to twenty.
L = 10 , f_1 = 12 , f_0 = 8 , f_2 = 7 | f one is the biggest. f zero is the one before it. f two is the one after it.
Mode = 10 + [12 - 8/24 - 8 - 7] × 10 | Put them in. The bottom is twice f one, minus f zero, minus f two.
! = 10 + [4/9] × 10 = *14.4* | Four by nine into ten is about four point four. So the mode is fourteen point four.
? The modal class is the class with the > highest frequency > highest cf > middle position | Quick check.
= Mode means most often.
! 3 Median = Mode + 2 Mean | One line that joins all three. Three median equals mode plus two mean.
Mean 20 , median 22 → mode = 66 - 40 = 26 | If the mean is twenty and the median is twenty two, then the mode is sixty six minus forty, that is twenty six.
Mode: most liked size.  Median: middle person | Use the mode for shoe sizes, and the median for incomes.
#ssc Histogram and frequency polygon | Two graphs, four easy marks. The only enemy is an untidy page.
@histogram | A histogram has bars standing side by side, with no gaps.
Classes on X , frequency on Y | Put the classes along the bottom, and the frequency going up.
Classes must touch: 10-20 , 20-30 | The classes must be continuous. If not, first make them continuous.
First class doesn't start at 0? Draw a zigzag | If the first class does not start from zero, draw a small zigzag mark on the bottom line.
! Polygon: join the top middles of the bars | For a frequency polygon, mark the middle of the top of every bar, and join them.
! Start and end on the X-axis | Close it at both ends, half a class before and half a class after, with zero frequency.
Without a histogram: plot (class mark , f) | If they say without a histogram, plot each class mark with its frequency.
20-40: 25 → point (30, 25) | For twenty to forty with twenty five, the point is thirty comma twenty five.
? For the class 40-60 with frequency 65, plot > (50, 65) > (40, 65) > (60, 65) | Your turn.
= The class mark is 100 ÷ 2 = 50
Write the scale and name both axes | Write the scale, and name both axes. That is one full mark.
#ssc Pie diagrams | A pie diagram is a full circle cut into parts. The full circle is three hundred and sixty degrees.
! Angle = [part/total] × 360° | The angle of each part is part by total, into three sixty.
Food 40% → [40/100] × 360 = 144° | If food is forty percent, the angle is one hundred and forty four degrees.
4 , 12 , 6 , 8  → total 30 | Try this. Roads four, factories twelve, shops six, homes eight. The total is thirty.
48° , 144° , 72° , 96° | Multiply each by twelve. Forty eight, one forty four, seventy two and ninety six.
! Check: 48 + 144 + 72 + 96 = 360 | Always add the angles. They must make three hundred and sixty.
Reading: football 120° = ₹9000 | Now the other way. In a pie, football is one hundred and twenty degrees, and that is nine thousand rupees.
Total = [360/120] × 9000 = ₹27,000 | The full circle is three times that. Twenty seven thousand.
? A part has the angle 90°. What part of the total is it? > [1/4] > [1/2] > [1/9] | Your turn.
= [90/360] = [1/4]
Label every part and its angle | Use a protractor, and write the name and the angle in every part.
== probability
# Writing the sample space | The sample space is the list of everything that can happen. If the list is right, the sum is right.
One coin: S = {H, T} , n(S) = 2 | One coin. Head or tail. Two outcomes.
! Two coins: S = {HH, HT, TH, TT} , n(S) = 4 | Two coins. Four outcomes. Head tail and tail head are different.
One die: {1, 2, 3, 4, 5, 6} | One die. Six outcomes.
At least one head: HH, HT, TH → [3/4] | At least one head means one head, or two heads. Three out of four.
No head: TT → [1/4] | No head is only tail tail. One out of four.
Digits 2, 3, 5 , no repeats: 23, 25, 32, 35, 52, 53 | Make two digit numbers from two, three and five, without repeating. Go in order, and you will not miss any. Six numbers.
Odd ones: 23, 25, 35, 53 → [4/6] = [2/3] | The odd ones end in three or five. There are four. So two by three.
? A coin and a die together. n(S) is > 12 > 8 > 36 | Your turn. Two for the coin, six for the die.
= 2 × 6 = 12
Coin and die: H1, H2, ... T6 | Write them as H one, H two, up to T six. Head with a prime means H two, H three, H five.
2 boys, 3 girls, pick 2 → 10 pairs | For a committee of two from five people, there are ten pairs. List them neatly.
# Two dice | Two dice come almost every year. There are thirty six outcomes, and a small table helps.
(1,1) (1,2) ... (6,6) → n(S) = 36 | The first number is from the first die, and the second number is from the second die.
! Sum of 7: 6 ways | The sum seven has the most ways. Six of them. One six, two five, three four, and turned around.
Sum 10: (4,6) (5,5) (6,4) → [3/36] = [1/12] | The sum ten has three ways. So three by thirty six, which is one by twelve.
Sum at least 10: 3 + 2 + 1 = 6 → [6/36] = [1/6] | At least ten means ten, eleven or twelve. Three plus two plus one, six ways.
Same number on both: 6 → [1/6] | The same number on both, one one up to six six, six ways.
? (2,5) and (5,2) are > two different outcomes > the same outcome > not possible | Think of a red die and a blue die.
= They are two different dice, so both are counted.
Sum 33: 0 ways → P = 0 | A sum of thirty three can not happen. So the probability is zero. This one is in the Maharashtra board's question bank.
! Always make the fraction smaller | At the end, always reduce the fraction. Six by thirty six is one by six.
# Playing cards | You may not play cards at home. So first, let us learn the pack.
52 cards = 4 suits × 13 | Fifty two cards. Four suits, with thirteen cards in each.
Red: hearts, diamonds = 26 | Hearts and diamonds are red. Twenty six cards.
Black: spades, clubs = 26 | Spades and clubs are black. Twenty six cards.
Each suit: A, 2 to 10, J, Q, K | Each suit has an ace, the numbers two to ten, and then jack, queen, king.
! Face cards: J, Q, K × 4 = 12 | Face cards are the jack, queen and king. Twelve of them. The ace is not a face card.
An ace: [4/52] = [1/13] | An ace. Four out of fifty two. One by thirteen.
A spade: [13/52] = [1/4] | A spade. Thirteen out of fifty two. One by four.
A red king: [2/52] = [1/26] | A red king. Only two. One by twenty six.
? The probability of a face card is > [3/13] > [1/13] > [4/13] | Your turn. Twelve out of fifty two.
= [12/52] = [3/13]
Cards removed? Change the total too | If some cards are taken out first, the total becomes smaller. Check it before you start.
# Balls, numbers, and not happening | Now the mixed types, and one very quick trick.
3 red , 5 black , 4 white → total 12 | A bag has three red, five black and four white balls. First, find the total. Twelve.
Red: [3/12] = [1/4] | Red is three out of twelve. One by four.
! Not red = 1 - [1/4] = [3/4] | Not red? Do not count again. One minus one by four. Three by four.
Cards 1 to 25 , a prime: 9 → [9/25] | Cards from one to twenty five. The primes are two, three, five, seven, eleven, thirteen, seventeen, nineteen, twenty three. Nine of them.
1 is not a prime | Remember, one is not a prime number. Two is.
P(blue) = 3 × P(red) , 5 red | A harder one. Five red balls, and the chance of blue is three times that of red. Then blue is fifteen.
? P(win) = 0.62. P(not win) is > 0.38 > 0.62 > 1.62 | Your turn.
= 1 - 0.62 = 0.38
Leap year: 366 = 52 weeks + 2 days | A leap year has fifty two weeks and two extra days.
! 53 Sundays in a leap year: [2/7] | The two extra days can come in seven ways, and Sunday is in two of them. So two by seven.
Never less than 0, never more than 1 | And if your answer is more than one, something is wrong. Check again.
`;
