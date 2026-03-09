export interface Post {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  imageAttribution?: string;
}

export const posts: Post[] = [
  {
    id: "muse",
    title: "Muse",
    date: "June, 2025",
    excerpt: "My muse's loins can dim the sun more fierce and warm than any summer knows...",
    imageUrl: "https://lh3.googleusercontent.com/d/18pjFiP59_jWMjW4jIhd9GavHKpBRXiEE",
    imageAttribution: "Abduction of Helen (1879), Rudolf Friedrich von Deutsch",
    content: `My muse's loins can dim the sun
more fierce and warm than any summer knows,
if earth sustains the world's allure—
blessed is the earth above which my muse goes.

'A hundred Bards would die', she boasts,
'if told to sing below my holy shrine.
What's worth the canvas, that oil brush
that never has portrayed this arching spine?

Vain was the sculptor who couldn't shape
in marble the appeal of these bright eyes,
no man e'er lived who on his knees
didn't beg for love when he beheld me rise'.

And yet, not Helen, but the war
outlived the face that launched a thousand ships,
not Cleopatra, but her name
still stirs the dust of long-decaying scripts.

No, not Antoinette, but the blame
for her extravagance has yet remained.
Where is the queen, if not the bust
in limestone, saying Nefertiti reigned?

But if not for Mumtaz, what's Taj,
the labour of those twenty thousand men?
Two mortals once adorned in gold
through marble can at most adore again.`
  },
  {
    id: "l-appel-du-vide",
    title: "L'appel du Vide",
    date: "March, 2024",
    excerpt: "I have long-loved cliffs, the bodiless air 'tween rooftops & earth, though the grasses more...",
    imageUrl: "https://lh3.googleusercontent.com/d/1qrTXSkqdCogHOnHXLjeo_4oMp93qOci5",
    imageAttribution: "L'Appel du Vide (2018), Gretchen Andrew",
    content: `I have long-loved cliffs, the bodiless air
'tween rooftops & earth, though the grasses more,
I've extended a foot & stepped back ere

I could fly thinking some faraway shore
had reasons to tread, live placid & free.
That past my wars, outside the terrace door

my mother had dreams though none above me
that Edelweiss though gentle endure strong,
untaught monarchs ne'er go astray in sea.

But deeper's the silence if there be songs,
the moon never succoured a seed to sprout.
I've dibbled the goods, reaped only my wrongs

asked clouds to sink in blistering drought.
And where is life, being a rock in bower
to swallow the screeches & foster doubt,

what is a monocarp void of flowers
to value your life for a lush bouquet?
I've stepped, retreated, tried many an hour

I've seen death loitering at break of day,
& heard new miseries, malign & tall
intone sweet names to inveigle its prey.

But the boundless void has far kinder call,
untrodden cities yet intimate streets!
what pleasure at last to stumble & fall

have soft azaleas grow over your meat.
To exhale & gape at the greenwoods deep,
hover in breeze in withering heat.

So forget the pain & one last time weep
& then fly higher, awake or asleep.`
  },
  {
    id: "no-longer-me",
    title: "No Longer Me",
    date: "March, 2024",
    excerpt: "I fear I am no longer me these eyes though mine, they do not see the selfsame way...",
    imageUrl: "https://lh3.googleusercontent.com/d/1P8qfu40xKbX7RmphHx7whhn8p3fZb91E",
    imageAttribution: "Rowing Home the Schoof-Stuff (1886), Peter Henry Emerson and T.F. Goodall",
    content: `I fear I am no longer me
these eyes though mine, they do not see
the selfsame way, these hands no more
fight storms that brew inside the door.
In meadows near, sweet notes I hear
and yet, no birdsong lulls these ears,
the selfsame scents no longer bring
my love to spring from common things.
No dream's unreached, my trust didn't break,
no loss, and yet, I feel the ache,
the leaves are green, the season's fair
but still, befoul my finite air.
I seek the drops, the rivers dry
I hold my life, it slithers by.
I'm out to flee, cross land and sea,
pursue the stars and find old me.`
  },
  {
    id: "flawed-perfection",
    title: "Flawed Perfection",
    date: "July, 2022",
    excerpt: "Honey, let me not fall for balmy days formed by the lure of your deiform face...",
    imageUrl: "https://lh3.googleusercontent.com/d/1vw3TZITTDIBQhR3fhfEW8Xg-L57aLr88",
    imageAttribution: "The Storm (1880), Pierre Auguste Cot",
    content: `Honey, let me not fall for balmy days
formed by the lure of your deiform face,
but for the nights, that cimmerian space
deeper than oceans held under the grace.
Oh, not for the eyes but the tears they own
unheeded and silent, discharged in lone,
not for the trophies but for things unknown, 
those vehement battles behind milestones.

'Cause love's not just the moon but also scars, 
embracing shortcomings the way we are.
To turn into pillars for things we lack, 
traversing together life's abstruse track.
So let's put our flaws in a single ball
and look deep into it each time we fall,
and when you'd find in me your reflection
know that we have built our own perfection.`
  },
  {
    id: "i-love-thee-not",
    title: "I Love Thee Not",
    date: "February, 2022",
    excerpt: "I love thee not but only when in morning time the daisies sway, and blackbirds trill...",
    imageUrl: "https://lh3.googleusercontent.com/d/1jX2JJ1p4V1S5yqzVb200oDVeHsWSqT7W",
    imageAttribution: "The Lady of Shalott (1888), John William Waterhouse",
    content: `I love thee not but only when
in morning time the daisies sway,
and blackbirds trill and do convey
that dusk turns dawn to strive again;
like fragile boats that go astray
in wild and roaring boundless seas,
bit by bit all unknowingly
to sense thy touch my nerves decay.

I love thee not but all noontide
when hopelessly sunshine I chase,
and go all out yet can't erase
my timeless angst that burns inside;
from all the ends and every place
thy gentle odours slowly creep,
and seduce me to fall and sleep
remembering thy sweet embrace.

I love thee not but every night
when splintered hopes I blend anew,
and pleasant thoughts all raw and true
do strike my breast to paint and write;
through moon and stars with vivid hues
thy sweet face enhances the sky,
and bit by bit through lows and highs
I better in my dreams love you.`
  }
];