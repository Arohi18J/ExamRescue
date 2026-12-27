import { parseStep, type Lang, type Step } from "./parse";

/**
 * Ideas from earlier classes that Class 10 chapters quietly expect. One is often the real reason a student is stuck.
 *   == id | Name | chapters that need it | hi or mr, if it is taught in Hindi or Marathi
 * The steps use the format explained in parse.ts.
 */
const SOURCE = String.raw`
== minus | Plus and minus signs | polynomials linear cramer quadratic ap coordinate
# Plus and minus signs | Many marks are lost only because of a small minus sign. Let us fix that today.
Money you have: + , money you owe: - | Think of money. Plus is money you have. Minus is money you owe.
5 - 8 = -3 | You have five rupees, and you must pay eight. So you still owe three. The answer is minus three.
-5 - 3 = -8 | You owe five, and then you owe three more. Now you owe eight. So it is minus eight.
! Same signs: +     Different signs: - | When you multiply, use this rule. Same signs give plus. Different signs give minus.
(-4) × (-2) = 8 | Minus four times minus two. The signs are the same, so the answer is plus eight.
(-4) × 2 = -8 | Minus four times two. The signs are different, so the answer is minus eight.
? (-3) × (-5) = ? > 15 > -15 > -8 | Your turn. What is minus three times minus five?
= Same signs give plus, and 3 × 5 = 15.
== solve-x | Finding x | linear quadratic ap triangles similar-areas electricity gravitation trig
# Finding x | Finding x is only a guessing game with rules. Let us learn the rules.
x + 3 = 10 | Some number plus three is ten. We want x to stand alone on one side.
x = 10 - 3 = 7 | Move the three to the other side. Plus three becomes minus three. So x is seven.
4x = 20 | Now this one. Four x means four times x.
x = [20/4] = 5 | Times becomes divide on the other side. Twenty divided by four is five.
! + ↔ -     × ↔ ÷ | Remember this. When a number crosses the equals sign, it does the opposite job.
2x + 1 = 9 → 2x = 8 → x = 4 | Take one step at a time. First move the one. Two x is eight. Then divide by two. x is four.
? 3x - 2 = 10. x = ? > 4 > 3 > 8 | Now you try. Three x minus two is ten. What is x?
= 3x = 10 + 2 = 12, so x = 4.
== fractions | Fractions | real-numbers triangles similar-areas trig probability electricity lenses mirrors
# Fractions | A fraction is only a way to share. Think of a roti.
[1/4] | Cut one roti into four equal pieces and take one. That is one by four.
[2/4] = [1/2] | Two pieces out of four is half the roti. Divide the top and the bottom by the same number, and the value stays the same.
[1/4] + [2/4] = [3/4] | When the bottoms are the same, add only the tops. One plus two is three.
[1/2] + [1/4] = [2/4] + [1/4] = [3/4] | When the bottoms are different, make them the same first. Half is two by four. Now add.
! [a/b] ÷ [c/d] = [a/b] × [d/c] | To divide, turn the second fraction upside down, and multiply.
[1/2] × [3/5] = [3/10] | To multiply, go straight across. Top with top, bottom with bottom.
? [1/2] + [1/6] = ? > [2/3] > [2/8] > [1/8] | Your turn. What is one by two plus one by six?
= [3/6] + [1/6] = [4/6] = [2/3].
== squares | Squares and square roots | pythagoras quadratic coordinate trig circles surface-volume
# Squares and square roots | A square is a number times itself. That is all.
5^2 = 5 × 5 = 25 | Five squared is five times five. It is twenty five. It is not five times two!
√25 = 5 | The square root goes backwards. Which number times itself gives twenty five? Five.
(-3)^2 = 9 | A minus number squared is always plus, because the two signs are the same.
! 11^2 = 121 , 12^2 = 144 , 13^2 = 169 , 15^2 = 225 | Learn these few by heart. They come in almost every sum with a triangle.
√48 = √{16 × 3} = 4√3 | If the root is not exact, pull out a perfect square. Forty eight is sixteen times three. Sixteen comes out as four.
? √{36 + 64} = ? > 10 > 14 > 100 | Try this. What is the root of thirty six plus sixty four? Add first, and then take the root.
= 36 + 64 = 100, and √100 = 10.
== ratio | Ratio | triangles similar-areas areas-circles heredity probability
# Ratio | A ratio compares two things. How many of this, for how many of that.
2 cups rice : 4 cups water | For two cups of rice, you take four cups of water.
[2/4] = [1/2] → 1 : 2 | Make it small by dividing both by two. One cup of rice needs two cups of water.
[3/5] = [6/x] | Sometimes one number is missing. Three by five is the same as six by x.
! Cross multiply: 3 × x = 5 × 6 | Multiply across, corner to corner. Three times x is five times six.
3x = 30 → x = 10 | So three x is thirty, and x is ten. Three became six, so five became ten. Both are doubled.
? [2/3] = [8/x]. x = ? > 12 > 9 > 6 | Your turn. Two by three is eight by x. Find x.
= 2x = 24, so x = 12.
== percent | Percent | finance statistics probability
# Percent | Percent means, out of one hundred. That is the whole secret.
18% = [18/100] | Eighteen percent is eighteen out of one hundred.
10% of 500 = 50 | Ten percent is easy. Just divide by ten. Ten percent of five hundred is fifty.
18% of 500 = [18/100] × 500 = 90 | For any other percent, write it over one hundred, and multiply. Eighteen percent of five hundred is ninety.
! Price with tax = price + tax | If a thing costs five hundred, and the tax is ninety, you pay both together. That is five hundred and ninety.
500 + 90 = 590 | So the bill is five hundred and ninety rupees.
? 5% of 200 = ? > 10 > 5 > 40 | Now you. What is five percent of two hundred?
= [5/100] × 200 = 10.
== formula | Using a formula | ap statistics surface-volume electricity gravitation lenses mirrors heat current-effects
# Using a formula | A formula is a recipe. Put the right things in, and the answer comes out.
v = u + at | Look at this one. Each letter stands for a number. {a} times t is written without the times sign.
Given: u = 5 , a = 2 , t = 3 | Step one. Write what is given. This line often gets a mark by itself.
v = 5 + 2 × 3 | Step two. Write the formula again, with numbers in place of the letters.
! First × and ÷ , then + and - | Always multiply before you add. This is where many students slip.
v = 5 + 6 = 11 | Two times three is six. Five plus six is eleven.
Answer: v = 11 m/s | Step three. Write the unit with the answer. No unit, and you may lose half a mark.
? If u = 4, a = 3 and t = 2, then v = u + at = ? > 10 > 14 > 9 | Your turn. Use the same formula.
= v = 4 + 3 × 2 = 4 + 6 = 10.
== units | Changing units | heat electricity gravitation surface-volume lenses mirrors
# Changing units | A right sum with a wrong unit gives a wrong answer. So check units first.
1 m = 100 cm | One metre is one hundred centimetres.
Big to small: × | A small unit is a small spoon. You need more of them. So from big to small, multiply.
2.5 m = 2.5 × 100 = 250 cm | Two and a half metres is two hundred and fifty centimetres.
Small to big: ÷ | From small to big, divide.
20 cm = [20/100] = 0.2 m | Twenty centimetres is zero point two metres.
! 1 kg = 1000 g ,  1 h = 60 min ,  1 min = 60 s | Learn these three. In physics, change everything to metres, kilograms and seconds.
? 5 minutes = how many seconds? > 300 > 50 > 65 | Try one. How many seconds are there in five minutes?
= Big to small, so multiply: 5 × 60 = 300.
== angles | Angles and triangles | triangles pythagoras trig heights circles circle-angles constructions
# Angles and triangles | Three small facts about angles open up most of geometry.
Right angle = 90° | A corner of your notebook is a right angle. It is ninety degrees.
Straight line = 180° | A straight line makes one hundred and eighty degrees.
! ∠A + ∠B + ∠C = 180° | In every triangle, the three angles add up to one hundred and eighty.
180 - 90 - 30 = 60 | If one angle is ninety and one is thirty, the third is what is left. Sixty degrees.
@right-triangle | In a triangle with a right angle, the longest side is called the hypotenuse. It is always opposite the right angle.
? Two angles are 50° and 60°. The third is > 70° > 110° > 90° | Your turn. Two angles of a triangle are fifty and sixty. What is the third?
= 180 - 50 - 60 = 70.
== atoms | Atoms and formulas | reactions acids metals carbon periodic
# Atoms and formulas | Chemistry has its own alphabet. Learn a few letters, and it becomes easy.
H , O , C , Na , Cl | Each element has a short name. Hydrogen is H. Oxygen is O. Carbon is C. Sodium is N a, and chlorine is C l.
H_2O | This is water. The small two means two atoms of hydrogen. No number means only one, so there is one oxygen.
2H_2O | The big two in front means two whole molecules of water. So now there are four hydrogen atoms and two oxygen atoms.
! Small number: atoms.  Big number: molecules | Keep these two apart. You can change the big number to balance an equation. Never change the small one.
Na^+ and Cl^- | An atom that gives away an electron becomes plus. An atom that takes one becomes minus. Such atoms are called ions.
? How many oxygen atoms are there in 3CO_2? > 6 > 3 > 5 | Try this. How many atoms of oxygen are in three molecules of carbon dioxide?
= Each CO_2 has 2 oxygen atoms, and 3 × 2 = 6.
== body | From cell to body | life-processes control reproduction cells energy-life animals microbes
# From cell to body | Biology looks like a lot of names. But it all starts from one tiny thing. The cell.
Cell → tissue → organ → system | Many cells make a tissue. Tissues make an organ, like the heart. Organs that work together make a system.
Cell = one brick of the house | Think of a house. One brick is a cell. A wall is a tissue. A room is an organ.
Nucleus: the control room | Inside the cell, the nucleus gives the orders.
Mitochondria: the power house | Mitochondria give the cell its energy. They use food and oxygen to do it.
! Every cell needs food, oxygen and a way to throw out waste | Remember this line. Digestion, breathing, blood and kidneys all exist only to do these jobs.
? Which part of the cell gives energy? > mitochondria > nucleus > cell wall | Your turn. Which part of the cell gives it energy?
= Mitochondria are called the power house of the cell.
== rays | How light travels | mirrors refraction lenses human-eye
# How light travels | Every light chapter is only about one thing. Where does the ray go?
Light goes in a straight line → | Light travels in a straight line. We draw it as a line with an arrow. That line is called a ray.
Normal: the line at 90° to the surface | At the point where the ray hits, draw a dotted line standing straight up. It is called the normal. All angles are measured from it.
Mirror: light turns back | A mirror sends the light back. This is called reflection.
! Angle in = angle out | It leaves at the same angle at which it came. Like a carrom striker hitting the side of the board.
Glass or water: light bends | When light goes into glass or water, its speed changes, so it bends. This is called refraction.
? A ray hits a mirror at 30° to the normal. It leaves at > 30° > 60° > 90° | Now you. A ray comes in at thirty degrees to the normal. At what angle does it leave?
= The angle in is equal to the angle out.
== current | What current is | electricity magnetic current-effects
# What electric current is | You can't see current. So think of water in a pipe.
Battery = water pump | The battery is like a pump. It pushes.
Voltage V = the push | The push is called voltage. We measure it in volts.
Current I = the flow | What flows is called current. We measure it in amperes.
Resistance R = a thin pipe | A thin pipe lets less water through. In a wire, this is called resistance. We measure it in ohms.
! V = I × R | More push, more flow. More resistance, less flow. This is Ohm's law.
I = [V/R] = [12/4] = 3 A | Twelve volts, with a resistance of four ohms, give a current of three amperes.
? V = 10 V and R = 5 Ω. I = ? > 2 A > 50 A > 5 A | Your turn. The voltage is ten and the resistance is five. Find the current.
= I = [10/5] = 2 A.
== genes | Genes and DNA | heredity evolution reproduction cells
# Genes and DNA | Why do you look like your parents? Three small words explain it.
DNA → gene → chromosome | D N A is a very long thread that carries information. One piece of it is a gene. The whole packed thread is a chromosome.
A cookbook: gene = one recipe | Think of a cookbook. The whole book is a chromosome. One recipe is a gene.
Half from mother, half from father | You get one copy of each gene from your mother, and one from your father.
! T is strong, t is weak | A strong gene hides a weak one. We call the strong one dominant, and write it as a capital letter. The weak one is called recessive.
Tt → tall | If a pea plant has one of each, the strong one wins. So the plant is tall.
? A pea plant with the genes tt is > short > tall > medium | Try one. Both its genes are the weak ones. How does the plant look?
= T is for tall. There is no T here to hide the t, so the plant is short.
== en-parts | Noun, verb, adjective | en-words en-reading en-poem
# Noun, verb, adjective | Every sentence is built from a few kinds of words. Know these three, and half of the grammar becomes easy.
Noun = a name: Ravi, book, city, love | A noun is a name. The name of a person, a thing, a place, or a feeling.
Verb = a job: run, eat, think, is | A verb is what somebody does. Run, eat, think. The word is also counts as a verb.
Adjective = how it is: tall, blue, kind | An adjective tells how something is. A tall tree. A blue bag. A kind woman.
The *kind* girl *helps* her *friend*. | Look at this one. Kind tells how the girl is. Helps is what she does. Friend is a name.
! Name → noun     Doing → verb     How it is → adjective | Ask three questions. Is it a name? Is it a doing word? Or does it tell how something is?
kind → kind*ness* → noun | Words can change their job. Kind is an adjective. Kindness is a noun, because it is the name of the quality.
? “The old man walked slowly.” Which word is the verb? > walked > old > man | Your turn. The old man walked slowly. Which word is the verb?
= Walked is what the man did.
== en-tense | Now, before and after | en-info en-news en-story en-reading
# Now, before and after | A verb changes its clothes with time. Let us see how.
Every day: I play     She play*s* | For things that happen every day, use the simple form. With he, she or it, add an s.
Yesterday: I played , I went | For yesterday, most verbs take e d. Some change completely. Go becomes went.
Tomorrow: I will play | For tomorrow, put will before the verb. Nothing else changes.
Now: I am playing | If it is happening just now, use am, is or are, and add i n g to the verb.
! Story and news: before     Table and chart: every day | Remember this for your exam. Stories and news are in the past. Tables and charts are in the present.
? Yesterday Meena … to the market. > went > goes > will go | Now you. Yesterday Meena, something, to the market. Which word fits?
= Yesterday is over, so the verb is in the past: went.
== en-sentence | A correct English sentence | en-letter en-speech en-unseen en-story en-news
# A correct English sentence | You don't need big words. You need short sentences that are correct. There is one order for all of them.
Who + does + what | First who. Then what they do. Then to what or whom.
Ravi + eats + a mango. | Ravi eats a mango. In Hindi or Marathi the verb comes last. In English it comes in the middle.
Where and when: at the end | Where and when come at the end. Ravi eats a mango in the garden every morning.
He *is* tired.   They *are* tired. | Every sentence needs a verb. Don't write, he tired. Write, he is tired.
Question: *Does* Ravi eat a mango? | For a question, a small helping word comes first. Does Ravi eat a mango?
! Capital letter at the start, full stop at the end | Begin with a capital letter, and end with a full stop. It is that simple.
? Which sentence is correct? > My sister reads a book. > My sister a book reads. > My sister reading a book. | Which one is a correct sentence?
= Who: my sister. Does: reads. What: a book.
== hi-ling | लिंग, वचन और ने (Gender, number) | hi-gadya hi-vakya hi-patra hi-nibandh hi-kahani | hi
# लिंग, वचन और ने | हिंदी में सबसे ज़्यादा गलतियाँ इन तीन जगहों पर होती हैं। आज इन्हें पक्का कर लेते हैं।
बड़ा लड़का     बड़ी लड़की     बड़े लड़के | देखो, विशेषण भी बदलता है। बड़ा लड़का, बड़ी लड़की, बड़े लड़के।
मेरा भाई     मेरी किताब | मेरा या मेरी? यह बोलने वाले पर नहीं, चीज़ पर निर्भर है। किताब स्त्रीलिंग है, इसलिए मेरी किताब।
लिंग पहचानो: ‘अच्छा … ’ या ‘अच्छी … ’ | लिंग पता न हो तो उसके आगे अच्छा और अच्छी लगाकर बोलो। अच्छी रोटी सही लगता है, तो रोटी स्त्रीलिंग है।
राम खाना खाता है। → राम *ने* खाना खाया। | जब काम बीत चुका हो और किसी चीज़ पर किया गया हो, तो ने लगता है। राम ने खाना खाया।
! ने के साथ क्रिया चीज़ के अनुसार: राम ने रोटी खा*ई* | ने आते ही क्रिया चीज़ के अनुसार बदलती है। रोटी स्त्रीलिंग है, इसलिए राम ने रोटी खाई।
? सही वाक्य चुनो। > सीता ने पत्र लिखा। > सीता पत्र लिखा। > सीता ने पत्र लिखी। | अब तुम्हारी बारी। कौन-सा वाक्य सही है?
= ने लगा है, और पत्र पुल्लिंग है, इसलिए लिखा।
== hi-matra | सही मात्राएँ (Spelling) | hi-shabd hi-patra hi-nibandh hi-kahani hi-vigyapan | hi
# सही मात्राएँ | एक छोटी मात्रा पूरे शब्द को बदल देती है। चलो, सुनकर लिखना सीखते हैं।
दिन     दीन | दिन, यानी सुबह से शाम। दीन, यानी गरीब। छोटी इ जल्दी बोलो, बड़ी ई को खींचो।
छोटी: कि , मिल , सुत     बड़ी: की , मील , सूत | छोटी मात्रा में आवाज़ छोटी होती है। मिल। बड़ी मात्रा में लंबी। मील।
कि और की | माँ ने कहा कि आओ। यहाँ छोटी इ। राम की किताब। यहाँ बड़ी ई।
में और मैं | घर में, यानी अंदर। मैं, यानी खुद। मैं पर दो मात्राएँ हैं।
! बहुवचन: नदी → नदियाँ , लड़की → लड़कियाँ | नदी से नदियाँ। बहुवचन में बड़ी ई छोटी हो जाती है। यह नियम याद रखो।
? सही शब्द चुनो। > लड़कियाँ > लड़कीयाँ > लडकियां | बताओ, कौन-सा शब्द सही लिखा है?
= बहुवचन में बड़ी ई छोटी हो जाती है, और ड़ के नीचे बिंदु आता है।
== mr-nam | नाम, विशेषण, क्रियापद (Kinds of words) | mr-gadya mr-vyakaran mr-padya mr-batmi | mr
# नाम, विशेषण, क्रियापद | वाक्य काही मोजक्या प्रकारच्या शब्दांनी बनते. हे तीन ओळखता आले की व्याकरण सोपे होते.
नाम = नाव: सीता, पुस्तक, पुणे, आनंद | नाम म्हणजे कशाचे तरी नाव. माणूस, वस्तू, गाव किंवा भावना.
सर्वनाम = नामाऐवजी: मी, तू, तो, ती | तेच नाव पुन्हा नको, म्हणून तो, ती, मी, तू असे शब्द वापरतो. ते सर्वनाम.
विशेषण = कसे आहे: मोठा, गोड, पाच | विशेषण नामाबद्दल अधिक माहिती देते. मोठे झाड, गोड आंबा, पाच मुले.
क्रियापद = काय करतो: खातो, धावली, आहे | क्रियापद वाक्य पूर्ण करते. खातो, धावली, आहे.
! हुशार मुलगी पुस्तक वाचते | हुशार हे विशेषण. मुलगी आणि पुस्तक ही नामे. वाचते हे क्रियापद.
? ‘गोड आंबा पिकला.’ यातील विशेषण कोणते? > गोड > आंबा > पिकला | तुमची पाळी. गोड आंबा पिकला. यातील विशेषण कोणते?
= आंबा कसा आहे? गोड. म्हणून ते विशेषण.
== mr-velanti | वेलांटी आणि उकार (Spelling) | mr-bhasha mr-patra mr-nibandh mr-jahirat mr-batmi | mr
# वेलांटी आणि उकार | शुद्धलेखनाच्या बहुतेक चुका वेलांटी आणि उकाराच्या असतात. चार नियम शिकू.
शेवटी दीर्घ: आई, पाणी, लाडू, पाटी | मराठी शब्दाचा शेवटचा इ किंवा उ दीर्घ असतो. आई, पाणी, लाडू.
अपवाद: आणि, नि | पण आणि या शब्दात ऱ्हस्व. हा शब्द सगळ्यात जास्त चुकतो.
शेवटी दीर्घ असेल तर आधीचा ऱ्हस्व: किती, पहिला | शेवटचे अक्षर दीर्घ असेल, तर त्याच्या आधीचा इ किंवा उ ऱ्हस्व असतो. पहिला, महिना, किती.
संस्कृत शब्द वेगळे: परीक्षा, पूजा | पण संस्कृतातून आलेल्या शब्दांना हा नियम नाही. परीक्षा, पूजा. हे शब्द पाठ करा.
शेवटी अ असेल तर आधीचा दीर्घ: फूल, खीर, गरीब | आणि शब्दाच्या शेवटी अ असेल, तर आधीचा दीर्घ. फूल, खीर, गरीब.
! फूल → फुले     गरीब → गरिबाला | शब्द बदलला की तो दीर्घ पुन्हा ऱ्हस्व होतो. फूल, पण फुले. गरीब, पण गरिबाला.
? शुद्ध शब्द कोणता? > फुले > फूले > फुलें | सांगा, कोणता शब्द बरोबर आहे?
= शेवटचे अक्षर दीर्घ झाले, म्हणून आधीचा उ ऱ्हस्व: फुले.
`;

export type Basic = { id: string; name: string; chapters: string[]; lang: Lang; steps: Step[] };
export const BASICS: Basic[] = SOURCE.split(/^== /m).slice(1).map((block) => {
  const [head, ...lines] = block.trim().split("\n");
  const [id, name, chapters, lang] = head.split(" | ");
  const steps: Step[] = [];
  for (const line of lines) {
    const last = steps.at(-1);
    if (last?.kind === "ask" && line.startsWith("= ")) last.why = line.slice(2);
    else steps.push(parseStep(line));
  }
  return { id, name, chapters: chapters.split(" "), lang: (lang as Lang) ?? "en", steps };
});
export const basic = (id: string | null) => BASICS.find((b) => b.id === id);
export const chapterBasics = (chapterId: string) => BASICS.filter((b) => b.chapters.includes(chapterId));
