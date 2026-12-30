(() => {
  'use strict';

  if (location.pathname.endsWith('/') && location.pathname !== '/') {
    const base = document.createElement('base');
    base.href = location.href;
    document.head.appendChild(base);
    history.replaceState(null, '', location.pathname.slice(0, -1) + location.search + location.hash);
  }

  // Right-click stays off, except on the email link, so the address can be copied
  // by anyone whose computer has no mail app set up.
  document.addEventListener('contextmenu', e => {
    if (!e.target.closest('a[href^="mailto:"]')) e.preventDefault();
  });

  // Nothing on the page can be reached with the Tab key. Whatever this file creates
  // that could be (images, Details buttons) sets its own tabIndex to -1.
  document.querySelectorAll('a, button').forEach(el => { el.tabIndex = -1; });

  // Artists in alphabetical order, then their eras, in the order of the numbered portfolio folders. Work with no era has no era name. Each id matches a menu link in index.html.
  // Every block inside an era is one square. Every line inside a block is one image in it, shown one at a time:
  // each design, and each other size, colour or wording of it.
  // Images keep their portfolio filenames, without the number in front.
  const design = [
    ['design-apollored1', 'ApolloRed1', [
      ['Antagonist 2.0 Tour', [
        [
          'apollored1/antagonist-2-0-tour/merch-1',
          'apollored1/antagonist-2-0-tour/lip-tat-girl-long-sleeve-t-shirt-1',
          'apollored1/antagonist-2-0-tour/eyes-hoodie-1',
          'apollored1/antagonist-2-0-tour/beanie-1',
        ],
        [
          'apollored1/antagonist-2-0-tour/merch-2',
          'apollored1/antagonist-2-0-tour/lip-tat-girl-long-sleeve-t-shirt-2',
          'apollored1/antagonist-2-0-tour/eyes-hoodie-2',
          'apollored1/antagonist-2-0-tour/beanie-2',
        ],
      ]],
      ['Other', [
        [
          'apollored1/other/discord',
        ],
      ]],
    ]],
    ['design-bas', 'Bas', [
      ['', [
        [
          'bas/tour-ticket-giveaway',
        ],
      ]],
    ]],
    ['design-destroy-lonely', 'Destroy Lonely', [
      ['Drop Dead Gorgeous', [
        [
          'destroy-lonely/drop-dead-gorgeous/von-dutch-hollywood-merch',
        ],
        [
          'destroy-lonely/drop-dead-gorgeous/grey-day-tour-merch',
        ],
      ]],
      ['</3³', [
        [
          'destroy-lonely/broken-hearts-3/producers',
        ],
        [
          'destroy-lonely/broken-hearts-3/merch-1',
          'destroy-lonely/broken-hearts-3/top-floor-boss-poem-t-shirt',
          'destroy-lonely/broken-hearts-3/piercing-girl-t-shirt',
          'destroy-lonely/broken-hearts-3/witch-long-sleeve-t-shirt',
          'destroy-lonely/broken-hearts-3/logo-mania-hoodie',
          'destroy-lonely/broken-hearts-3/coffee-table-zine-1',
          'destroy-lonely/broken-hearts-3/cd',
          'destroy-lonely/broken-hearts-3/cassette',
          'destroy-lonely/broken-hearts-3/digital-mixtape',
        ],
        [
          'destroy-lonely/broken-hearts-3/merch-2',
          'destroy-lonely/broken-hearts-3/coffee-table-zine-2',
        ],
      ]],
      ['LOVE LASTS FOREVER', [
        [
          'destroy-lonely/love-lasts-forever/release-party',
        ],
        [
          'destroy-lonely/love-lasts-forever/fan-packs',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-1',
        ],
        [
          'destroy-lonely/love-lasts-forever/website-16x9',
          'destroy-lonely/love-lasts-forever/website-9x16',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/forever-tour-merch',
          'destroy-lonely/love-lasts-forever/does-love-last-t-shirt',
          'destroy-lonely/love-lasts-forever/love-hurts-true-story-t-shirt',
          'destroy-lonely/love-lasts-forever/forever-tour-jersey',
          'destroy-lonely/love-lasts-forever/bbymoney-long-sleeve-t-shirt',
          'destroy-lonely/love-lasts-forever/bbymoney-worldwide-ga-hoodie',
          'destroy-lonely/love-lasts-forever/bbymoney-red-bandana',
        ],
        [
          'destroy-lonely/love-lasts-forever/ba-flag-scavenger-hunt',
        ],
        [
          'destroy-lonely/love-lasts-forever/tour-tickets-and-care-package-giveaway',
        ],
        [
          'destroy-lonely/love-lasts-forever/roblox-ugc',
        ],
      ]],
      ['If Looks Could Kill', [
        [
          'destroy-lonely/if-looks-could-kill/merch',
          'destroy-lonely/if-looks-could-kill/ghoul-hoodie',
          'destroy-lonely/if-looks-could-kill/girl-t-shirt',
          'destroy-lonely/if-looks-could-kill/possession-hoodie',
          'destroy-lonely/if-looks-could-kill/cd-1',
        ],
        [
          'destroy-lonely/if-looks-could-kill/pop-up-merch',
          'destroy-lonely/if-looks-could-kill/choker-hoodie',
          'destroy-lonely/if-looks-could-kill/nun-hoodie',
          'destroy-lonely/if-looks-could-kill/how-u-feel-long-sleeve-t-shirt',
          'destroy-lonely/if-looks-could-kill/bloody-neck-long-sleeve-t-shirt',
          'destroy-lonely/if-looks-could-kill/look-killa-juice',
        ],
        [
          'destroy-lonely/if-looks-could-kill/look-killa-box-set-1',
          'destroy-lonely/if-looks-could-kill/look-killa-vhs',
          'destroy-lonely/if-looks-could-kill/green-look-killa-mask-1',
          'destroy-lonely/if-looks-could-kill/cd-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/2-year-anniversary-merch',
          'destroy-lonely/if-looks-could-kill/long-sleeve-t-shirt',
          'destroy-lonely/if-looks-could-kill/pixel-lady-horror-hoodie',
          'destroy-lonely/if-looks-could-kill/killa-mask',
          'destroy-lonely/if-looks-could-kill/look-killa-box-set-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/signed-bundle-giveaway',
        ],
        [
          'destroy-lonely/if-looks-could-kill/gift-box-giveaway',
        ],
        [
          'destroy-lonely/if-looks-could-kill/insidious-the-red-door-giveaway-16x9',
          'destroy-lonely/if-looks-could-kill/insidious-the-red-door-giveaway-9x16',
          'destroy-lonely/if-looks-could-kill/insidious-the-red-door-giveaway-invite',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-concert',
        ],
        [
          'destroy-lonely/if-looks-could-kill/the-look-killa-mask',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-world',
        ],
        [
          'destroy-lonely/if-looks-could-kill/green-look-killa-mask-2',
        ],
      ]],
      ['NO STYLIST', [
        [
          'destroy-lonely/no-stylist/ns-ultra-listening-party',
        ],
        [
          'destroy-lonely/no-stylist/merch',
        ],
        [
          'destroy-lonely/no-stylist/tour-merch',
        ],
        [
          'destroy-lonely/no-stylist/4-year-anniversary-merch',
          'destroy-lonely/no-stylist/t-shirt',
          'destroy-lonely/no-stylist/long-sleeve-t-shirt',
          'destroy-lonely/no-stylist/hoodie',
          'destroy-lonely/no-stylist/trucker-hat-1',
          'destroy-lonely/no-stylist/trucker-hat-2',
          'destroy-lonely/no-stylist/vinyl',
        ],
        [
          'destroy-lonely/no-stylist/signed-vinyl-giveaway',
          'destroy-lonely/no-stylist/signed-vinyl-giveaway-boost',
        ],
        [
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-1',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-2',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-3',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-4',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-5',
          'destroy-lonely/no-stylist/vinyl-and-tour-tickets-giveaway-boost-6',
        ],
        [
          'destroy-lonely/no-stylist/tour-scavenger-hunt-berlin',
          'destroy-lonely/no-stylist/tour-scavenger-hunt-london',
          'destroy-lonely/no-stylist/tour-scavenger-hunt-paris',
        ],
        [
          'destroy-lonely/no-stylist/roblox-concert',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'destroy-lonely/antagonist-2-0-tour/merch-1',
          'destroy-lonely/antagonist-2-0-tour/cyber-spam-t-shirt-1',
          'destroy-lonely/antagonist-2-0-tour/mirror-girls-t-shirt-1',
          'destroy-lonely/antagonist-2-0-tour/look-pain-in-the-eye-long-sleeve-t-shirt-1',
          'destroy-lonely/antagonist-2-0-tour/broken-heart-hoodie-1',
        ],
        [
          'destroy-lonely/antagonist-2-0-tour/merch-2',
          'destroy-lonely/antagonist-2-0-tour/cyber-spam-t-shirt-2',
          'destroy-lonely/antagonist-2-0-tour/mirror-girls-t-shirt-2',
          'destroy-lonely/antagonist-2-0-tour/look-pain-in-the-eye-long-sleeve-t-shirt-2',
          'destroy-lonely/antagonist-2-0-tour/broken-heart-hoodie-2',
        ],
      ]],
      ['Other', [
        [
          'destroy-lonely/other/email-list',
        ],
        [
          'destroy-lonely/other/discord',
        ],
      ]],
    ]],
    ['design-dreamville', 'Dreamville', [
      ['', [
        [
          'dreamville/revenge-of-the-dreamers-iii-5-year-anniversary-vinyl-giveaway-1',
          'dreamville/revenge-of-the-dreamers-iii-5-year-anniversary-vinyl-giveaway-2',
        ],
      ]],
    ]],
    ['design-hxg', 'HXG', [
      ['MADNESS', [
        [
          'hxg/madness/rage-room-listening-event',
        ],
        [
          'hxg/madness/complexcon-tickets-giveaway',
        ],
      ]],
      ['Homixide Lifestyle 2', [
        [
          'hxg/homixide-lifestyle-2/scratch-to-reveal-1',
          'hxg/homixide-lifestyle-2/scratch-to-reveal-2',
          'hxg/homixide-lifestyle-2/scratch-to-reveal-3',
        ],
        [
          'hxg/homixide-lifestyle-2/fan-packs',
          'hxg/homixide-lifestyle-2/fan-pack-1',
          'hxg/homixide-lifestyle-2/fan-pack-2',
        ],
        [
          'hxg/homixide-lifestyle-2/merch',
        ],
        [
          'hxg/homixide-lifestyle-2/twitch-overlay',
        ],
        [
          'hxg/homixide-lifestyle-2/bundles',
          'hxg/homixide-lifestyle-2/flames-bundle',
          'hxg/homixide-lifestyle-2/hardy-bundle',
        ],
        [
          'hxg/homixide-lifestyle-2/los-angeles-show-tickets-giveaway',
        ],
        [
          'hxg/homixide-lifestyle-2/signed-cd-giveaway',
        ],
        [
          'hxg/homixide-lifestyle-2/signed-cd-scavenger-hunt',
        ],
        [
          'hxg/homixide-lifestyle-2/roblox-concert',
        ],
      ]],
      ['i5u5we5', [
        [
          'hxg/i5u5we5/merch-1',
        ],
        [
          'hxg/i5u5we5/merch-2',
        ],
        [
          'hxg/i5u5we5/tour-tickets-giveaway',
        ],
      ]],
      ['5TH AMNDMNT', [
        [
          'hxg/5th-amndmnt/merch',
        ],
      ]],
      ['Homixide Lifestyle', [
        [
          'hxg/homixide-lifestyle/anniversary-vinyls',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'hxg/antagonist-2-0-tour/merch-1',
          'hxg/antagonist-2-0-tour/5s-and-crosses-t-shirt-1',
          'hxg/antagonist-2-0-tour/green-flames-long-sleeve-t-shirt-1',
          'hxg/antagonist-2-0-tour/skull-and-bones-long-sleeve-t-shirt-1',
          'hxg/antagonist-2-0-tour/beno-and-meechie-hoodie-1',
        ],
        [
          'hxg/antagonist-2-0-tour/merch-2',
          'hxg/antagonist-2-0-tour/5s-and-crosses-t-shirt-2',
          'hxg/antagonist-2-0-tour/green-flames-long-sleeve-t-shirt-2',
          'hxg/antagonist-2-0-tour/skull-and-bones-long-sleeve-t-shirt-2',
          'hxg/antagonist-2-0-tour/beno-and-meechie-hoodie-2',
        ],
      ]],
      ['Other', [
        [
          'hxg/other/twitch-1',
          'hxg/other/twitch-2',
        ],
        [
          'hxg/other/discord',
        ],
      ]],
    ]],
    ['design-ken-carson', 'Ken Carson', [
      ['xperiment', [
        [
          'ken-carson/xperiment/merch',
          'ken-carson/xperiment/clothes',
          'ken-carson/xperiment/vinyls-and-cds',
          'ken-carson/xperiment/vinyls',
          'ken-carson/xperiment/cds',
          'ken-carson/xperiment/digital-albums',
        ],
        [
          'ken-carson/xperiment/xperimenting-tour-merch',
          'ken-carson/xperiment/floral-t-shirt-black',
          'ken-carson/xperiment/floral-t-shirt-white',
          'ken-carson/xperiment/father-of-lsd-t-shirt-black',
          'ken-carson/xperiment/father-of-lsd-t-shirt-white',
          'ken-carson/xperiment/ed-hardy-devil-t-shirt',
          'ken-carson/xperiment/ed-hardy-reaper-t-shirt',
          'ken-carson/xperiment/ed-hardy-reaper-long-sleeve-t-shirt',
        ],
        [
          'ken-carson/xperiment/wwe-merch',
        ],
        [
          'ken-carson/xperiment/cartunez-merch',
        ],
        [
          'ken-carson/xperiment/gio-forbice-art-003-boots',
        ],
        [
          'ken-carson/xperiment/black-friday-cyber-monday-sale',
        ],
        [
          'ken-carson/xperiment/funko-pop-3-pack',
        ],
        [
          'ken-carson/xperiment/1199-mickey-boots',
        ],
        [
          'ken-carson/xperiment/metro-bloomin-rug',
        ],
        [
          'ken-carson/xperiment/1199-silver-spikes',
        ],
        [
          'ken-carson/xperiment/vinyl-bundle-giveaway',
        ],
        [
          'ken-carson/xperiment/complexcon-tickets-giveaway',
        ],
        [
          'ken-carson/xperiment/5-days-of-xmas-2026',
          'ken-carson/xperiment/5-days-of-xmas-2026-day-1',
          'ken-carson/xperiment/5-days-of-xmas-2026-day-2',
          'ken-carson/xperiment/5-days-of-xmas-2026-day-3',
          'ken-carson/xperiment/5-days-of-xmas-2026-day-4',
          'ken-carson/xperiment/5-days-of-xmas-2026-day-5',
        ],
        [
          'ken-carson/xperiment/roblox-ugc',
        ],
      ]],
      ['More Chaos', [
        [
          'ken-carson/more-chaos/vinyl-pop-up',
        ],
        [
          'ken-carson/more-chaos/preorder-merch',
          'ken-carson/more-chaos/script-box-set-1',
          'ken-carson/more-chaos/friends-box-set-1',
          'ken-carson/more-chaos/38-barrel-box-set-1',
        ],
        [
          'ken-carson/more-chaos/script-box-set-2',
          'ken-carson/more-chaos/friends-box-set-2',
          'ken-carson/more-chaos/38-barrel-box-set-2',
        ],
        [
          'ken-carson/more-chaos/merch',
          'ken-carson/more-chaos/ballads-t-shirt',
          'ken-carson/more-chaos/t-shirt',
          'ken-carson/more-chaos/anthems-t-shirt',
          'ken-carson/more-chaos/upside-down-chaos-t-shirt',
          'ken-carson/more-chaos/evolution-t-shirt',
          'ken-carson/more-chaos/pentagram-long-sleeve-t-shirt',
          'ken-carson/more-chaos/beanie',
          'ken-carson/more-chaos/vinyl',
          'ken-carson/more-chaos/cd',
        ],
        [
          'ken-carson/more-chaos/complexcon-merch',
        ],
        [
          'ken-carson/more-chaos/mellomanic-streaming-party',
        ],
        [
          'ken-carson/more-chaos/signed-vinyl-giveaway',
        ],
        [
          'ken-carson/more-chaos/signed-vinyl-scavenger-hunt',
        ],
        [
          'ken-carson/more-chaos/5-days-of-xmas-2025',
          'ken-carson/more-chaos/5-days-of-xmas-2025-day-1',
          'ken-carson/more-chaos/5-days-of-xmas-2025-day-2',
          'ken-carson/more-chaos/5-days-of-xmas-2025-day-3',
          'ken-carson/more-chaos/5-days-of-xmas-2025-day-4',
          'ken-carson/more-chaos/5-days-of-xmas-2025-day-5',
        ],
        [
          'ken-carson/more-chaos/wtf-giveaway-contest',
          'ken-carson/more-chaos/wtf-giveaway-contest-australia-france-germany-netherlands',
          'ken-carson/more-chaos/wtf-giveaway-contest-poland',
          'ken-carson/more-chaos/wtf-giveaway-contest-united-kingdom',
        ],
        [
          'ken-carson/more-chaos/wtf-scavenger-hunt',
          'ken-carson/more-chaos/wtf-scavenger-hunt-france',
          'ken-carson/more-chaos/wtf-scavenger-hunt-germany',
          'ken-carson/more-chaos/wtf-scavenger-hunt-netherlands-poland-united-kingdom',
        ],
      ]],
      ['A Great Chaos', [
        [
          'ken-carson/a-great-chaos/rapcaviar',
          'ken-carson/a-great-chaos/rap-life',
        ],
        [
          'ken-carson/a-great-chaos/i-need-u-t-shirt',
        ],
        [
          'ken-carson/a-great-chaos/t-shirt',
        ],
        [
          'ken-carson/a-great-chaos/merch',
        ],
        [
          'ken-carson/a-great-chaos/signed-cd',
        ],
        [
          'ken-carson/a-great-chaos/xbox-merch',
          'ken-carson/a-great-chaos/im-ok-t-shirt-black',
          'ken-carson/a-great-chaos/xxbox-t-shirt',
          'ken-carson/a-great-chaos/x-keycap',
        ],
        [
          'ken-carson/a-great-chaos/im-ok-t-shirt-white',
        ],
        [
          'ken-carson/a-great-chaos/chaos-tour-leg-1-merch',
        ],
        [
          'ken-carson/a-great-chaos/chaos-tour-leg-3-merch',
        ],
        [
          'ken-carson/a-great-chaos/ed-hardy-merch',
        ],
        [
          'ken-carson/a-great-chaos/anniversary-vinyl-and-cd',
          'ken-carson/a-great-chaos/anniversary-vinyl',
          'ken-carson/a-great-chaos/anniversary-cd',
        ],
        [
          'ken-carson/a-great-chaos/xbox-console-and-controller-giveaway',
        ],
        [
          'ken-carson/a-great-chaos/xbox-controller-giveaway-weekend-1',
          'ken-carson/a-great-chaos/xbox-controller-giveaway-weekend-2',
        ],
        [
          'ken-carson/a-great-chaos/5-days-of-xmas-2023',
          'ken-carson/a-great-chaos/5-days-of-xmas-2023-day-1',
          'ken-carson/a-great-chaos/5-days-of-xmas-2023-day-2',
          'ken-carson/a-great-chaos/5-days-of-xmas-2023-day-3',
          'ken-carson/a-great-chaos/5-days-of-xmas-2023-day-4',
          'ken-carson/a-great-chaos/5-days-of-xmas-2023-day-5',
        ],
      ]],
      ['X', [
        [
          'ken-carson/x/xtended-listening-party',
        ],
        [
          'ken-carson/x/merch',
        ],
        [
          'ken-carson/x/vinyl',
        ],
        [
          'ken-carson/x/box-set',
        ],
        [
          'ken-carson/x/xsidedown-t-shirt',
        ],
        [
          'ken-carson/x/free-shipping-code',
        ],
        [
          'ken-carson/x/discount-code',
        ],
        [
          'ken-carson/x/xbox-controller-and-tour-tickets-giveaway',
          'ken-carson/x/xbox-controller-and-tour-tickets-giveaway-boost-1',
          'ken-carson/x/xbox-controller-and-tour-tickets-giveaway-boost-2',
        ],
        [
          'ken-carson/x/5-days-of-xmas-2022',
          'ken-carson/x/5-days-of-xmas-2022-day-1',
          'ken-carson/x/5-days-of-xmas-2022-day-2',
          'ken-carson/x/5-days-of-xmas-2022-day-3',
          'ken-carson/x/5-days-of-xmas-2022-day-4',
          'ken-carson/x/5-days-of-xmas-2022-day-5',
        ],
        [
          'ken-carson/x/niggas-in-paris-scavenger-hunt-paris',
          'ken-carson/x/niggas-in-paris-scavenger-hunt-london',
          'ken-carson/x/niggas-in-paris-scavenger-hunt-berlin',
        ],
      ]],
      ['Project X', [
        [
          'ken-carson/project-x/5-year-anniversary-merch',
          'ken-carson/project-x/5-year-anniversary-clothes',
          'ken-carson/project-x/5-year-anniversary-cd-and-vinyls',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'ken-carson/antagonist-2-0-tour/merch-1',
          'ken-carson/antagonist-2-0-tour/xfaces-t-shirt-1',
          'ken-carson/antagonist-2-0-tour/xtagonist-tour-zip-up-hoodie-1',
          'ken-carson/antagonist-2-0-tour/xperiment-gorecore-zip-up-hoodie-1',
          'ken-carson/antagonist-2-0-tour/xbullet-zip-up-hoodie-1',
          'ken-carson/antagonist-2-0-tour/xgorecore-bloody-sweatpants-1',
          'ken-carson/antagonist-2-0-tour/xperiment-beanie-1',
        ],
        [
          'ken-carson/antagonist-2-0-tour/merch-2',
          'ken-carson/antagonist-2-0-tour/xfaces-t-shirt-2',
          'ken-carson/antagonist-2-0-tour/xtagonist-tour-zip-up-hoodie-2',
          'ken-carson/antagonist-2-0-tour/xperiment-gorecore-zip-up-hoodie-2',
          'ken-carson/antagonist-2-0-tour/xbullet-zip-up-hoodie-2',
          'ken-carson/antagonist-2-0-tour/xgorecore-bloody-sweatpants-2',
          'ken-carson/antagonist-2-0-tour/xperiment-beanie-2',
        ],
      ]],
      ['Other', [
        [
          'ken-carson/other/email-list',
        ],
        [
          'ken-carson/other/discord',
        ],
      ]],
    ]],
    ['design-opium', 'Opium', [
      ['', [
        [
          'opium/complexcon-merch',
        ],
        [
          'opium/no-fear-merch',
        ],
      ]],
    ]],
    ['design-pierre-bourne', 'Pi\'erre Bourne', [
      ['Made In Paris', [
        [
          'pierre-bourne/made-in-paris/vinyls',
          'pierre-bourne/made-in-paris/vinyl',
          'pierre-bourne/made-in-paris/signed-vinyl',
        ],
      ]],
      ['Grails', [
        [
          'pierre-bourne/grails/merch-1',
        ],
        [
          'pierre-bourne/grails/merch-2',
        ],
        [
          'pierre-bourne/grails/show-tickets-giveaway',
          'pierre-bourne/grails/show-tickets-giveaway-boost-1',
          'pierre-bourne/grails/show-tickets-giveaway-boost-2',
          'pierre-bourne/grails/show-tickets-giveaway-boost-3',
          'pierre-bourne/grails/show-tickets-giveaway-boost-4',
        ],
      ]],
      ['Yo!88', [
        [
          'pierre-bourne/yo-88/merch',
        ],
      ]],
      ['The Life Of Pi\'erre 5', [
        [
          'pierre-bourne/the-life-of-pierre-5/merch',
        ],
      ]],
      ['The Life Of Pi\'erre 4', [
        [
          'pierre-bourne/the-life-of-pierre-4/vinyl',
        ],
      ]],
      ['Other', [
        [
          'pierre-bourne/other/discord',
        ],
      ]],
    ]],
    ['design-rema', 'Rema', [
      ['E-Mortal Boy', [
        [
          'rema/e-mortal-boy/tea-merch',
        ],
      ]],
      ['Rave & Roses (Ultra)', [
        [
          'rema/rave-roses-ultra/calm-down-vinyl',
        ],
      ]],
      ['Other', [
        [
          'rema/other/discord',
        ],
      ]],
    ]],
    ['design-untiljapan', 'untiljapan', [
      ['', [
        [
          'untiljapan/discord',
        ],
      ]],
    ]],
    ['design-winners-circle-music', 'Winners Circle Music', [
      ['', [
        [
          'winners-circle-music/2025-grammy-nominees',
        ],
      ]],
    ]],
  ];

  // Decks are grouped by company, the way designs are by artist. Each deck is one box, shown one slide at a time.
  const slides = (deck, count) => Array.from({ length: count }, (_, i) => 'decks/' + deck + '/' + (i + 1));
  const decks = [
    ['deck-interscope', 'Interscope', [['', [slides('fan-community-building-and-growth-recap', 19), slides('kidd-punx', 15)]]]],
  ];

  const SECTIONS = ['work', 'design', 'decks'];
  const FADE_MS = 250;
  const EASE = 'cubic-bezier(0.16,1,0.3,1)';
  const SCROLL_KEYS = [' ', 'PageUp', 'PageDown', 'End', 'Home', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];

  const touch = matchMedia('(pointer: coarse)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function once(fn) {
    let done = false;
    return () => {
      if (done) return;
      done = true;
      fn();
    };
  }

  function onLoad(el, fn, timeout) {
    const run = once(fn);
    el.addEventListener('load', run, { once: true });
    el.addEventListener('error', run, { once: true });
    if (timeout) setTimeout(run, timeout);
  }

  function afterTransition(el, fn) {
    const handler = e => { if (e.target === el) run(); };
    const run = once(() => {
      el.removeEventListener('transitionend', handler);
      fn();
    });
    el.addEventListener('transitionend', handler);
    setTimeout(run, FADE_MS);
  }

  function play(el, keyframes, done) {
    el.getAnimations().forEach(a => {
      a.onfinish = a.oncancel = null;
      a.cancel();
    });
    if (reducedMotion.matches || document.hidden) {
      done();
      return;
    }
    const anim = el.animate(keyframes, { duration: FADE_MS, easing: EASE });
    const finish = once(done);
    anim.onfinish = anim.oncancel = finish;
    setTimeout(() => {
      anim.cancel();
      finish();
    }, FADE_MS + 500);
  }

  function afterSectionEnter(el, fn) {
    if (el.closest('.section-enter')) setTimeout(afterSectionEnter, 30, el, fn);
    else fn();
  }

  const LANE_LIMIT = { image: 16 };
  const BACKGROUND_LANES = touch ? [] : ['image'];
  const queue = [];
  const live = { image: 0 };
  let current = 'work';
  let loading = false;

  function queueLoad(section, lane, start) {
    queue.push({ section, lane, start });
  }

  function pump() {
    if (!loading) return;
    for (const lane in LANE_LIMIT) {
      while (live[lane] < LANE_LIMIT[lane]) {
        let i = queue.findIndex(t => t.lane === lane && t.section === current);
        if (i < 0 && BACKGROUND_LANES.includes(lane)) i = queue.findIndex(t => t.lane === lane);
        if (i < 0) break;
        const task = queue.splice(i, 1)[0];
        live[lane]++;
        task.start(once(() => {
          live[lane]--;
          pump();
        }));
      }
    }
  }

  function syncSections(entering) {
    SECTIONS.forEach(s => {
      const el = document.getElementById('section-' + s);
      const active = s === current;
      el.style.display = active ? '' : 'none';
      el.inert = !active;
      if (!active) el.classList.remove('section-shown', 'section-enter');
    });
    const el = document.getElementById('section-' + current);
    if (el.classList.contains('section-shown')) return;
    if (entering) el.classList.add('section-enter');
    el.classList.add('section-shown');
    if (entering) play(el, [{ opacity: 0 }, { opacity: 1 }], () => el.classList.remove('section-enter'));
  }

  function zoomableImage(src, label) {
    const img = new Image();
    img.className = 'fade';
    img.alt = label;
    img.tabIndex = -1;
    img.setAttribute('role', 'button');
    img.dataset.src = src;
    return img;
  }

  function loadImage(img, done, src) {
    img.addEventListener('load', () => afterSectionEnter(img, () => img.classList.add('loaded')), { once: true });
    onLoad(img, done);
    // Safari can leave a big image blank if it's still decoding as it fades in.
    if (softens) img.decoding = 'sync';
    img.src = src;
  }

  // Safari often draws a big image soft when it shrinks it to fit the page. There, each
  // image is drawn from its full file at the exact pixels it fills on screen, which stays
  // sharp. Gives back the file itself in other browsers, or when there is nothing to shrink.
  const softens = CSS.supports('font', '-apple-system-body');
  function sharpen(src, box, pad, timeout) {
    return new Promise(resolve => {
      const full = new Image();
      onLoad(full, async () => {
        try {
          const [w, h] = [full.naturalWidth, full.naturalHeight];
          const [boxW, boxH] = [box.width, box.height].map(size => Math.ceil(size * devicePixelRatio - 0.01));
          const scale = Math.min(boxW / w, boxH / h);
          if (!softens || !w || !boxW || !boxH || scale >= 1) return resolve(src);
          await full.decode();
          const [drawW, drawH] = [w, h].map(size => Math.max(1, Math.round(size * scale)));
          const canvas = document.createElement('canvas');
          canvas.width = pad ? boxW : drawW;
          canvas.height = pad ? boxH : drawH;
          // Drawn in software, which shrinks smoothly. The graphics chip leaves jagged edges.
          const pen = canvas.getContext('2d', { willReadFrequently: true });
          pen.imageSmoothingQuality = 'high';
          pen.drawImage(full, Math.round((canvas.width - drawW) / 2), Math.round((canvas.height - drawH) / 2), drawW, drawH);
          const blob = await new Promise(done => canvas.toBlob(done));
          const url = URL.createObjectURL(blob);
          const ready = new Image();
          ready.src = url;
          await ready.decode();
          resolve(url);
        } catch {
          resolve(src);
        }
      }, timeout);
      full.src = src;
    });
  }

  // A drawn copy is shown pixel for pixel, so it isn't scaled again.
  function putImage(img, url) {
    const old = img.drawnUrl;
    const copy = url.startsWith('blob:');
    img.drawnUrl = copy ? url : '';
    img.style.objectFit = copy ? 'none' : '';
    if (copy) {
      img.srcset = url + ' ' + devicePixelRatio + 'x';
    } else {
      img.removeAttribute('srcset');
      img.src = url;
    }
    if (old && old !== url) URL.revokeObjectURL(old);
  }

  // The whole pixels an image covers on the page.
  function pixelBox(img) {
    const { left, right, top, bottom } = img.getBoundingClientRect();
    const snap = edge => Math.round(edge * devicePixelRatio) / devicePixelRatio;
    return { width: snap(right) - snap(left), height: snap(bottom + scrollY) - snap(top + scrollY) };
  }

  // The small file is 480 pixels, so anything shown bigger than that needs the full one.
  // Drawing always starts from the full one.
  const fileFor = img => {
    if (softens || img.offsetWidth * devicePixelRatio > 480) return img.dataset.src;
    return img.dataset.src.replace('design/', 'design/small/');
  };

  const drawn = new Map();
  const drawKey = (img, box) => [fileFor(img), box.width, box.height, devicePixelRatio].join(' ');

  // Gets a design ready out of sight, then shows it, unless its square has moved on by then.
  function showImage(img) {
    const box = pixelBox(img);
    const key = drawKey(img, box);
    drawn.set(img, key);
    sharpen(fileFor(img), box, true).then(url => {
      if (drawn.get(img) === key) putImage(img, url);
      else if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    });
  }

  function refresh(img) {
    const box = pixelBox(img);
    if (!box.width || !box.height) return;
    if (drawKey(img, box) !== drawn.get(img)) showImage(img);
    else if (img.drawnUrl) img.style.objectFit = 'none';
  }

  // Designs load in the background while their tab is hidden and has no size yet,
  // so each one gets its sharp version when it is about to scroll into view.
  const near = new Set();
  const sharpener = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return near.delete(target);
    near.add(target);
    refresh(target);
  }), { rootMargin: '200% 0px' });

  // Draws designs again when they change size on the page. Those further away wait
  // until they are about to scroll into view.
  let redrawTimer;
  window.addEventListener('resize', () => {
    clearTimeout(redrawTimer);
    // Until then, the old copies stretch to fit.
    drawn.forEach((key, img) => {
      const box = pixelBox(img);
      if (box.width && img.drawnUrl) img.style.objectFit = drawKey(img, box) === key ? 'none' : '';
    });
    redrawTimer = setTimeout(() => {
      near.forEach(refresh);
      if (lbIsOpen()) lbShow();
    }, 200);
  });

  let lastSet = null;

  // Full screen moves through one tab's images, never from the designs into the decks.
  const galleries = { design: [], decks: [] };
  [['design', design], ['decks', decks]].forEach(([section, groups]) => groups.forEach(([id, artist, eras]) => {
    const gallery = galleries[section];
    const group = document.createElement('div');
    group.id = id;
    group.className = 'design-group href-section';
    const heading = document.createElement('h3');
    heading.className = 'exp-group';
    heading.textContent = artist;
    group.appendChild(heading);
    document.getElementById(section + 'box').appendChild(group);

    // Artists and eras take no room until they start loading, so the
    // page can't be scrolled into empty space below what has come in.
    group.style.display = 'none';
    eras.forEach(([name, sets]) => {
      const era = document.createElement('div');
      era.className = 'design-era';
      era.style.display = 'none';
      const grid = document.createElement('div');
      grid.className = 'design-grid';
      if (name) {
        const title = document.createElement('h4');
        title.className = 'era-name';
        title.textContent = name;
        era.appendChild(title);
      }
      era.appendChild(grid);
      group.appendChild(era);
      sets.forEach((files, s) => {
        const set = document.createElement('div');
        grid.appendChild(set);
        const label = [artist, name, sets.length > 1 && (s + 1) + ' of ' + sets.length].filter(Boolean).join(', ');
        const img = zoomableImage('design/' + files[0] + '.webp', label);
        const start = gallery.length;
        files.forEach(file => gallery.push('design/' + file + '.webp'));
        img.dataset.index = start;
        set.appendChild(img);
        queueLoad(section, 'image', done => {
          group.style.display = era.style.display = '';
          img.addEventListener('load', () => sharpener.observe(img), { once: true });
          loadImage(img, done, 'design/small/' + files[0] + '.webp');
        });
        if (files.length === 1) return;

        // A set shows one design at a time, with its place in the set underneath,
        // between the same arrows the full-screen view uses.
        const caption = document.createElement('div');
        caption.className = 'set-caption';
        const count = document.createElement('span');
        let at = 0;
        const step = by => (at + by + files.length) % files.length;
        const show = () => {
          count.textContent = (at + 1) + ' / ' + files.length;
          img.alt = label + ', design ' + (at + 1) + ' of ' + files.length;
        };
        show();
        const [back, next] = [['lb-prev', 'Previous', -1], ['lb-next', 'Next', 1]].map(([arrow, spoken, by]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.tabIndex = -1;
          btn.className = 'set-btn';
          btn.innerHTML = document.getElementById(arrow).innerHTML;
          btn.setAttribute('aria-label', spoken + ' design in this set');
          const warmUp = () => { new Image().src = fileFor({ offsetWidth: img.offsetWidth, dataset: { src: 'design/' + files[step(by)] + '.webp' } }); };
          btn.addEventListener('pointerenter', warmUp);
          btn.addEventListener('click', () => {
            at = step(by);
            lastSet = set;
            img.dataset.index = start + at;
            img.dataset.src = 'design/' + files[at] + '.webp';
            show();
            showImage(img);
            warmUp();
          });
          return btn;
        });
        caption.append(back, count, next);
        set.appendChild(caption);

        // Swiping sideways steps the set, as in the full-screen view. Up and down still scrolls the page.
        set.classList.add('swipes');
        let from = null;
        set.addEventListener('touchstart', e => {
          const zoomed = window.visualViewport && visualViewport.scale > 1.01;
          from = e.touches.length === 1 && !zoomed ? e.touches[0] : null;
        }, { passive: true });
        set.addEventListener('touchcancel', () => { from = null; }, { passive: true });
        set.addEventListener('touchend', e => {
          if (!from) return;
          const dx = e.changedTouches[0].clientX - from.clientX;
          const dy = e.changedTouches[0].clientY - from.clientY;
          from = null;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : back).click();
        }, { passive: true });
      });
    });
  }));

  document.querySelectorAll('.work').forEach(entry => {
    const duties = entry.querySelector('.duties');
    if (!duties) return;
    duties.id = entry.id + '-duties';
    const wrap = document.createElement('div');
    wrap.className = 'duties-wrap';
    duties.replaceWith(wrap);
    wrap.appendChild(duties);
    entry.classList.add('collapsed');

    const btn = document.createElement('button');
    btn.tabIndex = -1;
    btn.type = 'button';
    btn.className = 'duty-toggle';
    btn.textContent = 'Details';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', duties.id);
    entry.querySelector('.work-info').appendChild(btn);

    let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      const opening = entry.classList.contains('collapsed');
      btn.setAttribute('aria-expanded', String(opening));
      btn.textContent = opening ? 'Hide' : 'Details';
      entry.classList.remove('collapsed');
      const open = { height: wrap.getBoundingClientRect().height + 'px', opacity: 1, overflow: 'hidden' };
      // Closed entries have 3px more under them (see .work.collapsed), so nothing below jumps at either end.
      const closed = { height: '3px', opacity: 0, overflow: 'hidden' };
      play(wrap, opening ? [closed, open] : [open, closed], () => {
        busy = false;
        if (!opening) entry.classList.add('collapsed');
      });
    });
  });

  syncSections();

  const lightbox = document.getElementById('lightbox');
  const lbImg = new Image();
  if (softens) lbImg.decoding = 'sync';
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  lbImg.alt = '';
  lightbox.insertBefore(lbImg, lbNext);
  let lbList = [], lbIndex = 0, lbBusy = false, lbToken = 0;
  let touchX = null, touchY = null, swiped = false;

  const lbIsOpen = () => lightbox.classList.contains('lb-visible');
  const lbClose = document.getElementById('lb-close');
  const backdrop = [document.querySelector('.mobile-bar'), document.querySelector('.site-root')];
  let lbReturnFocus = null, usingKeyboard = false;

  document.addEventListener('keydown', () => { usingKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { usingKeyboard = false; }, true);

  function setBackdropInert(on, ...extra) {
    backdrop.concat(extra).forEach(el => { el.inert = on; });
  }

  function keyboardFocus(el) {
    if (usingKeyboard && el) el.focus({ preventScroll: true });
  }
  const lbWrap = i => (i + lbList.length) % lbList.length;

  function lbShow(then) {
    const token = ++lbToken;
    const src = lbList[lbIndex];
    // The same room the image is given in the stylesheet.
    const room = { width: innerWidth * 0.8, height: innerHeight * 0.9 };
    sharpen(src, room, false, 8000).then(url => {
      if (token !== lbToken) return url.startsWith('blob:') && URL.revokeObjectURL(url);
      putImage(lbImg, url);
      lbImg.alt = 'Image ' + (lbIndex + 1) + ' of ' + lbList.length;
      if (then) then();
    });
    [-1, 1].forEach(d => { new Image().src = lbList[lbWrap(lbIndex + d)]; });
  }

  function lbNav(dir) {
    if (lbList.length <= 1) return;
    lbIndex = lbWrap(lbIndex + dir);
    lbShow();
  }

  function openLightbox(trigger) {
    if (lbBusy) return;
    lbList = galleries[current];
    lbIndex = Number(trigger.dataset.index);
    const visibility = lbList.length === 1 ? 'hidden' : '';
    [lbPrev, lbNext].forEach(el => { el.style.visibility = visibility; });
    lbBusy = true;
    lbReturnFocus = trigger;
    lbShow(() => {
      lightbox.classList.add('lb-visible');
      setBackdropInert(true, nav);
      keyboardFocus(lbClose);
      void lightbox.offsetHeight;
      lightbox.classList.add('lb-open');
      afterTransition(lightbox, () => { lbBusy = false; });
    });
  }

  function closeLightbox() {
    if (lbBusy) return;
    lbBusy = true;
    lightbox.classList.remove('lb-open');
    afterTransition(lightbox, () => {
      lightbox.classList.remove('lb-visible');
      setBackdropInert(false, nav);
      keyboardFocus(lbReturnFocus);
      lbBusy = false;
    });
  }

  lightbox.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
    swiped = false;
  }, { passive: true });

  lightbox.addEventListener('touchcancel', () => { touchX = null; }, { passive: true });

  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dy) > Math.abs(dx) && dy > 80) {
      swiped = true;
      closeLightbox();
    } else if (Math.abs(dx) >= 40) {
      swiped = true;
      lbNav(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  const main = document.querySelector('.main');
  let padHeight = 0, padLockUntil = 0;

  function dropScrollPad() {
    if (!padHeight) return;
    main.style.paddingBottom = '';
    padHeight = 0;
  }

  window.addEventListener('scroll', () => {
    if (!padHeight || performance.now() < padLockUntil) return;
    const natural = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (window.scrollY <= Math.max(0, natural)) dropScrollPad();
  }, { passive: true });

  window.addEventListener('resize', dropScrollPad);

  function scrollToId(id) {
    const el = document.getElementById(id);
    // Anything still waiting to load takes no room, which would put the target in the wrong place.
    document.querySelectorAll('.design-group,.design-era').forEach(box => { box.style.display = ''; });
    const anchor = el.closest('[id^="section-"]').querySelector('.href-section');
    const top = el.getBoundingClientRect().top - anchor.getBoundingClientRect().top;
    const reach = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (top > reach) {
      padHeight = Math.max(padHeight, top - reach);
      main.style.paddingBottom = padHeight + 'px';
      padLockUntil = performance.now() + 1500;
    }
    picked = { id, top, arrived: false };
    window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    markPlace();
  }

  function showSection(name) {
    if (name === current) return;
    document.querySelectorAll('[data-section]').forEach(btn => {
      if (btn.dataset.section === name) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('.sub-btns').forEach(sub => {
      sub.style.display = sub.id === 'sub-' + name ? '' : 'none';
    });
    current = name;
    syncSections(true);
    pump();
    window.scrollTo({ top: 0, behavior: 'instant' });
    fitSidebar();
    picked = null;
    markPlace();
  }

  // Fades the sidebar's edges wherever there's more to scroll to.
  const scrollers = document.querySelectorAll('.header-top, .sub-btns');
  function fadeSidebar() {
    scrollers.forEach(el => {
      const below = el.scrollHeight - el.clientHeight - el.scrollTop;
      const scrolls = getComputedStyle(el).overflowY === 'auto';
      el.style.setProperty('--above', (scrolls ? Math.min(32, Math.max(0, el.scrollTop)) : 0) + 'px');
      el.style.setProperty('--below', (scrolls ? Math.min(32, Math.max(0, below)) : 0) + 'px');
    });
  }
  scrollers.forEach(el => el.addEventListener('scroll', fadeSidebar, { passive: true }));

  // When a list is too long for the window, it stops partway through a name, so it's clear there's more.
  function fitSidebar() {
    scrollers.forEach(el => {
      const at = el.scrollTop;
      el.style.maxHeight = '';
      const room = el.clientHeight;
      if (getComputedStyle(el).overflowY === 'auto' && el.scrollHeight - room > 1) {
        const top = el.getBoundingClientRect().top - el.scrollTop;
        let stop = 0;
        el.querySelectorAll('.btn').forEach(btn => {
          const box = btn.getBoundingClientRect();
          const line = parseFloat(getComputedStyle(btn).lineHeight);
          // Capitals are 15px tall, in the middle of each line.
          for (let y = box.top - top + (line - 15) / 2 + 13; y < box.bottom - top; y += line) {
            if (y <= room) stop = Math.max(stop, y);
          }
        });
        if (stop) el.style.maxHeight = stop + 'px';
      }
      el.scrollTop = at;
    });
    fadeSidebar();
  }
  window.addEventListener('resize', fitSidebar);
  document.fonts.ready.then(fitSidebar);
  fitSidebar();

  // The menu list scrolls to keep the entry for whatever is on screen in view.
  // An entry that was just clicked stays marked until the page is scrolled away from it.
  let picked = null, marked = null;
  function markPlace() {
    const entries = [...document.querySelectorAll('#sub-' + current + ' [data-scroll]')];
    let now = picked && entries.find(btn => btn.dataset.scroll === picked.id);
    if (!now) {
      // Whatever has passed this line is on screen. It drops to the bottom of the window as the page
      // runs out, so the last few entries get their turn even though they never reach the top.
      const end = Math.max(0, document.documentElement.scrollHeight - padHeight - innerHeight);
      const drop = Math.min(end, innerHeight * 0.6);
      const dropped = drop && Math.min(1, Math.max(0, (scrollY - end + drop) / drop));
      const line = innerHeight * (0.4 + 0.6 * dropped);
      now = entries[0];
      entries.forEach(btn => {
        const box = document.getElementById(btn.dataset.scroll).getBoundingClientRect();
        if (box.height && box.top <= line) now = btn;
      });
    }
    if (now === marked) return;
    if (marked) marked.removeAttribute('aria-current');
    marked = now;
    now.setAttribute('aria-current', 'true');
    showMarked();
  }

  function showMarked() {
    scrollers.forEach(el => {
      if (!marked || !el.contains(marked) || getComputedStyle(el).overflowY !== 'auto') return;
      const box = marked.getBoundingClientRect();
      const top = box.top - el.getBoundingClientRect().top + el.scrollTop;
      const room = 48; // clears the fade
      let to = Math.min(el.scrollTop, top - room);
      to = Math.max(to, top + box.height + room - el.clientHeight);
      if (marked === marked.parentElement.firstElementChild && top + box.height + room <= el.clientHeight) to = 0;
      if (Math.abs(to - el.scrollTop) > 1) el.scrollTo({ top: to, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  let placeQueued = false;
  window.addEventListener('scroll', () => {
    if (picked) {
      const there = Math.abs(scrollY - picked.top) < 2;
      if (there) picked.arrived = true;
      else if (picked.arrived) picked = null;
    }
    if (placeQueued) return;
    placeQueued = true;
    requestAnimationFrame(() => {
      placeQueued = false;
      markPlace();
    });
  }, { passive: true });
  // Scrolling by hand before a click's scroll has finished takes over from it.
  document.querySelector('.main').addEventListener('wheel', () => { picked = null; }, { passive: true });
  window.addEventListener('resize', () => {
    picked = null;
    markPlace();
    showMarked();
  });
  markPlace();

  // Scrolling over the sidebar never moves the page, even when the list is at its end or fits whole.
  document.querySelector('.header').addEventListener('wheel', e => {
    if (e.ctrlKey) return; // pinch to zoom
    const canMove = [...scrollers].some(el => el.contains(e.target)
      && getComputedStyle(el).overflowY === 'auto'
      && (e.deltaY < 0 ? el.scrollTop > 0 : el.scrollHeight - el.clientHeight - el.scrollTop > 1));
    if (!canMove && e.cancelable) e.preventDefault();
  }, { passive: false });

  const nav = document.getElementById('mobile-nav');
  const menuBtn = document.getElementById('mobile-bar-btn');
  let navOpen = false, navBusy = false, navToken = 0;

  function setMenuState(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function openNav() {
    if (navBusy) return;
    navOpen = navBusy = true;
    setMenuState(true);
    nav.classList.add('visible');
    setBackdropInert(true);
    keyboardFocus(document.getElementById('mobile-nav-close'));
    void nav.offsetHeight;
    nav.classList.add('open');
    const token = ++navToken;
    afterTransition(nav, () => { if (token === navToken) navBusy = false; });
  }

  function closeNav(section) {
    if (navBusy) return;
    navOpen = false;
    navBusy = true;
    setMenuState(false);
    if (section) showSection(section);
    nav.classList.remove('open');
    const token = ++navToken;
    afterTransition(nav, () => {
      if (token !== navToken) return;
      nav.classList.remove('visible');
      setBackdropInert(false);
      if (!section) keyboardFocus(menuBtn);
      navBusy = false;
    });
  }

  matchMedia('(max-width:1575px)').addEventListener('change', e => {
    if (e.matches || !navOpen) return;
    navBusy = false;
    closeNav();
  });

  document.addEventListener('click', e => {
    const t = e.target;
    if (lbIsOpen()) {
      if (swiped) swiped = false;
      else if (lbPrev.contains(t)) lbNav(-1);
      else if (lbNext.contains(t)) lbNav(1);
      else closeLightbox();
      return;
    }
    if (t.matches('.design img')) {
      openLightbox(t);
      return;
    }
    const sectionBtn = t.closest('[data-section]');
    if (sectionBtn) {
      if (navOpen) closeNav(sectionBtn.dataset.section);
      else showSection(sectionBtn.dataset.section);
      return;
    }
    const scrollBtn = t.closest('[data-scroll]');
    if (scrollBtn) scrollToId(scrollBtn.dataset.scroll);
    else if (t.closest('#mobile-bar-btn')) openNav();
    else if (t === nav || t.closest('#mobile-nav-close')) closeNav();
  });

  document.addEventListener('mousedown', e => e.preventDefault());

  // The set the arrow keys step through: the one under the mouse, or else the last one
  // used if it's still on screen, or else the first one on screen.
  function setForKeys() {
    const hovered = document.querySelector('.design-grid > :hover');
    if (hovered) return hovered.querySelector('.set-btn') && hovered;
    const onScreen = set => {
      const { top, height } = set.firstChild.getBoundingClientRect();
      return height > 0 && top + height / 2 > 0 && top + height / 2 < innerHeight;
    };
    if (lastSet && onScreen(lastSet)) return lastSet;
    return [...document.querySelectorAll('.design-grid > :has(.set-btn)')].find(onScreen);
  }

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img')) {
      e.preventDefault();
      openLightbox(e.target);
    } else if (lbIsOpen()) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNav(-1);
      else if (e.key === 'ArrowRight') lbNav(1);
    } else if (navOpen) {
      if (e.key === 'Escape') closeNav();
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !lbBusy && !(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)) {
      e.preventDefault();
      const set = setForKeys();
      if (set) set.querySelectorAll('.set-btn')[e.key === 'ArrowLeft' ? 0 : 1].click();
    }
  });

  const blockScroll = e => e.preventDefault();
  const blockKeys = e => { if (e.key === 'Tab' || SCROLL_KEYS.includes(e.key)) e.preventDefault(); };
  document.addEventListener('wheel', blockScroll, { passive: false });
  document.addEventListener('keydown', blockKeys);

  function unlock() {
    document.getElementById('site-lock').remove();
    document.removeEventListener('wheel', blockScroll);
    document.removeEventListener('keydown', blockKeys);
    document.body.style.opacity = '1';
  }

  function reveal() {
    if (parseFloat(getComputedStyle(document.body).opacity) < 1) document.body.classList.add('fade-in');
    setTimeout(unlock, 800);
  }

  function start() {
    loading = true;
    pump();
    if (!document.hidden) {
      reveal();
      return;
    }
    document.addEventListener('visibilitychange', function onVisible() {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisible);
      reveal();
    });
  }

  const critical = Array.from(document.querySelectorAll('.mobile-bar-logo, .logo, .entry-logo'));
  Promise.all(critical.map(img => img.complete || new Promise(resolve => onLoad(img, resolve)))).then(start);
})();
