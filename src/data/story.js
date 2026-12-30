/**
 * FarrahMerge — 8 Sequential Story Chapters starring Farrah (Tri-Color Corgi) & Lily (Blonde Owner)
 * Every comedic choice uses a real custom SVG icon key (`icon`) — zero system emojis!
 */

export const STORY_CHAPTERS = [
  {
    id: 'ch1_cafe',
    number: 1,
    title: 'The Croissant Caper',
    subtitle: 'Sneaking extra snacks at Sunbeam Café',
    treatCost: 40,
    rewardBones: 3,
    rewardXp: 25,
    scene: 'cafe',
    intro: [
      {
        scene: 'cafe',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'One oat latte for me, and one tiny dog biscuit for my very polite corgi. Stay right here, Farrah!',
      },
      {
        scene: 'cafe_sneak',
        speaker: 'Farrah',
        portrait: 'farrah_mischievous',
        text: '*sniff sniff* ...Wait. Why is there an unguarded butter croissant hovering at exact corgi snout height?!',
      },
      {
        scene: 'cafe_caught',
        speaker: 'Lily',
        portrait: 'lily_shocked',
        text: 'FARRAH! Why do you have flaky pastry crumbs on your eyebrows?!',
      },
    ],
    choicePrompt: 'Quick! How does Farrah handle getting caught red-pawed?',
    choices: [
      {
        id: 'puppy_eyes',
        icon: 'heart',
        label: 'Flash maximum puppy-dog eyes & tilt head',
        outcome: [
          {
            scene: 'cafe_puppyeyes',
            speaker: 'Farrah',
            portrait: 'farrah_puppyeyes',
            text: '*activates ultra-shiny tan eyebrows and gives one microscopic tail wiggle*',
          },
          {
            scene: 'cafe_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Ugh, unfair! Fine, the barista is already laughing—and she’s bringing you a Pup Cup. You little con artist.',
          },
        ],
      },
      {
        id: 'zoomie_dash',
        icon: 'zoomie',
        label: 'Do a dramatic victory zoomie around the patio',
        outcome: [
          {
            scene: 'cafe_zoomie',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: 'NYOOOOM! Catch the tri-color blur if you can, Mom! *honks into a potted fern*',
          },
          {
            scene: 'cafe_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Three laps, zero regrets, and somehow the whole café applauded. Let’s walk off that croissant, fuzzball!',
          },
        ],
      },
    ],
  },
  {
    id: 'ch2_mud',
    number: 2,
    title: 'Mud Puddle Royalty',
    subtitle: 'A freshly bathed corgi meets the dog park',
    treatCost: 95,
    rewardBones: 3,
    rewardXp: 35,
    scene: 'park',
    intro: [
      {
        scene: 'park',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'You smell like chamomile shampoo and your white paws are spotless! Let’s enjoy a nice, dry stroll.',
      },
      {
        scene: 'park_mud',
        speaker: 'Farrah',
        portrait: 'farrah_mischievous',
        text: 'Dry stroll? Counter-offer: THAT glorious puddle shaped like a crown. *SPLASH!*',
      },
      {
        scene: 'park_mud',
        speaker: 'Lily',
        portrait: 'lily_shocked',
        text: 'Farrah! You went from tri-color to ALL-mud color in two seconds flat!',
      },
    ],
    choicePrompt: 'Muddy Farrah locks eyes with Lily’s clean white sneakers...',
    choices: [
      {
        id: 'shake_off',
        icon: 'splash',
        label: 'Initiate turbo-shake right beside Lily',
        outcome: [
          {
            scene: 'park_shake',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: 'BRRRRRR-FLAP-FLAP! Look Mom, now we have matching polka dots!',
          },
          {
            scene: 'park_bath',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Oh, you menace! Straight home to the Grooming Kit—and I’m wearing a raincoat next time!',
          },
        ],
      },
      {
        id: 'mud_loaf',
        icon: 'paw',
        label: 'Sit like a completely innocent mud loaf',
        outcome: [
          {
            scene: 'park_loaf',
            speaker: 'Farrah',
            portrait: 'farrah_puppyeyes',
            text: '*tucks muddy paws neatly under chest* Mud? What mud? I am simply a distinguished brownie.',
          },
          {
            scene: 'park_bath',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'A distinguished brownie who is about to get wrapped in the fluffiest towel we own. Come here, silly!',
          },
        ],
      },
    ],
  },
  {
    id: 'ch3_squirrel',
    number: 3,
    title: 'The Great Squirrel Heist',
    subtitle: 'Picnic diplomacy gone hilariously sideways',
    treatCost: 175,
    rewardBones: 4,
    rewardXp: 45,
    scene: 'picnic',
    intro: [
      {
        scene: 'picnic',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'Checkered blanket, strawberries, and peanut butter bones—nothing can ruin this afternoon picnic!',
      },
      {
        scene: 'picnic_squirrel',
        speaker: 'Farrah',
        portrait: 'farrah_shocked',
        text: 'RED ALERT! Fluffy-tailed bandit at 12 o’clock eyeing MY biscuit basket!',
      },
      {
        scene: 'picnic_squirrel',
        speaker: 'Lily',
        portrait: 'lily_shocked',
        text: 'Wait—that squirrel just grabbed a whole strawberry! Farrah, hold on—!',
      },
    ],
    choicePrompt: 'How does Farrah defend the picnic blanket?',
    choices: [
      {
        id: 'sploot_chase',
        icon: 'zoomie',
        label: 'Full low-rider corgi pursuit around the oak tree',
        outcome: [
          {
            scene: 'picnic_chase',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: 'BORK! BORK! Short legs, maximum torque! ...Okay, he climbed a tree, which is legally cheating.',
          },
          {
            scene: 'picnic_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Brave protector of the picnic! You saved the peanut butter bones, so you’ve earned the biggest one.',
          },
        ],
      },
      {
        id: 'trade_biscuit',
        icon: 'biscuit',
        label: 'Attempt diplomatic biscuit negotiations',
        outcome: [
          {
            scene: 'picnic_trade',
            speaker: 'Farrah',
            portrait: 'farrah_mischievous',
            text: '*nudges one kibble forward politely* Leave the basket, Sir Bushy-Tail, and we call it even.',
          },
          {
            scene: 'picnic_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Did you just strike a peace treaty with a squirrel?! He took the kibble and saluted! Iconic.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4_camping',
    number: 4,
    title: 'Tent Trouble',
    subtitle: 'Locked out under the starry pine trees',
    treatCost: 280,
    rewardBones: 4,
    rewardXp: 55,
    scene: 'camp',
    intro: [
      {
        scene: 'camp',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'Roasting marshmallows under the stars! Just let me grab our cozy blanket from the tent...',
      },
      {
        scene: 'camp_locked',
        speaker: 'Lily',
        portrait: 'lily_shocked',
        text: 'Uh oh... the tent zipper jammed from the inside—and Farrah, you bumped the latch shut while chasing a firefly!',
      },
      {
        scene: 'camp_locked',
        speaker: 'Farrah',
        portrait: 'farrah_mischievous',
        text: '*peeks proudly through the mesh window* Oops! On the bright side, I found the marshmallow bag in here!',
      },
    ],
    choicePrompt: 'How does Farrah help Lily get the tent open?',
    choices: [
      {
        id: 'dramatic_dig',
        icon: 'dig',
        label: 'Dig an overly dramatic rescue tunnel under the flap',
        outcome: [
          {
            scene: 'camp_rescue',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: '*scratch-scratch-POP!* Ta-da! Only knocked over two pillows and freed the zipper pull!',
          },
          {
            scene: 'camp_cozy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'My tiny fuzzy engineer! Come snuggle by the lantern—fireflies can wait till tomorrow.',
          },
        ],
      },
      {
        id: 'opera_howl',
        icon: 'music',
        label: 'Sing a tiny operatic corgi solo for dramatic effect',
        outcome: [
          {
            scene: 'camp_howl',
            speaker: 'Farrah',
            portrait: 'farrah_puppyeyes',
            text: 'Awooo-roo-roooo! *accidentally steps right onto the zipper tab and slides it wide open*',
          },
          {
            scene: 'camp_cozy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: '10/10 vocals AND accidental escape artist! Best camping buddy in the whole forest.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5_salon',
    number: 5,
    title: 'Colette’s Salon Emergency',
    subtitle: 'Crash-landing the fanciest spa day on the block',
    treatCost: 420,
    rewardBones: 5,
    rewardXp: 70,
    scene: 'salon',
    intro: [
      {
        scene: 'salon',
        speaker: 'Colette',
        portrait: 'colette',
        text: 'Welcome to Paw & Polish, Lily! Today is all about serenity, cucumber masks, and poise—',
      },
      {
        scene: 'salon_chaos',
        speaker: 'Farrah',
        portrait: 'farrah_happy',
        text: '*spots bubble machine* BUBBLES!! *launches into a joyful corgi cannonball*',
      },
      {
        scene: 'salon_chaos',
        speaker: 'Lily',
        portrait: 'lily_shocked',
        text: 'Farrah! You now have a bubble beard taller than your ears!',
      },
    ],
    choicePrompt: 'The whole salon freezes and stares at bubble-bearded Farrah...',
    choices: [
      {
        id: 'cucumber_fashion',
        icon: 'sparkle',
        label: 'Own the look with two cucumber slices',
        outcome: [
          {
            scene: 'salon_glam',
            speaker: 'Farrah',
            portrait: 'farrah_mischievous',
            text: '*strikes a supermodel loaf pose with a cucumber slice perched on her nose*',
          },
          {
            scene: 'salon_glam',
            speaker: 'Colette',
            portrait: 'colette',
            text: 'Magnifique!! Avant-garde! Lily, your corgi has invented next season’s spa trend!',
          },
        ],
      },
      {
        id: 'towel_mountain',
        icon: 'sleep',
        label: 'Vanish into the warm fluffy towel basket',
        outcome: [
          {
            scene: 'salon_towel',
            speaker: 'Farrah',
            portrait: 'farrah_sleepy',
            text: '*burrows until only two tri-color ears stick out of warm lavender towels* ...five more minutes...',
          },
          {
            scene: 'salon_glam',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Honestly, that looks heavenly. Even Colette is smiling—looks like we nailed spa day!',
          },
        ],
      },
    ],
  },
  {
    id: 'ch6_raincoat',
    number: 6,
    title: 'Raincoat Rebellion',
    subtitle: 'One tiny drizzle vs. one dramatic corgi',
    treatCost: 580,
    rewardBones: 5,
    rewardXp: 85,
    scene: 'porch',
    intro: [
      {
        scene: 'porch',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'Just a gentle spring drizzle, Farrah! Let’s zip up your sunny yellow raincoat and say hi to Koda.',
      },
      {
        scene: 'porch_freeze',
        speaker: 'Farrah',
        portrait: 'farrah_shocked',
        text: '*becomes an immovable 25-pound statue the exact millisecond the raincoat touches her back*',
      },
      {
        scene: 'porch_freeze',
        speaker: 'Lily',
        portrait: 'lily_laugh',
        text: 'Oh no, not the Raincoat Freeze! How can you sprint through mud puddles yet fear one tiny jacket?',
      },
    ],
    choicePrompt: 'Koda waves from the sidewalk! What breaks the Raincoat Freeze?',
    choices: [
      {
        id: 'runway_strut',
        icon: 'star',
        label: 'Break into a sassy sidewalk runway strut',
        outcome: [
          {
            scene: 'porch_strut',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: '*prances proudly with bouncy yellow hood* Actually? Yellow makes my black-and-tan fur POP.',
          },
          {
            scene: 'porch_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Look at that confidence! Rainy walks just became your runway, Miss Farrah!',
          },
        ],
      },
      {
        id: 'steal_sock',
        icon: 'sock',
        label: 'Demand Lily’s cozy polka-dot sock as a trade',
        outcome: [
          {
            scene: 'porch_sock',
            speaker: 'Farrah',
            portrait: 'farrah_mischievous',
            text: '*trots outside carrying Lily’s spare sock like a royal banner* Fair trade complete!',
          },
          {
            scene: 'porch_happy',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'A raincoat AND my sock?! Every neighbor is going to ask about your fashion statement!',
          },
        ],
      },
    ],
  },
  {
    id: 'ch7_bakeoff',
    number: 7,
    title: 'The Barkery Bake-Off',
    subtitle: 'Winning over the toughest Pug judge in town',
    treatCost: 780,
    rewardBones: 6,
    rewardXp: 100,
    scene: 'bakeoff',
    intro: [
      {
        scene: 'bakeoff',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'Our Peanut Butter Bark Cake is finally frosted! Now we just have to impress Head Judge Barnaby.',
      },
      {
        scene: 'bakeoff_judge',
        speaker: 'Barnaby',
        portrait: 'barnaby',
        text: 'Hmph. I have tasted forty-seven biscuits today. Show me something truly extraordinary.',
      },
      {
        scene: 'bakeoff_judge',
        speaker: 'Farrah',
        portrait: 'farrah_mischievous',
        text: '*eyeballs a stray frosting swirl on the edge of the cake stand* Must... resist... tasting...',
      },
    ],
    choicePrompt: 'It’s judging time! How does Farrah help seal the blue ribbon?',
    choices: [
      {
        id: 'quality_test',
        icon: 'cupcake',
        label: 'Boop one tiny frosting swirl as “official quality check”',
        outcome: [
          {
            scene: 'bakeoff_win',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: '*licks nose with frosting dot* Certified 100% scrumptious by Chief Corgi Officer!',
          },
          {
            scene: 'bakeoff_win',
            speaker: 'Barnaby',
            portrait: 'barnaby',
            text: '...Hmph! Bold presentation. Incredible peanut-butter ratio. First place to Lily & Farrah!',
          },
        ],
      },
      {
        id: 'charm_barnaby',
        icon: 'bow',
        label: 'Offer Barnaby an extra Pup Cup garnish with a bow',
        outcome: [
          {
            scene: 'bakeoff_win',
            speaker: 'Farrah',
            portrait: 'farrah_puppyeyes',
            text: '*performs a synchronized corgi bow beside the cake*',
          },
          {
            scene: 'bakeoff_win',
            speaker: 'Barnaby',
            portrait: 'barnaby',
            text: 'Finally, a bakery that respects hospitality! Ten out of ten—blue ribbon awarded!',
          },
        ],
      },
    ],
  },
  {
    id: 'ch8_party',
    number: 8,
    title: 'Backyard Moonlight Party',
    subtitle: 'Lanterns, treats & the whole neighborhood pack',
    treatCost: 1050,
    rewardBones: 8,
    rewardXp: 130,
    scene: 'party',
    intro: [
      {
        scene: 'party',
        speaker: 'Lily',
        portrait: 'lily_happy',
        text: 'Fairy lights are twinkling, Bark Cakes are sliced, and every dog on Maple Lane is here to celebrate!',
      },
      {
        scene: 'party',
        speaker: 'Sunny',
        portrait: 'sunny',
        text: 'Farrah’s backyard is the coziest hangout in the whole neighborhood! Happy lantern night!',
      },
      {
        scene: 'party',
        speaker: 'Farrah',
        portrait: 'farrah_happy',
        text: '*heart full, ears perked* All my favorite pups, endless snacks, and my favorite human right here!',
      },
    ],
    choicePrompt: 'How does Farrah kick off the grand moonlight finale?',
    choices: [
      {
        id: 'zoomie_parade',
        icon: 'star',
        label: 'Lead the neighborhood pack in a glowing zoomie parade',
        outcome: [
          {
            scene: 'party_finale',
            speaker: 'Farrah',
            portrait: 'farrah_happy',
            text: 'FOLLOW THE SHORTEST LEGS! *leads Koda, Sunny, Pip, Colette & even Barnaby under the fairy lights*',
          },
          {
            scene: 'party_finale',
            speaker: 'Lily',
            portrait: 'lily_laugh',
            text: 'Cheers to endless adventures, endless treats, and the happiest little corgi in the world!',
          },
        ],
      },
      {
        id: 'cozy_snuggle',
        icon: 'sleep',
        label: 'Curl up in Lily’s lap with a warm biscuit',
        outcome: [
          {
            scene: 'party_finale',
            speaker: 'Farrah',
            portrait: 'farrah_sleepy',
            text: '*happy corgi sigh* Best adventures always end right here with you, Lily.',
          },
          {
            scene: 'party_finale',
            speaker: 'Lily',
            portrait: 'lily_happy',
            text: 'Sweet dreams, Farrah. Tomorrow we’ve got a whole new board full of mischief waiting!',
          },
        ],
      },
    ],
  },
];
