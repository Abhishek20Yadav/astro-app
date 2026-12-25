const zodiacSigns = [
    "Capricorn ♑ (Makar)", "Aquarius ♒ (Kumbh)", "Pisces ♓ (Meen)", "Aries ♈ (Mesh)",
    "Taurus ♉ (Vrishabh)", "Gemini ♊ (Mithun)", "Cancer ♋ (Kark)", "Leo ♌ (Singh)",
    "Virgo ♍ (Kanya)", "Libra ♎ (Tula)", "Scorpio ♏ (Vrishchik)", "Sagittarius ♐ (Dhanu)"
];


// Based on Date, size 31
const compliments = [
    "You lead quietly, and people still follow you.",
    "Your smile can change the mood of a whole room.",
    "You see ideas where others see nothing.",
    "Your kindness stays with people long after you leave.",
    "You pick up new skills faster than you realise.",
    "People feel safe sharing their secrets with you.",
    "Your patience gets you where shortcuts never could.",
    "Your energy makes boring days feel alive.",
    "When things get messy, you find the way out.",
    "You remember the little things that matter most.",
    "You walk forward even when you are scared.",
    "You listen in a way that makes people feel valued.",
    "Your thinking is different, and that is your edge.",
    "You fall, you learn, and you rise stronger.",
    "Your hard work is building something bigger than you think.",
    "You have a heart that wishes well even for strangers.",
    "You can turn a stranger into a friend in minutes.",
    "Your honesty makes you rare and respected.",
    "Your humour can rescue the dullest moment.",
    "Without trying, you inspire the people around you.",
    "You stay steady when everyone else panics.",
    "You notice details that others walk right past.",
    "Once you decide something, nothing can stop you.",
    "You give without keeping count.",
    "Your quiet confidence speaks louder than words.",
    "You think deeply, so your choices carry weight.",
    "You are the friend people are lucky to have.",
    "You can find hope even on a bad day.",
    "You have talent that is still waiting to fully shine.",
    "You understand life better than most people your age.",
    "You bring warmth wherever you go."
];


// size 20
const victimCardCompliments = [
    "You give your all, yet rarely get the same back.",
    "Your good intentions are often misread.",
    "You care deeply, even when you act like you don't.",
    "Your late nights and hard work often go unseen.",
    "You trust with a full heart, and it has hurt you.",
    "You show up for people who forget to show up for you.",
    "Your smile hides more than anyone guesses.",
    "Your kindness is sometimes mistaken for weakness.",
    "You forgive quickly, but you never fully forget.",
    "Your silence is often mistaken for attitude.",
    "You keep everyone happy and forget yourself.",
    "Others sometimes get credit for what you did.",
    "Some people remember you only when they need help.",
    "You overthink at night about words said in the day.",
    "Your honesty has cost you a few people.",
    "You expect loyalty because you give it completely.",
    "Good things take longer to reach you, but they last.",
    "You solve everyone's problems and hide your own.",
    "You doubt yourself even after doing well.",
    "You act strong when all you want is a break."
];


// size is 30
const recommendations = [
    "Finish the one task you have been avoiding.",
    "Spend 30 minutes learning a skill for your future.",
    "Call someone you have been missing.",
    "Drink a glass of water before reading further.",
    "Write down three goals for this month.",
    "Sleep on time tonight, your mind has earned it.",
    "Read ten pages of a good book.",
    "Clean your desk and feel your mind clear up.",
    "Thank someone who helped you recently.",
    "Keep your phone away for one focused hour.",
    "Take a 20 minute walk without headphones.",
    "Have one meal with your family, no screens.",
    "Try something new, even if you are bad at it at first.",
    "Play the song that always lifts your mood.",
    "Help someone without waiting to be asked.",
    "Plan tomorrow before you go to bed.",
    "Take five slow breaths before any big decision.",
    "Save a little money today, however small.",
    "Stretch for five minutes and reset your body.",
    "Ask that question you have been holding back.",
    "Say no to one thing that drains your energy.",
    "Step outside and watch the sky for a while.",
    "Revise one topic you learned this week.",
    "Don't reply in anger, wait ten minutes.",
    "Give someone a genuine compliment.",
    "Keep one small promise you made to yourself.",
    "Write down one thing you are proud of.",
    "Delete the clutter from your phone.",
    "Solve one puzzle or coding problem.",
    "Celebrate a small win, you deserve it."
];


// zodiacSigns ke order mein: [planet, element, swabhav]
const details = [
    ["Saturn", "Earth", "focused and patient, building success step by step"],
    ["Saturn", "Air", "an original thinker who likes doing things your own way"],
    ["Jupiter", "Water", "a gentle dreamer with a powerful imagination"],
    ["Mars", "Fire", "fearless and quick to take the first step"],
    ["Venus", "Earth", "calm, loyal and someone people can rely on"],
    ["Mercury", "Air", "curious, quick-witted and great with words"],
    ["Moon", "Water", "deeply caring and protective of your loved ones"],
    ["Sun", "Fire", "warm, confident and born to stand out"],
    ["Mercury", "Earth", "sharp, practical and careful about every detail"],
    ["Venus", "Air", "fair-minded, friendly and a lover of peace"],
    ["Mars", "Water", "intense, determined and very hard to fool"],
    ["Jupiter", "Fire", "optimistic, honest and always ready for adventure"]
];


module.exports = { zodiacSigns, compliments, victimCardCompliments, recommendations, details };