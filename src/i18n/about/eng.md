# Who's Stanisav?

He is an animated 3D character who physically visualizes the linguistic properties of languages.

## How does he do it?

Every language is different. They can be isolating, agglutinative, fusional or polysynthetic. Some have declension, others have evidentiality or verb aspect, different numbers of phonemes, genders, or flexibility of word order. Some are tonal, some have pitch accent, and all kinds of other properties, just like some dogs have bigger muzzles and some cats have longer tails.

These properties are visualized by Stanisav by mapping them to physical properties of his face.

![Genders](public/illustrations/gender-count.png)
Number of noun classes / genders → number of eyebrows

![Verb aspect](public/illustrations/verb-aspect.png)
Verb aspect → width of his eyelids

![Evidentiality](public/illustrations/evidentiality.png)
Evidentiality → size of his eyes

![Word order](public/illustrations/word-order.png)
Word order → arcs on his nose, from outermost to innermost:

1. C-shape → subject
2. U-shape → verb
3. O-shape → object

![Isolating morphology](public/illustrations/morphology-1.png)
Morphology → shape of his face

![Declension](public/illustrations/case-count.png)
Number of declension cases → number of tufts in his moustache

![Tonality](public/illustrations/tonality.png)
Tonality → pattern on his tongue

![Phonemes](public/illustrations/phoneme-count.png)
Number of phonemes → number of teeth

Word order flexibility → how much he jumps around:

1. Rigid → only spins around the Y axis
2. Semi-flexible → does somersaults around the Z axis
3. Flexible → does somersaults around the Z and X axes

## Where does he live?

He lives on a planet made of languages instead of countries. No ground, no oceans, no borders. Languages are distributed evenly, regardless of their number of speakers. They have generative colors, independent of national flags. The only exception is the nose, where I did eventually apply colors like those you might see on national flags or football jerseys, but even that I did grudgingly, as a sort of compromise, because most people would expect those kinds of colors.

Click on any language: Stanisav will get its facial features, and you will hear a sample by a native speaker and one by Stanisav's designer. Stanisav will animate in response to the audio visualization, and if the language has more flexible word order, he will also jump around a little.

You can sort languages and filter them by various linguistic criteria. That way you can see various relationships in context, which in turn helps you understand them better.

## Who made him?

I did. I designed and programmed him, gave him a voice (my own voice) and added bass guitar accompaniment.

I made moderate use of AI in various aspects of the project, but Stanisav is not AI; he is me.

## What can you do with Stanisav?

Most of the settings are exposed in the menu, so click around—you can modify practically anything. It is for everyone, especially designers, linguists, musicians, and curious people in general.

### If you are interested in design

Expand the menu and click the `Controls` tab. There you will find most of his visual controls, and you can customize them drastically:

- Stanisav's appearance
- The ways he visualizes the sound of language samples
- The ways languages are distributed across their “Earth”
- Colors, shader materials, motion, and more

If things get out of hand while customizing, the good old “Reset to defaults” button is pinned to the bottom of the Controls tab.

### If you are interested in music

Here you can find all 232 languages spoken by me. Sometimes it might sound as if I am singing, but I am not. I'm just talking, trying to sound like the speakers in the original samples. It might sound like singing because every language has a melody, which has an expressive function in all languages; in tonal and pitch-accent languages, it even determines meaning!

To emphasize exactly that musical aspect of our languages, I also added acoustic bass guitar to my samples. In most cases, it follows the speech. But in some cases, I took the opportunity to play my favorite classical composers. If you're that kind of nerd, see if you can find how many samples are borrowed from Beethoven, Brahms, and especially Dvořák.

The original language samples are gathered from all kinds of YouTube videos: language learning, news, handicrafts, cooking, and more. For now, you can also hear the original samples after my versions. As soon as any of the source video authors starts complaining—which is statistically bound to happen—I'll have to remove the originals. In any case, there is always a link to the source video in the bottom bar.

### If you are interested in linguistics or are a teacher

- Use the `Sort by` dropdown to sort languages according to different criteria.
- Use the `App language` dropdown to see the entire app in a different language.
- Use the `Filters` tab to limit the choice of languages to particular criteria. This is very useful if 232 languages feel overwhelming.
- Use the `Display` dropdown to show languages by their native names, regardless of the app language.
- Or, if you are a nerd like me, use it to show them by their three-letter ISO codes. It's totally cryptic but beautiful.
- For even bigger nerds, there is Kavski. More about Kavski in the following section.

## What is Kavski?

Kavski is one of the latest additions to the app. It is a different model for naming languages.

Generally, languages are named after the nations that speak them. That's exactly the aspect I want to avoid. Stanisav is about languages in their essence, devoid of their national origin. As I already said, that's also why I use a generative color scale instead of what most people would expect: national flags, coats of arms, or football jerseys.

But what kind of names should I give languages? Well, I happen to know one model from my native language, formerly called Serbo-Croatian and nowadays Serbian, Croatian, Bosnian, Montenegrin, with probably even more to come in years to come. Before it was split across national boundaries, it had three dialects: Shtokavian, Kajkavian, and Chakavian. These names were not national; they came from the way you say the word “what” in each dialect, so they were linguistically based.

So, in Stanisav, I had the idea of expanding that model to all languages. For example:

- English → what → Whatkavian
- German → was → Waskavian
- Italian → cosa → Cosakavian
- Turkish → ne → Nekavian

At first glance, it surely looks nuts. But, as Shakespeare said: _Though this be madness, yet there is method in’t._

Try it out, and you'll see that it's a great model. I do hope it will eventually prevail in our civilization. It lets you learn at least one word in every language and naturally puts related languages close to each other in alphabetical order. Actually, it goes too far with that: Spanish and Portuguese both became Quekavian, Czech and Polish both became Cokavian, and there are whole groups with the same name. But I don't say this model is perfect, only that it's great.

But I'm not mad enough to make it the app's default, and currently it's available in only a few locales. If you want to see Kavski names, choose it from the `Display` dropdown in the menu. If they aren't available in your language yet, they will default to their English versions.

## Is this also suitable for my kids?

In my opinion, yes. Stanisav is a cartoon character after all; he is meant to look funny and friendly. Your kids, or your pupils if you're a teacher, will get familiar with an unusual graphic concept and at least hear many foreign languages before they develop an aversion to some of them.

## Why don't you make some games out of this?

I will. Meanwhile, you can gamify it in your own way, especially with the various controls in the menu.

## If you are a front-end developer

Install the dependencies with `npm install`, then start the app with `npm run dev`.
