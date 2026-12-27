/** Questions the boards have asked, maths, in our own words and with our own answers. The line with ^ holds the years. The format is explained in answers.ts. */
export default String.raw`
== real-numbers
-- 3 short cbse | Prove that √5 is an irrational number.
^ cbse 2023, 2024, 2025, 2026
1 | Suppose √5 is rational. Then √5 = [a/b], where a and b have no common factor and b ≠ 0. So a^2 = 5b^2.
1 | 5 divides a^2, so 5 divides a. Let a = 5c. Then 25c^2 = 5b^2, so b^2 = 5c^2, and 5 divides b too.
1 | Now a and b both have the factor 5. But we said they have no common factor. So our assumption is wrong, and √5 is irrational.
~ Learn this one by heart, because it comes almost every year. Assume it is a fraction in the simplest form. Square it. You find that five divides the top, and then the bottom also. That can not be, so root five is irrational. The same steps work for root two and root three.
! Write "a and b have no common factor". Without this sentence the proof has no contradiction.
-- 2 short cbse | Three bells ring at gaps of 9, 12 and 15 minutes. They ring together at 8 a.m. When will they ring together again?
^ cbse 2023, 2024
1 | 9 = 3^2, 12 = 2^2 × 3 and 15 = 3 × 5. LCM = 2^2 × 3^2 × 5 = 180
1 | 180 minutes = 3 hours. They ring together again at 11 a.m.
~ Together again means L C M. Find the L C M of the three gaps. It is one hundred and eighty minutes, that is three hours. Add it to eight in the morning.
! Don't stop at 180. The question asks for the time.
-- 2 short cbse | Find the greatest number which divides 85 and 72 and leaves remainders 1 and 2.
^ cbse 2023, 2024, 2025, 2026
1 | Take away the remainders: 85 - 1 = 84 and 72 - 2 = 70.
1 | 84 = 2^2 × 3 × 7 and 70 = 2 × 5 × 7. HCF = 2 × 7 = 14
~ First take the remainder away from each number. Now the number divides both exactly. The greatest such number is the H C F of eighty four and seventy, and that is fourteen.
! Subtract the right remainder from the right number.
-- 2 short cbse | The LCM of two numbers is 182 and their HCF is 13. One number is 26. Find the other number.
^ cbse 2020
1 | HCF × LCM = product of the two numbers, so 13 × 182 = 26 × other number.
1 | Other number = [13 × 182/26] = 91
~ H C F into L C M is equal to the product of the two numbers. Put the three numbers you know, and find the fourth.
== polynomials
-- 3 short cbse | Find the zeroes of 3x^2 + 7x - 20 and check the relation between the zeroes and the coefficients.
^ cbse 2023, 2024, 2025, 2026
1 | 3x^2 + 12x - 5x - 20 = 3x(x + 4) - 5(x + 4) = (3x - 5)(x + 4). The zeroes are [5/3] and -4.
1 | Sum = [5/3] - 4 = -[7/3]. Also -[b/a] = -[7/3]
1 | Product = [5/3] × (-4) = -[20/3]. Also [c/a] = [-20/3]. Both match.
~ Split the middle term. Twelve and minus five add to seven, and multiply to minus sixty. That gives the two zeroes. Then check the sum with minus b by a, and the product with c by a.
! Two of the three marks are for checking. Don't leave after finding the zeroes.
-- 3 short cbse | α and β are the zeroes of x^2 - 5x + 6. Make a quadratic polynomial whose zeroes are [1/α] and [1/β].
^ cbse 2023, 2024, 2026
1 | α + β = 5 and αβ = 6
1 | [1/α] + [1/β] = [α + β/αβ] = [5/6], and [1/α] × [1/β] = [1/6]
1 | The polynomial is x^2 - [5/6]x + [1/6], or 6x^2 - 5x + 1.
~ You do not need the zeroes. Find the sum and the product of the old zeroes. Then the new sum is five by six, and the new product is one by six. Put them in x squared minus sum into x plus product.
-- 2 short cbse | α and β are the zeroes of x^2 + x - 2. Find [α/β] + [β/α].
^ cbse 2023, 2024, 2025, 2026
1 | α + β = -1 and αβ = -2. [α/β] + [β/α] = [α^2 + β^2/αβ] = [(α + β)^2 - 2αβ/αβ]
1 | = [1 + 4/-2] = -[5/2]
~ Turn everything into the sum and the product. Alpha square plus beta square is the sum squared, minus two times the product.
! (α + β)^2 is 1, not -1.
-- 1 short cbse | The graph of y = p(x) cuts the x-axis at 3 points. How many zeroes does p(x) have?
^ cbse 2023, 2024, 2026
1 | 3
~ Zeroes are the places where the graph meets the x axis. Count those points. Do not count the point on the y axis.
-- 2 short cbse | The sum of the zeroes of kx^2 + 2x + 3k is equal to their product. Find k.
^ cbse 2023
1 | Sum = -[2/k] and product = [3k/k] = 3
1 | -[2/k] = 3, so k = -[2/3]
~ Write the sum as minus b by a, and the product as c by a. Make them equal, and solve for k.
== linear
-- 1 short ssc | 15x + 17y = 21 and 17x + 15y = 11. Find x + y.
^ ssc 2019, 2020, 2024, 2025, 2026
1 | Add them: 32x + 32y = 32, so x + y = 1.
~ The numbers are swapped in the two equations. So just add them. Everything divides by thirty two. If they ask for x minus y, subtract instead of adding.
-- 2 short ssc | Solve: 5x + 3y = 9 and 2x - 3y = 12.
^ ssc 2023, 2025, 2026
1 | Add them: 7x = 21, so x = 3.
1 | 5(3) + 3y = 9, so 3y = -6 and y = -2.
~ One has plus three y, and the other has minus three y. Add them, and y is gone. Then put x back in the first equation.
-- 1 short ssc | 4x + 5y = 19. Find y when x = 1.
^ ssc 2022, 2023, 2026
1 | 4 + 5y = 19, so 5y = 15 and y = 3.
~ Put one in place of x. Then solve for y. This easy mark came in three papers.
-- 3 short | Solve: 49x - 57y = 172 and 57x - 49y = 252.
^ ssc 2022, 2025
1 | Add them: 106x - 106y = 424, so x - y = 4.
1 | Subtract the first from the second: 8x + 8y = 80, so x + y = 10.
1 | Add these two: 2x = 14. So x = 7 and y = 3.
~ Do not multiply such big numbers. Add once and subtract once. You get two very small equations.
! Check the signs when you subtract: -49y - (-57y) = +8y.
-- 3 short | A fraction becomes [1/3] when 1 is subtracted from the top, and [1/4] when 8 is added to the bottom. Find the fraction.
^ ssc 2020; cbse 2020, 2023, 2024, 2025, 2026
1 | Let the fraction be [x/y]. [x - 1/y] = [1/3] gives 3x - y = 3.
1 | [x/y + 8] = [1/4] gives 4x - y = 8.
1 | Subtract: x = 5. Then y = 12. The fraction is [5/12].
~ Call the fraction x by y. Each sentence of the story gives one equation. Cross multiply both, and subtract.
-- 5 long cbse | Tara got 40 marks in a test, with 3 marks for each right answer and 1 mark cut for each wrong one. With 4 marks for each right answer and 2 cut for each wrong one, she would have got 50. How many questions were there?
^ cbse 2023, 2024
1 | Let the right answers be x and the wrong ones y.
1 | 3x - y = 40
1 | 4x - 2y = 50, or 2x - y = 25
1 | Subtract: x = 15, and y = 45 - 40 = 5.
1 | There were 15 + 5 = 20 questions.
~ Two stories give two equations. Right answers give marks, wrong answers take marks away. Solve them, and then add right and wrong, because the question asks for the total.
! The answer is 20, not 15.
-- 2 short cbse | For which value of a does the pair 2x + 3y = 7 and 4x + ay = 14 have infinitely many solutions?
^ cbse 2018, 2019, 2023, 2024, 2025, 2026
1 | For infinitely many solutions, [a_1/a_2] = [b_1/b_2] = [c_1/c_2], so [2/4] = [3/a] = [7/14].
1 | [3/a] = [1/2], so a = 6.
~ Infinitely many solutions means both equations are the same line. So all the three ratios must be equal.
-- 4 long ssc | Draw the graphs of 2x = y + 2 and 4x + 3y = 24. Find the area of the triangle they make with the X-axis.
^ ssc 2023, 2024, 2025
1 | For y = 2x - 2 the points are (1, 0), (2, 2), (3, 4).
1 | For 4x + 3y = 24 the points are (6, 0), (0, 8), (3, 4).
1 | Both lines are drawn on the graph paper with the scale. They cross at (3, 4).
1 | Base = 6 - 1 = 5 and height = 4. Area = [1/2] × 5 × 4 = 10 square units.
~ Find three points for each line and draw them. The base of the triangle is on the x axis, from one to six. The height is the y value where they cross.
! Write the scale on both axes and the names of the lines.
-- 3 short ssc | Two numbers differ by 3. Three times the bigger number plus two times the smaller number is 19. Find the numbers.
^ ssc 2019, 2026
1 | Let the bigger number be x and the smaller y. x - y = 3
1 | 3x + 2y = 19
1 | 2 × (x - y) = 6. Add: 5x = 25, so x = 5 and y = 2.
~ Name both numbers first. Each sentence is one equation. Then make y equal, and add.
== cramer
-- 3 short | Solve by Cramer's rule: 4x + 3y = 18 and 3x - 2y = 5.
^ ssc 2023, 2024, 2025, 2026
1 | D = det{4,3;3,-2} = -8 - 9 = -17
1 | D_x = det{18,3;5,-2} = -36 - 15 = -51 and D_y = det{4,18;3,5} = 20 - 54 = -34
1 | x = [D_x/D] = 3 and y = [D_y/D] = 2
~ Three small determinants. For D x, put the answers in place of the x column. For D y, put them in place of the y column. Then divide both by D.
-- 3 short | Solve by Cramer's rule: x + 2y = -1 and 2x - 3y = 12.
^ ssc 2026
1 | D = det{1,2;2,-3} = -3 - 4 = -7
1 | D_x = det{-1,2;12,-3} = 3 - 24 = -21 and D_y = det{1,-1;2,12} = 12 + 2 = 14
1 | x = [-21/-7] = 3 and y = [14/-7] = -2
~ Same steps again. Be careful with the minus signs. Minus one into minus three is plus three.
! 12 - (-2) is 14, not 10.
== quadratic
-- 1 short ssc | Which one is not a quadratic equation? (i) x^2 + 4x = 11 + x^2 (ii) x^2 = 4x (iii) 5x^2 = 90 (iv) 2x - x^2 = x^2 + 5
^ ssc 2020, 2021, 2022, 2023, 2025, 2026
1 | (i). Here x^2 goes away from both sides, and 4x = 11 is left.
~ Bring everything to one side first. If x square goes away, it is not quadratic. This kind of question came in six different years.
-- 2 short ssc | Solve by factorisation: x^2 + x - 20 = 0.
^ ssc 2019, 2020, 2022, 2024, 2025, 2026
1 | x^2 + 5x - 4x - 20 = 0, so (x + 5)(x - 4) = 0
1 | x = -5 or x = 4
~ Find two numbers that multiply to minus twenty and add to plus one. They are five and minus four. This is the most common two mark question of this chapter.
-- 3 short | Solve by the formula: x^2 + 10x + 2 = 0.
^ ssc 2022, 2023, 2024, 2025
1 | a = 1, b = 10, c = 2. b^2 - 4ac = 100 - 8 = 92
1 | x = [-b ± √{b^2 - 4ac}/2a] = [-10 ± √92/2] = [-10 ± 2√23/2]
1 | x = -5 + √23 or x = -5 - √23
~ Write a, b and c first. Then find b square minus four a c. Put it in the formula. Root ninety two is two root twenty three.
! Write the formula. It has its own mark.
-- 2 short ssc | One root of kx^2 - 7x + 12 = 0 is 3. Find k.
^ ssc 2021, 2022, 2024, 2026
1 | Put x = 3: 9k - 21 + 12 = 0
1 | 9k = 9, so k = 1
~ A root makes the equation true. So put three in place of x, and solve for k.
-- 4 long | Two taps together fill a tank in 6 hours. The smaller tap alone takes 5 hours more than the bigger one. How long does each tap take alone?
^ ssc 2019, 2024; cbse 2018, 2023, 2026
1 | Let the bigger tap take x hours. The smaller one takes x + 5 hours. [1/x] + [1/x + 5] = [1/6]
1 | 6(2x + 5) = x(x + 5), so x^2 - 7x - 30 = 0
1 | (x - 10)(x + 3) = 0, so x = 10 or x = -3. Time is not negative, so x = 10.
1 | The bigger tap takes 10 hours and the smaller one 15 hours.
~ In one hour, a tap fills one by x of the tank. Add the work of both taps for one hour. It is one by six. Then it is a normal quadratic equation.
! Write why you reject -3.
-- 4 long | Find m, if (m - 12)x^2 + 2(m - 12)x + 2 = 0 has real and equal roots.
^ ssc 2025; cbse 2019, 2020, 2022, 2023, 2024, 2025, 2026
1 | For equal roots, b^2 - 4ac = 0. a = m - 12, b = 2(m - 12), c = 2
1 | 4(m - 12)^2 - 8(m - 12) = 0
1 | 4(m - 12)(m - 12 - 2) = 0, so m = 12 or m = 14
1 | If m = 12, there is no x^2 left. So m = 14.
~ Equal roots means b square minus four a c is zero. Take out the common part. You get two answers, but twelve makes the x square disappear. So only fourteen is right.
! The last mark is for rejecting m = 12 with the reason.
-- 4 long ssc | The sum of two numbers is 7 and the sum of their cubes is 91. Find the numbers.
^ ssc 2026
1 | Let the numbers be x and 7 - x. x^3 + (7 - x)^3 = 91
1 | 343 - 147x + 21x^2 = 91
1 | 21x^2 - 147x + 252 = 0, so x^2 - 7x + 12 = 0
1 | (x - 3)(x - 4) = 0. The numbers are 3 and 4.
~ Call one number x, and the other seven minus x. When you open the cube, the x cube goes away. Then divide by twenty one.
-- 5 long cbse | A boat goes at 18 km/h in still water. It takes 1 hour more to go 24 km upstream than to come back. Find the speed of the stream.
^ cbse 2020, 2023, 2026
1 | Let the speed of the stream be x km/h. Upstream speed = 18 - x, downstream speed = 18 + x
1 | [24/18 - x] - [24/18 + x] = 1
1 | 24(18 + x) - 24(18 - x) = (18 - x)(18 + x), so 48x = 324 - x^2
1 | x^2 + 48x - 324 = 0, so (x + 54)(x - 6) = 0
1 | Speed can't be negative. The speed of the stream is 6 km/h.
~ Going up the river is slower, so subtract. Coming down is faster, so add. Time is distance by speed. The slow trip takes one hour more.
== ap
-- 1 short ssc | For an AP, t_n = 3n - 2. Find its first term.
^ ssc 2024, 2025
1 | t_1 = 3(1) - 2 = 1
~ First term means n is one. Put one in place of n.
-- 3 short ssc | A hall has 27 rows of seats. There are 20 seats in the first row, 22 in the second, 24 in the third, and so on. Find the seats in the 15th row, and the total number of seats.
^ ssc 2022
1 | a = 20, d = 2, n = 27
1 | t_15 = 20 + 14 × 2 = 48
1 | S_27 = [27/2][2(20) + 26 × 2] = [27/2] × 92 = 1242
~ The seats go up by two every time, so it is an A P. In the fifteenth row, we add two, fourteen times. For all the rows, use the sum formula.
-- 4 long ssc | Kavita saves ₹20 on 1 February 2020, ₹40 on the second day, ₹60 on the third day, and so on. How much does she save in the whole month?
^ ssc 2019, 2024, 2026
1 | The savings 20, 40, 60, ... form an AP with a = 20 and d = 20.
1 | 2020 is a leap year, so February has 29 days. n = 29
1 | S_29 = [29/2][2(20) + 28 × 20] = [29/2] × 600
1 | = 8700. She saves ₹8,700.
~ The trick is in the year. Two thousand and twenty is a leap year, so February has twenty nine days. Then it is only the sum formula.
-- 4 long ssc | A loan of ₹1,000 with ₹140 interest is paid back in 12 instalments. Each instalment is ₹10 less than the one before. Find the first instalment.
^ ssc 2020, 2025, 2026
1 | Total = 1000 + 140 = 1140, so S_12 = 1140 with n = 12 and d = -10.
1 | S_12 = [12/2][2a + 11 × (-10)] = 6(2a - 110)
1 | 6(2a - 110) = 1140, so 2a - 110 = 190
1 | 2a = 300, so a = 150. The first instalment is ₹150.
~ The total to pay back is the loan plus the interest. Each time ten less, so d is minus ten. Put it in the sum formula and find a.
! d is -10. With +10 the answer is wrong.
-- 3 short ssc | The sum of three terms of an AP is 27 and their product is 504. Find the terms.
^ ssc 2020, 2025
1 | Let the terms be a - d, a, a + d. Their sum is 3a = 27, so a = 9.
1 | 9(81 - d^2) = 504, so 81 - d^2 = 56 and d^2 = 25
1 | d = 5 or -5. The terms are 4, 9, 14 or 14, 9, 4.
~ Always take three terms as a minus d, a, and a plus d. Then d goes away in the sum, and you get a at once.
-- 3 short ssc | The 9th term of an AP is zero. Show that its 29th term is twice its 19th term.
^ ssc 2022
1 | t_9 = a + 8d = 0, so a = -8d
1 | t_29 = a + 28d = 20d and t_19 = a + 18d = 10d
1 | So t_29 = 2 × t_19
~ Write a in terms of d from the first fact. Then both terms are only in d. Twenty d is two times ten d.
-- 4 long ssc | The sums of the first p, q and r terms of an AP are a, b and c. Prove that [a/p](q - r) + [b/q](r - p) + [c/r](p - q) = 0.
^ ssc 2023, 2025
1 | Let the first term be A. a = [p/2][2A + (p - 1)d], so [a/p] = A + [(p - 1)d/2]
1 | In the same way, [b/q] = A + [(q - 1)d/2] and [c/r] = A + [(r - 1)d/2]
1 | The terms with A give A(q - r + r - p + p - q) = 0
1 | The terms with d give [d/2][p(q - r) + q(r - p) + r(p - q)] = 0. So the sum is 0.
~ It looks scary, but there are only two steps. Divide each sum by its number of terms. Then put them in. Everything cancels.
! Use a capital A for the first term, because a is already used for a sum.
-- 3 short cbse | The sum of the first n terms of an AP is S_n = 4n^2 + n. Find the AP.
^ cbse 2018, 2019, 2022, 2023, 2024, 2026
1 | S_1 = 4 + 1 = 5, so the first term is 5.
1 | S_2 = 16 + 2 = 18, so the second term is 18 - 5 = 13.
1 | d = 13 - 5 = 8. The AP is 5, 13, 21, ...
~ S one is the first term. S two is the first two terms together. Take the first away, and you get the second term.
! S_2 is not the second term.
-- 3 short cbse | The first term of an AP is 15 and the sum of its first 15 terms is 750. Find its 20th term.
^ cbse 2018, 2020, 2022, 2023, 2024, 2025, 2026
1 | S_15 = [15/2][2(15) + 14d] = 750
1 | 30 + 14d = 100, so d = 5
1 | a_20 = 15 + 19 × 5 = 110
~ Use the sum to find d. Then use the term formula to find the twentieth term.
== finance
-- 1 short | How many digits and letters are there in a GSTIN?
^ ssc 2020, 2024, 2025
1 | 15
~ The G S T number of a shop has fifteen digits and letters. The first two show the state. Easy mark, three papers.
-- 3 short | A courier company charges ₹590, with 18% GST included. Find the taxable value, the CGST and the SGST.
^ ssc 2023, 2024, 2025
1 | Let the taxable value be ₹100. With GST it is ₹118. Taxable value = [590 × 100/118] = ₹500
1 | GST = 590 - 500 = ₹90
1 | CGST = SGST = [90/2] = ₹45
~ The tax is already inside the price. So one hundred and eighteen means one hundred. Find the price without tax first. The rest is the tax, half and half.
! Don't take 18% of 590. The tax is on 500.
-- 3 short | A laptop costs ₹50,000. The shop gives 10% discount, and the GST rate is 18%. Find the CGST, the SGST and the total bill.
^ ssc 2026
1 | Discount = ₹5,000. Taxable value = ₹45,000
1 | CGST = 9% of 45,000 = ₹4,050 and SGST = ₹4,050
1 | Total = 45,000 + 8,100 = ₹53,100
~ First the discount, and then the tax. The tax is always on the price after the discount.
! GST on 50,000 is the usual mistake.
-- 3 short | Mr. D'Souza bought 50 shares of FV ₹10 at MV ₹25. The company gave a 30% dividend. Find the rate of return.
^ ssc 2020, 2024, 2025
1 | Investment = 50 × 25 = ₹1,250
1 | Dividend on one share = 30% of 10 = ₹3. Total dividend = 50 × 3 = ₹150
1 | Rate of return = [150/1250] × 100 = 12%
~ Two different prices. You pay the market value, but the dividend is on the face value. Then divide what you got by what you paid.
! Dividend is always on FV, never on MV.
-- 2 short | Pushpa invested ₹24,000 in shares of FV ₹20 at a premium of ₹4. How many shares did she get?
^ ssc 2019, 2025
1 | MV = 20 + 4 = ₹24
1 | Number of shares = [24000/24] = 1000
~ Premium means the price is above the face value. So one share costs twenty four rupees. Divide the money by it.
-- 4 long | Tejaswini bought 100 shares at MV ₹900. The brokerage was 0.5% and the GST on brokerage was 18%. How much did she pay in all?
^ ssc 2024, 2025, 2026
1 | Price of the shares = 100 × 900 = ₹90,000
1 | Brokerage = [0.5/100] × 90000 = ₹450
1 | GST on brokerage = [18/100] × 450 = ₹81
1 | Total = 90,000 + 450 + 81 = ₹90,531
~ Three steps when you buy. The price, then the broker's fee, then the tax on that fee only. Add all three. When you sell, you subtract the last two.
! GST is on the brokerage, not on the price of the shares.
-- 3 short | A dealer bought solar panels for a taxable value of ₹85,000 and sold them for ₹90,000. The GST rate is 5%. Find the input tax credit, the output tax and the GST payable.
^ ssc 2019, 2026
1 | Input tax (ITC) = 5% of 85,000 = ₹4,250
1 | Output tax = 5% of 90,000 = ₹4,500
1 | GST payable = 4,500 - 4,250 = ₹250
~ The tax he paid while buying is the input tax. The tax he took while selling is the output tax. He gives only the difference to the government.
-- 3 short | Fill in the table: (i) FV ₹10, premium ₹7, MV = ? (ii) FV ₹25, MV ₹16, at ? (iii) at par, MV ₹5, FV = ?
^ ssc 2023, 2026
1 | (i) MV = 10 + 7 = ₹17
1 | (ii) 25 - 16 = ₹9, so at a discount of ₹9
1 | (iii) At par, FV = MV = ₹5
~ Three words. Premium means above, discount means below, and at par means the same.
== triangles
-- 2 short ssc | In trapezium ABCD, side AB ∥ side PQ ∥ side DC. AP = 15, PD = 12 and QC = 14. Find BQ.
^ ssc 2023
1 | Three parallel lines cut the two sides in the same ratio: [AP/PD] = [BQ/QC]
1 | [15/12] = [BQ/14], so BQ = 17.5
~ Three parallel lines cut any two lines in the same ratio. Write the name of this property for the first mark.
-- 3 short ssc | In ∆ABC, ray BD bisects ∠ABC and meets AC at D. E is on AB and seg ED ∥ side BC. Prove that [AB/BC] = [AE/EB].
^ ssc 2019, 2024, 2026
1 | BD bisects ∠B, so [AB/BC] = [AD/DC], by the angle bisector theorem.
1 | ED ∥ BC, so [AE/EB] = [AD/DC], by the basic proportionality theorem.
1 | Both are equal to [AD/DC]. So [AB/BC] = [AE/EB].
~ Two theorems, and a bridge between them. The bisector gives one ratio. The parallel line gives the other. Both are equal to A D by D C.
! Write the name of both theorems as the reason.
-- 3 short ssc | In ∆ABC, seg XY ∥ side AC, with X on AB and Y on BC. 2AX = 3BX and XY = 9. Find AC.
^ ssc 2022, 2025, 2026
1 | [AX/BX] = [3/2]. Add 1 to both sides: [AB/BX] = [5/2]
1 | ∆BCA ∼ ∆BYX, by the AA test, so [AC/XY] = [AB/BX]
1 | [AC/9] = [5/2], so AC = 22.5
~ The small triangle is on the B side. So we need A B by B X, not A X by B X. That is five by two. Then the bases are in the same ratio.
! Using [3/2] directly is the common mistake. It gives 13.5, which is wrong.
-- 2 short ssc | Segments AC and BD cut each other at P, and [AP/CP] = [BP/DP]. Prove that ∆ABP ∼ ∆CDP.
^ ssc 2021, 2022
1 | In ∆ABP and ∆CDP, [AP/CP] = [BP/DP] is given, and ∠APB = ∠CPD, vertically opposite angles.
1 | So ∆ABP ∼ ∆CDP, by the SAS test.
~ Two sides in the same ratio, and the angle between them equal. That is the S A S test.
-- 5 long cbse | Sides AB and BC and the median AD of ∆ABC are proportional to sides PQ and QR and the median PM of ∆PQR. Show that ∆ABC ∼ ∆PQR.
^ cbse 2023, 2024, 2025
1 | Given [AB/PQ] = [BC/QR] = [AD/PM]
1 | D and M are midpoints, so [BC/QR] = [2BD/2QM] = [BD/QM]
1 | So [AB/PQ] = [BD/QM] = [AD/PM], and ∆ABD ∼ ∆PQM, by the SSS test.
1 | Hence ∠B = ∠Q.
1 | In ∆ABC and ∆PQR, [AB/PQ] = [BC/QR] and ∠B = ∠Q. So ∆ABC ∼ ∆PQR, by the SAS test.
~ First look at the half triangles, made by the medians. All three sides are proportional, so they are similar. That gives angle B equal to angle Q. Then the big triangles are similar by S A S.
! Many students stop after the small triangles. The question is about the big ones.
-- 3 short cbse | D is a point on side BC of ∆ABC, and ∠ADC = ∠BAC. Show that CA^2 = CB × CD.
^ cbse 2023, 2025
1 | In ∆ABC and ∆DAC, ∠BAC = ∠ADC is given, and ∠C is common.
1 | So ∆ABC ∼ ∆DAC, by the AA test.
1 | [CA/CD] = [CB/CA], so CA^2 = CB × CD
~ Look for two equal angles. One is given, and one is common. So the triangles are similar. Then write the ratio of the sides that touch C.
-- 3 short ssc | The sides of a triangle are 4 cm, 5 cm and 6 cm. A similar triangle has a perimeter of 90 cm. Find its sides.
^ ssc 2025
1 | Perimeter of the first triangle = 4 + 5 + 6 = 15 cm. The ratio is [90/15] = 6.
1 | Each side is 6 times as long.
1 | The sides are 24 cm, 30 cm and 36 cm.
~ Perimeters are in the same ratio as the sides. The big one is six times the small one. So multiply every side by six.
== similar-areas
-- 2 short | The sides of two similar triangles are in the ratio 4 : 5. The area of the bigger one is 125 cm^2. Find the area of the smaller one.
^ ssc 2022
1 | [Area of smaller/Area of bigger] = [4^2/5^2] = [16/25]
1 | Area of smaller = [16/25] × 125 = 80 cm^2
~ Areas go with the squares of the sides. So the ratio is sixteen by twenty five.
-- 1 short | In ∆ABC, D is on BC. BD = 7 and BC = 20. Find A(∆ABD) : A(∆ABC).
^ ssc 2025, 2026
1 | 7 : 20
~ Both triangles have the same height from A. So the areas are in the ratio of their bases.
-- 4 long | In ∆ABC, seg PQ ∥ side BC, with P on AB and Q on AC. PQ divides ∆ABC into two parts of equal area. Find [BP/AB].
^ ssc 2020, 2026
1 | ∆APQ ∼ ∆ABC, by the AA test, because PQ ∥ BC.
1 | [A(∆APQ)/A(∆ABC)] = [AP^2/AB^2] = [1/2]
1 | [AP/AB] = [1/√2]
1 | [BP/AB] = 1 - [AP/AB] = 1 - [1/√2] = [√2 - 1/√2]
~ The small triangle is half of the big one. So the square of the sides is one by two. Take the root to get A P by A B. Then B P is what is left.
! The question asks for BP, not AP.
-- 4 long | In ∆ABC, seg DE ∥ side BC and 2A(∆ADE) = A(□DBCE). Show that BC = √3 × DE.
^ ssc 2023
1 | A(∆ABC) = A(∆ADE) + A(□DBCE) = 3A(∆ADE)
1 | ∆ADE ∼ ∆ABC, by the AA test, because DE ∥ BC.
1 | [A(∆ABC)/A(∆ADE)] = [BC^2/DE^2] = 3
1 | So [BC/DE] = √3 and BC = √3 × DE.
~ The part below is two times the small triangle. So the whole is three times. Areas go with squares, so the sides go with root three.
-- 4 long | In ∆ABC, DE ∥ BC, DE = 4 cm, BC = 8 cm and A(∆ADE) = 25 cm^2. Find the area of □DBCE.
^ ssc 2025
1 | ∆ADE ∼ ∆ABC, by the AA test.
1 | [A(∆ADE)/A(∆ABC)] = [DE^2/BC^2] = [16/64] = [1/4]
1 | A(∆ABC) = 4 × 25 = 100 cm^2
1 | A(□DBCE) = 100 - 25 = 75 cm^2
~ The side is double, so the area is four times. The big triangle is one hundred. Take away the small one, and the part below is seventy five.
== pythagoras
-- 2 short | Find the diagonal of a square whose side is 10 cm.
^ ssc 2020, 2024, 2025, 2026
1 | Diagonal^2 = 10^2 + 10^2 = 200
1 | Diagonal = 10√2 cm
~ The diagonal cuts the square into two right angled triangles. For every square, the diagonal is the side into root two. If the diagonal is given, divide by root two.
-- 2 short | A rectangle is 35 cm long and 12 cm wide. Find its diagonal.
^ ssc 2023, 2026
1 | Diagonal^2 = 35^2 + 12^2 = 1225 + 144 = 1369
1 | Diagonal = 37 cm
~ Length, width and diagonal make a right angled triangle. Thirty seven squared is one thousand three hundred and sixty nine.
-- 3 short | In ∆PQR, seg PM is a median. PM = 9 and PQ^2 + PR^2 = 290. Find QR.
^ ssc 2019, 2023, 2024
1 | By Apollonius' theorem, PQ^2 + PR^2 = 2PM^2 + 2QM^2
1 | 290 = 2(81) + 2QM^2, so QM^2 = 64 and QM = 8
1 | QR = 2 × QM = 16
~ A median and the sum of two squares means Apollonius theorem. Find half of the base, and then double it.
! QM is 8, but the answer is 16.
-- 3 short | In ∆PQR, seg PS is a median. PQ = 11, PR = 17 and PS = 13. Find QR.
^ ssc 2020, 2026
1 | PQ^2 + PR^2 = 2PS^2 + 2QS^2, by Apollonius' theorem.
1 | 121 + 289 = 2(169) + 2QS^2, so 2QS^2 = 410 - 338 = 72 and QS = 6
1 | QR = 2 × 6 = 12
~ Same theorem. Square the two sides, take away two times the median squared, and find half of the base.
-- 3 short | Prove that in a rhombus the sum of the squares of the four sides is equal to the sum of the squares of the diagonals.
^ ssc 2025
1 | The diagonals of rhombus ABCD bisect each other at right angles at O. So AB^2 = OA^2 + OB^2.
1 | OA = [AC/2] and OB = [BD/2]. So AB^2 = [AC^2 + BD^2/4], or 4AB^2 = AC^2 + BD^2.
1 | All four sides are equal, so AB^2 + BC^2 + CD^2 + DA^2 = 4AB^2 = AC^2 + BD^2.
~ The diagonals cut each other in half at ninety degrees. So use Pythagoras in one small triangle. Then four equal sides give the answer.
-- 3 short | Show that a triangle with sides a^2 + b^2, a^2 - b^2 and 2ab is right-angled. (a > b)
^ ssc 2022
1 | (a^2 - b^2)^2 + (2ab)^2 = a^4 - 2a^2b^2 + b^4 + 4a^2b^2
1 | = a^4 + 2a^2b^2 + b^4 = (a^2 + b^2)^2
1 | The square of the biggest side equals the sum of the squares of the others. So it is right-angled.
~ The biggest side has the plus sign. Square the other two and add. You get exactly the square of the biggest.
== coordinate
-- 1 short | Find the distance of the point (-3, 4) from the origin.
^ ssc 2020, 2023, 2025; cbse 2023, 2024, 2025
1 | √{(-3)^2 + 4^2} = √25 = 5
~ From the origin, it is only the root of x square plus y square. A minus sign goes away when you square.
-- 2 short | Find the midpoint of the line joining (22, 20) and (0, 16).
^ ssc 2020, 2023, 2025, 2026; cbse 2023, 2024, 2025
1 | x = [22 + 0/2] = 11
1 | y = [20 + 16/2] = 18. The midpoint is (11, 18).
~ Midpoint is the average. Add the two x values and take half. Do the same with y.
-- 2 short ssc | Check whether (1, -3), (2, -5) and (-4, 7) lie on one line.
^ ssc 2019, 2023, 2024, 2025
1 | Slope of the first two = [-5 + 3/2 - 1] = -2. Slope of the last two = [7 + 5/-4 - 2] = [12/-6] = -2
1 | The slopes are equal and (2, -5) is common. So the points are collinear.
~ Find two slopes. If they are equal, the three points are on one line. This came in four different years.
! Write "the point (2, -5) is common". It completes the reason.
-- 2 short ssc | Find the centroid of the triangle with corners (-7, 6), (2, -2) and (8, 5).
^ ssc 2021, 2022
1 | x = [-7 + 2 + 8/3] = 1
1 | y = [6 - 2 + 5/3] = 3. The centroid is (1, 3).
~ The centroid is the average of three points. Add the three x values and divide by three. Then the same for y.
-- 3 short | P divides the line joining A(-1, 7) and B(4, -3) in the ratio 2 : 3. Find P.
^ ssc 2022, 2025, 2026; cbse 2023, 2024, 2025, 2026
1 | x = [mx_2 + nx_1/m + n] = [2(4) + 3(-1)/5] = 1
1 | y = [my_2 + ny_1/m + n] = [2(-3) + 3(7)/5] = 3
1 | P is (1, 3).
~ This is the section formula. Two goes with the second point, and three goes with the first point. Cross them.
! m goes with the second point B, not with A.
-- 3 short cbse | (1, 2), (4, y), (x, 6) and (3, 5) are the corners of a parallelogram, in order. Find x and y.
^ cbse 2023, 2024, 2026
1 | The diagonals of a parallelogram bisect each other, so their midpoints are the same.
1 | [1 + x/2] = [4 + 3/2], so x = 6
1 | [2 + 6/2] = [y + 5/2], so y = 3
~ In a parallelogram, both diagonals have the same midpoint. The first and the third point make one diagonal. The second and the fourth make the other.
-- 3 short cbse | In what ratio does the x-axis divide the line joining A(3, 6) and B(-12, -3)? Find the point.
^ cbse 2020, 2023, 2024, 2025, 2026
1 | On the x-axis, y = 0. Let the ratio be k : 1. [-3k + 6/k + 1] = 0
1 | k = 2, so the ratio is 2 : 1.
1 | x = [2(-12) + 3/3] = -7. The point is (-7, 0).
~ On the x axis, y is zero. That one fact solves the question. On the y axis, x is zero.
-- 2 short cbse | Find the relation between x and y, if P(x, y) is equidistant from A(7, 1) and B(3, 5).
^ cbse 2018, 2020, 2023, 2024, 2026
1 | PA^2 = PB^2: (x - 7)^2 + (y - 1)^2 = (x - 3)^2 + (y - 5)^2
1 | -14x - 2y + 50 = -6x - 10y + 34, so x - y = 2
~ Equidistant means the same distance. Make the two distances equal and square them, so no roots. The squares of x and y cancel.
-- 3 short cbse | A(-3, -4), B(5, -3), C(1, 4) and D(-7, 3) are the corners of a rhombus. Find its diagonals and its area.
^ cbse 2026
1 | AC = √{4^2 + 8^2} = √80 = 4√5
1 | BD = √{(-12)^2 + 6^2} = √180 = 6√5
1 | Area = [1/2] × 4√5 × 6√5 = 60 square units
~ The diagonals join A to C, and B to D. Use the distance formula twice. The area of a rhombus is half of the product of the diagonals.
== trig
-- 2 short | If sin θ = [11/61], find cos θ, using an identity.
^ ssc 2021, 2022, 2025, 2026
1 | sin^2 θ + cos^2 θ = 1, so cos^2 θ = 1 - [121/3721] = [3600/3721]
1 | cos θ = [60/61]
~ Sine square plus cos square is one. So take it away from one, and find the root. This exact question came again and again.
-- 2 short | Prove that cot θ + tan θ = cosec θ × sec θ.
^ ssc 2022, 2023
1 | cot θ + tan θ = [cos θ/sin θ] + [sin θ/cos θ] = [cos^2 θ + sin^2 θ/sin θ cos θ]
1 | = [1/sin θ cos θ] = cosec θ × sec θ
~ When you do not know what to do, change everything into sine and cos. Add the fractions. The top becomes one.
-- 2 short ssc | Prove that sin^2 θ + cos^2 θ = 1.
^ ssc 2024, 2026
1 | In right-angled ∆ABC with ∠B = 90° and ∠C = θ: AB^2 + BC^2 = AC^2
1 | Divide by AC^2: [AB^2/AC^2] + [BC^2/AC^2] = 1, so sin^2 θ + cos^2 θ = 1
~ It is only Pythagoras. Divide every term by the hypotenuse squared. Draw the triangle, it helps.
-- 3 short | If sin θ + sin^2 θ = 1, prove that cos^2 θ + cos^4 θ = 1.
^ ssc 2020; cbse 2023
1 | sin θ = 1 - sin^2 θ = cos^2 θ
1 | So cos^4 θ = (cos^2 θ)^2 = sin^2 θ
1 | cos^2 θ + cos^4 θ = sin θ + sin^2 θ = 1
~ From the given line, sine is equal to cos square. Then cos to the power four is sine square. Put them in, and it is the given line again.
-- 3 short cbse | Prove that (cosec A - sin A)(sec A - cos A) = [1/tan A + cot A].
^ cbse 2023, 2024, 2026
1 | Left side = ([1/sin A] - sin A)([1/cos A] - cos A) = [cos^2 A/sin A] × [sin^2 A/cos A] = sin A cos A
1 | Right side = [1/[sin A/cos A] + [cos A/sin A]] = [sin A cos A/sin^2 A + cos^2 A] = sin A cos A
1 | Both sides are equal.
~ Work on the two sides separately. One by sine minus sine becomes cos square by sine. Both sides come to sine into cos.
-- 2 short cbse | tan(A + B) = √3 and tan(A - B) = [1/√3], with A > B. Find A and B.
^ cbse 2023, 2024, 2025, 2026
1 | A + B = 60° and A - B = 30°
1 | Add: 2A = 90°, so A = 45° and B = 15°.
~ Read the angle from the table. Tan sixty is root three. Tan thirty is one by root three. Then it is a simple pair of equations.
== heights
-- 3 short ssc | A tree breaks in a storm. Its top touches the ground 20 m from the foot and makes an angle of 60° with the ground. How tall was the tree? (√3 = 1.73)
^ ssc 2025
1 | Standing part: tan 60° = [h/20], so h = 20√3 = 34.6 m
1 | Broken part: cos 60° = [20/l], so l = 40 m
1 | Height of the tree = 34.6 + 40 = 74.6 m
~ The tree has two parts now. The standing part comes from tan, and the fallen part comes from cos. Add both.
! Add both parts. Only one of them is not the full tree.
-- 5 long cbse | The angle of elevation of the top of a building from the foot of a tower is 30°. The angle of elevation of the top of the tower from the foot of the building is 60°. The tower is 50 m high. Find the height of the building.
^ cbse 2022, 2023, 2026
1 | A clear figure with the tower, the building and both angles
1 | In the triangle with the tower: tan 60° = [50/d]
1 | d = [50/√3] m
1 | In the triangle with the building: tan 30° = [h/d], so h = d × [1/√3]
1 | h = [50/√3] × [1/√3] = [50/3] = 16.67 m
~ Two triangles with the same ground between them. From the tower, find the ground distance. Then use the same distance to find the building.
! Draw the figure first. It has marks, and it stops mistakes.
-- 5 long cbse | The angle of elevation of a plane is 60°. After 30 seconds of flight it is 30°. The plane flies at a constant height of 3600√3 m. Find its speed.
^ cbse 2019, 2022, 2024, 2025
1 | A clear figure with the two positions of the plane
1 | First position: tan 60° = [3600√3/x], so x = 3600 m
1 | Second position: tan 30° = [3600√3/y], so y = 3600 × 3 = 10800 m
1 | Distance flown = 10800 - 3600 = 7200 m in 30 s
1 | Speed = [7200/30] = 240 m/s, or 864 km/h
~ The height stays the same. Find the ground distance for both angles. The difference is what the plane flew in thirty seconds. Divide by thirty.
-- 5 long cbse | From the top of a 45 m high lighthouse, the angles of depression of two ships on opposite sides are 30° and 60°. Find the distance between the ships. (√3 = 1.73)
^ cbse 2023, 2024, 2025
1 | A clear figure. The angles of depression are equal to the angles of elevation from the ships.
1 | First ship: tan 60° = [45/x], so x = [45/√3] = 15√3 m
1 | Second ship: tan 30° = [45/y], so y = 45√3 m
1 | Distance = 15√3 + 45√3 = 60√3 m
1 | = 60 × 1.73 = 103.8 m
~ The ships are on opposite sides, so add the two distances. If both are on the same side, subtract them.
! Read "opposite sides" or "same side" carefully.
-- 5 long cbse | A statue 1.6 m tall stands on a pedestal. From a point on the ground, the angle of elevation of the top of the statue is 60°, and of the top of the pedestal is 45°. Find the height of the pedestal. (√3 = 1.73)
^ cbse 2018, 2020, 2022, 2023, 2024, 2026
1 | A clear figure, with the pedestal of height h and the distance x
1 | tan 45° = [h/x], so x = h
1 | tan 60° = [h + 1.6/x], so h + 1.6 = √3 × h
1 | h(√3 - 1) = 1.6
1 | h = [1.6/0.73] = 2.19 m
~ With forty five degrees, the height and the distance are equal. That makes it easy. Then the bigger triangle has the pedestal and the statue together.
-- 5 long cbse | The shadow of a tower is 40 m longer when the sun's altitude is 30° than when it is 60°. Find the height of the tower. (√3 = 1.73)
^ cbse 2023, 2026
1 | A clear figure with the two shadows, x and x + 40
1 | tan 60° = [h/x], so h = √3 × x
1 | tan 30° = [h/x + 40], so √3 × h = x + 40
1 | 3x = x + 40, so x = 20 m
1 | h = 20√3 = 34.6 m
~ When the sun is lower, the shadow is longer. Two triangles share the same tower. Write the height from both, and make them equal.
-- 5 long cbse | Two poles of equal height stand on both sides of a road 80 m wide. From a point on the road between them, the angles of elevation of their tops are 60° and 30°. Find the height of the poles and the distances of the point from the poles.
^ cbse 2022, 2024, 2026
1 | A clear figure, with the distances x and 80 - x
1 | tan 60° = [h/x], so h = √3 × x
1 | tan 30° = [h/80 - x], so √3 × h = 80 - x
1 | 3x = 80 - x, so x = 20 m, and the other distance is 60 m
1 | h = 20√3 = 34.6 m
~ Same height in both triangles. Write it in two ways, and make them equal. The nearer pole has the bigger angle.
== circles
-- 1 short ssc | The radius of a circle is 2.9 cm. What is the length of its longest chord?
^ ssc 2019, 2023, 2024
1 | The longest chord is the diameter: 2 × 2.9 = 5.8 cm
~ The longest chord is the one through the centre, the diameter. So double the radius.
-- 3 short | Prove that the two tangents drawn from an outside point to a circle are equal in length. | @two-tangents
^ ssc 2020, 2025, 2026; cbse 2023, 2024
1 | Let PA and PB be tangents from P to a circle with centre O. ∠OAP = ∠OBP = 90°, because a tangent is perpendicular to the radius.
1 | In right-angled ∆OAP and ∆OBP, OA = OB (radii) and OP is common. So the triangles are congruent, by RHS.
1 | Hence PA = PB.
~ Join the centre to the outside point, and to both touching points. You get two right angled triangles that are exactly the same. So the tangents are equal.
! Write why the angles are 90°. That is a mark.
-- 3 short cbse | Two tangents TP and TQ are drawn to a circle with centre O from an outside point T. Prove that ∠PTQ = 2∠OPQ.
^ cbse 2022, 2023, 2026
1 | TP = TQ, so ∆TPQ is isosceles. Let ∠PTQ = θ. Then ∠TPQ = [180° - θ/2] = 90° - [θ/2]
1 | ∠OPT = 90°, because the radius is perpendicular to the tangent.
1 | ∠OPQ = 90° - (90° - [θ/2]) = [θ/2]. So ∠PTQ = 2∠OPQ.
~ The two tangents are equal, so the triangle has two equal angles. Then take that angle away from ninety. Half of theta is left.
-- 3 short cbse | Prove that a parallelogram drawn around a circle is a rhombus.
^ cbse 2023, 2024, 2025, 2026
1 | The tangents from each corner are equal: AP = AS, BP = BQ, CR = CQ, DR = DS
1 | Add them: AB + CD = AD + BC
1 | In a parallelogram AB = CD and AD = BC. So 2AB = 2AD, and AB = AD. All the sides are equal. It is a rhombus.
~ From each corner, two equal tangents. Add all four lines, and you get A B plus C D equals A D plus B C. Opposite sides are equal, so all sides are equal.
-- 2 short cbse | Two tangents to a circle of radius 3 cm make an angle of 60° with each other. Find the length of each tangent. | @two-tangents
^ cbse 2019, 2022, 2024, 2026
1 | OP bisects the angle, so ∠APO = 30°, and ∠OAP = 90°.
1 | tan 30° = [3/PA], so PA = 3√3 cm
~ The line from the centre cuts the angle into two equal parts. So use thirty degrees in the right angled triangle.
! Use half of the angle, 30°, not 60°.
-- 4 long ssc | A circle with centre I and radius r touches all three sides of ∆ABC. Prove that A(∆ABC) = [1/2](AB + BC + AC) × r.
^ ssc 2019
1 | Join IA, IB and IC. ∆ABC is divided into ∆IAB, ∆IBC and ∆IAC.
1 | The radius is perpendicular to each side, because the sides are tangents. So r is the height of each small triangle.
1 | A(∆IAB) = [1/2] × AB × r, A(∆IBC) = [1/2] × BC × r, A(∆IAC) = [1/2] × AC × r
1 | Add them: A(∆ABC) = [1/2](AB + BC + AC) × r
~ Cut the big triangle into three small ones, from the centre. Each side is a base, and the radius is the height of all three. Add the areas.
== circle-angles
-- 1 short | An inscribed angle in a circle is 65°. What is the measure of the arc it cuts off?
^ ssc 2019, 2025
1 | 2 × 65° = 130°
~ The angle on the circle is half of its arc. So the arc is double.
-- 1 short | In a cyclic quadrilateral ABCD, ∠A = 110°. Find ∠C.
^ ssc 2020, 2025
1 | ∠A + ∠C = 180°, so ∠C = 70°
~ Opposite angles of a cyclic quadrilateral add up to one hundred and eighty.
-- 3 short | Prove that angles inscribed in the same arc are equal.
^ ssc 2019, 2023
1 | ∠PQR and ∠PSR are inscribed in the same arc, and both cut off the same arc PXR.
1 | ∠PQR = [1/2]m(arc PXR) and ∠PSR = [1/2]m(arc PXR), by the inscribed angle theorem.
1 | So ∠PQR = ∠PSR.
~ Both angles look at the same arc. Each one is half of it. So they are equal.
-- 2 short | Two secants of a circle meet outside it, at E. They cut off arcs of 125° and 37°. Find the angle at E.
^ ssc 2022, 2024, 2025, 2026
1 | The angle outside = [1/2](bigger arc - smaller arc)
1 | = [1/2](125° - 37°) = 44°
~ When the lines meet outside the circle, take half of the difference of the arcs. When they meet inside, take half of the sum.
-- 2 short | C is the centre of a circle. ∠ECF = 70° and m(arc DGF) = 200°. The three arcs DE, EF and DGF make the full circle. Find m(arc DE) and m(arc DEF).
^ ssc 2023, 2026
1 | m(arc EF) = ∠ECF = 70°. m(arc DE) = 360° - 200° - 70° = 90°
1 | m(arc DEF) = 90° + 70° = 160°
~ An arc has the same measure as its angle at the centre. All the arcs together make three hundred and sixty.
-- 3 short | Chords AB and CD cut each other at E, inside the circle. Prove that AE × EB = CE × ED.
^ ssc 2024
1 | Join AC and DB. ∠AEC = ∠DEB, vertically opposite angles.
1 | ∠CAE = ∠BDE, angles inscribed in the same arc. So ∆CAE ∼ ∆BDE, by the AA test.
1 | [AE/DE] = [CE/BE], so AE × EB = CE × ED
~ Join the ends to make two triangles. Two equal angles make them similar. Then cross multiply the sides.
== constructions
-- 3 short | A point P is 7.3 cm from the centre of a circle of radius 4.1 cm. Construct the tangents from P. Write the steps. | @tangent-outside
^ ssc 2019, 2020, 2025, 2026
1 | Draw a circle with centre O and radius 4.1 cm. Take P so that OP = 7.3 cm.
1 | Draw the perpendicular bisector of OP. It meets OP at M. With centre M and radius OM, draw an arc that cuts the circle at A and B.
1 | Draw lines PA and PB. These are the tangents.
~ Find the middle of O P. From there draw a circle through O. Where it cuts the first circle, the tangents touch. This came in four different years.
! Keep all the arcs in the figure. Don't rub them out.
-- 3 short | Draw a circle of radius 3.3 cm with a chord PQ of 6.6 cm. Draw the tangents at P and Q. What do you notice?
^ ssc 2023, 2026
1 | The circle of radius 3.3 cm with centre O, and chord PQ = 6.6 cm. PQ passes through O.
1 | Draw the lines OP and OQ outwards. Draw the perpendicular at P and at Q.
1 | PQ = 2 × 3.3, so it is a diameter. The two tangents are parallel to each other.
~ Six point six is two times three point three. So this chord is the diameter. The tangents at its two ends never meet.
-- 4 long | Construct two tangents to a circle of radius 3 cm that make an angle of 70° with each other. Write the steps.
^ ssc 2024
1 | The angle between the radii = 180° - 70° = 110°
1 | Draw a circle with centre O and radius 3 cm. Draw radii OA and OB with ∠AOB = 110°.
1 | Draw the perpendicular to OA at A, and to OB at B.
1 | They meet at P. PA and PB are the tangents, and ∠APB = 70°.
~ You can not start with the outside angle. First find the angle at the centre. Both together make one hundred and eighty. Then draw two perpendiculars.
== areas-circles
-- 3 short cbse | A chord of a circle of radius 14 cm makes a right angle at the centre. Find the area of (i) the minor segment (ii) the major segment. (π = [22/7])
^ cbse 2018, 2023, 2024, 2025, 2026
1 | Area of the sector = [90/360] × [22/7] × 14 × 14 = 154 cm^2. Area of the triangle = [1/2] × 14 × 14 = 98 cm^2
1 | Minor segment = 154 - 98 = 56 cm^2
1 | Major segment = area of the circle - 56 = 616 - 56 = 560 cm^2
~ The small piece is the sector minus the triangle. The big piece is the full circle minus the small piece.
-- 2 short ssc | A circle is drawn inside a square of side 14 cm, touching all the sides. Find the area of the part between them. (π = [22/7])
^ ssc 2024
1 | Area of the square = 14 × 14 = 196 cm^2. Area of the circle = [22/7] × 7 × 7 = 154 cm^2
1 | Area between them = 196 - 154 = 42 cm^2
~ The diameter is equal to the side of the square. So the radius is seven. Take the circle away from the square.
-- 3 short cbse | A car has two wipers that don't overlap. Each has a blade of 21 cm and sweeps an angle of 120°. Find the total area cleaned. (π = [22/7])
^ cbse 2023, 2024
1 | Area cleaned by one = [120/360] × [22/7] × 21 × 21
1 | = 462 cm^2
1 | Total = 2 × 462 = 924 cm^2
~ Each wiper makes a sector. Find one and double it.
! Two wipers, so multiply by 2.
-- 3 short ssc | The area of sector O-AXB is 154 cm^2 and the radius is 14 cm. Find ∠AOB and the area of the segment AXB. (π = [22/7])
^ ssc 2026
1 | [θ/360] × [22/7] × 14 × 14 = 154, so θ = 90°
1 | Area of ∆AOB = [1/2] × 14 × 14 = 98 cm^2
1 | Area of the segment = 154 - 98 = 56 cm^2
~ First find the angle from the area. It is ninety degrees. Then the segment is the sector minus the triangle.
== surface-volume
-- 1 short ssc | Find the volume of a cube with side 3 cm.
^ ssc 2020, 2025, 2026
1 | 3 × 3 × 3 = 27 cm^3
~ Side into side into side. An easy mark that came in three different years.
-- 2 short | A cone has a radius of 5 cm and a height of 12 cm. Find its slant height.
^ ssc 2019, 2023, 2025
1 | l^2 = r^2 + h^2 = 25 + 144 = 169
1 | l = 13 cm
~ Radius, height and slant height make a right angled triangle. So it is Pythagoras again.
-- 2 short ssc | Find the surface area of a sphere of radius 7 cm. (π = [22/7])
^ ssc 2019, 2023, 2024, 2025
1 | Surface area = 4πr^2 = 4 × [22/7] × 7 × 7
1 | = 616 cm^2
~ Four pi r square. It is like four circles. This came in four different years.
-- 3 short ssc | The radii of the ends of a frustum are 14 cm and 6 cm, and its height is 6 cm. Find its curved surface area. (π = 3.14)
^ ssc 2023, 2025
1 | Slant height l = √{h^2 + (r_1 - r_2)^2} = √{36 + 64} = 10 cm
1 | Curved surface area = π(r_1 + r_2)l = 3.14 × 20 × 10
1 | = 628 cm^2
~ First the slant height, from the height and the difference of the radii. Then pi into the sum of the radii into the slant height.
! The slant height uses r_1 - r_2. The area uses r_1 + r_2.
-- 3 short ssc | A metal block of 16 cm × 11 cm × 10 cm is melted to make coins. Each coin is 2 mm thick with a diameter of 2 cm. How many coins can be made? (π = [22/7])
^ ssc 2020, 2026
1 | Volume of the block = 16 × 11 × 10 = 1760 cm^3
1 | Volume of one coin = πr^2h = [22/7] × 1 × 1 × 0.2 = [4.4/7] cm^3
1 | Number of coins = [1760 × 7/4.4] = 2800
~ The metal stays the same, so the volume stays the same. A coin is a very thin cylinder. Change two millimetres into zero point two centimetres first.
! 2 mm = 0.2 cm. Keep all the units the same.
-- 3 short ssc | How many solid cylinders of radius 10 cm and height 6 cm can be made by melting a solid sphere of radius 30 cm?
^ ssc 2019, 2025
1 | Volume of the sphere = [4/3]π × 30^3 = 36000π cm^3
1 | Volume of one cylinder = π × 10^2 × 6 = 600π cm^3
1 | Number = [36000π/600π] = 60
~ Divide the big volume by the small one. Do not put the value of pi. It cancels.
-- 3 short | A solid toy is a cone on top of a hemisphere of the same base. The cone is 2 cm high and the diameter of the base is 4 cm. Find the volume of the toy. (π = 3.14)
^ cbse 2023, 2024, 2025
1 | Volume of the cone = [1/3]πr^2h = [1/3]π × 4 × 2 = [8/3]π
1 | Volume of the hemisphere = [2/3]πr^3 = [2/3]π × 8 = [16/3]π
1 | Total = [24/3]π = 8π = 25.12 cm^3
~ Find both parts and add them. Keep pi till the end, it is easier. For surface area, never count the joined circle.
! The radius is 2 cm. 4 cm is the diameter.
-- 5 long cbse | A wooden article is made by scooping out a hemisphere from each end of a solid cylinder. The cylinder is 10 cm high and its radius is 3.5 cm. Find the total surface area of the article. (π = [22/7])
^ cbse 2023, 2024, 2025
1 | Total surface area = curved surface of the cylinder + 2 × curved surface of a hemisphere
1 | Curved surface of the cylinder = 2πrh = 2 × [22/7] × 3.5 × 10 = 220 cm^2
1 | Curved surface of one hemisphere = 2πr^2 = 2 × [22/7] × 3.5 × 3.5 = 77 cm^2
1 | Two hemispheres = 154 cm^2
1 | Total = 220 + 154 = 374 cm^2
~ Think of what you can touch. The outside of the cylinder, and the two bowls inside. The flat circles are gone. So nothing is subtracted.
! The hemispheres are removed, but their surface is added.
-- 5 long cbse | A cone of the same height and radius is cut out from a solid cylinder of radius 7 cm and height 24 cm. Find the total surface area of the solid left. (π = [22/7])
^ cbse 2022, 2023, 2024, 2025, 2026
1 | Slant height l = √{7^2 + 24^2} = 25 cm
1 | Curved surface of the cylinder = 2 × [22/7] × 7 × 24 = 1056 cm^2
1 | Curved surface of the cone = [22/7] × 7 × 25 = 550 cm^2
1 | Area of the base = [22/7] × 7 × 7 = 154 cm^2
1 | Total = 1056 + 550 + 154 = 1760 cm^2
~ Three surfaces. The outside, the inside of the cone, and one flat base. Find the slant height first.
== statistics
-- 5 long cbse | The median of this data is 52.5 and the total frequency is 100. Classes 0-10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-90, 90-100 have frequencies 2, 5, x, 12, 17, 20, y, 9, 7, 4. Find x and y.
^ cbse 2018, 2022, 2026
1 | 76 + x + y = 100, so x + y = 24
1 | The median 52.5 is in the class 50-60. l = 50, f = 20, h = 10, cf = 36 + x
1 | 52.5 = 50 + [50 - (36 + x)/20] × 10
1 | 2.5 × 2 = 14 - x, so x = 9
1 | y = 24 - 9 = 15
~ Two unknowns, so you need two equations. The total gives the first one. The median formula gives the second one.
-- 3 short | Find the mode: classes 1-3, 3-5, 5-7, 7-9, 9-11 have frequencies 7, 8, 2, 2, 1.
^ ssc 2020, 2024, 2026; cbse 2018, 2019, 2020, 2022, 2023, 2024, 2025, 2026
1 | The highest frequency is 8, so the modal class is 3-5. l = 3, h = 2, f_1 = 8, f_0 = 7, f_2 = 2
1 | Mode = l + [f_1 - f_0/2f_1 - f_0 - f_2] × h = 3 + [1/16 - 9] × 2
1 | = 3 + [2/7] = 3.29
~ Find the class with the highest frequency. f zero is the one before it, and f two is the one after it. Put them in the formula.
! Write the formula first. It has a mark.
-- 3 draw ssc | How do you draw a histogram? Classes 10-20, 20-30, 30-40, 40-50 have frequencies 60, 80, 40, 20. | @histogram
^ ssc 2019, 2020, 2025, 2026
1 | Take the classes on the X-axis and the frequency on the Y-axis. Write the scale, like 1 cm = 10 units on both axes.
1 | Draw bars of the same width, with the heights 60, 80, 40 and 20, and no gaps between them.
1 | Write the names of the axes. If the first class doesn't start at 0, put a kink mark near the origin.
~ Bars touch each other in a histogram. The scale, the names and the bars all have marks. This came in four different years.
! No gaps between the bars. That is a bar graph, not a histogram.
-- 3 draw ssc | How do you draw a frequency polygon? Classes 0-10, 10-20, 20-30, 30-40 have frequencies 4, 9, 15, 6.
^ ssc 2023, 2024, 2026
1 | Find the class marks: 5, 15, 25, 35. Write the scale on both axes.
1 | Plot the points (5, 4), (15, 9), (25, 15), (35, 6) and join them with straight lines.
1 | Take one class before and one after, with frequency 0: (-5, 0) and (45, 0). Join the ends to them.
~ Use the middle of each class. Plot the points, and join them with a ruler. Then close the figure on the x axis at both ends.
! Join the ends to the X-axis. A polygon must be closed.
-- 3 short ssc | A school spent ₹30,000 on sports. In the pie diagram, football has an angle of 108° and kho-kho 60°. Find the money spent on each.
^ ssc 2019, 2020, 2023, 2024, 2025, 2026
1 | Money = [angle/360°] × total
1 | Football = [108/360] × 30000 = ₹9,000
1 | Kho-kho = [60/360] × 30000 = ₹5,000
~ The full circle is three hundred and sixty degrees, and it is all the money. So each part is its angle by three sixty, into the total. A pie diagram came in six different years.
== probability
-- 1 short | Which of these can't be a probability? [2/3], 15%, 1.5, 0.7
^ ssc 2021, 2022, 2025; cbse 2023, 2026
1 | 1.5, because a probability is never more than 1.
~ A probability is from zero to one. Fifteen percent is point one five, so it is fine. But one and a half is too big.
-- 2 short ssc | A die is rolled once. Find the probability of getting a prime number.
^ ssc 2019, 2021, 2022, 2026
1 | S = {1, 2, 3, 4, 5, 6}, n(S) = 6. A = {2, 3, 5}, n(A) = 3
1 | P(A) = [3/6] = [1/2]
~ Write the sample space, and then the event. The primes on a die are two, three and five. One is not prime.
! 1 is not a prime number.
-- 3 short | Two dice are thrown together. Find the probability that (i) the sum is 8 (ii) both show the same number (iii) the sum is less than 5.
^ ssc 2025; cbse 2023, 2024, 2025, 2026
1 | There are 36 outcomes. (i) (2,6), (3,5), (4,4), (5,3), (6,2): P = [5/36]
1 | (ii) (1,1), (2,2), ... (6,6): P = [6/36] = [1/6]
1 | (iii) (1,1), (1,2), (1,3), (2,1), (2,2), (3,1): P = [6/36] = [1/6]
~ Six into six is thirty six. Write the pairs, and count them. Two and six is different from six and two.
! Count (2,6) and (6,2) as two outcomes.
-- 3 short cbse | A bag has 5 red balls and some blue balls. The probability of a blue ball is double that of a red ball. How many blue balls are there?
^ cbse 2018, 2023, 2024, 2025, 2026
1 | Let there be x blue balls. The total is x + 5.
1 | P(blue) = [x/x + 5] and P(red) = [5/x + 5], and [x/x + 5] = 2 × [5/x + 5]
1 | x = 10. There are 10 blue balls.
~ Call the unknown number x. The total is x plus five. Write both probabilities, and use the word double.
-- 3 short cbse | Three coins are tossed together. Find the probability of getting (i) exactly two heads (ii) at least two heads.
^ cbse 2023, 2024, 2025, 2026
1 | S = {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}, 8 outcomes
1 | (i) HHT, HTH, THH: P = [3/8]
1 | (ii) HHH, HHT, HTH, THH: P = [4/8] = [1/2]
~ Three coins give eight outcomes. Write all of them. At least two means two or more, so three heads also counts.
-- 3 short ssc | A committee of 2 is to be made from 3 boys and 2 girls. Find the probability that it has (i) one boy and one girl (ii) at least one girl.
^ ssc 2023, 2025
1 | S = {B_1B_2, B_1B_3, B_2B_3, B_1G_1, B_1G_2, B_2G_1, B_2G_2, B_3G_1, B_3G_2, G_1G_2}, n(S) = 10
1 | (i) 6 of them have one boy and one girl: P = [6/10] = [3/5]
1 | (ii) 7 of them have a girl: P = [7/10]
~ Give each person a name, like B one and G one. Write all the pairs. There are ten. Then only count.
`;
