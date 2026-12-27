/** Class 10 maths lessons. The format is explained in parse.ts. Every line after "|" is what the teacher says. */
export default String.raw`
== real-numbers | Real numbers | 35
cbse-maths 6
more: Proving √5 is irrational; HCF and LCM word problems; Numbers ending in zero
# Real numbers | Hello! This chapter is short, and it gives easy marks. We only need prime numbers.
12 = 2 × 2 × 3 | Take twelve. Break it until every piece is a prime number. Two, two and three. This is called prime factorisation.
18 = 2 × 3 × 3 | Now do the same for eighteen. It is two times three times three.
HCF = 2 × 3 = *6* | For the H C F, pick only what is common to both. One two, and one three. So the H C F is six.
LCM = 2^2 × 3^2 = *36* | For the L C M, take every prime, with its highest power. Two squared times three squared is thirty six.
! HCF × LCM = a × b | Here is a rule that comes again and again. H C F times L C M equals the product of the two numbers. Six times thirty six is the same as twelve times eighteen.
? HCF of two numbers is 4 and their product is 80. LCM? > 20 > 76 > 320 | Your turn. Use the rule. The product is eighty, and the H C F is four. What is the L C M?
= 80 ÷ 4 = 20
√2 = [a/b] , no common factor | The other favourite question is, prove that root two is irrational. Start by assuming the opposite. Say root two is {a} by b, with no common factor.
a^2 = 2b^2 → 2 divides a and b | Square both sides. You will find that two divides {a}, and two also divides b. But we said there was no common factor!
! Contradiction → √2 is irrational | So our assumption was wrong. That is the whole proof. Write the word contradiction, and the last line gets its mark.
-- key
HCF: common primes, smallest power
LCM: all primes, highest power
HCF × LCM = product of the two numbers
√2, √3, √5 are irrational
-- answer 3 | Prove that √3 is irrational. | Now let us write one full answer, the way an examiner likes it. Prove that root three is irrational. Three marks.
1 | Let √3 = [a/b], where a and b have no common factor and b ≠ 0. | Start by assuming the opposite. Let root three be {a} by b, with no common factor. Also write that b is not zero. That is your first mark.
1 | a^2 = 3b^2, so 3 divides a. Put a = 3c: b^2 = 3c^2, so 3 divides b too. | Square both sides. {a} squared is three b squared, so three divides {a}. Now put {a} equal to three c. Then three divides b also.
1 | So a and b have the common factor 3. This is a contradiction. Hence √3 is irrational. | But we said there is no common factor. That is a contradiction. So root three is irrational. Always finish with that full sentence.
-- quiz
Q: What is the HCF of 24 and 36?
+ 12
- 6
- 72
- 4
= 24 = 2^3 × 3 and 36 = 2^2 × 3^2. Common part: 2^2 × 3 = 12.
Q: HCF of two numbers is 9 and LCM is 90. One number is 18. What is the other?
+ 45
- 90
- 10
- 5
= Other number = [9 × 90/18] = [810/18] = 45.
Q: Which of these is irrational?
+ √7
- √16
- 0.25
- [22/7]
= √16 = 4 is rational. √7 never ends or repeats as a decimal. [22/7] is a fraction, so it is rational.
Q: The prime factorisation of 60 is
+ 2^2 × 3 × 5
- 2 × 3 × 10
- 4 × 15
- 2 × 3^2 × 5
= 60 = 2 × 2 × 3 × 5. Every factor must be prime.
Q: Two bells ring every 12 and 18 minutes. They ring together now. After how many minutes will they ring together again?
+ 36
- 6
- 30
- 216
= Together again means LCM. LCM of 12 and 18 is 36.

== polynomials | Polynomials | 35
cbse-maths 4
more: Finding zeroes from a graph; Zeroes that satisfy a condition
# Polynomials | Hello! In this chapter, almost every question is about one word. Zeroes.
p(x) = x^2 - 5x + 6 | Look at this polynomial. A zero is a value of x that makes the whole thing zero.
p(2) = 4 - 10 + 6 = 0 | Put x equal to two. Four minus ten plus six is zero. So two is a zero of this polynomial.
@parabola | On a graph, the zeroes are the points where the curve cuts the x axis. Cuts at two points means two zeroes.
? A graph touches the x-axis at 3 points. How many zeroes? > 3 > 2 > 0 | A quick one. If a graph meets the x axis at three points, how many zeroes does it have?
= Each place where it meets the x-axis is one zero.
! α + β = [-b/a]     αβ = [c/a] | Now the most important formula. Alpha and beta are the zeroes. Their sum is minus b by {a}. Their product is c by {a}.
Sum = 5 , Product = 6 | Check it on our example. Minus b by {a} gives five, and c by {a} gives six. And our zeroes are two and three. Two plus three is five. Two times three is six. It works!
! x^2 - (sum) x + (product) | To make a polynomial from its zeroes, use this. x squared, minus the sum times x, plus the product. Be careful with that minus sign.
-- key
Zero: the x value that makes p(x) = 0
Sum of zeroes α + β = [-b/a]
Product of zeroes αβ = [c/a]
Polynomial = x^2 - (sum)x + (product)
-- answer 3 | Find the zeroes of x^2 + 7x + 10 and check the relation with the coefficients. | Now an exam question, for three marks. Find the zeroes, and check the relation with the coefficients.
1 | x^2 + 7x + 10 = (x + 2)(x + 5), so the zeroes are -2 and -5. | Which two numbers multiply to ten, and add to seven? Two and five. So the zeroes are minus two and minus five. Watch the minus signs.
1 | Sum = -2 + (-5) = -7 = [-b/a]. | Now the sum. Minus two, plus minus five, is minus seven. And minus b by {a} is also minus seven. They match.
1 | Product = (-2) × (-5) = 10 = [c/a]. Verified. | Then the product. Minus two times minus five is ten. And c by {a} is ten. Write the word verified at the end.
-- quiz
Q: The zeroes of x^2 - 9 are
+ 3 and -3
- 9 and -9
- 3 only
- 0 and 9
= x^2 = 9 gives x = 3 or x = -3.
Q: What is the sum of the zeroes of 2x^2 - 8x + 6?
+ 4
- -4
- 3
- 8
= Sum = [-b/a] = [8/2] = 4.
Q: What is the product of the zeroes of 3x^2 + 5x - 12?
+ -4
- 4
- -12
- [-5/3]
= Product = [c/a] = [-12/3] = -4.
Q: Which polynomial has zeroes 4 and -1?
+ x^2 - 3x - 4
- x^2 + 3x - 4
- x^2 - 3x + 4
- x^2 - 4x - 1
= Sum = 3 and product = -4, so x^2 - (3)x + (-4).
Q: One zero of x^2 - kx + 8 is 2. What is k?
+ 6
- 4
- -6
- 2
= Put x = 2: 4 - 2k + 8 = 0, so 2k = 12 and k = 6.

== linear | Linear equations in two variables | 50
cbse-maths 5; ssc-algebra 5
more: Graph method; Word problems on age; Word problems on speed and boats; Equations that can be made linear
# Two unknowns, two equations | Hello! In this chapter there are two secrets, x and y. And we get two clues to find them.
x + y = 10 ..... (1) | Here is clue number one. x plus y is ten.
x - y = 4 ....... (2) | And clue number two. x minus y is four. Always number your equations. Examiners like it.
(1) + (2):  2x = 14 | Now look. One has plus y, and the other has minus y. If we add them, y disappears! We get two x equals fourteen.
x = 7 , y = 3 | So x is seven. Put seven back in the first equation, and y is three.
! Make one letter vanish, then find the other | That is the whole trick. It is called elimination. Make one letter vanish, find the other, then go back.
2x + 3y = 12 , x + y = 5 | What if nothing cancels? Here, multiply the second equation by two.
2x + 2y = 10  →  y = 2 | Now both have two x. Subtract, and y is two. Then x is three.
? If x + y = 8 and x - y = 2, what is x? > 5 > 3 > 6 | Your turn. Add the two equations in your mind. What is x?
= Adding gives 2x = 10, so x = 5
@lines | On a graph, each equation is a straight line. If they cross once, there is one solution. If they are parallel, there is no solution. If one sits on the other, there are infinite solutions.
-- key
Elimination: make one letter cancel by adding or subtracting
One solution: [a_1/a_2] ≠ [b_1/b_2]
No solution (parallel): [a_1/a_2] = [b_1/b_2] ≠ [c_1/c_2]
Infinite solutions: all three ratios are equal
-- answer 3 | 5 pens and 2 notebooks cost ₹90. 2 pens and 2 notebooks cost ₹60. Find the cost of each. | Now a word problem, for three marks. Pens and notebooks. First we give each one a letter.
1 | Let a pen cost ₹x and a notebook ₹y. 5x + 2y = 90 ...(1), 2x + 2y = 60 ...(2) | Let one pen cost x rupees, and one notebook cost y rupees. Write this line first. Then make the two equations from the story.
1 | (1) - (2): 3x = 30, so x = 10. | Both have two y. So subtract the second from the first. Three x is thirty. x is ten.
1 | Put x = 10 in (2): 2y = 40, y = 20. A pen costs ₹10 and a notebook costs ₹20. | Put ten back. Two y is forty, so y is twenty. Finish in words. A pen costs ten rupees, and a notebook costs twenty.
-- quiz
Q: If 2x + y = 7 and x - y = 2, then x is
+ 3
- 1
- 5
- 2
= Add them: 3x = 9, so x = 3.
Q: If 3x + 2y = 16 and x + 2y = 8, then y is
+ 2
- 4
- 8
- 3
= Subtract: 2x = 8, x = 4. Then 2y = 4, so y = 2.
Q: Two lines on a graph are parallel. How many solutions does the pair have?
+ None
- One
- Two
- Infinitely many
= Parallel lines never meet, so there is no common point.
Q: The sum of two numbers is 25 and their difference is 5. The larger number is
+ 15
- 10
- 20
- 30
= x + y = 25 and x - y = 5. Adding gives 2x = 30, so x = 15.
Q: For which k do x + 2y = 3 and 2x + ky = 8 have no solution?
+ 4
- 2
- 1
- 8
= Parallel means [1/2] = [2/k], so k = 4. The constants are not in that ratio, so there is no solution.

== cramer | Determinants and Cramer's rule | 30
ssc-algebra 3
more: Cramer's rule with fractions; Finding an unknown from a determinant
# Cramer's rule | Hello! This is a ready made recipe to solve two equations. No thinking, only careful steps.
det{a,b;c,d} = ad - bc | First, a determinant. Four numbers in a small square. Multiply down from the left, then subtract the other cross. {a} d minus b c.
det{3,2;1,4} = 3 × 4 - 2 × 1 = *10* | For example, three, two in the top row, and one, four in the bottom row. Three times four, minus two times one. That is ten.
? Top row 5, 2. Bottom row 3, 2. Determinant? > 4 > 16 > 10 | Try one. Five times two, minus two times three. What do you get?
= 5 × 2 - 2 × 3 = 10 - 6 = 4
3x + 2y = 12 , x + 4y = 14 | Now the recipe. First write both equations in the form {a} x plus b y equals c.
D = 3 × 4 - 2 × 1 = 10 | D uses the numbers in front of x and y. We just found it. Ten.
D_x = 12 × 4 - 2 × 14 = 20 | For D x, remove the x column, and put the answers there. Twelve and fourteen. We get twenty.
D_y = 3 × 14 - 12 × 1 = 30 | For D y, replace the y column instead. We get thirty.
! x = [D_x/D] = 2     y = [D_y/D] = 3 | Last step. x is D x by D, which is two. y is D y by D, which is three. Every step carries marks, so write them all.
-- key
Determinant = ad - bc
D: numbers in front of x and y
D_x: replace the x column with the constants
D_y: replace the y column with the constants
x = [D_x/D] and y = [D_y/D]
-- answer 3 | Solve using Cramer's rule: x + 2y = 8, 3x + y = 9. | Let us do one full question, for three marks. One mark is for D, one for D x and D y, and one for the answer.
1 | D = 1 × 1 - 2 × 3 = -5 | The numbers in front are one, two, and then three, one. One times one, minus two times three. So D is minus five.
1 | D_x = 8 × 1 - 2 × 9 = -10 and D_y = 1 × 9 - 8 × 3 = -15 | Put eight and nine in the x column. D x is minus ten. Then put them in the y column. D y is minus fifteen.
1 | x = [-10/-5] = 2 and y = [-15/-5] = 3. The solution is (2, 3). | Divide. Minus ten by minus five is two. Minus fifteen by minus five is three. Write the answer as a pair, two comma three.
-- quiz
Q: The determinant with rows (4, 3) and (2, 5) is
+ 14
- 26
- 7
- -14
= 4 × 5 - 3 × 2 = 20 - 6 = 14.
Q: D = 5, D_x = 15 and D_y = 10. The solution (x, y) is
+ (3, 2)
- (2, 3)
- (15, 10)
- (75, 50)
= x = [15/5] = 3 and y = [10/5] = 2.
Q: For 2x + 3y = 7 and x - y = 1, D equals
+ -5
- 5
- 1
- -1
= D = 2 × (-1) - 3 × 1 = -5.
Q: To get D_y, which column is replaced by the constants?
+ The y column
- The x column
- Both columns
- Neither column
= D_y replaces the numbers in front of y with the constants.
Q: The determinant with rows (m, 2) and (-5, 7) is 31. What is m?
+ 3
- 4
- 5
- 7
= 7m + 10 = 31, so 7m = 21 and m = 3.

== quadratic | Quadratic equations | 55
cbse-maths 6; ssc-algebra 8
more: Word problems on area; Word problems on speed; Finding k for equal roots
more ssc: Completing the square; Making an equation from its roots
# Quadratic equations | Hello! If an equation has x squared, it is quadratic. It looks scary, but there is one pattern.
x^2 - 5x + 6 = 0 | Let us solve this one. x squared minus five x plus six equals zero.
2 × 3 = 6 , 2 + 3 = 5 | Ask yourself, which two numbers multiply to six, and add to five? Two and three!
(x - 2)(x - 3) = 0 | So we can write it as two brackets. x minus two, and x minus three.
! x = 2  or  x = 3 | If two things multiply to zero, one of them must be zero. So x is two, or x is three. These are called the roots.
? Which numbers multiply to 12 and add to 7? > 3 and 4 > 2 and 6 > 1 and 12 | Now you try. Two numbers that multiply to twelve, and add to seven.
= 3 × 4 = 12 and 3 + 4 = 7
! x = [-b ± √{b^2 - 4ac}/2a] | Sometimes you cannot find the numbers. Then use this formula. It always works, so learn it by heart. Minus b, plus or minus, root of b squared minus four {a} c, all divided by two {a}.
b^2 - 4ac | This small part under the root is called the discriminant. It tells you about the roots before you solve.
> 0 : two different roots | If it is more than zero, there are two different roots.
= 0 : two equal roots | If it is exactly zero, the roots are equal.
< 0 : no real roots | And if it is less than zero, there are no real roots. That is a very common one mark question.
-- key
Factorise: product = ac, sum = b
Formula: x = [-b ± √{b^2 - 4ac}/2a]
b^2 - 4ac > 0: two different real roots
b^2 - 4ac = 0: equal roots
b^2 - 4ac < 0: no real roots
-- answer 3 | Solve 2x^2 - 7x + 3 = 0 using the formula. | Now an exam question, for three marks. Solve it with the formula.
1 | a = 2, b = -7, c = 3. b^2 - 4ac = 49 - 24 = 25 | First write {a}, b and c. Be careful, b is minus seven. Then the discriminant. Forty nine minus twenty four is twenty five.
1 | x = [7 ± √{25}/4] = [7 ± 5/4] | Put them in the formula. Minus of minus seven is plus seven. Root twenty five is five. And two {a} is four.
1 | x = [12/4] = 3 or x = [2/4] = [1/2]. The roots are 3 and [1/2]. | Take plus once, and minus once. Twelve by four is three. Two by four is half. So the roots are three and half.
-- quiz
Q: The roots of x^2 - 7x + 12 = 0 are
+ 3 and 4
- -3 and -4
- 2 and 6
- 1 and 12
= 3 × 4 = 12 and 3 + 4 = 7, so (x - 3)(x - 4) = 0.
Q: The discriminant of x^2 + 4x + 1 = 0 is
+ 12
- 20
- 16
- 0
= b^2 - 4ac = 16 - 4 = 12.
Q: For which k does x^2 + kx + 9 = 0 have equal roots?
+ 6 or -6
- 3 or -3
- 9 only
- 36
= k^2 - 36 = 0, so k = 6 or k = -6.
Q: The roots of 2x^2 + x + 4 = 0 are
+ not real
- real and equal
- real and different
- both zero
= 1 - 32 = -31, which is less than zero, so there are no real roots.
Q: The product of two positive numbers that differ by 2 is 48. The numbers are
+ 6 and 8
- 4 and 12
- 7 and 9
- 5 and 7
= x(x + 2) = 48 gives x^2 + 2x - 48 = 0, so x = 6. The numbers are 6 and 8.

== ap | Arithmetic progression | 45
cbse-maths 5; ssc-algebra 6
more: Finding which term a number is; Word problems on savings and seats; Finding a and d from two terms
# Arithmetic progression | Hello! An A P is just a list where we add the same number each time.
2, 5, 8, 11, ... | Look. Two, five, eight, eleven. We add three every time.
@jumps | Think of it as equal jumps on a number line. Every jump is the same size.
a = 2 , d = 3 | The first number is called {a}. The jump is called d, the common difference. Here {a} is two, and d is three.
! t_n = a + (n - 1) d | To find any term, start at {a}, and take n minus one jumps. Why minus one? Because for the first term you do not jump at all.
t_10 = 2 + 9 × 3 = *29* | So the tenth term is two, plus nine jumps of three. Twenty nine. No need to write the full list!
? In 4, 7, 10, ... what is the 6th term? > 19 > 22 > 18 | Your turn. Start at four, jump by three, and take five jumps. What is the sixth term?
= 4 + 5 × 3 = 4 + 15 = 19
! S_n = [n/2] [2a + (n - 1) d] | To add the first n terms, use this formula. n by two, times, two {a} plus n minus one into d.
S_10 = [10/2] (4 + 27) = 5 × 31 = *155* | Let us add the first ten terms. Ten by two is five. Four plus twenty seven is thirty one. Five times thirty one is one hundred and fifty five.
Write a, d, n first! | In the exam, always write {a}, d and n first. It takes ten seconds, and it often gets the first mark.
-- key
d = any term - the term before it
n-th term: t_n (or a_n) = a + (n - 1)d
Sum: S_n = [n/2](2a + (n - 1)d)
If the last term l is known: S_n = [n/2](a + l)
-- answer 3 | Find the sum of the first 20 terms of 3, 7, 11, ... | Now an exam question, for three marks. Find the sum of the first twenty terms.
1 | a = 3, d = 7 - 3 = 4, n = 20 | Write {a}, d and n first. {a} is three. d is seven minus three, which is four. n is twenty. One mark is already yours.
1 | S_n = [n/2](2a + (n - 1)d) = [20/2](6 + 19 × 4) | Write the formula, and put the values in. Twenty by two is ten. Inside the bracket, six plus nineteen times four.
1 | = 10 × 82 = 820. The sum of the first 20 terms is 820. | Nineteen fours are seventy six. Plus six is eighty two. Ten times eighty two is eight hundred and twenty. Done!
-- quiz
Q: The common difference of 10, 6, 2, -2, ... is
+ -4
- 4
- 6
- -2
= 6 - 10 = -4. The list goes down, so d is negative.
Q: The 15th term of 5, 8, 11, ... is
+ 47
- 50
- 44
- 45
= 5 + 14 × 3 = 5 + 42 = 47.
Q: Which term of 7, 11, 15, ... is 47?
+ 11th
- 10th
- 12th
- 40th
= 7 + (n - 1) × 4 = 47, so n - 1 = 10 and n = 11.
Q: The sum of the first 10 natural numbers is
+ 55
- 45
- 50
- 100
= S = [10/2](1 + 10) = 5 × 11 = 55.
Q: Which list is an AP?
+ 1, 4, 7, 10
- 1, 2, 4, 8
- 1, 4, 9, 16
- 2, 3, 5, 8
= Only 1, 4, 7, 10 adds the same number (3) every time.

== finance | Financial planning: GST and shares | 45
ssc-algebra 6
more: Tax invoices; Mutual funds and SIP; Return on investment in shares
# GST and shares | Hello! This chapter is real life. It is about shop bills and shares, and the sums are only percentages.
GST = CGST + SGST | G S T is a tax on what we buy. Inside the state, half goes to the centre, and half to the state. C G S T and S G S T are always equal.
Price ₹1000 , GST 18% | Say a bag costs one thousand rupees, and G S T is eighteen percent.
GST = [18/100] × 1000 = ₹180 | The tax is one hundred and eighty rupees. So C G S T is ninety, and S G S T is ninety.
You pay ₹1180 | The customer pays one thousand one hundred and eighty.
? GST rate is 12%. What is the CGST rate? > 6% > 12% > 24% | Quick check. If the G S T rate is twelve percent, what is the rate of C G S T?
= Half of 12% is 6%. The other 6% is SGST.
! GST payable = Output tax - ITC | A shopkeeper pays tax when buying, and collects tax when selling. Only the difference goes to the government. The tax already paid is called input tax credit, or I T C.
FV ₹10 , MV ₹60 | Now shares. F V is the face value, printed on the share. M V is the market value, the price today.
! Dividend is on FV , you pay MV | Remember this one line, and you will not go wrong. Dividend is always on the face value. But you buy at the market value.
Brokerage is added when you buy | When you buy shares, you add brokerage. When you sell, brokerage is taken away.
-- key
CGST = SGST = half of GST
GST payable = output tax - input tax credit (ITC)
Dividend is calculated on face value (FV)
Buying: MV + brokerage + tax. Selling: MV - brokerage - tax
Mutual fund: units = [amount/NAV]
-- answer 3 | A trader buys goods paying ₹2,500 as GST and sells them collecting ₹3,200 as GST. Find ITC, the GST payable, and the CGST payable. | Now an exam question, for three marks. The trader pays G S T when buying, and collects G S T when selling.
1 | Input tax credit (ITC) = tax paid at purchase = ₹2,500 | The tax paid while buying is the input tax credit. That is two thousand five hundred rupees.
1 | GST payable = output tax - ITC = 3200 - 2500 = ₹700 | G S T payable is output tax minus I T C. Three thousand two hundred, minus two thousand five hundred. Seven hundred rupees.
1 | CGST = SGST = [700/2] = ₹350. The CGST payable is ₹350. | Half goes to the centre, and half to the state. So C G S T is three hundred and fifty rupees.
-- quiz
Q: A fan costs ₹2,000 and GST is 18%. What is the final price?
+ ₹2,360
- ₹2,180
- ₹2,018
- ₹2,540
= GST = [18/100] × 2000 = 360. Final price = ₹2,360.
Q: GST on an item is ₹240. The SGST is
+ ₹120
- ₹240
- ₹480
- ₹60
= SGST is half of the GST: [240/2] = ₹120.
Q: Output tax is ₹4,500 and ITC is ₹3,800. GST payable is
+ ₹700
- ₹8,300
- ₹3,800
- ₹350
= 4500 - 3800 = ₹700.
Q: A share has FV ₹10 and MV ₹80. The company gives a 50% dividend. What is the dividend on one share?
+ ₹5
- ₹40
- ₹50
- ₹8
= Dividend is on face value: 50% of ₹10 = ₹5.
Q: Amol invests ₹10,000 in a mutual fund whose NAV is ₹25. How many units does he get?
+ 400
- 250
- 40
- 2,500
= Units = [10000/25] = 400.

== triangles | Similar triangles | 50
cbse-maths 8; ssc-geometry 5
more: Proof of the basic proportionality theorem; Shadow and height problems; Property of an angle bisector
# Similar triangles | Hello! Similar means same shape, but a different size. Like a photo, and its small passport copy.
@similar | These two triangles have equal angles. The second one is just bigger.
! [AB/PQ] = [BC/QR] = [AC/PR] | In similar triangles, the sides grow by the same number. So all three ratios are equal. This one line solves most questions.
[3/6] = [4/x]  →  x = 8 | Say the sides are three and six. The next pair is four and x. Three by six is half, so x must be eight.
? [2/5] = [6/x]. What is x? > 15 > 10 > 12 | Your turn. Two by five equals six by x. What is x?
= 2 × x = 5 × 6 = 30, so x = 15
AA : two equal angles | How do we prove triangles are similar? The easiest way is A A. Show two pairs of equal angles. Look for a common angle, or parallel lines.
SAS , SSS | The others are S A S, two sides in ratio with the angle between them, and S S S, all three sides in ratio.
@bpt | Now the basic proportionality theorem. If D E is parallel to B C, it cuts the other two sides in the same ratio.
! If DE ∥ BC , [AD/DB] = [AE/EC] | A D by D B equals A E by E C. When you see the word parallel inside a triangle, think of this first.
Match the letters in order! | One warning. When you write triangle A B C is similar to triangle P Q R, keep the letters in matching order. A wrong order loses marks.
-- key
Similar triangles: equal angles, sides in the same ratio
Tests: AA, SAS, SSS
BPT: if DE ∥ BC then [AD/DB] = [AE/EC]
Write matching letters in the same order
-- answer 3 | In ∆ABC, DE ∥ BC, AD = 3 cm, DB = 4.5 cm and AE = 4 cm. Find EC. | Now an exam question, for three marks. D E is parallel to B C. When you see the word parallel, think of the theorem.
1 | In ∆ABC, DE ∥ BC, so by the basic proportionality theorem [AD/DB] = [AE/EC]. | Write the reason first. By the basic proportionality theorem, A D by D B equals A E by E C. The reason has its own mark.
1 | [3/4.5] = [4/EC] | Put the lengths in the same order. Three by four point five, equals four by E C.
1 | EC = [4 × 4.5/3] = [18/3] = 6 cm. | Cross multiply. Four times four point five is eighteen. Eighteen by three is six. So E C is six centimetres.
-- quiz
Q: ∆ABC ∼ ∆PQR, AB = 4, PQ = 6 and BC = 10. QR is
+ 15
- 12
- 20
- 8
= [4/6] = [10/QR], so QR = [60/4] = 15.
Q: In ∆ABC, DE ∥ BC, AD = 2, DB = 3 and EC = 9. AE is
+ 6
- 13.5
- 8
- 4
= [2/3] = [AE/9], so AE = 6.
Q: Two triangles have angles 50°, 60° and 60°, 70°. They are
+ similar by AA
- congruent
- not similar
- similar by SSS only
= The third angles are 70° and 50°. So both have 50°, 60°, 70°.
Q: A 6 m pole casts a 4 m shadow. At the same time a tower casts a 28 m shadow. The tower is
+ 42 m
- 30 m
- 24 m
- 18.7 m
= [6/4] = [h/28], so h = [168/4] = 42 m.
Q: Which pair is always similar?
+ Two equilateral triangles
- Two right-angled triangles
- Two isosceles triangles
- Two rectangles
= Every equilateral triangle has angles 60°, 60°, 60°, so they always match.

== similar-areas | Ratio of areas of triangles | 30
ssc-geometry 3
more: Triangles with a common height; Areas in a trapezium
# Areas of triangles | Hello! This small part of similarity gives quick marks. There are only three rules.
[A_1/A_2] = [b_1 × h_1/b_2 × h_2] | Rule one. Area depends on base times height. So the ratio of areas is base times height, by base times height.
Same height → [A_1/A_2] = [b_1/b_2] | Rule two. If the heights are the same, only the bases matter.
@common-height | This picture comes very often. D is a point on B C. Both small triangles have the same height from A. So their areas are in the ratio of B D and D C.
? Same height, bases 4 and 6. Ratio of areas? > 2 : 3 > 4 : 9 > 16 : 36 | Your turn. The height is the same. The bases are four and six. What is the ratio of the areas?
= 4 : 6 is the same as 2 : 3
! Similar: [A_1/A_2] = [s_1^2/s_2^2] | Rule three is for similar triangles. The ratio of areas is the square of the ratio of sides. Please do not forget the square.
sides 3 : 5 → areas 9 : 25 | So if the sides are three to five, the areas are nine to twenty five.
areas 16 : 49 → sides 4 : 7 | And backwards, take the square root. Areas sixteen to forty nine means sides four to seven.
-- key
Areas ratio = [b_1 × h_1/b_2 × h_2]
Equal heights: areas are in the ratio of bases
Equal bases: areas are in the ratio of heights
Similar triangles: areas are in the ratio of squares of sides
-- answer 2 | ∆ABC ∼ ∆PQR. AB : PQ = 2 : 3. If area of ∆ABC is 24 cm^2, find the area of ∆PQR. | Now an exam question, for two marks. Similar triangles, with sides in the ratio two to three.
1 | By the theorem on areas of similar triangles, [A(∆ABC)/A(∆PQR)] = [AB^2/PQ^2] = [4/9] | Write the theorem's name, and square the ratio. Two squared is four. Three squared is nine. So the areas are four to nine.
1 | [24/A(∆PQR)] = [4/9], so A(∆PQR) = [24 × 9/4] = 54 cm^2. | Cross multiply. Twenty four times nine, by four, is fifty four. Do not forget the unit. Square centimetres.
-- quiz
Q: Sides of two similar triangles are in the ratio 4 : 5. Their areas are in the ratio
+ 16 : 25
- 4 : 5
- 8 : 10
- 2 : √5
= Square the ratio of sides: 4^2 : 5^2 = 16 : 25.
Q: Areas of two similar triangles are 81 cm^2 and 49 cm^2. The ratio of their sides is
+ 9 : 7
- 81 : 49
- 7 : 9
- 3 : 7
= Take the square root of each area: 9 : 7.
Q: Two triangles have equal bases. Their heights are 5 cm and 8 cm. The ratio of their areas is
+ 5 : 8
- 25 : 64
- 8 : 5
- 1 : 1
= With equal bases, areas are in the ratio of heights.
Q: Base 6, height 4 and base 8, height 5. The ratio of the areas is
+ 3 : 5
- 6 : 8
- 4 : 5
- 5 : 3
= [6 × 4/8 × 5] = [24/40] = [3/5].
Q: D is on BC with BD = 3 and BC = 12. A(∆ABD) : A(∆ABC) is
+ 1 : 4
- 1 : 3
- 3 : 9
- 1 : 16
= Both triangles have the same height from A, so the ratio is 3 : 12 = 1 : 4.

== pythagoras | Pythagoras theorem | 35
ssc-geometry 4
more: Theorem of geometric mean; Apollonius theorem; 30-60-90 and 45-45-90 triangles
# Pythagoras theorem | Hello! This is the most famous theorem in maths, and you already know half of it.
@right-triangle | In a right angled triangle, the longest side is opposite the right angle. It is called the hypotenuse.
! hypotenuse^2 = side^2 + side^2 | The square of the hypotenuse equals the sum of the squares of the other two sides.
3^2 + 4^2 = 9 + 16 = 25 = 5^2 | Three squared is nine, four squared is sixteen. Together, twenty five, and that is five squared. So the hypotenuse is five.
Triplets: 3,4,5   5,12,13   8,15,17 | Learn these three sets. They are called Pythagorean triplets, and they save a lot of time.
? Sides are 5 and 12. The hypotenuse is > 13 > 17 > 7 | Quick one. The two sides are five and twelve. What is the hypotenuse?
= 5^2 + 12^2 = 25 + 144 = 169 = 13^2
30° side = [1/2] × hyp | In a thirty, sixty, ninety triangle, the side opposite thirty degrees is half of the hypotenuse.
60° side = [√3/2] × hyp | And the side opposite sixty degrees is root three by two times the hypotenuse.
@altitude | If you draw a height from the right angle to the hypotenuse, it splits the hypotenuse into two parts.
! height^2 = part_1 × part_2 | Height squared equals one part times the other. This is the geometric mean theorem, and it comes often.
-- key
hypotenuse^2 = sum of squares of the other two sides
Triplets: 3-4-5, 5-12-13, 8-15-17, 7-24-25
30° side = [1/2] hypotenuse, 60° side = [√3/2] hypotenuse
Geometric mean: h^2 = product of the two parts
Apollonius: AB^2 + AC^2 = 2AM^2 + 2BM^2
-- answer 2 | Find the diagonal of a rectangle with sides 8 cm and 15 cm. | Now an exam question, for two marks. Find the diagonal of a rectangle. There is a right angle hiding in its corner.
1 | The diagonal is the hypotenuse of a right-angled triangle. d^2 = 8^2 + 15^2 = 64 + 225 = 289 | So the diagonal is the hypotenuse. Eight squared is sixty four. Fifteen squared is two hundred and twenty five. Together, two hundred and eighty nine.
1 | d = √{289} = 17 cm. | The root of two hundred and eighty nine is seventeen. So the diagonal is seventeen centimetres. It is one of our triplets!
-- quiz
Q: Which of these is a Pythagorean triplet?
+ 7, 24, 25
- 4, 5, 6
- 5, 10, 13
- 2, 3, 4
= 7^2 + 24^2 = 49 + 576 = 625 = 25^2.
Q: The hypotenuse is 10 and one side is 6. The other side is
+ 8
- 4
- 16
- 9
= 100 - 36 = 64, and √64 = 8.
Q: In a 30°-60°-90° triangle the hypotenuse is 12. The side opposite 30° is
+ 6
- 6√3
- 12√3
- 4
= The side opposite 30° is half of the hypotenuse.
Q: The height to the hypotenuse divides it into parts 4 and 9. The height is
+ 6
- 13
- 36
- 6.5
= h^2 = 4 × 9 = 36, so h = 6.
Q: The diagonal of a square is 10√2 cm. Its side is
+ 10 cm
- 20 cm
- 5 cm
- 10√2 cm
= Diagonal = side × √2, so the side is 10 cm.

== coordinate | Coordinate geometry | 35
cbse-maths 6; ssc-geometry 5
more: Showing that points form a square or rhombus; Point on an axis that is equally far from two points; Ratio in which a line is divided
more ssc: Slope of a line and collinear points; Centroid formula
# Coordinate geometry | Hello! Here you only need formulas, and careful minus signs. It is one of the easiest chapters to score in.
@plane | Every point has an address. First how far right, then how far up. This point is one comma one, and that one is four comma five.
d = √{(x_2 - x_1)^2 + (y_2 - y_1)^2} | The distance between two points is this formula. It is really Pythagoras. Go across, go up, square both, add, and take the root.
across 3 , up 4 → d = √{9 + 16} = *5* | From one to four is three. From one to five is four. Nine plus sixteen is twenty five. The distance is five.
? Distance from (0, 0) to (6, 8) is > 10 > 14 > 100 | Your turn. From zero comma zero, to six comma eight. What is the distance?
= √{6^2 + 8^2} = √{100} = 10
! Midpoint = ( [x_1 + x_2/2] , [y_1 + y_2/2] ) | The midpoint is just the average. Add the x values and divide by two. Then do the same with y.
(2, 3) and (6, 7) → (4, 5) | Between two comma three, and six comma seven, the midpoint is four comma five.
! x = [m x_2 + n x_1/m + n] | If a point divides the line in the ratio m to n, use the section formula. Remember, m goes with the second point. It is a cross.
Do the same for y | Do the same for y, and write the answer as a point in brackets.
-- key
Distance = √{(x_2 - x_1)^2 + (y_2 - y_1)^2}
Midpoint = average of x's, average of y's
Section formula: x = [m x_2 + n x_1/m + n], same for y
On the x-axis, y = 0. On the y-axis, x = 0
-- answer 3 | Find the point that divides the line joining (-1, 7) and (4, -3) in the ratio 2 : 3. | Now an exam question, for three marks. We need the section formula here.
1 | m : n = 2 : 3, (x_1, y_1) = (-1, 7), (x_2, y_2) = (4, -3) | First name everything. m is two, n is three. Then write x one, y one, and x two, y two. This stops silly mistakes.
1 | x = [2 × 4 + 3 × (-1)/5] = [5/5] = 1 | For x, multiply across. Two times four, plus three times minus one. That is eight minus three, which is five. Five by five is one.
1 | y = [2 × (-3) + 3 × 7/5] = [15/5] = 3. The point is (1, 3). | For y, the same way. Two times minus three, plus three times seven. Minus six plus twenty one is fifteen. By five, that is three. The point is one comma three.
-- quiz
Q: The distance between (2, 3) and (5, 7) is
+ 5
- 7
- 25
- √7
= √{3^2 + 4^2} = √{25} = 5.
Q: The midpoint of (-2, 4) and (6, 8) is
+ (2, 6)
- (4, 6)
- (4, 2)
- (8, 4)
= ([-2 + 6/2], [4 + 8/2]) = (2, 6).
Q: (3, k) is on the x-axis. k is
+ 0
- 3
- 1
- -3
= Every point on the x-axis has y = 0.
Q: One end of a diameter is (2, 3) and the centre is (4, 5). The other end is
+ (6, 7)
- (3, 4)
- (2, 2)
- (8, 10)
= The centre is the midpoint: [2 + x/2] = 4 gives x = 6, and [3 + y/2] = 5 gives y = 7.
Q: The distance of (-6, 8) from the origin is
+ 10
- 2
- 14
- 48
= √{36 + 64} = √{100} = 10.

== trig | Trigonometry | 50
cbse-maths 7; ssc-geometry 2.5
more: Proving harder identities; Finding all ratios when one is given; Values with 30°, 45° and 60°
# Trigonometry | Hello! Trigonometry is only about one triangle, with one right angle. Let us draw it.
@right-triangle | Stand at the angle theta. The side in front of you is opposite. The side next to you is adjacent. The longest is the hypotenuse.
! sin θ = [opp/hyp]   cos θ = [adj/hyp]   tan θ = [opp/adj] | Three ratios. Sine is opposite by hypotenuse. Cos is adjacent by hypotenuse. Tan is opposite by adjacent.
SOH - CAH - TOA | Say it like a song. Soh, cah, toa. You will never forget it.
? opp = 3, adj = 4, hyp = 5. tan θ is > [3/4] > [3/5] > [4/5] | Check yourself. Opposite is three, adjacent is four, hypotenuse is five. What is tan theta?
= tan θ = [opp/adj] = [3/4]
sin 30° = [1/2]   cos 60° = [1/2]   tan 45° = 1 | Now three values to remember. Sine thirty is half. Cos sixty is half. And tan forty five is one.
! sin^2 θ + cos^2 θ = 1 | This identity is the king of the chapter. Sine squared plus cos squared is always one.
1 + tan^2 θ = sec^2 θ | From it we get two more. One plus tan squared is sec squared.
1 + cot^2 θ = cosec^2 θ | And one plus cot squared is cosec squared.
Stuck? Change all to sin and cos | When a proof looks impossible, change everything into sine and cos. Then use the king identity. It works most of the time.
-- key
sin = [opp/hyp], cos = [adj/hyp], tan = [opp/adj]
cosec = [1/sin], sec = [1/cos], cot = [1/tan]
sin^2 θ + cos^2 θ = 1
1 + tan^2 θ = sec^2 θ and 1 + cot^2 θ = cosec^2 θ
sin 30° = [1/2], sin 45° = [1/√2], sin 60° = [√3/2]
-- answer 3 | Prove that [sin θ/1 + cos θ] + [1 + cos θ/sin θ] = 2 cosec θ. | Now a proof, for three marks. We start from the left side, and reach the right side.
1 | LHS = [sin^2 θ + (1 + cos θ)^2/sin θ (1 + cos θ)] | Add the two fractions. The common denominator is sine theta, times one plus cos theta. On top, we get sine squared, plus one plus cos, whole squared.
1 | = [sin^2 θ + cos^2 θ + 1 + 2 cos θ/sin θ (1 + cos θ)] = [2 + 2 cos θ/sin θ (1 + cos θ)] | Open the bracket. Sine squared plus cos squared is one. So the top becomes two plus two cos theta.
1 | = [2(1 + cos θ)/sin θ (1 + cos θ)] = [2/sin θ] = 2 cosec θ = RHS. Hence proved. | Take two common. One plus cos theta cancels. We get two by sine theta, and that is two cosec theta. Write, hence proved.
-- quiz
Q: If sin θ = [3/5], then cos θ is
+ [4/5]
- [5/3]
- [3/4]
- [2/5]
= cos^2 θ = 1 - [9/25] = [16/25], so cos θ = [4/5].
Q: The value of sin 30° + cos 60° is
+ 1
- [1/2]
- √3
- 0
= Both are [1/2], so the sum is 1.
Q: sec^2 θ - tan^2 θ equals
+ 1
- 0
- -1
- 2
= From 1 + tan^2 θ = sec^2 θ, the difference is 1.
Q: tan θ × cos θ is the same as
+ sin θ
- cot θ
- sec θ
- 1
= tan θ = [sin θ/cos θ], so multiplying by cos θ leaves sin θ.
Q: The value of 2 tan 45° + sin 90° is
+ 3
- 2
- 1
- 2.5
= tan 45° = 1 and sin 90° = 1, so 2 + 1 = 3.

== heights | Heights and distances | 35
cbse-maths 5; ssc-geometry 1.5
more: Two angles from two points; Angle of depression from a tower; A ladder against a wall
# Heights and distances | Hello! How do we measure a tall tower without climbing it? With one angle, and tan!
@tower | You stand on the ground, and look up at the top. The angle your eyes go up is the angle of elevation.
! tan θ = [height/distance] | The tower is opposite. The ground is adjacent. So we use tan. Height by distance.
distance = 30 m , θ = 60° | Say you are thirty metres away, and the angle is sixty degrees.
√3 = [h/30]  →  h = 30√3 m | Tan sixty is root three. So the height is thirty root three metres. Done!
? Distance is 20 m and the angle is 45°. The height is > 20 m > 40 m > 20√3 m | Your turn. Distance is twenty metres, and the angle is forty five. Remember, tan forty five is one.
= tan 45° = 1, so the height equals the distance.
tan 30° = [1/√3]  tan 45° = 1  tan 60° = √3 | You only need these three values for almost every question.
Depression: looking down | If you look down from the top, it is the angle of depression. It equals the angle of elevation from below, because the lines are parallel.
! Draw the figure first, always | The figure itself carries a mark. So even if you get stuck, draw it, and label the angle and the lengths.
-- key
tan θ = [height/distance]
tan 30° = [1/√3], tan 45° = 1, tan 60° = √3
Angle of depression = angle of elevation from the other end
Use sin when the slanting length (rope, ladder) is given
√3 is about 1.73
-- answer 3 | The angle of elevation of the top of a tower from a point 45 m away on the ground is 30°. Find its height. | Now an exam question, for three marks. The tower is forty five metres away, and the angle is thirty degrees.
1 | Figure: right-angled triangle, ground = 45 m, angle at the point = 30°, height = h. | Draw the figure first. The ground is forty five metres, the angle is thirty degrees, and the height is h. This figure has its own mark.
1 | tan 30° = [h/45], so [1/√3] = [h/45] | Height by distance is tan. Tan thirty is one by root three. So one by root three equals h by forty five.
1 | h = [45/√3] = 15√3 m. The height of the tower is 15√3 m. | So h is forty five by root three. Multiply top and bottom by root three. It becomes fifteen root three metres. Finish with a sentence.
-- quiz
Q: The angle of elevation of a pole from a point 10 m away is 60°. Its height is
+ 10√3 m
- [10/√3] m
- 10 m
- 5 m
= tan 60° = √3 = [h/10], so h = 10√3 m.
Q: A pole and its shadow have the same length. The sun's angle of elevation is
+ 45°
- 30°
- 60°
- 90°
= tan θ = 1, so θ = 45°.
Q: A 10 m ladder leans on a wall and makes 30° with the ground. How high does it reach?
+ 5 m
- 10√3 m
- 5√3 m
- 8 m
= sin 30° = [h/10], so h = 5 m.
Q: From the top of a 50 m cliff, the angle of depression of a boat is 45°. How far is the boat from the cliff?
+ 50 m
- 25 m
- 50√3 m
- 100 m
= The elevation from the boat is also 45°, so the distance equals the height.
Q: As you walk towards a tower, the angle of elevation of its top
+ increases
- decreases
- stays the same
- becomes zero
= The distance gets smaller while the height is fixed, so tan θ grows.

== circles | Circles: tangents | 40
cbse-maths 7; ssc-geometry 3
more: Quadrilateral drawn around a circle; Proving tangent theorems
# Tangents to a circle | Hello! A tangent is a line that only touches the circle, at one point. Like a wheel on the road.
@tangent | O is the centre, and P is the point where it touches. Join O P.
! Radius ⊥ Tangent | The radius always meets the tangent at ninety degrees. This is the first rule, and it gives you a right angle for free.
OP = 5 , OA = 13 → AP = 12 | So you can use Pythagoras. If the radius is five, and A is thirteen from the centre, the tangent is twelve.
? Radius 6 cm, OA = 10 cm. The tangent length AP is > 8 cm > 4 cm > 16 cm | Your turn. Radius is six, and the distance from the centre is ten. How long is the tangent?
= 10^2 - 6^2 = 100 - 36 = 64 = 8^2
@two-tangents | Now draw two tangents from the same point outside.
! PA = PB | They are always equal. This is the second rule. Tangents from the same outside point are equal.
∠APB + ∠AOB = 180° | Also, the angle between the tangents, and the angle at the centre, add up to one hundred and eighty degrees.
Seen a tangent? Join the radius | When you see a tangent in a question, first join the radius and mark ninety degrees. Most answers open up from there.
-- key
Tangent touches the circle at exactly one point
Radius ⊥ tangent at the point of contact
Tangents from one outside point are equal
∠ between tangents + ∠ at the centre = 180°
-- answer 3 | Prove that the lengths of tangents drawn from an external point to a circle are equal. | Now the most famous proof of this chapter, for three marks. The two tangents are equal.
1 | Figure: centre O, tangents PA and PB from P. Join OA, OB and OP. ∠OAP = ∠OBP = 90° (radius ⊥ tangent). | Draw the figure, and join O A, O B and O P. The radius meets the tangent at ninety degrees. Write that in brackets, as the reason.
1 | In ∆OAP and ∆OBP: OA = OB (radii), OP = OP (common), so ∆OAP ≅ ∆OBP (RHS). | Now look at the two triangles. O A equals O B, because both are radii. O P is common. So they are congruent, by R H S.
1 | Hence PA = PB (corresponding sides of congruent triangles). | So P A equals P B, because they are matching sides of congruent triangles. That is the full proof.
-- quiz
Q: The angle between a tangent and the radius at the point of contact is
+ 90°
- 45°
- 60°
- 180°
= The radius is always perpendicular to the tangent.
Q: From a point 13 cm from the centre, the tangent is 12 cm long. The radius is
+ 5 cm
- 25 cm
- 1 cm
- 12.5 cm
= r^2 = 13^2 - 12^2 = 169 - 144 = 25, so r = 5 cm.
Q: Two tangents from P make an angle of 80°. The angle between the radii at the centre is
+ 100°
- 80°
- 40°
- 160°
= The two angles add up to 180°.
Q: How many tangents can be drawn to a circle from a point inside it?
+ 0
- 1
- 2
- Infinitely many
= Any line through an inside point cuts the circle at two points.
Q: PA and PB are tangents from P. If PA = 7 cm and ∠APB = 60°, then AB is
+ 7 cm
- 3.5 cm
- 14 cm
- 7√3 cm
= PA = PB and the angle between them is 60°, so the triangle is equilateral.

== circle-angles | Circles: angles and chords | 45
ssc-geometry 5
more: Intersecting chords theorem; Tangent secant theorem; Angle between a tangent and a chord
# Angles in a circle | Hello! This is the biggest chapter in geometry, but it stands on one simple idea.
@inscribed | An angle made on the circle is called an inscribed angle. The arc it holds is called the intercepted arc.
! Inscribed angle = [1/2] × arc | The inscribed angle is always half of the arc it holds.
arc = 100°  →  angle = 50° | So if the arc is one hundred degrees, the angle is fifty.
? The angle on the circle is 35°. Its arc is > 70° > 35° > 17.5° | Your turn. The angle is thirty five degrees. What is the arc?
= The arc is double the angle: 2 × 35° = 70°
Same arc → same angle | Angles standing on the same arc are equal, wherever you draw them on the circle.
Semicircle → 90° | And the angle in a semicircle is always ninety degrees. Because half of one eighty is ninety.
@cyclic | If all four corners of a quadrilateral are on the circle, it is a cyclic quadrilateral.
! Opposite angles add up to 180° | In a cyclic quadrilateral, opposite angles add up to one hundred and eighty degrees.
! AE × EB = CE × ED | And when two chords cross inside at E, the parts multiply to the same number. That is the chords theorem.
Write the theorem's name | In the board exam, write the reason next to every step. For example, inscribed angle theorem. Reasons carry marks.
-- key
Inscribed angle = half of its arc
Angle in a semicircle = 90°
Cyclic quadrilateral: opposite angles add up to 180°
Chords crossing inside: AE × EB = CE × ED
Tangent and secant: tangent^2 = outside part × whole secant
-- answer 2 | ABCD is a cyclic quadrilateral. ∠A = (2x + 10)° and ∠C = (3x + 20)°. Find x and ∠A. | Now an exam question, for two marks. A B C D is cyclic, so the opposite angles add up to one hundred and eighty.
1 | Opposite angles of a cyclic quadrilateral are supplementary: (2x + 10) + (3x + 20) = 180 | Write the theorem first. Then add the two angles, and put them equal to one hundred and eighty.
1 | 5x = 150, so x = 30 and ∠A = 2 × 30 + 10 = 70°. | Five x plus thirty is one hundred and eighty. So five x is one hundred and fifty, and x is thirty. Put it back. Angle {A} is seventy degrees.
-- quiz
Q: An inscribed angle holds an arc of 140°. The angle is
+ 70°
- 140°
- 280°
- 40°
= Inscribed angle = half of the arc.
Q: ABCD is cyclic and ∠B = 110°. ∠D is
+ 70°
- 110°
- 55°
- 250°
= Opposite angles add up to 180°.
Q: Chords AB and CD cross at E inside the circle. AE = 6, EB = 4 and CE = 3. ED is
+ 8
- 7
- 2
- 12
= 6 × 4 = 3 × ED, so ED = 8.
Q: PT is a tangent and PAB is a secant. PA = 4 and PB = 9. PT is
+ 6
- 13
- 36
- 5
= PT^2 = PA × PB = 36, so PT = 6.
Q: AB is a diameter and C is on the circle. ∠ACB is
+ 90°
- 45°
- 60°
- 180°
= It is an angle in a semicircle.

== constructions | Geometric constructions | 40
ssc-geometry 5
more: Tangent to a circle without using the centre; Constructing similar triangles with one common vertex
# Constructions | Hello! In constructions, neat drawing is marks. Keep your compass tight, and your pencil sharp.
Type 1: a similar triangle | There are two main types. The first is to draw a triangle similar to a given one.
[AB/PQ] = [BC/QR] = [AC/PR] = [5/3] | Find the new sides first. Use the ratio given in the question, and write this step. It carries a mark.
AB = 5 → PQ = [5 × 3/5] = 3 cm | For example, if A B is five, then P Q is three. Find all three sides like this, then draw the triangle.
Type 2: a tangent | The second type is drawing tangents to a circle.
@tangent-inside | If the point is on the circle, join the centre and extend the line. Then draw a perpendicular at that point. That is the tangent.
@tangent-outside | If the point is outside, join it to the centre. Find the midpoint. Draw a circle from the midpoint. Where the two circles cut, those are the points to join.
? The tangent at a point on the circle makes what angle with the radius? > 90° > 45° > 60° | Quick question. What angle does the tangent make with the radius?
= The radius always meets the tangent at a right angle.
! Do not rub out the arcs | Very important. Do not rub out your compass arcs. The examiner looks for them.
! Rough figure first | And always draw a rough figure first. It is quick, and it gets a mark.
-- key
Rough figure first, then the final drawing
Similar triangle: find the new sides using the ratio
Tangent at a point on the circle: perpendicular to the radius
Tangents from outside: midpoint of OP, circle, join the cutting points
Never rub out construction arcs
-- answer 3 | Draw a circle of radius 3 cm. Take P at 7 cm from the centre O. Draw tangents to the circle from P. (Steps) | Now an exam question, for three marks. Draw tangents to a circle, from a point outside it.
1 | Draw the circle with centre O and radius 3 cm. Take P so that OP = 7 cm. | Draw the circle, with radius three centimetres. Then mark P, seven centimetres from the centre.
1 | Draw the perpendicular bisector of OP. It cuts OP at its midpoint M. With centre M and radius MO, draw a circle cutting the first circle at A and B. | Now find the middle of O P, with the perpendicular bisector. Call it M. Keep the compass on M, and draw a circle through O. It cuts the first circle at two points.
1 | Join PA and PB. These are the two tangents (each is √{40} cm, about 6.3 cm). | Join P to those two points. These are your two tangents. Leave all the arcs on the page.
-- quiz
Q: ∆ABC ∼ ∆PQR, AB : PQ = 3 : 2 and AB = 6 cm. PQ is
+ 4 cm
- 9 cm
- 3 cm
- 12 cm
= [6/PQ] = [3/2], so PQ = 4 cm.
Q: To draw tangents from an outside point P, the helper circle is drawn with its centre at
+ the midpoint of OP
- O
- P
- the point of contact
= The circle on OP as diameter gives 90° angles where it cuts the first circle.
Q: How many tangents can be drawn from a point outside a circle?
+ 2
- 1
- 0
- 4
= Exactly two, and they are equal in length.
Q: The tangent at a point on the circle is drawn by constructing
+ a perpendicular to the radius at that point
- a line parallel to the radius
- an angle bisector at the centre
- a chord through the point
= The tangent is perpendicular to the radius at the point of contact.
Q: OP = 10 cm and the radius is 6 cm. Each tangent from P measures
+ 8 cm
- 4 cm
- 16 cm
- 7.5 cm
= Tangent^2 = 100 - 36 = 64, so it is 8 cm.

== areas-circles | Arcs, sectors and segments | 30
cbse-maths 4; ssc-geometry 3
more: Area swept by a clock hand; Area of a major sector
more ssc: Area of a sector using arc length
# Sectors and segments | Hello! Think of a pizza. One slice of the pizza is a sector.
@sector | The curved edge is the arc. The slice with two radii is the sector. If you cut straight across, the small part is a segment.
! Area of sector = [θ/360] × πr^2 | A slice is only a part of the full circle. So take theta by three sixty, and multiply with the full area, pi r squared.
! Length of arc = [θ/360] × 2πr | Same idea for the arc. Theta by three sixty, times the full circumference, two pi r.
r = 21 , θ = 60° | Let us take radius twenty one, and an angle of sixty degrees.
[60/360] = [1/6] | Sixty by three sixty is one sixth. Always simplify this first. It makes the sum small.
Area = [1/6] × [22/7] × 21 × 21 = *231* | One sixth, times twenty two by seven, times twenty one squared. That is two hundred and thirty one square centimetres.
? For θ = 90°, what part of the circle is the sector? > [1/4] > [1/2] > [1/9] | Your turn. If the angle is ninety degrees, what part of the circle is it?
= [90/360] = [1/4]
! Segment = Sector - Triangle | For the segment, find the sector, and take away the triangle.
-- key
Area of sector = [θ/360] × πr^2
Length of arc = [θ/360] × 2πr
Area of segment = sector - triangle
For θ = 60°, the triangle is equilateral: area = [√3/4] r^2
-- answer 3 | A chord of a circle of radius 14 cm makes 90° at the centre. Find the area of the minor segment. (π = [22/7]) | Now an exam question, for three marks. We want the segment. So it is sector minus triangle.
1 | Area of sector = [90/360] × [22/7] × 14 × 14 = 154 cm^2 | First the sector. Ninety by three sixty is one fourth. Then twenty two by seven, times fourteen, times fourteen. The answer is one hundred and fifty four.
1 | Area of triangle = [1/2] × 14 × 14 = 98 cm^2 | Then the triangle. It has a right angle, so it is half times fourteen times fourteen. That is ninety eight.
1 | Area of minor segment = 154 - 98 = 56 cm^2. | Subtract. One hundred and fifty four, minus ninety eight, is fifty six. Write square centimetres.
-- quiz
Q: The area of a sector with r = 7 cm and θ = 90° is (π = [22/7])
+ 38.5 cm^2
- 154 cm^2
- 77 cm^2
- 11 cm^2
= [1/4] × [22/7] × 49 = [154/4] = 38.5 cm^2.
Q: The arc length for r = 21 cm and θ = 60° is (π = [22/7])
+ 22 cm
- 44 cm
- 132 cm
- 231 cm
= [1/6] × 2 × [22/7] × 21 = [132/6] = 22 cm.
Q: The minute hand of a clock is 14 cm long. The area it covers in 15 minutes is (π = [22/7])
+ 154 cm^2
- 616 cm^2
- 308 cm^2
- 22 cm^2
= 15 minutes is 90°, so [1/4] × [22/7] × 196 = 154 cm^2.
Q: The area of a segment is found by
+ sector area minus triangle area
- sector area plus triangle area
- circle area minus sector area
- arc length times radius
= Remove the triangle from the slice, and the segment is left.
Q: A sector is one third of the circle. Its angle is
+ 120°
- 60°
- 90°
- 30°
= [360/3] = 120°.

== surface-volume | Surface areas and volumes | 45
cbse-maths 6; ssc-geometry 3
more: Capsule and tent problems; Cones or balls made by melting a solid; Hollow solids
more ssc: Frustum of a cone
# Surface area and volume | Hello! Only two questions here. Are we covering it, or filling it?
Cover → area.  Fill → volume | Painting or wrapping means surface area. Filling water, or melting, means volume. Decide this first.
@solids | Three main shapes. The cylinder, the cone, and the sphere.
Cylinder: V = πr^2h  CSA = 2πrh | The cylinder. Volume is pi r squared h. The curved surface is two pi r h.
Cone: V = [1/3]πr^2h  CSA = πrl | The cone is one third of the cylinder. Its curved surface is pi r l, where l is the slant height.
! l^2 = r^2 + h^2 | To find the slant height, use Pythagoras. l squared is r squared plus h squared.
Sphere: V = [4/3]πr^3  SA = 4πr^2 | The sphere. Volume is four by three pi r cubed. The surface is four pi r squared.
? A cone has r = 3 and h = 4. The slant height l is > 5 > 7 > 12 | Your turn. Radius three, height four. What is the slant height?
= √{3^2 + 4^2} = √{25} = 5
@joined | When two solids are joined, add the volumes. But for surface area, do not count the part that is hidden inside.
! Joined: volumes add, hidden faces don't count | So volumes add up. Hidden faces do not count. This is where most students lose marks.
-- key
Cylinder: V = πr^2h, CSA = 2πrh, TSA = 2πr(r + h)
Cone: V = [1/3]πr^2h, CSA = πrl, l^2 = r^2 + h^2
Sphere: V = [4/3]πr^3, SA = 4πr^2
Hemisphere: V = [2/3]πr^3, CSA = 2πr^2, TSA = 3πr^2
-- answer 3 | A toy is a cone of radius 3.5 cm on a hemisphere of the same radius. The total height is 15.5 cm. Find its total surface area. | Now an exam question, for three marks. The toy is a cone on top of a hemisphere. We want only the outside.
1 | Height of cone = 15.5 - 3.5 = 12 cm. l = √{12^2 + 3.5^2} = √{156.25} = 12.5 cm | The hemisphere takes three point five from the height. So the cone is twelve centimetres tall. Its slant height comes to twelve point five.
1 | CSA of cone = πrl = [22/7] × 3.5 × 12.5 = 137.5 cm^2. CSA of hemisphere = 2πr^2 = 77 cm^2 | Now the curved parts. The cone is pi r l, one hundred and thirty seven point five. The hemisphere is two pi r squared, seventy seven.
1 | Total surface area = 137.5 + 77 = 214.5 cm^2. | Add them. Two hundred and fourteen point five square centimetres. The flat circles are hidden inside, so we do not count them.
-- quiz
Q: The volume of a cylinder with r = 7 cm and h = 10 cm is (π = [22/7])
+ 1540 cm^3
- 440 cm^3
- 154 cm^3
- 770 cm^3
= [22/7] × 49 × 10 = 1540 cm^3.
Q: A cone and a cylinder have the same radius and height. The cone's volume is
+ one third of the cylinder's
- half of the cylinder's
- equal to the cylinder's
- three times the cylinder's
= V of cone = [1/3]πr^2h.
Q: The slant height of a cone with r = 5 cm and h = 12 cm is
+ 13 cm
- 17 cm
- 7 cm
- 60 cm
= l = √{25 + 144} = √{169} = 13 cm.
Q: The total surface area of a solid hemisphere of radius r is
+ 3πr^2
- 2πr^2
- 4πr^2
- πr^2
= Curved part 2πr^2 plus the flat circle πr^2.
Q: Two cubes of side 4 cm are joined face to face. The surface area of the new solid is
+ 160 cm^2
- 192 cm^2
- 128 cm^2
- 96 cm^2
= Each cube has 96 cm^2. Joining hides 2 faces of 16 cm^2: 192 - 32 = 160 cm^2.

== statistics | Statistics | 50
cbse-maths 6; ssc-algebra 6
more: Finding a missing frequency; Relation between mean, median and mode
more ssc: Histogram and frequency polygon; Pie diagram; Step deviation method
# Statistics | Hello! Mean, median, mode. Three ways to describe a big group with one number.
Mean = [Σ f x/Σ f] | The mean is the average. Multiply each middle value by its frequency, add them all, and divide by the total frequency.
Class 10-20 → x = 15 | x is the class mark, the middle of the class. For ten to twenty, it is fifteen.
Total f = 40 , Σ f x = 1000 → Mean = *25* | If the total frequency is forty, and sigma f x is one thousand, the mean is twenty five.
! Median = L + [[N/2] - cf/f] × h | The median is the middle value. This formula looks long, so let us name each letter.
L = lower limit , h = class width | L is the lower limit of the median class, and h is the class width.
cf = total before it , f = its own frequency | c f is the cumulative frequency before that class, and f is its own frequency.
? N = 60. The median class has the value number > 30 > 60 > 15 | Quick check. If N is sixty, which value are we looking for? N by two.
= [N/2] = [60/2] = 30
! Mode = L + [f_1 - f_0/2f_1 - f_0 - f_2] × h | The mode is the most common value. Take the class with the highest frequency. f one is its frequency, f zero is the one before, and f two is the one after.
Draw the table neatly | In the exam, the table itself gets marks. Draw it neatly, and write the totals at the bottom.
-- key
Mean = [Σfx/Σf], or A + [Σfd/Σf]
Median = L + ([N/2] - cf) × h ÷ f
Mode = L + [f_1 - f_0/2f_1 - f_0 - f_2] × h
Median class: first class whose cf is N/2 or more
Mode class: class with the highest frequency
-- answer 3 | Classes 0-10, 10-20, 20-30, 30-40 have frequencies 5, 12, 15, 8. Find the mode. | Now an exam question, for three marks. Find the mode.
1 | Highest frequency is 15, so the modal class is 20-30. L = 20, h = 10, f_1 = 15, f_0 = 12, f_2 = 8 | Look for the highest frequency. It is fifteen. So the modal class is twenty to thirty. Now write L, h, f one, f zero and f two.
1 | Mode = 20 + [15 - 12/2 × 15 - 12 - 8] × 10 | Put them in the formula. On top, fifteen minus twelve. Below, two times fifteen, minus twelve, minus eight.
1 | = 20 + [3/10] × 10 = 20 + 3 = 23. The mode is 23. | That is three by ten, times ten, which is three. Twenty plus three is twenty three. So the mode is twenty three.
-- quiz
Q: The class mark of 30-40 is
+ 35
- 30
- 40
- 10
= [30 + 40/2] = 35.
Q: Σfx = 1200 and Σf = 50. The mean is
+ 24
- 60
- 25
- 1250
= [1200/50] = 24.
Q: Frequencies are 4, 9, 14, 7 for 0-10, 10-20, 20-30, 30-40. The modal class is
+ 20-30
- 10-20
- 30-40
- 0-10
= The highest frequency is 14, in the class 20-30.
Q: Frequencies are 6, 10, 14, 10 (total 40) for 0-10, 10-20, 20-30, 30-40. The median class is
+ 20-30
- 10-20
- 30-40
- 0-10
= [N/2] = 20. The cumulative frequencies are 6, 16, 30, 40, so the 20th value is in 20-30.
Q: For the median class 20-30: N = 40, cf = 16, f = 8 and h = 10. The median is
+ 25
- 24
- 22
- 30
= 20 + [20 - 16/8] × 10 = 20 + 5 = 25.

== probability | Probability | 35
cbse-maths 5; ssc-algebra 6
more: Two dice questions; Playing card questions; Probability of not happening
# Probability | Hello! Probability is just counting. How many ways do I win, out of how many ways in all?
! P(A) = [good outcomes/all outcomes] | Good outcomes on top, all outcomes below. That is the full formula.
Die: 1, 2, 3, 4, 5, 6 | Take a die. There are six outcomes in all.
Even: 2, 4, 6 → P = [3/6] = [1/2] | Getting an even number is good for us. Two, four, six. So three out of six, which is half.
0 ≤ P(A) ≤ 1 | The answer is always between zero and one. If you get more than one, check again.
! P(not A) = 1 - P(A) | The chance of something not happening is one minus the chance that it happens. This shortcut saves time.
? P(rain) = 0.3. P(no rain) is > 0.7 > 0.3 > 1.3 | Your turn. The chance of rain is zero point three. What is the chance of no rain?
= 1 - 0.3 = 0.7
2 coins: HH, HT, TH, TT → 4 | Learn the totals. Two coins give four outcomes. Do not forget, H T and T H are different.
2 dice: 6 × 6 = 36 | Two dice give thirty six.
Cards: 52 , 13 in each suit , 12 face cards | And a pack has fifty two cards. Thirteen in each suit, and twelve face cards. The jacks, queens and kings.
-- key
P(A) = [favourable outcomes/total outcomes]
P(not A) = 1 - P(A)
Sure event = 1, impossible event = 0
2 coins: 4, 3 coins: 8, 2 dice: 36, cards: 52
Cards: 26 red, 26 black, 4 aces, 12 face cards
-- answer 3 | Two dice are thrown. Find the probability that the sum is 8. | Now an exam question, for three marks. Two dice are thrown. We want the sum to be eight.
1 | Total outcomes n(S) = 6 × 6 = 36 | First, count everything. Six times six is thirty six. Write it as n of S.
1 | A: the sum is 8 = {(2,6), (3,5), (4,4), (5,3), (6,2)}, so n(A) = 5 | Now list the good ones. Two six, three five, four four, five three, and six two. That is five. Always write the list.
1 | P(A) = [n(A)/n(S)] = [5/36]. | Good outcomes, by all outcomes. Five by thirty six. That is the answer.
-- quiz
Q: A card is drawn from 52 cards. The probability of a king is
+ [1/13]
- [1/52]
- [1/4]
- [4/13]
= [4/52] = [1/13].
Q: Two coins are tossed. The probability of at least one head is
+ [3/4]
- [1/2]
- [1/4]
- 1
= HH, HT and TH out of 4 outcomes.
Q: A bag has 3 red and 5 black balls. P(red) is
+ [3/8]
- [3/5]
- [5/8]
- [1/3]
= 3 red out of 8 balls in all.
Q: Which of these cannot be a probability?
+ 1.5
- 0
- [2/3]
- 1
= A probability is never more than 1.
Q: One die is thrown. The probability of a prime number is
+ [1/2]
- [1/3]
- [2/3]
- [5/6]
= The primes are 2, 3 and 5. That is 3 out of 6.
`;
