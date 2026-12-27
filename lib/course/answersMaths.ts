/** Exam questions with full answers, Class 10 maths. The format is explained in answers.ts. */
export default String.raw`
== real-numbers
-- 1 ar cbse | The number 6^n can never end with the digit 0, for any natural number n. > A number ends in 0 only when both 2 and 5 are among its prime factors.
^ cbse 2020, 2023, 2024, 2026
A
~ Six is two times three. There is no five in it, so no power of six can end in zero. The reason explains the assertion exactly.
-- 2 short | Find the HCF and LCM of 26 and 91 by prime factorisation.
1 | 26 = 2 × 13 and 91 = 7 × 13
1 | HCF = 13. LCM = 2 × 7 × 13 = 182
~ Break both numbers into primes. Thirteen is common to both, so it is the H C F. For the L C M, take every prime once: two, seven and thirteen.
! Check: HCF × LCM should equal the product of the numbers. 13 × 182 = 26 × 91 = 2366.
-- 2 short | Explain why 7 × 11 × 13 + 13 is a composite number.
1 | 7 × 11 × 13 + 13 = 13 × (7 × 11 + 1) = 13 × 78
1 | It has factors other than 1 and itself, such as 13. So it is composite.
~ Thirteen is in both parts, so take it out as common. Now the number is thirteen times seventy eight. A number with extra factors is called composite.
! Don't multiply it all out. The mark is for taking 13 common.
-- 3 short | Given that √3 is irrational, prove that 5 + 2√3 is irrational.
^ cbse 2024, 2025
1 | Suppose 5 + 2√3 is rational. Then 5 + 2√3 = [a/b], where a, b are integers and b ≠ 0.
1 | So 2√3 = [a/b] - 5, which gives √3 = [a - 5b/2b].
1 | The right side is rational, so √3 would be rational. But √3 is irrational. This is a contradiction. Hence 5 + 2√3 is irrational.
~ Assume the opposite, as always. Then keep root three alone on one side. The other side is only integers, so it is a fraction. Root three can't be a fraction, so our assumption was wrong.
! Use the given fact. You don't have to prove again that √3 is irrational.
-- 5 long | A sweet seller has 420 kaju barfis and 130 badam barfis. He wants to stack them so that each stack has the same number, with only one kind in a stack, and uses the fewest stacks. How many barfis go in each stack? How many stacks are there?
^ cbse 2024, 2025
1 | Fewest stacks means each stack is as large as possible. So we need the HCF of 420 and 130.
1 | 420 = 2^2 × 3 × 5 × 7
1 | 130 = 2 × 5 × 13
1 | HCF = 2 × 5 = 10. So there are 10 barfis in each stack.
1 | Stacks = [420/10] + [130/10] = 42 + 13 = 55
~ Look for the clue word. Largest equal groups means H C F. Things happening together again means L C M. Here we want the largest equal stacks, so we find the H C F, which is ten.
! Answer both questions. Many students stop at 10 and lose the last mark.
-- 4 case cbse | Morning walk
> Ritu and Priya walk around the same circular park every morning. Ritu takes 18 minutes for one round and Priya takes 12 minutes. They start together from the gate at 6:00 am and walk in the same direction.
& 1 | Should we use HCF or LCM to find when they meet again at the gate?
1 | LCM, because we want the first time that is a multiple of both 18 and 12.
& 1 | Write 18 and 12 as products of primes.
1 | 18 = 2 × 3^2 and 12 = 2^2 × 3
& 2 | At what time do they next meet at the gate, and how many rounds has each finished?
1 | LCM = 2^2 × 3^2 = 36 minutes. They meet at 6:36 am.
1 | Ritu: 36 ÷ 18 = 2 rounds. Priya: 36 ÷ 12 = 3 rounds.
~ They meet when both have finished full rounds. So we need a number that is in the table of eighteen and also in the table of twelve. The first such number is thirty six.

== polynomials
-- 1 ar cbse | The polynomial x^2 + 4 has no real zeroes. > The square of a real number is never negative.
A
~ For a zero, x squared would have to be minus four. But a square is never negative. So there is no real zero, and the reason tells us exactly why.
-- 2 short | Find a quadratic polynomial whose zeroes have sum -3 and product 2.
^ cbse 2020, 2023, 2025, 2026
1 | Polynomial = x^2 - (sum)x + (product)
1 | = x^2 - (-3)x + 2 = x^2 + 3x + 2
~ Write the formula first. Then put in the sum and the product. Minus of minus three becomes plus three.
! The sign of the middle term is where most marks are lost. Keep the bracket around -3.
-- 2 short | One zero of x^2 - 7x + k is 3. Find k and the other zero.
^ cbse 2023, 2024, 2025, 2026
1 | Put x = 3: 9 - 21 + k = 0, so k = 12
1 | Sum of zeroes = 7, so the other zero = 7 - 3 = 4
~ A zero makes the polynomial zero. So put three in place of x, and k comes out as twelve. The two zeroes add up to seven, so the other one is four.
-- 3 short | α and β are the zeroes of x^2 - 6x + 4. Find the value of α^2 + β^2.
^ cbse 2023, 2024, 2025, 2026
1 | α + β = 6 and αβ = 4
1 | α^2 + β^2 = (α + β)^2 - 2αβ
1 | = 36 - 8 = 28
~ Don't try to find alpha and beta. Take their sum and their product from the coefficients. Then use the square identity. Six squared is thirty six, minus two times four, gives twenty eight.
! Write the identity as a separate line. It carries its own mark.
-- 5 long | Find the zeroes of 2x^2 - 5x + 2 and check the relation with the coefficients. Then write a polynomial whose zeroes are double of these.
1 | 2x^2 - 5x + 2 = 2x^2 - 4x - x + 2 = (2x - 1)(x - 2)
1 | So the zeroes are [1/2] and 2.
1 | Sum = [1/2] + 2 = [5/2], and [-b/a] = [5/2]. They match.
1 | Product = [1/2] × 2 = 1, and [c/a] = [2/2] = 1. They match.
1 | New zeroes are 1 and 4: sum 5, product 4. The polynomial is x^2 - 5x + 4.
~ Split minus five x into minus four x and minus x. That gives the two brackets and the zeroes, half and two. Then compare the sum and product with the formulas. Double of half is one, and double of two is four, so make a new polynomial from one and four.
! "Check the relation" means show both the sum and the product, with both sides worked out.
-- 4 case cbse | The path of a ball
> Aman throws a ball from the ground. Its height in metres is p(x) = 6x - x^2, where x is the distance in metres along the ground from where he threw it.
& 1 | What is the shape of the path called?
1 | A parabola, because p(x) is a quadratic polynomial.
& 1 | Find the zeroes of p(x).
1 | 6x - x^2 = x(6 - x) = 0, so x = 0 and x = 6
& 2 | How far away does the ball land, and how high is it when x = 3?
1 | It lands where the height is 0 again: 6 m away.
1 | p(3) = 6 × 3 - 3^2 = 18 - 9 = 9. The height is 9 m.
~ The zeroes are the places where the height is zero. At zero metres he throws the ball. At six metres it lands. For the height at three metres, just put three in place of x.

== linear
-- 1 ar cbse | The pair x + y = 4 and 2x + 2y = 10 has no solution. > Two lines that cut each other at one point have no solution.
C
~ The first line is true, because the two lines are parallel. The second line is wrong. Lines that cut at one point have exactly one solution.
-- 1 short ssc | If 3x + y = 7 and x = 2, find y.
^ ssc 2022, 2023, 2026
1 | 3 × 2 + y = 7, so y = 7 - 6 = 1
~ Put two in place of x. Six plus y is seven, so y is one.
-- 2 short | Solve: x + y = 7 and x - y = 3.
^ ssc 2023, 2025, 2026
1 | Adding both: 2x = 10, so x = 5
1 | Put x = 5: 5 + y = 7, so y = 2. Solution: (5, 2)
~ Add the two equations and y goes away. So two x is ten, and x is five. Put it back to get y.
! Put your answer in the second equation to check: 5 - 2 = 3.
-- 2 short | For which value of k do x + 2y = 3 and 5x + ky = 7 have no solution?
^ cbse 2020, 2023, 2024, 2025, 2026
1 | For no solution: [a_1/a_2] = [b_1/b_2] ≠ [c_1/c_2]
1 | [1/5] = [2/k], so k = 10. Here [3/7] is not equal to [1/5], so k = 10 is right.
~ No solution means parallel lines. So the first two ratios must be equal, and the third must be different. One by five equals two by k, so k is ten.
-- 3 short | The digits of a two-digit number add up to 9. When the digits are reversed, the number becomes 27 more. Find the number.
^ cbse 2025
1 | Let the tens digit be x and the units digit be y. Then x + y = 9.
1 | 10y + x = 10x + y + 27, so 9y - 9x = 27 and y - x = 3
1 | Adding: 2y = 12, so y = 6 and x = 3. The number is 36.
~ A two digit number is ten times the first digit, plus the second digit. When we reverse it, the digits change places. That gives two easy equations. The number is thirty six, and reversed it is sixty three, which is twenty seven more.
! Write what x and y stand for. "Let…" is part of the first mark.
-- 5 long cbse | Solve graphically: x - y + 1 = 0 and 3x + 2y - 12 = 0. Write the corners of the triangle these lines make with the x-axis, and find its area.
^ cbse 2023, 2024, 2025, 2026
1 | For x - y + 1 = 0: points (0, 1), (2, 3), (-1, 0)
1 | For 3x + 2y - 12 = 0: points (0, 6), (2, 3), (4, 0)
1 | Plot the points and draw both lines on graph paper. They cut at (2, 3), so x = 2 and y = 3.
1 | The lines meet the x-axis at (-1, 0) and (4, 0). Corners: (2, 3), (-1, 0), (4, 0).
1 | Base = 5 and height = 3. Area = [1/2] × 5 × 3 = 7.5 square units
~ Make a small table for each line and take three points. Plot them, and join them with a ruler. The point where the lines cross is the answer. For the triangle, the base lies on the x axis, from minus one to four, so it is five long.
! Write the scale on the graph, and the equation along each line. Use a sharp pencil.
-- 4 long ssc | A father is three times as old as his son. After 12 years he will be twice as old as his son. Find their present ages.
^ ssc 2022, 2025
1 | Let the father's age be x years and the son's age be y years. Then x = 3y. (1)
1 | After 12 years: x + 12 = 2(y + 12), so x - 2y = 12. (2)
1 | Put x = 3y in (2): 3y - 2y = 12, so y = 12
1 | x = 3 × 12 = 36. The father is 36 years old and the son is 12 years old.
~ Make one equation for today and one for twelve years later. Remember that both of them grow older by twelve. Then put three y in place of x.
! Add 12 to both ages, not only to the father's.
-- 4 case cbse | Auto fare
> In a city, an auto-rickshaw charges a fixed amount plus a rate for every kilometre. Neha paid ₹105 for 10 km. Imran paid ₹155 for 15 km. Take the fixed charge as ₹x and the rate as ₹y per km.
& 1 | Write the two equations.
1 | x + 10y = 105 and x + 15y = 155
& 1 | Find the rate for one kilometre.
1 | Subtracting: 5y = 50, so y = 10. The rate is ₹10 per km.
& 2 | How much will a trip of 25 km cost?
1 | x = 105 - 100 = 5, so the fixed charge is ₹5.
1 | Cost = 5 + 25 × 10 = 255. The trip costs ₹255.
~ The extra five kilometres cost fifty rupees more. So one kilometre costs ten rupees. The fixed charge is what is left, five rupees. Now any distance is easy.
-- 2 activity ssc | Complete the activity to solve x + y = 6 and x - y = 4.
0 | Adding the two equations:
0.5 | 2x = <10>
0.5 | x = <5>
0.5 | Put x in the first equation: <5> + y = 6
0.5 | y = <1>
~ In an activity, the steps are already there. Read the line before the box and the line after it. They tell you what goes in.
-- 3 activity ssc | Complete the activity to solve [4/x] + [5/y] = 7 and [3/x] + [4/y] = 5.
0.5 | Put [1/x] = m and [1/y] = n. Then 4m + 5n = <7>
0.5 | and 3m + 4n = <5>
0.5 | Multiply the first by 4 and the second by 5: 16m + 20n = <28> and 15m + 20n = 25
0.5 | Subtracting: m = <3>
0.5 | 4 × 3 + 5n = 7, so n = <-1>
0.5 | x = [1/m] = <[1/3]> and y = [1/n] = -1
~ One by x looks difficult, so we give it an easy name, m. Then it becomes a normal pair of equations. At the end, don't forget to turn m and n back into x and y.

== cramer
-- 1 short | Find the value of det{3,2;4,5}.
^ ssc 2020, 2021, 2022, 2023, 2025
1 | 3 × 5 - 2 × 4 = 15 - 8 = 7
~ Multiply cross. First the left top with the right bottom, minus the other two.
-- 1 short | D = 5 and D_x = 15. Find x.
^ ssc 2020, 2022, 2025, 2026
1 | x = [D_x/D] = [15/5] = 3
~ In Cramer's rule, x is D x divided by D.
-- 2 short | Find the value of det{5,-2;-3,1}.
1 | = 5 × 1 - (-2) × (-3)
1 | = 5 - 6 = -1
~ Write the signs in brackets. Minus two times minus three is plus six. And there is one more minus in front, so it is five minus six.
! Minus times minus is where this goes wrong. Always use brackets.
-- 2 short | If det{4,2;k,3} = 2, find k.
^ ssc 2019
1 | 4 × 3 - 2 × k = 2, so 12 - 2k = 2
1 | 2k = 10, so k = 5
~ Open the determinant first. Twelve minus two k equals two. So two k is ten.
-- 3 short | Solve by Cramer's rule: 3x - 4y = 10 and 4x + 3y = 5.
^ ssc 2023, 2024, 2025, 2026
1 | D = det{3,-4;4,3} = 9 + 16 = 25
1 | D_x = det{10,-4;5,3} = 30 + 20 = 50 and D_y = det{3,10;4,5} = 15 - 40 = -25
1 | x = [50/25] = 2 and y = [-25/25] = -1. Solution: (2, -1)
~ D has the numbers with x and y. For D x, the x numbers go out and the answers come in. For D y, the y numbers go out and the answers come in. Then divide each one by D.
! Keep the constants on the right side before you start.
-- 4 long | Solve by Cramer's rule: 6x - 4y = -12 and 8x - 3y + 2 = 0.
1 | Write both in the form ax + by = c: 6x - 4y = -12 and 8x - 3y = -2
1 | D = det{6,-4;8,-3} = -18 + 32 = 14
1 | D_x = det{-12,-4;-2,-3} = 36 - 8 = 28 and D_y = det{6,-12;8,-2} = -12 + 96 = 84
1 | x = [28/14] = 2 and y = [84/14] = 6. Solution: (2, 6)
~ The second equation is a small trap. Plus two must go to the other side, and it becomes minus two. After that, it is the same three determinants.
! If a constant is on the left, move it first and change its sign.
-- 2 activity | Complete the activity to find x, if x + y = 5 and 2x + 3y = 12.
1 | D = det{1,1;2,3} = (1 × <3>) - (1 × <2>) = 1
0.5 | D_x = det{5,1;12,3} = 15 - 12 = <3>
0.5 | x = [D_x/D] = <3>
~ Look at the numbers inside the bars. Multiply cross, and fill the boxes one by one.

== quadratic
-- 1 ar cbse | The equation x^2 + x + 1 = 0 has no real roots. > When b^2 - 4ac is less than 0, a quadratic equation has no real roots.
A
~ Here b squared minus four {a} c is one minus four, which is minus three. It is less than zero, so there are no real roots. The reason explains it.
-- 1 short ssc | Write x(x + 3) = 10 in the standard form.
^ ssc 2023, 2025, 2026
1 | x^2 + 3x - 10 = 0
~ Open the bracket, and bring everything to one side. Standard form always ends with equal to zero.
-- 2 short | Solve by factorisation: x^2 - 3x - 10 = 0.
^ ssc 2019, 2020, 2022, 2024, 2025, 2026
1 | x^2 - 5x + 2x - 10 = 0, so (x - 5)(x + 2) = 0
1 | x = 5 or x = -2
~ Find two numbers that multiply to minus ten and add to minus three. They are minus five and plus two. Then each bracket gives one answer.
! Write both roots, with "or" between them.
-- 2 short | Find k if 2x^2 + kx + 8 = 0 has equal roots.
^ cbse 2019, 2020, 2022, 2023, 2024, 2025, 2026
1 | For equal roots b^2 - 4ac = 0, so k^2 - 4 × 2 × 8 = 0
1 | k^2 = 64, so k = 8 or k = -8
~ Equal roots means the part under the root sign is zero. So k squared is sixty four. A square has two roots, so k is plus eight or minus eight.
! Don't forget the minus value.
-- 3 short | The sum of the squares of two consecutive natural numbers is 113. Find the numbers.
^ cbse 2020, 2023, 2024, 2025, 2026
1 | Let the numbers be x and x + 1. Then x^2 + (x + 1)^2 = 113
1 | 2x^2 + 2x - 112 = 0, so x^2 + x - 56 = 0
1 | (x + 8)(x - 7) = 0. A natural number can't be -8, so x = 7. The numbers are 7 and 8.
~ Consecutive means one after the other, like seven and eight. So call them x and x plus one. Square both and add. At the end, throw away the negative answer, and say why.
! Always write why you reject a root. It is part of the last mark.
-- 5 long cbse | A train travels 360 km at a steady speed. If the speed were 5 km/h more, it would take 1 hour less. Find the speed of the train.
^ cbse 2019, 2023, 2024, 2025, 2026
1 | Let the speed be x km/h. Time taken = [360/x] hours.
1 | At the new speed the time is [360/x + 5] hours. So [360/x] - [360/x + 5] = 1
1 | 360(x + 5) - 360x = x(x + 5), so x^2 + 5x - 1800 = 0
1 | (x + 45)(x - 40) = 0, so x = -45 or x = 40
1 | Speed can't be negative. So the speed of the train is 40 km/h.
~ Time is distance by speed. The slower time minus the faster time is one hour. Make one equation, clear the fractions, and you get a quadratic. Check it: at forty it takes nine hours, and at forty five it takes eight hours. Correct!
! The slower train takes more time, so its time comes first in the subtraction.
-- 4 long ssc | Pintu takes 6 days more than Nishu to finish a piece of work. Together they finish it in 4 days. In how many days can each finish it alone?
1 | Let Nishu take x days. Then Pintu takes (x + 6) days.
1 | Work in one day: [1/x] + [1/x + 6] = [1/4]
1 | 4(2x + 6) = x(x + 6), so x^2 - 2x - 24 = 0 and (x - 6)(x + 4) = 0
1 | Days can't be negative, so x = 6. Nishu takes 6 days and Pintu takes 12 days.
~ If you finish a work in x days, then in one day you do one by x of it. Add both people's one day work. Together it is one fourth. The rest is a normal quadratic.
-- 4 case cbse | A new school garden
> A school is making a rectangular garden. Its length is 4 m more than its breadth. The area is 96 square metres. Take the breadth as x metres.
& 1 | Write the length in terms of x.
1 | Length = (x + 4) m
& 1 | Write a quadratic equation for the area.
1 | x(x + 4) = 96, so x^2 + 4x - 96 = 0
& 2 | Find the length and breadth of the garden.
1 | (x + 12)(x - 8) = 0, so x = 8, because a length can't be negative.
1 | Breadth = 8 m and length = 12 m
~ Area is length into breadth. So x times x plus four is ninety six. Two numbers with the difference four and the product ninety six are twelve and eight.
-- 2 activity ssc | Complete the activity to decide the nature of the roots of x^2 + 2x - 9 = 0.
^ ssc 2023
0.5 | Here a = 1, b = 2, c = <-9>
0.5 | b^2 - 4ac = 2^2 - 4 × 1 × (-9) = 4 + <36>
0.5 | = <40>, which is more than 0
0.5 | So the roots are real and <unequal>.
~ Nature of roots only asks what kind they are. You don't have to find them. More than zero means real and unequal. Zero means real and equal. Less than zero means not real.
-- 3 activity ssc | Complete the activity to form a quadratic equation whose roots are 4 and -3.
^ ssc 2019, 2024, 2025, 2026
0 | Let α = 4 and β = -3.
0.5 | α + β = 4 + (-3) = <1>
0.5 | αβ = 4 × (-3) = <-12>
1 | The equation is x^2 - (<α + β>)x + <αβ> = 0
1 | x^2 - <x> - <12> = 0
~ Only two things are needed, the sum of the roots and their product. Put them in the formula, and be careful with the signs.

== ap
-- 1 ar cbse | The 10th term of 5, 8, 11, ... is 35. > The nth term of an AP is a_n = a + (n - 1)d.
D
~ Check it with the formula. Five plus nine times three is thirty two, not thirty five. So the assertion is wrong, but the formula in the reason is right.
-- 1 short ssc | Find the common difference of 10, 7, 4, 1, ...
^ ssc 2019, 2020, 2022, 2023, 2025, 2026
1 | d = 7 - 10 = -3
~ Second term minus the first term. The numbers are getting smaller, so d is negative.
-- 1 short ssc | Write the first four terms of the AP with a = 4 and d = -3.
^ ssc 2022, 2023, 2025
1 | 4, 1, -2, -5
~ Start at four, and keep taking away three.
-- 2 short | Which term of the AP 3, 8, 13, ... is 78?
^ ssc 2019, 2025; cbse 2022, 2023, 2024, 2026
1 | a = 3, d = 5, a_n = 78: 3 + (n - 1) × 5 = 78
1 | (n - 1) × 5 = 75, so n - 1 = 15 and n = 16. It is the 16th term.
~ We know the term, and we want its place. So n is unknown. Take away three, divide by five, and add one.
! Don't stop at n - 1 = 15. Add the 1.
-- 2 short | How many two-digit numbers are divisible by 3?
^ ssc 2026; cbse 2022, 2025
1 | The numbers are 12, 15, 18, ..., 99. So a = 12, d = 3, a_n = 99
1 | 99 = 12 + (n - 1) × 3, so n - 1 = 29 and n = 30
~ Find the first one and the last one. The first is twelve, the last is ninety nine, and the gap is three. Now it is a simple nth term question.
-- 3 short | The 3rd term of an AP is 12 and its 50th term is 106. Find the 29th term.
^ cbse 2022, 2023, 2025, 2026
1 | a + 2d = 12 and a + 49d = 106
1 | Subtracting: 47d = 94, so d = 2 and a = 12 - 4 = 8
1 | a_29 = 8 + 28 × 2 = 64
~ Write each given term as an equation. Subtract them, and {a} disappears. Once you have {a} and d, you can find any term you like.
-- 5 long cbse | How many terms of the AP 9, 17, 25, ... must be taken to give a sum of 636?
^ cbse 2023, 2024, 2026
1 | a = 9, d = 17 - 9 = 8, S_n = 636
1 | S_n = [n/2][2a + (n - 1)d], so 636 = [n/2](18 + (n - 1) × 8)
1 | 636 = n(4n + 5), so 4n^2 + 5n - 636 = 0
1 | (4n + 53)(n - 12) = 0, so n = 12 or n = [-53/4]
1 | The number of terms can't be negative or a fraction. So n = 12.
~ This is a sum question, because it says sum. Put everything in the sum formula, and only n is left. It becomes a quadratic. The number of terms must be a whole number, so the answer is twelve.
! Write the formula before putting in the numbers. Even if the sum goes wrong, you keep that mark.
-- 4 long ssc | A man repays a loan of ₹3,250. He pays ₹20 in the first month and then increases the payment by ₹15 every month. How many months will he take?
^ ssc 2020, 2025, 2026
1 | The payments 20, 35, 50, ... form an AP with a = 20 and d = 15. S_n = 3250.
1 | [n/2](40 + (n - 1) × 15) = 3250, so 15n^2 + 25n - 6500 = 0
1 | Dividing by 5: 3n^2 + 5n - 1300 = 0, so (3n + 65)(n - 20) = 0
1 | n can't be negative, so n = 20. He will take 20 months.
~ The payment grows by the same amount every month, so it is an A P. The whole loan is the sum. Divide the equation by five to make the numbers small. Then factorise it.
-- 4 case cbse | Seats in a hall
> A school hall has 20 seats in the first row, 22 in the second row, 24 in the third row, and so on. There are 15 rows in all.
& 1 | What is the common difference of this AP?
1 | d = 22 - 20 = 2
& 1 | How many seats are in the 10th row?
1 | a_10 = 20 + 9 × 2 = 38
& 2 | How many seats does the hall have in all?
1 | S_15 = [15/2](2 × 20 + 14 × 2)
1 | = [15/2] × 68 = 510 seats
~ One row means one term. All the rows together means the sum. So for the tenth row use the term formula, and for the full hall use the sum formula.
-- 2 activity ssc | Complete the activity to find the 19th term of 7, 13, 19, 25, ...
^ ssc 2019, 2022, 2024, 2025
0.5 | a = <7>
0.5 | d = 13 - 7 = <6>
0.5 | t_19 = a + (19 - 1)d = 7 + <108>
0.5 | = <115>
~ Eighteen times six is one hundred and eight. Add the first term, seven.
-- 3 activity ssc | Complete the activity to find the sum of all numbers from 1 to 140 that are divisible by 4.
0.5 | The numbers are 4, 8, 12, ..., 140. So a = <4>
0.5 | d = <4>
0.5 | t_n = <140>
0.5 | 140 = 4 + (n - 1) × 4, so n = <35>
0.5 | S_n = [n/2](first term + last term) = [35/2](4 + <140>)
0.5 | = <2520>
~ These numbers are the table of four. When you know the first and the last term, use the short formula. Half of n, times first plus last.

== finance
-- 1 short | The rate of GST on a product is 18%. What is the rate of CGST?
^ ssc 2019, 2020, 2023, 2026
1 | CGST is half of GST, so it is 9%.
~ In one state, G S T is shared equally by the centre and the state.
-- 1 short | A share has a face value of ₹100 and is sold at a premium of ₹40. What is its market value?
1 | MV = FV + premium = 100 + 40 = ₹140
~ Premium means extra. So the market price is more than the printed price.
-- 2 short | The taxable value of a mixer is ₹4,000 and the GST rate is 18%. Find the CGST and the SGST.
^ ssc 2023, 2026
1 | GST = 4000 × [18/100] = ₹720
1 | CGST = SGST = [720/2] = ₹360
~ First find the full tax. Then cut it into two equal halves.
-- 2 short | The market value of a share is ₹200. The brokerage is 0.3%. Find the purchase price of one share.
^ ssc 2024, 2025
1 | Brokerage = 200 × [0.3/100] = ₹0.60
1 | Purchase price = 200 + 0.60 = ₹200.60
~ When you buy, you pay the broker extra, so add. When you sell, the broker takes his part out, so subtract.
! Buying: add the brokerage. Selling: subtract it.
-- 3 short | A share has FV ₹100 and MV ₹120. The company gives a dividend of 7%. Find the rate of return on the investment.
^ ssc 2020, 2025
1 | Dividend on one share = 7% of FV = 100 × [7/100] = ₹7
1 | Rate of return = [dividend/MV] × 100 = [7/120] × 100
1 | = 5.83%
~ Dividend is always counted on the face value, the printed price. But you paid the market price. So the real return is seven rupees on one hundred and twenty.
! Dividend uses FV. Return uses MV. Don't mix them.
-- 4 long | A dealer buys a fridge for a taxable value of ₹20,000 and sells it for a taxable value of ₹24,000. The GST rate is 18%. Find the input tax, the output tax, the GST payable, and the CGST and SGST payable.
1 | Input tax (ITC) = 20000 × [18/100] = ₹3,600
1 | Output tax = 24000 × [18/100] = ₹4,320
1 | GST payable = output tax - ITC = 4320 - 3600 = ₹720
1 | CGST payable = SGST payable = [720/2] = ₹360
~ The dealer paid tax while buying, and collected tax while selling. He gives the government only the difference. Then half goes to the centre and half to the state.
-- 2 activity | A shopkeeper collected ₹7,500 as output tax and paid ₹5,500 as input tax. Complete the activity.
0.5 | GST payable = output tax - <ITC>
0.5 | = 7500 - 5500 = ₹<2000>
0.5 | CGST payable = ₹<1000>
0.5 | SGST payable = ₹<1000>
~ I T C means input tax credit. It is the tax he has already paid, so it is taken away.
-- 3 activity | Mr. Rao buys 100 shares at MV ₹45 with 2% brokerage. GST on brokerage is 18%. Complete the activity to find the total cost.
^ ssc 2024, 2025, 2026
0.5 | Cost of 100 shares at MV = 100 × 45 = ₹<4500>
0.5 | Brokerage on one share = 45 × [2/100] = ₹<0.90>
0.5 | Total brokerage = ₹<90>
0.5 | GST on brokerage = 90 × [18/100] = ₹<16.20>
1 | Total cost = 4500 + <90> + 16.20 = ₹<4606.20>
~ G S T is charged only on the brokerage, not on the full price of the shares. Then add all three amounts.
! GST is on the brokerage only.

== triangles
-- 1 ar cbse | All similar triangles are congruent. > Similar triangles have equal corresponding angles.
D
~ Similar means same shape. Congruent means same shape and also same size. So the assertion is wrong. The reason is a true fact.
-- 1 short ssc | ∆ABC ∼ ∆PQR. If ∠A = 47° and ∠Q = 83°, find ∠C.
^ ssc 2019, 2022, 2025
1 | ∠B = ∠Q = 83°, so ∠C = 180° - 47° - 83° = 50°
~ In similar triangles, the angles match in order. B matches Q. Then the three angles add up to one hundred and eighty.
-- 2 short | In ∆ABC, DE ∥ BC. AD = x, DB = x - 2, AE = x + 2 and EC = x - 1. Find x. | @bpt
^ ssc 2020, 2025; cbse 2023, 2024, 2025, 2026
1 | By the basic proportionality theorem: [AD/DB] = [AE/EC], so [x/x - 2] = [x + 2/x - 1]
1 | x(x - 1) = (x + 2)(x - 2), so x^2 - x = x^2 - 4 and x = 4
~ A parallel line cuts both sides in the same ratio. Write that ratio, cross multiply, and x squared cancels from both sides.
! Name the theorem. The examiner looks for it.
-- 2 short | A pole 6 m high casts a shadow 4 m long. At the same time a tower casts a shadow 28 m long. Find the height of the tower.
^ cbse 2024, 2025
1 | The sun's rays make equal angles, so the two triangles are similar: [h/6] = [28/4]
1 | h = 6 × 7 = 42 m
~ At the same time of the day, height and shadow keep the same ratio. The tower's shadow is seven times longer. So the tower is seven times taller.
-- 3 short | ABCD is a trapezium with AB ∥ DC. Its diagonals meet at O. Prove that [OA/OC] = [OB/OD].
^ ssc 2024; cbse 2025
1 | In ∆AOB and ∆COD: ∠OAB = ∠OCD (alternate angles, AB ∥ DC)
1 | ∠AOB = ∠COD (vertically opposite angles). So ∆AOB ∼ ∆COD by AA.
1 | Corresponding sides are in proportion, so [OA/OC] = [OB/OD]. Hence proved.
~ Find the two triangles that look like a bow tie. Two pairs of angles are equal, so the triangles are similar. Then the sides are in the same ratio, and that is what we want.
! Write the reason for each step in brackets. Reasons carry marks.
-- 5 long cbse | State and prove the basic proportionality theorem. | @bpt
^ cbse 2020, 2023, 2024, 2025, 2026
1 | Statement: If a line parallel to one side of a triangle cuts the other two sides, it divides them in the same ratio.
1 | Given: ∆ABC with DE ∥ BC. To prove: [AD/DB] = [AE/EC]. Join BE and CD. Draw EN ⊥ AB and DM ⊥ AC.
1 | [ar(ADE)/ar(BDE)] = [AD × EN/DB × EN] = [AD/DB]. (1)
1 | [ar(ADE)/ar(CDE)] = [AE × DM/EC × DM] = [AE/EC]. (2)
1 | ∆BDE and ∆CDE are on the same base DE and between the parallels DE and BC, so ar(BDE) = ar(CDE). From (1) and (2), [AD/DB] = [AE/EC].
~ The idea is simple. Compare areas. The small triangle on top and the one beside it have the same height, so their areas are in the ratio of their bases. Do this on the left side and on the right side. The two lower triangles have equal areas, so both ratios are equal.
! Draw the figure first, with BE and CD joined. Statement and figure together are easy marks.
-- 4 case cbse | Measuring a building
> Meena is 1.5 m tall. One afternoon her shadow is 2 m long. At the same time, the shadow of her school building is 24 m long.
& 1 | Why are the two triangles made by the heights and shadows similar?
1 | Both have a right angle, and the sun's rays make the same angle with the ground. So they are similar by AA.
& 1 | What is the ratio of Meena's shadow to the building's shadow?
1 | 2 : 24 = 1 : 12
& 2 | Find the height of the building.
1 | [1.5/h] = [2/24] = [1/12]
1 | h = 1.5 × 12 = 18 m
~ The building's shadow is twelve times longer than Meena's. So the building is twelve times taller than Meena. That is the whole idea of similar triangles.
-- 2 activity ssc | In ∆MNP, NQ bisects ∠N. MN = 5, PN = 7 and MQ = 2.5. Complete the activity to find QP.
^ ssc 2025, 2026
0.5 | By the angle bisector theorem: [MN/PN] = [MQ/<QP>]
0.5 | [5/7] = [<2.5>/QP]
0.5 | QP = [<7> × 2.5/5]
0.5 | QP = <3.5>
~ The line that cuts an angle in half also cuts the opposite side. It cuts it in the ratio of the other two sides.
-- 3 activity ssc | In ∆ABC, ray BD bisects ∠ABC and meets AC at D. AB = 8, BC = 12 and AD = 4. Complete the activity to find DC.
^ ssc 2025, 2026
1 | [AB/BC] = [AD/<DC>]   (angle bisector theorem)
1 | [8/12] = [<4>/DC]
0.5 | 8 × DC = <48>
0.5 | DC = <6>
~ The line that cuts the angle into two equal parts cuts the opposite side in the ratio of the other two sides. So eight is to twelve is the same as four is to D C. Cross multiply, and you get six.
! Match the sides in the correct order. AB goes with AD, and BC goes with DC.

== similar-areas
-- 1 short | The corresponding sides of two similar triangles are in the ratio 3 : 5. What is the ratio of their areas?
^ ssc 2020, 2024, 2025, 2026
1 | 3^2 : 5^2 = 9 : 25
~ For areas, square the ratio of the sides.
-- 2 short | The areas of two similar triangles are 225 cm^2 and 81 cm^2. A side of the smaller triangle is 12 cm. Find the matching side of the bigger one.
1 | Ratio of areas = ratio of squares of sides: [225/81] = [x^2/12^2], so [x/12] = [15/9]
1 | x = [15 × 12/9] = 20 cm
~ Take the square root of both sides, so the big numbers become small. Fifteen by nine. Then find x.
! Take square roots early. Don't multiply 225 by 144.
-- 2 short | One triangle has base 9 cm and height 5 cm. Another has base 10 cm and height 6 cm. Find the ratio of their areas.
1 | [A_1/A_2] = [b_1 × h_1/b_2 × h_2] = [9 × 5/10 × 6]
1 | = [45/60] = [3/4], so the ratio is 3 : 4
~ The half in the area formula cancels. So only base into height matters.
-- 3 short | In ∆ABC, D is on BC with BD = 4 cm and DC = 6 cm. The area of ∆ABC is 50 cm^2. Find the area of ∆ABD. | @common-height
1 | ∆ABD and ∆ABC have the same height from A, so their areas are in the ratio of their bases.
1 | [A(ABD)/A(ABC)] = [BD/BC] = [4/10]
1 | A(ABD) = [4/10] × 50 = 20 cm^2
~ Both triangles have their top at {a}, so the height is the same. Then a bigger base simply means a bigger area. BC is the full base, four plus six, which is ten.
! The base of ∆ABC is 10, not 6.
-- 4 long | Prove that the ratio of the areas of two similar triangles equals the ratio of the squares of their corresponding sides.
1 | Given: ∆ABC ∼ ∆PQR. To prove: [A(ABC)/A(PQR)] = [BC^2/QR^2]. Draw AD ⊥ BC and PS ⊥ QR.
1 | [A(ABC)/A(PQR)] = [BC × AD/QR × PS] = [BC/QR] × [AD/PS]. (1)
1 | In ∆ABD and ∆PQS: ∠B = ∠Q and ∠D = ∠S = 90°. So they are similar by AA, and [AD/PS] = [AB/PQ] = [BC/QR]. (2)
1 | From (1) and (2): [A(ABC)/A(PQR)] = [BC/QR] × [BC/QR] = [BC^2/QR^2]. Hence proved.
~ Area is base times height. The bases are in some ratio, and the heights are in the same ratio, because the triangles are similar. So the same ratio is multiplied two times. That is why it becomes a square.
! Draw both triangles with their heights before you start writing.
-- 3 activity | ∆ABC ∼ ∆PQR. A(ABC) = 81, A(PQR) = 121 and BC = 6.3. Complete the activity to find QR.
^ ssc 2021
0.5 | [A(ABC)/A(PQR)] = [BC^2/<QR^2>]
0.5 | [81/121] = [<6.3>^2/QR^2]
1 | Taking square roots: [<9>/<11>] = [6.3/QR]
0.5 | QR = [6.3 × <11>/9]
0.5 | QR = <7.7>
~ Area ratio is the square of the side ratio. Take square roots, and it becomes a simple proportion.

== pythagoras
-- 1 short | Is (7, 24, 25) a Pythagorean triplet?
^ ssc 2019, 2020, 2021, 2024, 2025, 2026
1 | 7^2 + 24^2 = 49 + 576 = 625 = 25^2. Yes, it is.
~ Square the two smaller numbers and add them. If you get the square of the biggest one, it is a triplet.
-- 2 short | In a 30°-60°-90° triangle the hypotenuse is 14 cm. Find the other two sides.
^ ssc 2019, 2023, 2025, 2026
1 | Side opposite 30° = [1/2] × 14 = 7 cm
1 | Side opposite 60° = [√3/2] × 14 = 7√3 cm
~ In this triangle, the shortest side is always half of the hypotenuse. The other side is root three times the shortest one.
-- 2 short | A ladder 10 m long reaches a window 8 m above the ground. How far is its foot from the wall?
1 | The ladder is the hypotenuse: 10^2 = 8^2 + x^2
1 | x^2 = 100 - 64 = 36, so x = 6 m
~ The wall, the ground and the ladder make a right angled triangle. The ladder is the longest side. So subtract the squares.
! The ladder is always the hypotenuse. Subtract, don't add.
-- 3 short | In a right-angled triangle, the altitude to the hypotenuse divides it into parts of 4 cm and 9 cm. State the theorem of geometric mean and find the altitude. | @altitude
^ ssc 2019, 2020, 2025, 2026
1 | Theorem: the altitude to the hypotenuse is the geometric mean of the two parts of the hypotenuse.
1 | h^2 = 4 × 9 = 36
1 | h = 6 cm
~ Drop a line from the right angle to the longest side. The square of that line equals the product of the two parts. Four nines are thirty six, and the root is six.
-- 4 long | Prove the theorem of Pythagoras using similar triangles. | @altitude
^ ssc 2025
1 | Given: ∆ABC with ∠B = 90°. To prove: AC^2 = AB^2 + BC^2. Draw BD ⊥ AC, with D on AC.
1 | ∆ADB ∼ ∆ABC, because ∠A is common and both have a right angle. So [AD/AB] = [AB/AC] and AB^2 = AD × AC. (1)
1 | ∆BDC ∼ ∆ABC in the same way, using ∠C. So [DC/BC] = [BC/AC] and BC^2 = DC × AC. (2)
1 | Adding (1) and (2): AB^2 + BC^2 = AC × (AD + DC) = AC × AC = AC^2. Hence proved.
~ Drop one line from the right angle, and you get two small triangles. Each small triangle is similar to the big one. Each similarity gives one square. Add the two squares, and you get the square of the hypotenuse.
! Learn it as three moves: draw the altitude, write two similarities, add.
-- 2 activity | In ∆ABC, M is the midpoint of BC. AB^2 + AC^2 = 290 and AM = 8. Complete the activity to find BC.
^ ssc 2019, 2023, 2024
0.5 | By Apollonius theorem: 290 = 2 × <64> + 2BM^2
0.5 | BM^2 = <81>
0.5 | BM = <9>
0.5 | BC = 2 × BM = <18>
~ Apollonius theorem is for a median. Sum of the squares of two sides is two times the median squared, plus two times half the base squared.

== coordinate
-- 1 ar cbse | The point (3, 4) is 5 units away from the origin. > The distance of a point (x, y) from the origin is √{x^2 + y^2}.
A
~ Nine plus sixteen is twenty five, and its root is five. The formula in the reason is exactly what we used.
-- 1 short ssc | A line makes an angle of 45° with the positive direction of the x-axis. Find its slope.
^ ssc 2024, 2025, 2026
1 | Slope = tan 45° = 1
~ Slope is just tan of the angle.
-- 2 short | Find the distance between A(2, 3) and B(4, 1).
^ ssc 2021, 2026; cbse 2018, 2019, 2020, 2023, 2024, 2025, 2026
1 | AB = √{(4 - 2)^2 + (1 - 3)^2} = √{4 + 4}
1 | = √8 = 2√2 units
~ Difference of the x values, squared. Difference of the y values, squared. Add them, and take the root. A square is never negative, so minus two squared is plus four.
! Leave the answer as 2√2 and write "units".
-- 2 short | Find the midpoint of the line joining (2, -3) and (8, 5).
^ ssc 2020, 2023, 2025, 2026; cbse 2023, 2024, 2025
1 | Midpoint = ([x_1 + x_2/2], [y_1 + y_2/2]) = ([2 + 8/2], [-3 + 5/2])
1 | = (5, 1)
~ The middle point is the average. Average the x values, then average the y values.
-- 3 short | In what ratio does the point (-4, 6) divide the line joining A(-6, 10) and B(3, -8)?
^ cbse 2023, 2024, 2026
1 | Let the ratio be k : 1. By the section formula, [3k - 6/k + 1] = -4
1 | 3k - 6 = -4k - 4, so 7k = 2 and k = [2/7]
1 | The ratio is 2 : 7.
~ When the ratio is unknown, call it k is to one. Then use only the x values, and solve for k. You can check your answer with the y values.
! Write the final answer as 2 : 7, not only as k = 2/7.
-- 5 long cbse | Show that A(1, 7), B(4, 2), C(-1, -1) and D(-4, 4) are the corners of a square.
1 | AB = √{3^2 + (-5)^2} = √34 and BC = √{(-5)^2 + (-3)^2} = √34
1 | CD = √{(-3)^2 + 5^2} = √34 and DA = √{5^2 + 3^2} = √34
1 | So all four sides are equal.
1 | AC = √{(-2)^2 + (-8)^2} = √68 and BD = √{(-8)^2 + 2^2} = √68. The diagonals are equal.
1 | All sides are equal and both diagonals are equal. So ABCD is a square.
~ Four equal sides is not enough, because a rhombus also has that. So we must also show that the two diagonals are equal. Six distances in all, and then one full sentence at the end.
! Don't forget the diagonals. Without them you have only shown a rhombus.
-- 4 long ssc | Show that P(1, -2), Q(5, 2), R(3, -1) and S(-1, -5) are the corners of a parallelogram.
^ ssc 2020, 2025
1 | Slope of PQ = [2 - (-2)/5 - 1] = [4/4] = 1 and slope of RS = [-5 - (-1)/-1 - 3] = [-4/-4] = 1
1 | So PQ ∥ RS, because the slopes are equal.
1 | Slope of QR = [-1 - 2/3 - 5] = [-3/-2] = [3/2] and slope of PS = [-5 - (-2)/-1 - 1] = [-3/-2] = [3/2]
1 | So QR ∥ PS. Both pairs of opposite sides are parallel, so PQRS is a parallelogram.
~ Parallel lines have equal slopes. So find four slopes, and show that opposite sides match. Then say it in one sentence.
-- 4 case cbse | A map of the town
> On a town map, Rohan's house is at H(1, 1), the school is at S(4, 5) and the library is at L(7, 1). One unit on the map is 1 km.
& 1 | How far is the school from Rohan's house?
1 | HS = √{3^2 + 4^2} = √25 = 5 km
& 1 | A shop is exactly halfway between the house and the library. Where is it?
1 | ([1 + 7/2], [1 + 1/2]) = (4, 1)
& 2 | Is the school nearer to the house or to the library? What kind of triangle is HSL?
1 | SL = √{3^2 + (-4)^2} = √25 = 5 km. The school is equally far from both.
1 | HS = SL, so ∆HSL is isosceles.
~ Use the distance formula two times. Both answers are five, so the school is in the middle of them. Two equal sides make an isosceles triangle.
-- 2 activity ssc | Complete the activity to find the slope of the line through A(2, 3) and B(4, 7).
^ ssc 2019, 2020, 2024, 2025
1 | Slope = [y_2 - y_1/x_2 - x_1] = [<7> - 3/4 - <2>]
0.5 | = [<4>/2]
0.5 | = <2>
~ Slope is the change in y, divided by the change in x. Keep the same order on top and below.

== trig
-- 1 ar cbse | The value of sin θ can be [5/4] for some acute angle θ. > In a right-angled triangle, the hypotenuse is the longest side.
D
~ Sine is the opposite side by the hypotenuse. The hypotenuse is the longest, so sine can never be more than one. The assertion is wrong, and the reason is true.
-- 1 short ssc | If tan θ = 1, what is θ?
1 | θ = 45°, because tan 45° = 1
~ This one comes straight from the table.
-- 2 short | Find the value of 2 tan^2 45° + cos^2 30° - sin^2 60°.
^ cbse 2020, 2023, 2024, 2025, 2026
1 | = 2 × 1^2 + ([√3/2])^2 - ([√3/2])^2
1 | = 2 + [3/4] - [3/4] = 2
~ Write each value from the table first. That is one mark, even before you calculate. Then square and simplify.
! Write the values in their own line before you simplify.
-- 2 short | If sin A = [3/4], find cos A and tan A.
1 | Opposite = 3, hypotenuse = 4, so adjacent = √{16 - 9} = √7
1 | cos A = [√7/4] and tan A = [3/√7]
~ Draw a small right angled triangle. Sine gives you two sides, three and four. Pythagoras gives the third. Then you can write any ratio.
-- 3 short | Prove that (cosec θ - cot θ)^2 = [1 - cos θ/1 + cos θ].
^ cbse 2023
1 | LHS = ([1/sin θ] - [cos θ/sin θ])^2 = [(1 - cos θ)^2/sin^2 θ]
1 | = [(1 - cos θ)^2/1 - cos^2 θ] = [(1 - cos θ)^2/(1 - cos θ)(1 + cos θ)]
1 | = [1 - cos θ/1 + cos θ] = RHS. Hence proved.
~ When you are stuck, change everything into sine and cosine. Then sine squared becomes one minus cos squared, and that breaks into two brackets. One bracket cancels.
! Work on one side only, and finish with "= RHS. Hence proved."
-- 5 long cbse | Prove that [tan θ/1 - cot θ] + [cot θ/1 - tan θ] = 1 + sec θ cosec θ.
^ cbse 2023, 2024, 2025, 2026
1 | Put tan θ = [sin θ/cos θ] and cot θ = [cos θ/sin θ].
1 | First part = [sin^2 θ/cos θ(sin θ - cos θ)]. Second part = [cos^2 θ/sin θ(cos θ - sin θ)] = -[cos^2 θ/sin θ(sin θ - cos θ)]
1 | Adding: LHS = [sin^3 θ - cos^3 θ/sin θ cos θ(sin θ - cos θ)]
1 | a^3 - b^3 = (a - b)(a^2 + ab + b^2), so LHS = [1 + sin θ cos θ/sin θ cos θ]
1 | = [1/sin θ cos θ] + 1 = 1 + sec θ cosec θ = RHS. Hence proved.
~ Again, sine and cosine first. The two bottoms are almost the same, only the sign is turned, so take a minus out. On top you get a difference of cubes. One bracket cancels, and sine squared plus cos squared becomes one.
! Turning (cos θ - sin θ) into -(sin θ - cos θ) is the key step. Show it.
-- 2 activity ssc | sec θ = [25/7]. Complete the activity to find tan θ.
^ ssc 2019, 2020, 2026
0.5 | 1 + tan^2 θ = <sec^2 θ>
0.5 | tan^2 θ = [<25>^2/7^2] - 1 = [625 - 49/49]
0.5 | = [<576>/49]
0.5 | tan θ = [<24>/7]
~ One plus tan squared is sec squared. Take one away, then take the root. Twenty four squared is five hundred and seventy six.

== heights
-- 1 ar cbse | If a pole and its shadow are equal in length, the sun's angle of elevation is 45°. > tan 45° = 1.
A
~ Tan is the height divided by the shadow. If they are equal, tan is one, and that means forty five degrees.
-- 1 short ssc | What is the angle of depression?
1 | It is the angle between the horizontal line from the eye and the line of sight, when we look down at an object.
~ Looking up makes an angle of elevation. Looking down makes an angle of depression. Both are measured from the flat line at your eye.
-- 2 short | A ladder 15 m long just reaches the top of a wall. It makes an angle of 60° with the wall. Find the height of the wall.
1 | The angle is with the wall, so cos 60° = [height/15]
1 | height = 15 × [1/2] = 7.5 m
~ Read slowly. The angle is with the wall, not with the ground. So the wall is the side next to the angle, and we use cos.
! Mark the angle on a small figure first. This question is made to trick you.
-- 2 short | A kite flies at a height of 60 m. Its string makes 60° with the ground. Find the length of the string.
^ cbse 2023, 2025, 2026
1 | sin 60° = [60/L], so [√3/2] = [60/L]
1 | L = [120/√3] = 40√3 m
~ The height is opposite to the angle, and the string is the hypotenuse. Opposite and hypotenuse means sine.
-- 3 short | A boy 1.5 m tall stands 30 m away from a chimney. The angle of elevation of its top from his eyes is 60°. Find the height of the chimney. (√3 = 1.73)
1 | Let the chimney be h metres above his eye level. tan 60° = [h/30]
1 | h = 30√3 = 30 × 1.73 = 51.9 m
1 | Height of the chimney = 51.9 + 1.5 = 53.4 m
~ His eyes are one and a half metres above the ground. So the triangle starts from there. Find the height above his eyes, and then add his own height.
! Add the boy's height at the end. That is the third mark.
-- 5 long cbse | From the top of a building 7 m high, the angle of elevation of the top of a tower is 60° and the angle of depression of its foot is 45°. Find the height of the tower. | @depression
^ cbse 2022, 2023, 2024, 2026
1 | Figure: AB = 7 m is the building and CD is the tower. AE is horizontal, with E on CD. ∠DAE = 60° and ∠EAC = 45°.
1 | The horizontal line is parallel to the ground, so ∠ACB = 45° and tan 45° = [AB/BC] = [7/BC]
1 | So BC = 7 m, and AE = BC = 7 m
1 | In ∆AED, tan 60° = [DE/AE], so DE = 7√3 m
1 | Height of the tower = CE + DE = 7 + 7√3 = 7(√3 + 1) m
~ Cut the tower into two pieces at your eye level. The lower piece is as tall as the building, seven metres. The angle looking down gives the distance. The angle looking up gives the upper piece. Add the two pieces.
! A neat labelled figure is worth a full mark here. Draw it first.
-- 4 case cbse | The lighthouse
> A lighthouse is 100 m high. From its top, a guard sees two boats in a straight line on the same side. The angles of depression of the boats are 45° and 30°. (√3 = 1.73)
& 1 | How far is the nearer boat from the foot of the lighthouse?
1 | tan 45° = [100/d], so d = 100 m
& 1 | How far is the other boat?
1 | tan 30° = [100/D], so D = 100√3 = 173 m
& 2 | How far apart are the boats? Which one has the smaller angle of depression, and why?
1 | Distance = 173 - 100 = 73 m
1 | The farther boat has the smaller angle, 30°. The farther we look, the flatter the line of sight.
~ The nearer boat makes the bigger angle, because you look down more steeply. So forty five degrees is the near boat. Find both distances, and subtract.
-- 2 activity ssc | From a point 20 m away from a tree, the angle of elevation of its top is 60°. Complete the activity to find its height. (√3 = 1.73)
^ ssc 2019, 2020, 2023, 2025, 2026
0.5 | tan θ = [opposite side/<adjacent side>]
0.5 | tan 60° = [h/<20>]
0.5 | <√3> = [h/20]
0.5 | h = 20 × 1.73 = <34.6> m
~ Height is opposite, and distance is adjacent. That means tan.

== circles
-- 1 ar cbse | A circle has radius 3 cm. The tangent from a point 5 cm away from its centre is 4 cm long. > The two tangents from an outside point to a circle are equal in length.
B
~ Both are true. Five squared minus three squared is sixteen, so the tangent is four. But that comes from Pythagoras, not from the two tangents being equal. So the reason does not explain the assertion.
-- 1 short ssc | Two circles of radii 5 cm and 3 cm touch each other from outside. What is the distance between their centres?
^ ssc 2020, 2024, 2025
1 | 5 + 3 = 8 cm
~ Touching from outside, add the radii. Touching from inside, subtract them.
-- 2 short | Two circles have the same centre and radii 5 cm and 3 cm. Find the length of the chord of the larger circle that touches the smaller circle.
^ cbse 2019, 2020, 2022, 2023, 2024, 2025, 2026
1 | The radius to the point of contact is perpendicular to the chord: half chord = √{5^2 - 3^2} = 4 cm
1 | It also bisects the chord, so the chord = 2 × 4 = 8 cm
~ The chord of the big circle is a tangent of the small one. Join the centre, and you get a three, four, five triangle. That gives half of the chord. Then double it.
! Don't stop at 4. That is only half the chord.
-- 2 short | PA and PB are tangents to a circle with centre O. ∠APB = 80°. Find ∠AOB and ∠POA. | @two-tangents
^ cbse 2018, 2022, 2023, 2024, 2025
1 | ∠OAP = ∠OBP = 90°, so ∠AOB = 360° - 90° - 90° - 80° = 100°
1 | OP bisects ∠AOB, so ∠POA = 50°
~ O A P B is a quadrilateral, so its angles add up to three hundred and sixty. Two of them are right angles. So the other two add up to one hundred and eighty.
-- 3 short | A quadrilateral ABCD is drawn around a circle, touching it on all sides. Prove that AB + CD = AD + BC.
^ cbse 2023, 2024
1 | Let the sides AB, BC, CD, DA touch the circle at P, Q, R, S. Tangents from an outside point are equal: AP = AS, BP = BQ, CR = CQ, DR = DS
1 | Adding: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)
1 | So AB + CD = AD + BC. Hence proved.
~ From each corner, two equal tangents go to the circle. Write four small equal pairs. Add them all, and join the pieces to make full sides.
! Write the reason "tangents from an outside point are equal" at least once.
-- 5 long cbse | Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact. A tangent at P meets a line through the centre O at A, with OP = 5 cm and OA = 13 cm. Find PA. | @tangent
^ cbse 2023
1 | Let line l touch the circle with centre O at P. Take any other point Q on l and join OQ.
1 | Q lies outside the circle, because l touches the circle only at P. So OQ is longer than the radius OP.
1 | This is true for every point Q on l other than P. So OP is the shortest distance from O to l. The shortest distance is the perpendicular, so OP ⊥ l.
1 | So ∠OPA = 90° and OA^2 = OP^2 + PA^2
1 | PA^2 = 169 - 25 = 144, so PA = 12 cm
~ The proof has one idea. Every other point on the tangent is outside the circle, so it is farther from the centre. That makes O P the shortest. And the shortest way to a line is always the straight, perpendicular one.
-- 4 case cbse | Two paths to a park
> A circular park has a radius of 7 m and its centre is O. From a gate P, 25 m away from O, two straight paths PA and PB just touch the park at A and B.
& 1 | What is the angle between OA and the path PA?
1 | 90°, because a tangent is perpendicular to the radius at the point of contact.
& 1 | How long is the path PA?
1 | PA = √{25^2 - 7^2} = √576 = 24 m
& 2 | Find the area of the quadrilateral OAPB.
1 | Area of ∆OAP = [1/2] × 7 × 24 = 84 m^2
1 | ∆OBP is equal to it, so the total area = 2 × 84 = 168 m^2
~ The two paths are tangents, so they are equal, and they make right angles with the radii. Cut the shape along O P. You get two equal right angled triangles.
-- 2 activity ssc | P is 10 cm from the centre O of a circle of radius 6 cm. Complete the activity to find the length of the tangent PA.
0.5 | ∠OAP = 90° (tangent theorem), so OP^2 = OA^2 + <AP^2>
0.5 | 10^2 = <6>^2 + AP^2
0.5 | AP^2 = <64>
0.5 | AP = <8> cm
~ Radius and tangent always make a right angle. So use Pythagoras.

== circle-angles
-- 1 short | An arc measures 120°. What is the measure of the angle inscribed in the opposite arc?
1 | Inscribed angle = half of its intercepted arc = 60°
~ An inscribed angle is always half of the arc that it opens to.
-- 2 short | Chords AB and CD of a circle cut each other at E, inside the circle. AE = 4, EB = 6 and CE = 3. Find ED.
^ ssc 2023, 2025, 2026
1 | By the theorem of intersecting chords: AE × EB = CE × ED
1 | 4 × 6 = 3 × ED, so ED = 8
~ When two chords cross, the two pieces of one multiply to the same number as the two pieces of the other. Four sixes are twenty four, and twenty four by three is eight.
-- 2 short | PT is a tangent to a circle and PAB is a secant. PT = 8 and PA = 4. Find PB.
^ ssc 2020, 2025, 2026
1 | By the tangent secant theorem: PT^2 = PA × PB
1 | 64 = 4 × PB, so PB = 16
~ Tangent squared equals the outer part times the whole secant. P B is the whole length, from the outside point to the far end.
! PB is the whole secant, not only the part inside the circle.
-- 3 short | Prove that the opposite angles of a cyclic quadrilateral are supplementary. | @cyclic
^ ssc 2022, 2026
1 | Given: ABCD is cyclic. To prove: ∠B + ∠D = 180°. ∠B is an inscribed angle, so ∠B = [1/2] m(arc ADC). (1)
1 | ∠D is also inscribed, so ∠D = [1/2] m(arc ABC). (2)
1 | Adding: ∠B + ∠D = [1/2] × 360° = 180°, because the two arcs make the full circle. The same is true for ∠A and ∠C.
~ Each angle is half of the arc in front of it. The two arcs together make the whole circle, three hundred and sixty degrees. Half of that is one hundred and eighty.
-- 4 long | PT is a tangent at T, and a secant through P cuts the circle at A and B. Prove that PT^2 = PA × PB.
1 | Join TA and TB. In ∆PTA and ∆PBT, ∠P is common.
1 | ∠PTA = ∠PBT, by the theorem of the angle between a tangent and a secant: both are half of arc TA.
1 | So ∆PTA ∼ ∆PBT by the AA test, and [PT/PB] = [PA/PT]
1 | PT × PT = PA × PB, so PT^2 = PA × PB. Hence proved.
~ Draw two extra lines from T. You get a small triangle inside a bigger one. One angle is common, and another is equal by a theorem. So they are similar, and the sides give the result.
! Name both triangles in the right order of letters. The ratio comes from that order.
-- 3 activity | PT is a tangent and PAB is a secant. PT = 12 and PA = 8. Complete the activity to find AB.
0.5 | PT^2 = PA × <PB>
0.5 | <144> = 8 × PB
0.5 | PB = <18>
1 | AB = PB - <PA> = 18 - <8>
0.5 | AB = <10>
~ First find the whole secant, P B. Then take away the outside part, P A. What is left is the chord, A B.

== constructions
-- 1 short | ∆ABC ∼ ∆PQR and AB : PQ = 3 : 5. Which triangle is bigger?
1 | ∆PQR, because its sides are [5/3] times the sides of ∆ABC.
~ The one with the bigger number in the ratio is bigger. Decide this before you draw.
-- 2 short | Write the steps to draw a tangent at a point A on a circle with centre O. | @tangent-inside
^ ssc 2019, 2022
1 | Draw the circle with centre O. Take point A on it. Draw ray OA and extend it beyond A.
1 | At A, draw a line perpendicular to OA with a compass. This line is the tangent at A.
~ A tangent always stands at a right angle to the radius. So all you need is a perpendicular at {a}.
! Don't rub out the compass arcs. The examiner checks them.
-- 2 short | Write the steps to draw a tangent at a point C on a circle without using its centre.
^ ssc 2020, 2026
1 | Draw any chord CB. Take a point A on the bigger arc and join AB and AC, so that ∠CAB is an inscribed angle.
1 | At C, copy an angle equal to ∠CAB on the other side of chord CB. The new arm is the tangent.
~ This uses a theorem. The angle between a tangent and a chord is equal to the angle in the opposite arc. So we copy that angle at C.
-- 3 short | ∆AMT ∼ ∆AHE. AM = 6.3 cm, AT = 5.6 cm, ∠TAM = 50° and [AM/AH] = [7/5]. Find AH and AE, and write how you construct ∆AHE.
^ ssc 2023, 2024, 2025, 2026
1 | AH = 6.3 × [5/7] = 4.5 cm
1 | AE = 5.6 × [5/7] = 4 cm
1 | Draw ∆AMT. Mark H on AM with AH = 4.5 cm. Through H draw a line parallel to MT, meeting AT at E. ∆AHE is the required triangle.
~ Seven is to five means the new triangle is smaller. So multiply each side by five by seven. Both triangles share the corner {a}, so the new one sits inside the old one.
-- 4 long | Construct ∆PYQ with PY = 6.3 cm, YQ = 7.2 cm and PQ = 5.8 cm. Then construct ∆XYZ ∼ ∆PYQ with [YZ/YQ] = [6/5]. Write the steps.
^ ssc 2022, 2023, 2024, 2025
1 | Draw ∆PYQ with YQ = 7.2 cm as the base. Use compass arcs of 6.3 cm from Y and 5.8 cm from Q to get P.
1 | The new triangle is bigger. So extend rays YQ and YP.
1 | Draw a ray from Y at an acute angle below YQ. Mark 6 equal parts on it. Join the 5th point to Q. Draw a parallel line through the 6th point, meeting ray YQ at Z.
1 | Through Z draw a line parallel to QP, meeting ray YP at X. ∆XYZ is the required triangle.
~ Six by five is more than one, so the new triangle comes out bigger. Five equal parts reach Q, and the sixth part takes you a little further, to Z. Then draw a parallel line, and the triangle is done.
! Do a small rough figure first. Then you will know if the new triangle goes inside or outside.
-- 2 activity | ∆PQR ∼ ∆LTR. PQ = 4.2 cm and [PQ/LT] = [3/4]. Complete the activity to find LT before you construct.
0.5 | [4.2/LT] = [3/<4>]
0.5 | LT = [4.2 × <4>/3]
0.5 | = [<16.8>/3]
0.5 | = <5.6> cm
~ Cross multiply. Four point two times four, and then divide by three.

== areas-circles
-- 1 ar cbse | A sector with an angle of 90° has one fourth of the area of its circle. > The area of a sector is [θ/360] × πr^2.
A
~ Ninety by three hundred and sixty is one fourth. So the formula in the reason explains the assertion.
-- 1 short ssc | The arc of a sector is 10 cm long and its radius is 6 cm. Find the area of the sector.
^ ssc 2024, 2026
1 | Area = [arc length × r/2] = [10 × 6/2] = 30 cm^2
~ When the arc length is given, you don't need the angle. Arc times radius, divided by two.
-- 2 short | Find the length of an arc that makes an angle of 60° at the centre of a circle of radius 21 cm. (π = [22/7])
^ cbse 2023, 2024, 2025, 2026
1 | Arc = [θ/360] × 2πr = [60/360] × 2 × [22/7] × 21
1 | = [1/6] × 132 = 22 cm
~ The full circle around is one hundred and thirty two. Sixty degrees is one sixth of the circle. So take one sixth.
-- 2 short | The minute hand of a clock is 14 cm long. Find the area it sweeps in 5 minutes. (π = [22/7])
^ cbse 2024, 2026
1 | In 60 minutes it turns 360°, so in 5 minutes it turns 30°.
1 | Area = [30/360] × [22/7] × 14 × 14 = [616/12] = 51.33 cm^2
~ First change minutes into degrees. One minute is six degrees. So five minutes is thirty degrees. Then it is a normal sector.
! Area is in cm², length is in cm. Check your unit.
-- 3 short | A chord makes an angle of 60° at the centre of a circle of radius 21 cm. Find the area of the minor segment. (π = [22/7], √3 = 1.73)
^ cbse 2018, 2023, 2024, 2025, 2026
1 | Area of sector = [60/360] × [22/7] × 21 × 21 = 231 cm^2
1 | With a 60° angle the triangle is equilateral. Its area = [√3/4] × 21^2 = [1.73 × 441/4] = 190.73 cm^2
1 | Area of segment = 231 - 190.73 = 40.27 cm^2
~ A segment is the sector with the triangle taken out. The angle is sixty and two sides are radii, so the triangle has all sides equal. Slice minus triangle.
-- 5 long cbse | A horse is tied to a peg at one corner of a square grass field of side 15 m with a rope 5 m long. Find the area it can graze. Find the increase in the grazing area if the rope were 10 m long. (π = 3.14)
^ cbse 2023, 2024
1 | The angle at the corner of a square is 90°, so the horse grazes a sector of 90°.
1 | Area with the 5 m rope = [90/360] × 3.14 × 5^2 = [1/4] × 78.5
1 | = 19.625 m^2
1 | Area with the 10 m rope = [1/4] × 3.14 × 10^2 = 78.5 m^2
1 | Increase = 78.5 - 19.625 = 58.875 m^2
~ The rope is the radius. The horse is at a corner, so it can only go around a quarter of a circle. Find the quarter two times, once for each rope, and subtract.
! The side 15 m is only there to tell you the rope is shorter than the field. You don't use it.
-- 4 case cbse | Pizza party
> A round pizza of radius 14 cm is cut into 8 equal slices. (π = [22/7])
& 1 | What is the angle of each slice at the centre?
1 | 360° ÷ 8 = 45°
& 1 | Find the area of one slice.
1 | [1/8] × [22/7] × 14 × 14 = 77 cm^2
& 2 | Find the length of the crust (the arc) of one slice and the perimeter of the slice.
1 | Arc = [1/8] × 2 × [22/7] × 14 = 11 cm
1 | Perimeter = 11 + 14 + 14 = 39 cm
~ Each slice is a sector. Eight equal slices means take one by eight of everything. For the perimeter, walk around the slice: one crust and two straight sides.
-- 2 activity ssc | Complete the activity to find the area of a sector with radius 7 cm and angle 90°. (π = [22/7])
^ ssc 2025, 2026
1 | Area = [θ/360] × πr^2 = [<90>/360] × [22/7] × <7>^2
0.5 | = [1/4] × <154>
0.5 | = <38.5> cm^2
~ The full circle is one hundred and fifty four. Ninety degrees is a quarter of it.

== surface-volume
-- 1 ar cbse | When two solids are joined, the total surface area is less than the sum of their total surface areas. > The faces where the solids are joined are no longer outside.
A
~ The faces that are stuck together are hidden. You can't touch them or paint them, so they are not counted.
-- 1 short ssc | Find the curved surface area of a cylinder with radius 7 cm and height 10 cm. (π = [22/7])
1 | 2πrh = 2 × [22/7] × 7 × 10 = 440 cm^2
~ Curved surface means only the round side, without the top and the bottom.
-- 2 short | Two cubes, each of volume 64 cm^3, are joined end to end. Find the surface area of the cuboid formed.
1 | Side of each cube = 4 cm. The cuboid is 8 cm × 4 cm × 4 cm.
1 | Surface area = 2(8 × 4 + 4 × 4 + 4 × 8) = 2 × 80 = 160 cm^2
~ A cube of volume sixty four has a side of four. Put two together, and only the length doubles. Then use the cuboid formula.
! Don't add the areas of two cubes. Two faces are hidden.
-- 2 short | A cone has radius 6 cm and height 8 cm. Find its slant height and curved surface area. (π = 3.14)
^ ssc 2019, 2023, 2025
1 | l = √{r^2 + h^2} = √{36 + 64} = 10 cm
1 | Curved surface area = πrl = 3.14 × 6 × 10 = 188.4 cm^2
~ The slant height is the slope of the cone. It comes from Pythagoras. The curved surface needs the slant height, not the straight height.
-- 3 short | A metal sphere of radius 4.2 cm is melted and made into a cylinder of radius 6 cm. Find the height of the cylinder.
^ ssc 2019, 2025; cbse 2022
1 | Volume stays the same: πr^2h = [4/3]πR^3
1 | 6 × 6 × h = [4/3] × 4.2 × 4.2 × 4.2
1 | h = [98.784/36] = 2.74 cm (nearly)
~ Melting changes the shape, but the amount of metal stays the same. So the two volumes are equal. Pi cancels on both sides, so don't multiply by pi at all.
! Cancel π first. It saves time and mistakes.
-- 5 long cbse | A tent is a cylinder with a cone on top. The cylinder is 2.1 m high and 4 m wide, and the slant height of the cone is 2.8 m. Find the area of the canvas, and its cost at ₹500 per m^2. (π = [22/7])
^ cbse 2024
1 | Radius = 2 m. Canvas = curved surface of the cylinder + curved surface of the cone
1 | = 2πrh + πrl
1 | = 2 × [22/7] × 2 × 2.1 + [22/7] × 2 × 2.8 = 26.4 + 17.6
1 | = 44 m^2
1 | Cost = 44 × 500 = ₹22,000
~ Think of a real tent. There is cloth on the round wall and on the slanting roof. There is no cloth on the floor. So add only the two curved surfaces.
! 4 m is the diameter. Take half before you start.
-- 4 long ssc | A bucket is a frustum of a cone. The radii of its ends are 14 cm and 7 cm, and its height is 30 cm. Find how many litres it can hold. (π = [22/7])
^ ssc 2026
1 | Volume of a frustum = [1/3]πh(r_1^2 + r_2^2 + r_1 × r_2)
1 | = [1/3] × [22/7] × 30 × (196 + 49 + 98) = [220/7] × 343
1 | = 10780 cm^3
1 | 1 litre = 1000 cm^3, so the bucket holds 10.78 litres.
~ A bucket is a cone with its tip cut off. Its formula has three parts in the bracket: big square, small square, and big times small. At the end, divide by one thousand to get litres.
-- 4 case cbse | Ice cream
> An ice cream cone has radius 3.5 cm and height 12 cm. It is full of ice cream, and there is a hemisphere of ice cream with the same radius on top. (π = [22/7])
& 1 | Find the slant height of the cone.
1 | l = √{3.5^2 + 12^2} = √156.25 = 12.5 cm
& 1 | Find the volume of the ice cream inside the cone.
1 | [1/3] × [22/7] × 3.5^2 × 12 = 154 cm^3
& 2 | Find the total volume of ice cream.
1 | Hemisphere = [2/3] × [22/7] × 3.5^3 = 89.83 cm^3
1 | Total = 154 + 89.83 = 243.83 cm^3
~ Volume tells how much it holds. So here you simply add the two volumes. Nothing is hidden when we count volume.
-- 3 activity ssc | A cylinder of radius 9 cm and height 10 cm is full of water. Complete the activity to find how many cones of radius 3 cm and height 9 cm it can fill.
^ ssc 2023
0.5 | Volume of cylinder = πr^2h = π × 81 × <10>
0.5 | = <810>π
0.5 | Volume of a cone = <[1/3]>πr^2h
0.5 | = [1/3] × π × 9 × 9 = <27>π
1 | Number of cones = [volume of cylinder/<volume of cone>] = [810/27] = <30>
~ How many small ones fit in a big one? Divide the big volume by the small volume. Keep pi as it is, because it cancels.

== statistics
-- 1 ar cbse | If the mean of some data is 20 and the median is 21, then the mode is 23. > 3 Median = Mode + 2 Mean.
^ cbse 2023, 2024, 2026
A
~ Three times twenty one is sixty three. Take away two times twenty, which is forty. The mode is twenty three. We used exactly the formula in the reason.
-- 1 short ssc | Find the class mark of the class 35-40.
^ ssc 2025
1 | [35 + 40/2] = 37.5
~ Class mark is the middle of the class. Add the two ends and divide by two.
-- 1 short ssc | In a pie diagram, what angle shows 25% of the data?
1 | [25/100] × 360° = 90°
~ A full circle is three hundred and sixty degrees. A quarter of it is ninety.
-- 2 short | Find the mean: the values 10, 20, 30 occur 2, 3 and 5 times.
1 | Sum of f = 10. Sum of fx = 20 + 60 + 150 = 230
1 | Mean = [230/10] = 23
~ Multiply each value by how many times it comes. Add them all. Then divide by the total count.
-- 2 short | The mode of some data is 45 and the mean is 27. Find the median.
^ cbse 2023, 2024, 2025, 2026
1 | 3 Median = Mode + 2 Mean = 45 + 54 = 99
1 | Median = 33
~ One formula joins all three. Three medians equal the mode plus two means.
-- 3 short | Find the median: classes 0-10, 10-20, 20-30, 30-40, 40-50, 50-60 have frequencies 5, 8, 20, 15, 7, 5.
^ ssc 2023, 2025, 2026; cbse 2018, 2020, 2022, 2023, 2024, 2025, 2026
1 | Cumulative frequencies: 5, 13, 33, 48, 55, 60. N = 60, so [N/2] = 30. The median class is 20-30.
1 | Median = l + [[N/2] - cf/f] × h, with l = 20, cf = 13, f = 20, h = 10
1 | = 20 + [30 - 13/20] × 10 = 20 + 8.5 = 28.5
~ Keep adding the frequencies one after another. Thirty is the middle person. The running total crosses thirty in the class twenty to thirty. So the median is somewhere inside that class.
! cf is the total before the median class. Here it is 13, not 33.
-- 5 long cbse | The mean of this data is 18. Find the missing frequency f. Classes 11-13, 13-15, 15-17, 17-19, 19-21, 21-23, 23-25 have frequencies 7, 6, 9, 13, f, 5, 4.
^ cbse 2024, 2026
1 | Class marks x: 12, 14, 16, 18, 20, 22, 24
1 | Take the assumed mean 18. Then d = x - 18: -6, -4, -2, 0, 2, 4, 6
1 | fd: -42, -24, -18, 0, 2f, 20, 24. Sum of fd = 2f - 40
1 | Mean = 18 + [2f - 40/44 + f]. The mean is 18, so 2f - 40 = 0
1 | f = 20
~ Take eighteen as the assumed mean, because the real mean is also eighteen. Then the extra part must be zero. That makes the sum very short.
! Show the table with columns for class, x, f, d and fd. The table itself gets marks.
-- 4 long ssc | Find the mean by the step deviation method: classes 10-20, 20-30, 30-40, 40-50, 50-60 have frequencies 5, 8, 12, 10, 5.
^ ssc 2020, 2023, 2025
1 | Class marks: 15, 25, 35, 45, 55. Take A = 35 and h = 10. Then u = -2, -1, 0, 1, 2
1 | fu = -10, -8, 0, 10, 10. Sum of fu = 2 and sum of f = 40
1 | Mean = A + [sum of fu/sum of f] × h = 35 + [2/40] × 10
1 | = 35 + 0.5 = 35.5
~ Take the middle class mark as {a}. Then every other class is just one step or two steps away. The numbers become so small that you can do it in your head.
-- 4 case cbse | Marks in a class test
> The marks of 40 students in a test out of 50 are grouped like this. 0-10: 4 students. 10-20: 8. 20-30: 14. 30-40: 10. 40-50: 4.
& 1 | Which is the modal class?
1 | 20-30, because it has the highest frequency, 14.
& 1 | Which is the median class?
1 | [N/2] = 20. Cumulative frequencies are 4, 12, 26, ... So the median class is 20-30.
& 2 | Find the mode of the marks.
1 | Mode = l + [f_1 - f_0/2f_1 - f_0 - f_2] × h = 20 + [14 - 8/28 - 8 - 10] × 10
1 | = 20 + [6/10] × 10 = 26
~ Modal class is simply the most crowded class. For the mode, use that class, the one before it, and the one after it.
-- 2 activity ssc | 60 out of 240 students like cricket. Complete the activity to find the angle for cricket in a pie diagram.
^ ssc 2019, 2020, 2023, 2024, 2025, 2026
1 | Angle = [number for cricket/<total number>] × 360° = [60/<240>] × 360°
0.5 | = <[1/4]> × 360°
0.5 | = <90>°
~ What part of the class likes cricket? One fourth. So give it one fourth of the circle.
-- 3 activity ssc | In a table the modal class is 10-15. Its frequency is 20, the class before it has 12, and the class after it has 18. Complete the activity to find the mode.
^ ssc 2020, 2024, 2026
0.5 | L = 10, f_1 = <20>
0.5 | f_0 = <12>
0.5 | f_2 = <18>
0.5 | h = <5>
0.5 | Mode = L + [f_1 - f_0/2f_1 - f_0 - f_2] × h = 10 + [8/<10>] × 5
0.5 | = <14>
~ f one is the biggest, f zero is before it, and f two is after it. Forty minus twelve minus eighteen is ten.

== probability
-- 1 ar cbse | The probability of an event can be 1.2. > The probability of an event is never less than 0 and never more than 1.
^ cbse 2023, 2026
D
~ One means it will surely happen. Nothing can be more sure than that. So one point two is impossible. The reason is true.
-- 1 short ssc | Two coins are tossed together. Write the sample space.
^ ssc 2019, 2022, 2024, 2025, 2026
1 | S = {HH, HT, TH, TT}
~ Sample space means the list of everything that can happen. Two coins give four results.
-- 2 short | One ticket is drawn from tickets numbered 1 to 20. Find the probability that the number is a multiple of 3 or 7.
^ cbse 2023, 2024, 2026
1 | Multiples of 3: 3, 6, 9, 12, 15, 18. Multiples of 7: 7, 14. In all, 8 tickets.
1 | P = [8/20] = [2/5]
~ Write the list. It is the safest way. Count them, and divide by twenty.
! Simplify the fraction. [8/20] should become [2/5].
-- 2 short | A bag has 3 red and 5 black balls. One ball is drawn. Find the probability that it is (i) red (ii) not red.
^ cbse 2018, 2023, 2024, 2025, 2026
1 | Total = 8. P(red) = [3/8]
1 | P(not red) = 1 - [3/8] = [5/8]
~ Not red is everything else. So take the probability of red away from one.
-- 3 short | One card is drawn from a pack of 52. Find the probability of getting (i) a red king (ii) a face card (iii) a spade.
^ ssc 2020, 2022, 2024, 2025; cbse 2018, 2023, 2024, 2025, 2026
1 | Red kings: 2. P = [2/52] = [1/26]
1 | Face cards: 12. P = [12/52] = [3/13]
1 | Spades: 13. P = [13/52] = [1/4]
~ Remember the pack. Fifty two cards, four suits, thirteen in each. Two suits are red. Kings, queens and jacks are the face cards, so there are twelve of them.
! An ace is not a face card.
-- 5 long cbse | A box has 90 discs numbered 1 to 90. One disc is drawn. Find the probability that it shows (i) a two-digit number (ii) a perfect square (iii) a number divisible by 5 (iv) a number not divisible by 5.
^ cbse 2024, 2026
1 | Total outcomes = 90
1 | (i) Two-digit numbers are 10 to 90, so 81 numbers. P = [81/90] = [9/10]
1 | (ii) Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, so 9 numbers. P = [9/90] = [1/10]
1 | (iii) Multiples of 5 from 5 to 90: 18 numbers. P = [18/90] = [1/5]
1 | (iv) P = 1 - [1/5] = [4/5]
~ One to ninety has nine single digit numbers, so the rest, eighty one, have two digits. For squares, write the list. For numbers divisible by five, ninety by five is eighteen.
-- 4 long ssc | Two dice are rolled together. Find the probability that (i) the sum is at least 10 (ii) the sum is 33 (iii) the number on the first die is greater than the number on the second.
^ ssc 2025
1 | n(S) = 6 × 6 = 36
1 | (i) (4,6), (5,5), (5,6), (6,4), (6,5), (6,6). n(A) = 6, so P(A) = [6/36] = [1/6]
1 | (ii) The largest sum is 12, so a sum of 33 is impossible. P(B) = 0
1 | (iii) First greater than second: 1 + 2 + 3 + 4 + 5 = 15 ways. P(C) = [15/36] = [5/12]
~ At least ten means ten, eleven or twelve. Thirty three can never happen, so its probability is zero. For the third part, count: if the first die shows two, there is one way. If it shows three, there are two ways. And so on, up to five.
-- 4 case cbse | The lucky wheel
> At a school fair there is a wheel with 8 equal parts numbered 1 to 8. The arrow is equally likely to stop on any number.
& 1 | What is the probability that it stops on 8?
1 | [1/8]
& 1 | What is the probability that it stops on an odd number?
1 | Odd numbers: 1, 3, 5, 7. P = [4/8] = [1/2]
& 2 | What is the probability that it stops on (a) a number greater than 2 (b) a number less than 9?
1 | (a) 3, 4, 5, 6, 7, 8: six numbers. P = [6/8] = [3/4]
1 | (b) All 8 numbers are less than 9. P = [8/8] = 1. It is a sure event.
~ All eight parts are equal, so eight is always at the bottom. Then just count the numbers you want.
-- 2 activity ssc | A die is rolled. Complete the activity to find the probability of an even number.
^ ssc 2019, 2021, 2022, 2026
0.5 | S = {1, 2, 3, 4, 5, 6}, so n(S) = <6>
0.5 | A = {2, <4>, 6}
0.5 | n(A) = <3>
0.5 | P(A) = [n(A)/n(S)] = <[1/2]>
~ Count everything, then count what you want, and divide.
-- 3 activity ssc | Two-digit numbers are made from the digits 2, 3 and 5 without repeating a digit. Complete the activity to find the probability that the number is odd.
^ ssc 2019, 2020, 2023, 2024, 2025, 2026
1 | S = {23, <25>, 32, <35>, 52, 53}
0.5 | n(S) = <6>
0.5 | A = {23, 25, 35, <53>}
0.5 | n(A) = <4>
0.5 | P(A) = [4/6] = <[2/3]>
~ A number is odd when its last digit is odd. So the last digit must be three or five.
`;
